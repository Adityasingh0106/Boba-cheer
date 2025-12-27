"""
Product models for global menu.
"""
from django.db import models
from django.core.validators import MinValueValidator
from decimal import Decimal
import uuid


class ProductCategory(models.TextChoices):
    """Product categories."""
    MOCKTAILS = 'MOCKTAILS', 'Mocktails'
    MILKSHAKES = 'MILKSHAKES', 'Milkshakes'
    REFRESHERS = 'REFRESHERS', 'Refreshers'
    SNACKS = 'SNACKS', 'Snacks'
    WAFFLES = 'WAFFLES', 'Waffles'
    OTHER = 'OTHER', 'Other'


class Product(models.Model):
    """Global menu product."""
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=255)
    category = models.CharField(max_length=20, choices=ProductCategory.choices)
    base_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[MinValueValidator(Decimal('0.01'))]
    )
    image_url = models.URLField(max_length=500, null=True, blank=True)
    description = models.TextField(null=True, blank=True)
    global_active = models.BooleanField(default=True, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'products'
        verbose_name = 'Product'
        verbose_name_plural = 'Products'
        indexes = [
            models.Index(fields=['category']),
            models.Index(fields=['global_active']),
        ]
        ordering = ['category', 'name']
    
    def __str__(self):
        return f'{self.name} ({self.get_category_display()})'


class OutletProductAvailability(models.Model):
    """Local stock management per outlet."""
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    outlet = models.ForeignKey('outlets.Outlet', on_delete=models.CASCADE, related_name='product_availability')
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='outlet_availability')
    is_out_of_stock = models.BooleanField(default=False, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'outlet_product_availability'
        verbose_name = 'Outlet Product Availability'
        verbose_name_plural = 'Outlet Product Availabilities'
        unique_together = [['outlet', 'product']]
        indexes = [
            models.Index(fields=['outlet', 'is_out_of_stock']),
            models.Index(fields=['product']),
        ]
    
    def __str__(self):
        status = 'Out of Stock' if self.is_out_of_stock else 'Available'
        return f'{self.product.name} at {self.outlet.name} - {status}'






