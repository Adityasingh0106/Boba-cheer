"""
Django Admin configuration for Orders app.
"""
from django.contrib import admin
from .models import Order, OrderItem


class OrderItemInline(admin.TabularInline):
    """Inline admin for OrderItems."""
    model = OrderItem
    extra = 0
    readonly_fields = ('id', 'item_price', 'created_at')


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    """Admin interface for Order model."""
    list_display = ('id', 'user', 'outlet', 'order_type', 'status', 'total_amount', 'created_at')
    list_filter = ('status', 'order_type', 'outlet', 'created_at')
    search_fields = ('id', 'user__phone_number', 'table_number')
    ordering = ('-created_at',)
    readonly_fields = ('id', 'created_at', 'updated_at')
    inlines = [OrderItemInline]
    
    fieldsets = (
        ('Order Information', {
            'fields': ('id', 'user', 'outlet', 'order_type', 'table_number', 'status')
        }),
        ('Financial', {
            'fields': ('total_amount',)
        }),
        ('Dates', {
            'fields': ('created_at', 'updated_at')
        }),
    )


@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
    """Admin interface for OrderItem model."""
    list_display = ('order', 'product', 'quantity', 'item_price', 'created_at')
    list_filter = ('created_at',)
    search_fields = ('order__id', 'product__name')
    ordering = ('-created_at',)
    readonly_fields = ('id', 'created_at')






