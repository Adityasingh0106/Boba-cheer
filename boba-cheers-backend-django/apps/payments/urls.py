"""
Payment URLs.
"""
from django.urls import path
from .views import create_payment_order, mock_payment_success

app_name = 'payments'

urlpatterns = [
    path('create-order/', create_payment_order, name='create-payment-order'),
    path('mock-success/', mock_payment_success, name='mock-payment-success'),
]






