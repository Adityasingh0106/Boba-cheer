"""
Custom JWT authentication for StoreAdmin.
"""
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework_simplejwt.exceptions import InvalidToken, AuthenticationFailed
from django.contrib.auth.models import AnonymousUser
from .models import StoreAdmin


class StoreAdminJWTAuthentication(JWTAuthentication):
    """
    Custom JWT authentication that supports both User and StoreAdmin.
    """
    
    def get_user(self, validated_token):
        """
        Get user from token. Supports both User and StoreAdmin.
        """
        try:
            user_id = validated_token.get('user_id')
            role = validated_token.get('role', 'user')
            
            if role == 'store_admin':
                # Get StoreAdmin
                try:
                    admin = StoreAdmin.objects.get(id=user_id, is_active=True)
                    # Create a wrapper object that Django can use
                    admin._is_authenticated = True
                    admin._is_store_admin = True
                    return admin
                except StoreAdmin.DoesNotExist:
                    raise AuthenticationFailed('Store admin not found or inactive')
            else:
                # Use default User authentication
                return super().get_user(validated_token)
        except Exception as e:
            raise InvalidToken(f'Invalid token: {str(e)}')

