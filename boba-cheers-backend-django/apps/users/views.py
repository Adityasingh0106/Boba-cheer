"""
User authentication views.
"""
from rest_framework import status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from .models import User
from .serializers import (
    UserRegistrationSerializer,
    UserLoginSerializer,
    UserProfileSerializer,
    UserResponseSerializer
)


@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def register(request):
    """Register a new user."""
    serializer = UserRegistrationSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        
        # Generate tokens
        refresh = RefreshToken.for_user(user)
        
        return Response({
            'success': True,
            'message': 'User registered successfully',
            'data': {
                'user': UserProfileSerializer(user).data,
                'access_token': str(refresh.access_token),
                'refresh_token': str(refresh),
            }
        }, status=status.HTTP_201_CREATED)
    
    return Response({
        'success': False,
        'message': 'Validation error',
        'error': serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def login(request):
    """User login."""
    serializer = UserLoginSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.validated_data['user']
        
        # Generate tokens
        refresh = RefreshToken.for_user(user)
        
        return Response({
            'success': True,
            'message': 'Authentication successful',
            'data': {
                'user': UserProfileSerializer(user).data,
                'access_token': str(refresh.access_token),
                'refresh_token': str(refresh),
            }
        }, status=status.HTTP_200_OK)
    
    # Provide more detailed error message
    error_message = 'Invalid credentials'
    if serializer.errors:
        # Get the first error message
        if 'non_field_errors' in serializer.errors:
            error_message = serializer.errors['non_field_errors'][0]
        elif 'phone_number' in serializer.errors:
            error_message = f"Phone number: {serializer.errors['phone_number'][0]}"
        elif 'password' in serializer.errors:
            error_message = f"Password: {serializer.errors['password'][0]}"
        else:
            # Get first error from any field
            first_key = list(serializer.errors.keys())[0]
            error_message = f"{first_key}: {serializer.errors[first_key][0]}"
    
    return Response({
        'success': False,
        'message': error_message,
        'error': serializer.errors
    }, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def profile(request):
    """Get current user profile."""
    serializer = UserProfileSerializer(request.user)
    return Response({
        'success': True,
        'message': 'Profile retrieved successfully',
        'data': serializer.data
    }, status=status.HTTP_200_OK)






