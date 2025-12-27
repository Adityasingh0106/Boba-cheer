"""
Check existing users and their phone number formats.
Run this to see what users exist and their exact phone number format.
"""
import os
import django

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'boba_cheers.settings')
django.setup()

from apps.users.models import User
from django.contrib.auth import authenticate

print("=" * 70)
print("USER DATABASE CHECK")
print("=" * 70)

# Get all users
users = User.objects.all()

if users.count() == 0:
    print("\n[WARNING] No users found in database!")
    print("Create a test user:")
    print("  Phone: +1234567890")
    print("  Password: password123")
    print("\nRun: python manage.py shell")
    print("Then:")
    print("  from apps.users.models import User")
    print("  user = User.objects.create_user('+1234567890', 'password123')")
else:
    print(f"\nFound {users.count()} user(s):\n")
    for user in users:
        print(f"  ID: {user.id}")
        print(f"  Phone: '{user.phone_number}' (length: {len(user.phone_number)})")
        print(f"  Has Password: {bool(user.password)}")
        print(f"  Is Active: {user.is_active}")
        print(f"  Is Blocked: {user.is_blocked}")
        
        # Test authentication
        test_password = 'password123'
        if user.check_password(test_password):
            print(f"  Password Check: CORRECT (matches '{test_password}')")
        else:
            print(f"  Password Check: INCORRECT (doesn't match '{test_password}')")
        
        # Test authenticate function
        auth_user = authenticate(phone_number=user.phone_number, password=test_password)
        if auth_user:
            print(f"  Authentication: SUCCESS")
        else:
            print(f"  Authentication: FAILED")
        
        print("-" * 70)

print("\n" + "=" * 70)
print("TEST CREDENTIALS")
print("=" * 70)
print("\nTry these exact phone numbers (copy-paste):")
for user in users:
    print(f"  Phone: '{user.phone_number}'")
    print(f"  Password: password123 (if password was set)")

print("\n" + "=" * 70)
print("TROUBLESHOOTING")
print("=" * 70)
print("\nIf login fails:")
print("1. Check phone number EXACTLY matches (including + sign, no spaces)")
print("2. Verify password is correct")
print("3. Check user is_active = True")
print("4. Check user is_blocked = False")
print("\nTo reset a user's password:")
print("  python manage.py shell")
print("  from apps.users.models import User")
print("  user = User.objects.get(phone_number='+1234567890')")
print("  user.set_password('password123')")
print("  user.is_active = True")
print("  user.is_blocked = False")
print("  user.save()")
print("=" * 70)

