"""
Check existing admin users (Store Admin and Super Admin).
Run this to see what admin users exist and their credentials.
"""
import os
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'boba_cheers.settings')
django.setup()

from apps.admins.models import StoreAdmin
from apps.users.models import User
from apps.outlets.models import Outlet
from django.contrib.auth import authenticate

print("=" * 70)
print("ADMIN USERS CHECK")
print("=" * 70)

# Check Store Admins
print("\n1. STORE ADMINS (Kitchen Dashboard):")
print("-" * 70)
store_admins = StoreAdmin.objects.select_related('outlet').all()

if store_admins.count() == 0:
    print("  [WARNING] No Store Admins found!")
    print("\n  To create a Store Admin:")
    print("  1. Go to Django Admin: http://localhost:8000/admin/")
    print("  2. Navigate to Admins → Store Admins → Add Store Admin")
    print("  3. Or use Django shell (see below)")
else:
    print(f"  Found {store_admins.count()} Store Admin(s):\n")
    for admin in store_admins:
        print(f"  ID: {admin.id}")
        print(f"  Username: '{admin.username}'")
        print(f"  Outlet: {admin.outlet.name if admin.outlet else 'None'} (ID: {admin.outlet_id})")
        print(f"  Is Active: {admin.is_active}")
        print(f"  Created: {admin.created_at}")
        
        # Test authentication
        test_password = 'password123'
        if admin.check_password(test_password):
            print(f"  Password Check: CORRECT (matches '{test_password}')")
        else:
            print(f"  Password Check: INCORRECT (doesn't match '{test_password}')")
        
        # Test authenticate function
        try:
            auth_admin = StoreAdmin.objects.get(username=admin.username)
            if auth_admin.check_password(test_password):
                print(f"  Authentication: SUCCESS with password '{test_password}'")
            else:
                print(f"  Authentication: FAILED (wrong password)")
        except StoreAdmin.DoesNotExist:
            print(f"  Authentication: FAILED (admin not found)")
        
        print("-" * 70)

# Check Super Admins (Django Admin)
print("\n2. SUPER ADMINS (Django Admin Panel):")
print("-" * 70)
super_admins = User.objects.filter(is_staff=True, is_superuser=True)

if super_admins.count() == 0:
    print("  [WARNING] No Super Admins found!")
    print("\n  To create a Super Admin:")
    print("  Run: python manage.py createsuperuser")
else:
    print(f"  Found {super_admins.count()} Super Admin(s):\n")
    for admin in super_admins:
        print(f"  ID: {admin.id}")
        print(f"  Phone: '{admin.phone_number}'")
        print(f"  Is Staff: {admin.is_staff}")
        print(f"  Is Superuser: {admin.is_superuser}")
        print(f"  Is Active: {admin.is_active}")
        print(f"  Is Blocked: {admin.is_blocked}")
        print("-" * 70)

# Check Outlets (needed for Store Admin)
print("\n3. OUTLETS (Required for Store Admin):")
print("-" * 70)
outlets = Outlet.objects.all()

if outlets.count() == 0:
    print("  [WARNING] No Outlets found!")
    print("\n  Store Admins need an outlet. Create one first:")
    print("  1. Go to Django Admin: http://localhost:8000/admin/")
    print("  2. Navigate to Outlets → Outlets → Add Outlet")
else:
    print(f"  Found {outlets.count()} Outlet(s):\n")
    for outlet in outlets:
        print(f"  ID: {outlet.id}")
        print(f"  Name: {outlet.name}")
        print(f"  Address: {outlet.address}")
        print(f"  Is Active: {outlet.is_active}")
        print("-" * 70)

print("\n" + "=" * 70)
print("QUICK FIXES")
print("=" * 70)

# Create Store Admin if none exist and outlets exist
if store_admins.count() == 0 and outlets.count() > 0:
    print("\n[INFO] No Store Admins found, but outlets exist.")
    print("Would you like to create a test Store Admin?")
    print("\nRun this in Django shell:")
    print("  python manage.py shell")
    print("\nThen:")
    print("  from apps.admins.models import StoreAdmin")
    print("  from apps.outlets.models import Outlet")
    print("  outlet = Outlet.objects.first()")
    print("  admin = StoreAdmin.objects.create_user(")
    print("      username='storeadmin1',")
    print("      password='password123',")
    print("      outlet=outlet")
    print("  )")
    print("  print(f'Created: {admin.username}')")

# Create Super Admin if none exist
if super_admins.count() == 0:
    print("\n[INFO] No Super Admins found.")
    print("Create one with:")
    print("  python manage.py createsuperuser")

print("\n" + "=" * 70)
print("TEST CREDENTIALS")
print("=" * 70)
print("\nStore Admin Login (http://localhost:3000/admin/login):")
if store_admins.count() > 0:
    for admin in store_admins:
        print(f"  Username: {admin.username}")
        print(f"  Password: [Check if 'password123' works, or reset it]")
        print()
else:
    print("  [No Store Admins - create one first]")

print("\nSuper Admin Login (http://localhost:8000/admin/):")
if super_admins.count() > 0:
    for admin in super_admins:
        print(f"  Phone/Username: {admin.phone_number}")
        print(f"  Password: [Set during createsuperuser]")
        print()
else:
    print("  [No Super Admins - run: python manage.py createsuperuser]")

print("=" * 70)

