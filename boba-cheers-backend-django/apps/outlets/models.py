"""
Outlet models for store locations.
"""
from django.db import models
import uuid


class Outlet(models.Model):
    """Physical store location."""
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=255)
    address = models.TextField()
    is_active = models.BooleanField(default=True, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'outlets'
        verbose_name = 'Outlet'
        verbose_name_plural = 'Outlets'
        ordering = ['name']
    
    def __str__(self):
        return self.name






