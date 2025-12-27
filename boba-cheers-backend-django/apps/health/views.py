"""
Health check view.
"""
from django.http import JsonResponse
from django.utils import timezone


def health_check(request):
    """Return server health status."""
    return JsonResponse({
        'success': True,
        'message': 'Server is healthy',
        'timestamp': timezone.now().isoformat(),
    })






