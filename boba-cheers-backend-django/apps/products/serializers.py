"""
Product serializers.
"""
from rest_framework import serializers
from .models import Product, OutletProductAvailability


class ProductSerializer(serializers.ModelSerializer):
    """Serializer for Product model."""
    category_display = serializers.CharField(source='get_category_display', read_only=True)
    
    class Meta:
        model = Product
        fields = (
            'id', 'name', 'category', 'category_display',
            'base_price', 'image_url', 'description',
            'global_active', 'created_at', 'updated_at'
        )
        read_only_fields = ('id', 'created_at', 'updated_at')


class ProductCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating products."""
    
    class Meta:
        model = Product
        fields = ('name', 'category', 'base_price', 'description', 'image_url')


class OutletProductAvailabilitySerializer(serializers.ModelSerializer):
    """Serializer for outlet product availability."""
    product_name = serializers.CharField(source='product.name', read_only=True)
    outlet_name = serializers.CharField(source='outlet.name', read_only=True)
    
    class Meta:
        model = OutletProductAvailability
        fields = ('id', 'outlet', 'outlet_name', 'product', 'product_name', 'is_out_of_stock', 'created_at', 'updated_at')
        read_only_fields = ('id', 'created_at', 'updated_at')






