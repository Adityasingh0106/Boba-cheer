"""
Order models for customer orders.
"""
from django.db import models
from django.core.validators import MinValueValidator
from decimal import Decimal
import uuid
import json


class OrderType(models.TextChoices):
    """Order type choices."""
    DINE_IN = 'DINE_IN', 'Dine In'
    TAKEAWAY = 'TAKEAWAY', 'Takeaway'


class OrderStatus(models.TextChoices):
    """Order status choices."""
    PENDING = 'PENDING', 'Pending'
    PREPARING = 'PREPARING', 'Preparing'
    READY = 'READY', 'Ready'
    COMPLETED = 'COMPLETED', 'Completed'
    CANCELLED = 'CANCELLED', 'Cancelled'


class Order(models.Model):
    """Customer order."""
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey('users.User', on_delete=models.CASCADE, related_name='orders')
    outlet = models.ForeignKey('outlets.Outlet', on_delete=models.CASCADE, related_name='orders')
    order_type = models.CharField(max_length=10, choices=OrderType.choices)
    table_number = models.CharField(max_length=50, null=True, blank=True)  # Only for DINE_IN
    status = models.CharField(
        max_length=20,
        choices=OrderStatus.choices,
        default=OrderStatus.PENDING,
        db_index=True
    )
    total_amount = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(Decimal('0.01'))]
    )
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'orders'
        verbose_name = 'Order'
        verbose_name_plural = 'Orders'
        indexes = [
            models.Index(fields=['user']),
            models.Index(fields=['outlet', 'status']),
            models.Index(fields=['created_at']),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f'Order {self.id} - {self.get_status_display()}'


class OrderItem(models.Model):
    """Individual items in an order."""
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='order_items')
    product = models.ForeignKey('products.Product', on_delete=models.CASCADE, related_name='order_items')
    quantity = models.PositiveIntegerField(validators=[MinValueValidator(1)])
    customizations = models.JSONField(default=dict, blank=True)  # JSONB equivalent
    item_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(Decimal('0.01'))]
    )  # Snapshot price at order time
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'order_items'
        verbose_name = 'Order Item'
        verbose_name_plural = 'Order Items'
        indexes = [
            models.Index(fields=['order']),
            models.Index(fields=['product']),
        ]
    
    def __str__(self):
        return f'{self.quantity}x {self.product.name} in Order {self.order.id}'






