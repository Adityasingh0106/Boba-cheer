"""
Django Admin configuration for Products app.
"""
from django.contrib import admin
from .models import Product, OutletProductAvailability


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    """Admin interface for Product model."""
    list_display = ('name', 'category', 'base_price', 'global_active', 'created_at')
    list_filter = ('category', 'global_active', 'created_at')
    search_fields = ('name', 'description')
    ordering = ('category', 'name')
    readonly_fields = ('id', 'created_at', 'updated_at')


@admin.register(OutletProductAvailability)
class OutletProductAvailabilityAdmin(admin.ModelAdmin):
    """Admin interface for OutletProductAvailability model."""
    list_display = ('product', 'outlet', 'is_out_of_stock', 'updated_at')
    list_filter = ('is_out_of_stock', 'outlet', 'updated_at')
    search_fields = ('product__name', 'outlet__name')
    ordering = ('-updated_at',)
    readonly_fields = ('id', 'created_at', 'updated_at')






