"""
Test Store Admin login endpoint directly.
"""
import os
import django
import requests
import json

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'boba_cheers.settings')
django.setup()

from apps.admins.models import StoreAdmin

print("=" * 70)
print("TESTING STORE ADMIN LOGIN")
print("=" * 70)

# Get first store admin
admin = StoreAdmin.objects.first()

if not admin:
    print("\n[ERROR] No Store Admins found!")
    print("Create one first using check_admins.py")
    exit(1)

print(f"\nTesting with:")
print(f"  Username: {admin.username}")
print(f"  Password: password123")
print(f"  Outlet: {admin.outlet.name if admin.outlet else 'None'}")
print(f"  Is Active: {admin.is_active}")

# Test password
if admin.check_password('password123'):
    print(f"  Password Check: CORRECT")
else:
    print(f"  Password Check: INCORRECT")

# Test API endpoint
print("\n" + "-" * 70)
print("Testing API Endpoint: POST /api/v1/auth/admin/login/")
print("-" * 70)

url = "http://localhost:8000/api/v1/auth/admin/login/"
data = {
    "username": admin.username,
    "password": "password123"
}

try:
    response = requests.post(url, json=data, headers={"Content-Type": "application/json"})
    
    print(f"\nStatus Code: {response.status_code}")
    print(f"Response:")
    print(json.dumps(response.json(), indent=2))
    
    if response.status_code == 200:
        print("\n[SUCCESS] Login works!")
        result = response.json()
        if result.get('success'):
            print(f"  Access Token: {result['data']['access_token'][:50]}...")
            print(f"  Admin ID: {result['data']['admin']['id']}")
            print(f"  Outlet ID: {result['data']['admin'].get('outlet_id') or result['data']['admin'].get('outlet', {}).get('id')}")
    else:
        print("\n[FAILED] Login failed!")
        print(f"  Error: {response.json().get('message', 'Unknown error')}")
        
except requests.exceptions.ConnectionError:
    print("\n[ERROR] Cannot connect to Django server!")
    print("  Make sure Django server is running on port 8000")
    print("  Run: python manage.py runserver")
except Exception as e:
    print(f"\n[ERROR] {str(e)}")

print("\n" + "=" * 70)
print("FRONTEND API CALL")
print("=" * 70)
print("\nThe frontend should call:")
print(f"  POST http://localhost:8000/api/v1/auth/admin/login/")
print(f"  Body: {{'username': '{admin.username}', 'password': 'password123'}}")
print("\nCheck browser DevTools → Network tab to see what's being sent.")
print("=" * 70)

