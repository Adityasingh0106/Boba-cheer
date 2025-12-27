"""
Django Admin configuration for Outlets app.
"""
from django.contrib import admin
from .models import Outlet


@admin.register(Outlet)
class OutletAdmin(admin.ModelAdmin):
    """Admin interface for Outlet model."""
    list_display = ('name', 'address', 'is_active', 'created_at')
    list_filter = ('is_active', 'created_at')
    search_fields = ('name', 'address')
    ordering = ('name',)
    readonly_fields = ('id', 'created_at', 'updated_at')






