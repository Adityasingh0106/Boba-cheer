"""
User serializers for authentication.
"""
from rest_framework import serializers
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from .models import User


class UserRegistrationSerializer(serializers.ModelSerializer):
    """Serializer for user registration."""
    password = serializers.CharField(write_only=True, required=False, min_length=6)
    
    class Meta:
        model = User
        fields = ('id', 'phone_number', 'password')
        extra_kwargs = {
            'phone_number': {'required': True},
        }
    
    def create(self, validated_data):
        password = validated_data.pop('password', None)
        user = User.objects.create_user(
            phone_number=validated_data['phone_number'],
            password=password
        )
        return user


class UserLoginSerializer(serializers.Serializer):
    """Serializer for user login."""
    phone_number = serializers.CharField(required=True)
    password = serializers.CharField(required=True, write_only=True)
    
    def validate(self, attrs):
        phone_number = attrs.get('phone_number')
        password = attrs.get('password')
        
        if phone_number and password:
            # Normalize phone number (remove spaces, ensure consistent format)
            phone_number = phone_number.strip().replace(' ', '').replace('-', '').replace('(', '').replace(')', '')
            
            # Try with and without + prefix
            user = None
            if phone_number.startswith('+'):
                user = authenticate(phone_number=phone_number, password=password)
            else:
                # Try with + prefix
                user = authenticate(phone_number=f'+{phone_number}', password=password)
                if not user:
                    # Try without + prefix
                    user = authenticate(phone_number=phone_number, password=password)
            
            if not user:
                # Check if user exists but password is wrong
                from .models import User
                try:
                    if phone_number.startswith('+'):
                        existing_user = User.objects.get(phone_number=phone_number)
                    else:
                        try:
                            existing_user = User.objects.get(phone_number=f'+{phone_number}')
                        except User.DoesNotExist:
                            existing_user = User.objects.get(phone_number=phone_number)
                    
                    raise serializers.ValidationError({
                        'non_field_errors': ['Invalid password. Phone number exists but password is incorrect.']
                    })
                except User.DoesNotExist:
                    raise serializers.ValidationError({
                        'non_field_errors': [f'No account found with phone number: {phone_number}']
                    })
            
            if user.is_blocked:
                raise serializers.ValidationError({
                    'non_field_errors': ['Your account has been blocked. Please contact support.']
                })
            
            if not user.is_active:
                raise serializers.ValidationError({
                    'non_field_errors': ['Account is inactive. Please contact support.']
                })
            
            attrs['user'] = user
            return attrs
        else:
            raise serializers.ValidationError({
                'non_field_errors': ['Must include "phone_number" and "password".']
            })


class UserProfileSerializer(serializers.ModelSerializer):
    """Serializer for user profile."""
    class Meta:
        model = User
        fields = ('id', 'phone_number', 'is_blocked', 'date_joined')
        read_only_fields = ('id', 'date_joined')


class UserResponseSerializer(serializers.Serializer):
    """Response serializer with tokens."""
    user = UserProfileSerializer()
    access_token = serializers.CharField()
    refresh_token = serializers.CharField()






