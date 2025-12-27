"""
Outlet serializers.
"""
from rest_framework import serializers
from .models import Outlet


class OutletSerializer(serializers.ModelSerializer):
    """Serializer for Outlet model."""
    
    class Meta:
        model = Outlet
        fields = ('id', 'name', 'address', 'is_active', 'created_at', 'updated_at')
        read_only_fields = ('id', 'created_at', 'updated_at')


class OutletCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating outlets."""
    
    class Meta:
        model = Outlet
        fields = ('name', 'address')






