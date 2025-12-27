"""
Admin serializers.
"""
from rest_framework import serializers
from .models import StoreAdmin
from apps.outlets.serializers import OutletSerializer
from apps.users.serializers import UserProfileSerializer


class StoreAdminSerializer(serializers.ModelSerializer):
    """Serializer for StoreAdmin."""
    outlet = OutletSerializer(read_only=True)
    outlet_id = serializers.UUIDField(write_only=True)
    
    class Meta:
        model = StoreAdmin
        fields = ('id', 'username', 'outlet', 'outlet_id', 'is_active', 'created_at', 'updated_at')
        read_only_fields = ('id', 'created_at', 'updated_at')
        extra_kwargs = {
            'password': {'write_only': True}
        }


class StoreAdminCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating store admins."""
    password = serializers.CharField(write_only=True, min_length=6)
    
    class Meta:
        model = StoreAdmin
        fields = ('username', 'password', 'outlet_id')
    
    def create(self, validated_data):
        password = validated_data.pop('password')
        outlet_id = validated_data.pop('outlet_id')
        
        from apps.outlets.models import Outlet
        outlet = Outlet.objects.get(id=outlet_id)
        
        admin = StoreAdmin.objects.create_admin(
            username=validated_data['username'],
            password=password,
            outlet_id=outlet_id
        )
        return admin


class StoreAdminLoginSerializer(serializers.Serializer):
    """Serializer for store admin login."""
    username = serializers.CharField(required=True)
    password = serializers.CharField(required=True, write_only=True)


class UserListSerializer(serializers.Serializer):
    """Serializer for user list in admin."""
    id = serializers.UUIDField()
    phone_number = serializers.CharField()
    is_blocked = serializers.BooleanField()
    date_joined = serializers.DateTimeField()
    order_count = serializers.IntegerField()


class UserBlockSerializer(serializers.Serializer):
    """Serializer for blocking/unblocking users."""
    is_blocked = serializers.BooleanField()






