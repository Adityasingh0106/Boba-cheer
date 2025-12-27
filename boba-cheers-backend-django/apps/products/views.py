"""
Product views.
"""
from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Q, Prefetch
from .models import Product, OutletProductAvailability
from .serializers import (
    ProductSerializer,
    ProductCreateSerializer,
    OutletProductAvailabilitySerializer
)


class ProductViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing products.
    - List/Retrieve: Public (filtered by outlet availability)
    - Create/Update/Delete: Super Admin only
    - Toggle Stock: Store Admin only
    """
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.action == 'create':
            return ProductCreateSerializer
        return ProductSerializer
    
    def get_permissions(self):
        """Public access for list/retrieve, admin for write operations."""
        if self.action in ['list', 'retrieve']:
            return [permissions.AllowAny()]
        elif self.action == 'toggle_stock':
            return [permissions.IsAuthenticated()]  # Store admin check in view
        return [permissions.IsAdminUser()]
    
    def get_queryset(self):
        """Get products, optionally filtered by outlet and category."""
        queryset = Product.objects.filter(global_active=True)
        
        # Filter by category if provided
        category = self.request.query_params.get('category')
        if category:
            queryset = queryset.filter(category=category)
        
        # Filter by outlet availability
        outlet_id = self.request.query_params.get('outletId')
        if outlet_id:
            # Get products that are NOT locally out of stock
            unavailable_products = OutletProductAvailability.objects.filter(
                outlet_id=outlet_id,
                is_out_of_stock=True
            ).values_list('product_id', flat=True)
            
            queryset = queryset.exclude(id__in=unavailable_products)
        
        return queryset.select_related().order_by('category', 'name')
    
    def list(self, request, *args, **kwargs):
        """List products (filtered by outlet if provided)."""
        queryset = self.get_queryset()
        serializer = self.get_serializer(queryset, many=True)
        return Response({
            'success': True,
            'message': 'Products retrieved successfully',
            'data': serializer.data
        })
    
    def retrieve(self, request, *args, **kwargs):
        """Get product by ID."""
        instance = self.get_object()
        serializer = self.get_serializer(instance)
        return Response({
            'success': True,
            'message': 'Product retrieved successfully',
            'data': serializer.data
        })
    
    def create(self, request, *args, **kwargs):
        """Create new product (Super Admin only)."""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        product = serializer.save()
        
        return Response({
            'success': True,
            'message': 'Product created successfully',
            'data': ProductSerializer(product).data
        }, status=status.HTTP_201_CREATED)
    
    def update(self, request, *args, **kwargs):
        """Update product (Super Admin only)."""
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        product = serializer.save()
        
        return Response({
            'success': True,
            'message': 'Product updated successfully',
            'data': ProductSerializer(product).data
        })
    
    def destroy(self, request, *args, **kwargs):
        """Soft delete product (Super Admin only)."""
        instance = self.get_object()
        instance.global_active = False
        instance.save()
        
        return Response({
            'success': True,
            'message': 'Product deleted successfully'
        }, status=status.HTTP_200_OK)
    
    @action(detail=True, methods=['patch'], url_path='stock')
    def toggle_stock(self, request, pk=None):
        """Toggle product stock availability for specific outlet (Store Admin)."""
        product = self.get_object()
        outlet_id = request.data.get('outletId')
        is_out_of_stock = request.data.get('isOutOfStock', False)
        
        if not outlet_id:
            return Response({
                'success': False,
                'message': 'outletId is required'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        # Check if outlet exists
        from apps.outlets.models import Outlet
        try:
            outlet = Outlet.objects.get(id=outlet_id, is_active=True)
        except Outlet.DoesNotExist:
            return Response({
                'success': False,
                'message': 'Outlet not found'
            }, status=status.HTTP_404_NOT_FOUND)
        
        # TODO: Verify user is store admin for this outlet
        # For now, allow any authenticated user
        
        # Create or update availability
        availability, created = OutletProductAvailability.objects.update_or_create(
            outlet=outlet,
            product=product,
            defaults={'is_out_of_stock': is_out_of_stock}
        )
        
        return Response({
            'success': True,
            'message': f'Product {"marked as out of stock" if is_out_of_stock else "marked as available"}',
            'data': OutletProductAvailabilitySerializer(availability).data
        })






