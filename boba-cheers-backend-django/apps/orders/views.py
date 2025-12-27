"""
Order views.
"""
from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db import transaction
from django.db.models import Q
from decimal import Decimal
from .models import Order, OrderItem, OrderStatus, OrderType
from .serializers import (
    OrderSerializer,
    OrderCreateSerializer,
    OrderStatusUpdateSerializer
)
from apps.products.models import Product, OutletProductAvailability
from apps.outlets.models import Outlet
from channels.layers import get_channel_layer
from asgiref.sync import async_to_sync


class OrderViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing orders.
    """
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        """Filter orders based on user role."""
        queryset = Order.objects.select_related('outlet', 'user').prefetch_related('order_items__product')
        
        # Check if user is StoreAdmin
        is_store_admin = hasattr(self.request.user, '_is_store_admin') and self.request.user._is_store_admin
        
        # Regular users only see their own orders
        if not is_store_admin and not self.request.user.is_staff:
            queryset = queryset.filter(user=self.request.user)
        
        # Filter by outlet (for store admins)
        outlet_id = self.request.query_params.get('outletId')
        if outlet_id:
            queryset = queryset.filter(outlet_id=outlet_id)
        
        # Filter by status
        status_filter = self.request.query_params.get('status')
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        
        return queryset.order_by('-created_at')
    
    def get_serializer_class(self):
        if self.action == 'create':
            return OrderCreateSerializer
        elif self.action == 'update_status':
            return OrderStatusUpdateSerializer
        return OrderSerializer
    
    def create(self, request, *args, **kwargs):
        """Create new order."""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        data = serializer.validated_data
        outlet_id = data['outlet_id']
        order_type = data['order_type']
        table_number = data.get('table_number')
        items = data['items']
        
        # Verify outlet exists and is active
        try:
            outlet = Outlet.objects.get(id=outlet_id, is_active=True)
        except Outlet.DoesNotExist:
            return Response({
                'success': False,
                'message': 'Outlet not found'
            }, status=status.HTTP_404_NOT_FOUND)
        
        # Verify all products exist and are available
        total_amount = Decimal('0.00')
        order_items_data = []
        
        for item in items:
            product_id = item['product_id']
            quantity = item['quantity']
            customizations = item.get('customizations', {})
            
            try:
                product = Product.objects.get(id=product_id, global_active=True)
            except Product.DoesNotExist:
                return Response({
                    'success': False,
                    'message': f'Product {product_id} not found or inactive'
                }, status=status.HTTP_404_NOT_FOUND)
            
            # Check local availability
            local_stock = OutletProductAvailability.objects.filter(
                outlet=outlet,
                product=product,
                is_out_of_stock=True
            ).exists()
            
            if local_stock:
                return Response({
                    'success': False,
                    'message': f'{product.name} is out of stock at this outlet'
                }, status=status.HTTP_400_BAD_REQUEST)
            
            # Calculate item price (base price * quantity)
            item_price = product.base_price * quantity
            total_amount += item_price
            
            order_items_data.append({
                'product': product,
                'quantity': quantity,
                'customizations': customizations,
                'item_price': item_price
            })
        
        # Create order with items
        # Check if user is StoreAdmin (they can't create orders, only view/manage)
        is_store_admin = hasattr(request.user, '_is_store_admin') and request.user._is_store_admin
        if is_store_admin:
            return Response({
                'success': False,
                'message': 'Store admins cannot create orders'
            }, status=status.HTTP_403_FORBIDDEN)
        
        with transaction.atomic():
            order = Order.objects.create(
                user=request.user,
                outlet=outlet,
                order_type=order_type,
                table_number=table_number,
                total_amount=total_amount,
                status=OrderStatus.PENDING
            )
            
            for item_data in order_items_data:
                OrderItem.objects.create(
                    order=order,
                    product=item_data['product'],
                    quantity=item_data['quantity'],
                    customizations=item_data['customizations'],
                    item_price=item_data['item_price']
                )
        
        # Emit WebSocket event to kitchen
        self._emit_new_order(order, outlet_id)
        
        # Return created order
        serializer = OrderSerializer(order)
        return Response({
            'success': True,
            'message': 'Order placed successfully',
            'data': serializer.data
        }, status=status.HTTP_201_CREATED)
    
    def retrieve(self, request, *args, **kwargs):
        """Get order by ID."""
        instance = self.get_object()
        
        # Check if user is StoreAdmin
        is_store_admin = hasattr(request.user, '_is_store_admin') and request.user._is_store_admin
        
        # Authorization check
        if not is_store_admin and not request.user.is_staff and instance.user != request.user:
            return Response({
                'success': False,
                'message': 'Access denied'
            }, status=status.HTTP_403_FORBIDDEN)
        
        serializer = self.get_serializer(instance)
        return Response({
            'success': True,
            'message': 'Order retrieved successfully',
            'data': serializer.data
        })
    
    def list(self, request, *args, **kwargs):
        """List orders."""
        queryset = self.get_queryset()
        serializer = self.get_serializer(queryset, many=True)
        return Response({
            'success': True,
            'message': 'Orders retrieved successfully',
            'data': serializer.data
        })
    
    @action(detail=True, methods=['patch'], url_path='status')
    def update_status(self, request, pk=None):
        """Update order status (Store Admin)."""
        order = self.get_object()
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        new_status = serializer.validated_data['status']
        current_status = order.status
        
        # Validate status transition
        valid_transitions = {
            OrderStatus.PENDING: [OrderStatus.PREPARING, OrderStatus.CANCELLED],
            OrderStatus.PREPARING: [OrderStatus.READY, OrderStatus.CANCELLED],
            OrderStatus.READY: [OrderStatus.COMPLETED, OrderStatus.CANCELLED],
            OrderStatus.COMPLETED: [],
            OrderStatus.CANCELLED: [],
        }
        
        if new_status not in valid_transitions.get(current_status, []):
            return Response({
                'success': False,
                'message': f'Cannot transition from {current_status} to {new_status}'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        # Update status
        order.status = new_status
        order.save()
        
        # Emit WebSocket event to customer
        self._emit_status_update(order)
        
        serializer = OrderSerializer(order)
        return Response({
            'success': True,
            'message': 'Order status updated successfully',
            'data': serializer.data
        })
    
    def _emit_new_order(self, order, outlet_id):
        """Emit new order event to kitchen WebSocket."""
        channel_layer = get_channel_layer()
        if channel_layer:
            async_to_sync(channel_layer.group_send)(
                f'outlet_{outlet_id}',
                {
                    'type': 'new_order',
                    'order': {
                        'id': str(order.id),
                        'outlet_id': str(order.outlet_id),
                        'order_type': order.order_type,
                        'table_number': order.table_number,
                        'total_amount': str(order.total_amount),
                        'items': [
                            {
                                'product_name': item.product.name,
                                'quantity': item.quantity,
                                'customizations': item.customizations
                            }
                            for item in order.order_items.all()
                        ],
                        'created_at': order.created_at.isoformat()
                    }
                }
            )
    
    def _emit_status_update(self, order):
        """Emit status update event to customer WebSocket."""
        channel_layer = get_channel_layer()
        if channel_layer:
            async_to_sync(channel_layer.group_send)(
                f'order_{order.id}',
                {
                    'type': 'status_update',
                    'order_id': str(order.id),
                    'status': order.status,
                    'updated_at': order.updated_at.isoformat()
                }
            )






