"""
Store Admin models for kitchen staff.
"""
from django.db import models
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager
import uuid


class StoreAdminManager(BaseUserManager):
    """Manager for StoreAdmin."""
    
    def create_admin(self, username, password, outlet_id, **extra_fields):
        """Create and save a store admin."""
        if not username:
            raise ValueError('The username must be set')
        
        admin = self.model(username=username, outlet_id=outlet_id, **extra_fields)
        admin.set_password(password)
        admin.save(using=self._db)
        return admin


class StoreAdmin(AbstractBaseUser):
    """Store admin (kitchen staff) at a specific outlet."""
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    username = models.CharField(max_length=150, unique=True, db_index=True)
    password = models.CharField(max_length=128)
    outlet = models.ForeignKey('outlets.Outlet', on_delete=models.CASCADE, related_name='store_admins')
    is_active = models.BooleanField(default=True, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    objects = StoreAdminManager()
    
    USERNAME_FIELD = 'username'
    REQUIRED_FIELDS = ['outlet']
    
    class Meta:
        db_table = 'store_admins'
        verbose_name = 'Store Admin'
        verbose_name_plural = 'Store Admins'
        indexes = [
            models.Index(fields=['username']),
            models.Index(fields=['outlet', 'is_active']),
        ]
    
    def __str__(self):
        return f'{self.username} ({self.outlet.name})'
    
    def has_perm(self, perm, obj=None):
        return True
    
    def has_module_perms(self, app_label):
        return True
    
    @property
    def is_staff(self):
        return False
    
    @property
    def is_superuser(self):
        return False






