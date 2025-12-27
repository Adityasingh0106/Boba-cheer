"""
Middleware to check if user is blocked.
"""
from django.http import JsonResponse
from rest_framework import status


class BlockCheckMiddleware:
    """Check if authenticated user is blocked."""
    
    def __init__(self, get_response):
        self.get_response = get_response
    
    def __call__(self, request):
        # Only check for authenticated users
        if request.user.is_authenticated and hasattr(request.user, 'is_blocked'):
            if request.user.is_blocked:
                return JsonResponse({
                    'success': False,
                    'message': 'Access denied. Please contact support.'
                }, status=status.HTTP_403_FORBIDDEN)
        
        response = self.get_response(request)
        return response






