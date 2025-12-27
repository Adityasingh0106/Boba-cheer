"""
Admin views for super admin operations.
"""
from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.response import Response
from django.db.models import Count
from .models import StoreAdmin
from .serializers import (
    StoreAdminSerializer,
    StoreAdminCreateSerializer,
    StoreAdminLoginSerializer,
    UserListSerializer,
    UserBlockSerializer
)
from apps.users.models import User
from apps.outlets.models import Outlet
from rest_framework_simplejwt.tokens import RefreshToken


class StoreAdminViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing store admins (Super Admin only).
    """
    queryset = StoreAdmin.objects.select_related('outlet').all()
    serializer_class = StoreAdminSerializer
    permission_classes = [permissions.IsAdminUser]
    
    def get_serializer_class(self):
        if self.action == 'create':
            return StoreAdminCreateSerializer
        return StoreAdminSerializer
    
    def list(self, request, *args, **kwargs):
        """List all store admins."""
        queryset = self.get_queryset()
        serializer = self.get_serializer(queryset, many=True)
        return Response({
            'success': True,
            'message': 'Store admins retrieved successfully',
            'data': serializer.data
        })
    
    def create(self, request, *args, **kwargs):
        """Create new store admin."""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        admin = serializer.save()
        
        return Response({
            'success': True,
            'message': 'Store admin created successfully',
            'data': StoreAdminSerializer(admin).data
        }, status=status.HTTP_201_CREATED)
    
    def update(self, request, *args, **kwargs):
        """Update store admin."""
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        admin = serializer.save()
        
        return Response({
            'success': True,
            'message': 'Store admin updated successfully',
            'data': StoreAdminSerializer(admin).data
        })
    
    def destroy(self, request, *args, **kwargs):
        """Deactivate store admin."""
        instance = self.get_object()
        instance.is_active = False
        instance.save()
        
        return Response({
            'success': True,
            'message': 'Store admin deactivated successfully'
        }, status=status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def store_admin_login(request):
    """Store admin login."""
    serializer = StoreAdminLoginSerializer(data=request.data)
    if not serializer.is_valid():
        return Response({
            'success': False,
            'message': 'Validation error',
            'error': serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)
    
    username = serializer.validated_data['username']
    password = serializer.validated_data['password']
    
    try:
        admin = StoreAdmin.objects.get(username=username)
    except StoreAdmin.DoesNotExist:
        return Response({
            'success': False,
            'message': 'Invalid credentials'
        }, status=status.HTTP_401_UNAUTHORIZED)
    
    if not admin.check_password(password):
        return Response({
            'success': False,
            'message': 'Invalid credentials'
        }, status=status.HTTP_401_UNAUTHORIZED)
    
    if not admin.is_active:
        return Response({
            'success': False,
            'message': 'Access denied'
        }, status=status.HTTP_403_FORBIDDEN)
    
    # Generate tokens (using User model for JWT)
    # Note: You may need to create a custom JWT token generator for StoreAdmin
    refresh = RefreshToken()
    refresh['user_id'] = str(admin.id)
    refresh['role'] = 'store_admin'
    refresh['outlet_id'] = str(admin.outlet_id)
    
    return Response({
        'success': True,
        'message': 'Authentication successful',
        'data': {
            'admin': StoreAdminSerializer(admin).data,
            'access_token': str(refresh.access_token),
            'refresh_token': str(refresh),
        }
    }, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([permissions.IsAdminUser])
def user_list(request):
    """List all users with pagination."""
    from rest_framework.pagination import PageNumberPagination
    
    class UserPagination(PageNumberPagination):
        page_size = 20
        page_size_query_param = 'limit'
        page_query_param = 'page'
    
    queryset = User.objects.annotate(
        order_count=Count('orders')
    ).order_by('-date_joined')
    
    # Search by phone number
    search = request.query_params.get('search')
    if search:
        queryset = queryset.filter(phone_number__icontains=search)
    
    paginator = UserPagination()
    page = paginator.paginate_queryset(queryset, request)
    
    serializer = UserListSerializer(page, many=True)
    return paginator.get_paginated_response(serializer.data)


@api_view(['PATCH'])
@permission_classes([permissions.IsAdminUser])
def toggle_user_block(request, user_id):
    """Block or unblock a user."""
    try:
        user = User.objects.get(id=user_id)
    except User.DoesNotExist:
        return Response({
            'success': False,
            'message': 'User not found'
        }, status=status.HTTP_404_NOT_FOUND)
    
    serializer = UserBlockSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    user.is_blocked = serializer.validated_data['is_blocked']
    user.save()
    
    return Response({
        'success': True,
        'message': f'User {"blocked" if user.is_blocked else "unblocked"} successfully',
        'data': UserListSerializer(user).data
    })






