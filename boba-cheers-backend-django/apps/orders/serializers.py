"""
Order serializers.
"""
from rest_framework import serializers
from .models import Order, OrderItem, OrderType, OrderStatus
from apps.products.serializers import ProductSerializer


class OrderItemSerializer(serializers.ModelSerializer):
    """Serializer for OrderItem."""
    product = ProductSerializer(read_only=True)
    product_id = serializers.UUIDField(write_only=True)
    
    class Meta:
        model = OrderItem
        fields = ('id', 'product', 'product_id', 'quantity', 'customizations', 'item_price', 'created_at')
        read_only_fields = ('id', 'item_price', 'created_at')


class OrderSerializer(serializers.ModelSerializer):
    """Serializer for Order model."""
    order_items = OrderItemSerializer(many=True, read_only=True)
    outlet_name = serializers.CharField(source='outlet.name', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    order_type_display = serializers.CharField(source='get_order_type_display', read_only=True)
    
    class Meta:
        model = Order
        fields = (
            'id', 'user', 'outlet', 'outlet_name', 'order_type', 'order_type_display',
            'table_number', 'status', 'status_display', 'total_amount',
            'order_items', 'created_at', 'updated_at'
        )
        read_only_fields = ('id', 'user', 'status', 'total_amount', 'created_at', 'updated_at')


class OrderItemCreateSerializer(serializers.Serializer):
    """Serializer for creating order items."""
    product_id = serializers.UUIDField()
    quantity = serializers.IntegerField(min_value=1)
    customizations = serializers.JSONField(default=dict, required=False)


class OrderCreateSerializer(serializers.Serializer):
    """Serializer for creating orders."""
    outlet_id = serializers.UUIDField()
    order_type = serializers.ChoiceField(choices=OrderType.choices)
    table_number = serializers.CharField(required=False, allow_blank=True, allow_null=True)
    items = OrderItemCreateSerializer(many=True, min_length=1)
    
    def validate(self, attrs):
        """Validate that table_number is provided for DINE_IN orders."""
        if attrs['order_type'] == 'DINE_IN' and not attrs.get('table_number'):
            raise serializers.ValidationError({
                'table_number': 'Table number is required for dine-in orders'
            })
        return attrs


class OrderStatusUpdateSerializer(serializers.Serializer):
    """Serializer for updating order status."""
    status = serializers.ChoiceField(choices=OrderStatus.choices)

