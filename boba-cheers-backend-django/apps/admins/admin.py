"""
Django Admin configuration for Admins app.
"""
from django.contrib import admin
from .models import StoreAdmin


@admin.register(StoreAdmin)
class StoreAdminAdmin(admin.ModelAdmin):
    """Admin interface for StoreAdmin model."""
    list_display = ('username', 'outlet', 'is_active', 'created_at')
    list_filter = ('is_active', 'outlet', 'created_at')
    search_fields = ('username', 'outlet__name')
    ordering = ('-created_at',)
    readonly_fields = ('id', 'created_at', 'updated_at')
    
    fieldsets = (
        ('Credentials', {
            'fields': ('username', 'password')
        }),
        ('Outlet Assignment', {
            'fields': ('outlet',)
        }),
        ('Status', {
            'fields': ('is_active',)
        }),
        ('Dates', {
            'fields': ('created_at', 'updated_at')
        }),
    )






