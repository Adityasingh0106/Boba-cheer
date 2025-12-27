"""
Payment views.
"""
from rest_framework import status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from apps.orders.models import Order


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def create_payment_order(request):
    """Create payment order (mock Razorpay)."""
    order_id = request.data.get('orderId')
    amount = request.data.get('amount')
    
    if not order_id or not amount:
        return Response({
            'success': False,
            'message': 'orderId and amount are required'
        }, status=status.HTTP_400_BAD_REQUEST)
    
    # Verify order exists
    try:
        order = Order.objects.get(id=order_id, user=request.user)
    except Order.DoesNotExist:
        return Response({
            'success': False,
            'message': 'Order not found'
        }, status=status.HTTP_404_NOT_FOUND)
    
    # Mock Razorpay order creation
    import time
    razorpay_order_id = f'mock_order_{int(time.time())}'
    
    return Response({
        'success': True,
        'message': 'Payment order created (MOCK)',
        'data': {
            'razorpayOrderId': razorpay_order_id,
            'amount': amount,
            'currency': 'INR',
            'orderId': str(order_id),
        }
    }, status=status.HTTP_201_CREATED)


@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def mock_payment_success(request):
    """Mock payment success webhook."""
    order_id = request.data.get('orderId')
    
    if not order_id:
        return Response({
            'success': False,
            'message': 'Order ID is required'
        }, status=status.HTTP_400_BAD_REQUEST)
    
    # In real implementation:
    # 1. Verify payment signature
    # 2. Update order status
    # 3. Emit WebSocket event to kitchen
    # 4. Send SMS/WhatsApp notification
    
    import time
    payment_id = f'mock_payment_{int(time.time())}'
    
    return Response({
        'success': True,
        'message': 'Payment processed successfully (MOCK)',
        'data': {
            'orderId': order_id,
            'paymentId': payment_id,
            'amount': 100,  # Mock amount
            'status': 'success',
        }
    }, status=status.HTTP_200_OK)






