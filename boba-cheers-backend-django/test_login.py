"""
Quick test script to check user login.
Run this to verify authentication is working.
"""
import os
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'boba_cheers.settings')
django.setup()

from apps.users.models import User
from django.contrib.auth import authenticate

# Check if test user exists
test_phone = '+1234567890'
test_password = 'password123'

print("=" * 60)
print("Testing User Authentication")
print("=" * 60)

# Check if user exists
try:
    user = User.objects.get(phone_number=test_phone)
    print(f"[OK] User found: {user.phone_number}")
    print(f"   - ID: {user.id}")
    print(f"   - Is Active: {user.is_active}")
    print(f"   - Is Blocked: {user.is_blocked}")
    print(f"   - Has Password: {bool(user.password)}")
    
    # Test password
    if user.check_password(test_password):
        print(f"[OK] Password is correct")
    else:
        print(f"[ERROR] Password is INCORRECT")
        print(f"   Resetting password...")
        user.set_password(test_password)
        user.save()
        print(f"   [OK] Password reset to: {test_password}")
    
    # Test authentication
    authenticated_user = authenticate(phone_number=test_phone, password=test_password)
    if authenticated_user:
        print(f"[OK] Authentication SUCCESSFUL")
    else:
        print(f"[ERROR] Authentication FAILED")
        
except User.DoesNotExist:
    print(f"[ERROR] User NOT FOUND: {test_phone}")
    print(f"   Creating test user...")
    user = User.objects.create_user(
        phone_number=test_phone,
        password=test_password
    )
    print(f"   [OK] User created: {user.phone_number}")
    print(f"   [OK] Password set to: {test_password}")

print("=" * 60)
print("\nTest Credentials:")
print(f"   Phone: {test_phone}")
print(f"   Password: {test_password}")
print("=" * 60)

