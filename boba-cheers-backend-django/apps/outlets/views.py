"""
Outlet views.
"""
from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import Outlet
from .serializers import OutletSerializer, OutletCreateSerializer


class OutletViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing outlets.
    - List/Retrieve: Public
    - Create/Update/Delete: Super Admin only
    """
    queryset = Outlet.objects.all()
    serializer_class = OutletSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.action == 'create':
            return OutletCreateSerializer
        return OutletSerializer
    
    def get_permissions(self):
        """Public access for list/retrieve, super admin for write operations."""
        if self.action in ['list', 'retrieve']:
            return [permissions.AllowAny()]
        return [permissions.IsAdminUser()]
    
    def get_queryset(self):
        """Filter by is_active unless includeInactive is True."""
        queryset = Outlet.objects.all()
        include_inactive = self.request.query_params.get('includeInactive', 'false')
        
        if include_inactive.lower() != 'true':
            queryset = queryset.filter(is_active=True)
        
        return queryset.order_by('name')
    
    def list(self, request, *args, **kwargs):
        """List all outlets."""
        queryset = self.get_queryset()
        serializer = self.get_serializer(queryset, many=True)
        return Response({
            'success': True,
            'message': 'Outlets retrieved successfully',
            'data': serializer.data
        })
    
    def retrieve(self, request, *args, **kwargs):
        """Get outlet by ID."""
        instance = self.get_object()
        serializer = self.get_serializer(instance)
        return Response({
            'success': True,
            'message': 'Outlet retrieved successfully',
            'data': serializer.data
        })
    
    def create(self, request, *args, **kwargs):
        """Create new outlet (Super Admin only)."""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        outlet = serializer.save()
        
        return Response({
            'success': True,
            'message': 'Outlet created successfully',
            'data': OutletSerializer(outlet).data
        }, status=status.HTTP_201_CREATED)
    
    def update(self, request, *args, **kwargs):
        """Update outlet (Super Admin only)."""
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        outlet = serializer.save()
        
        return Response({
            'success': True,
            'message': 'Outlet updated successfully',
            'data': OutletSerializer(outlet).data
        })
    
    def destroy(self, request, *args, **kwargs):
        """Soft delete outlet (Super Admin only)."""
        instance = self.get_object()
        instance.is_active = False
        instance.save()
        
        return Response({
            'success': True,
            'message': 'Outlet deleted successfully'
        }, status=status.HTTP_200_OK)






