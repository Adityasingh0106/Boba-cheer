# 🔐 Login Guide - Boba Cheers

## 🎯 Three Types of Users

### 1. **Customer** 👤
- **Login Page:** `/customer/login` or click "Customer Login" on homepage
- **Credentials:** Phone number + Password
- **Example:** 
  - Phone: `+1234567890`
  - Password: `password123`
- **After Login:** Redirects to outlet/table selection → Menu browsing

### 2. **Store Admin** 🏪 (Kitchen Staff)
- **Login Page:** `/admin/login` or click "Store Admin Login" on homepage
- **Credentials:** Username + Password
- **Example:**
  - Username: `storeadmin1` (or whatever was created)
  - Password: `password123`
- **After Login:** Redirects to Kitchen Dashboard (Kanban board)
- **Note:** Each store admin is assigned to a specific outlet

### 3. **Super Admin** 👔 (Headquarters)
- **Login Page:** Django Admin Panel at `http://localhost:8000/admin/`
- **Credentials:** Django superuser credentials
- **To Create Super Admin:**
  ```bash
  cd boba-cheers-backend-django
  .\venv\Scripts\python.exe manage.py createsuperuser
  ```
- **After Login:** Django admin interface for managing:
  - Outlets
  - Products (Global Menu)
  - Store Admins (Create/Delete staff)
  - Users (Block/Unblock customers)
  - Orders
  - All system data

## 🚀 Quick Access

### From Homepage (`/`)
- **"Get Started"** → Customer flow
- **"Customer Login"** → Customer login page
- **"Store Admin Login"** → Store admin login page
- **"Super Admin (Django)"** → Opens Django admin in new tab

### Direct URLs
- Customer Login: `http://localhost:3000/customer/login`
- Store Admin Login: `http://localhost:3000/admin/login`
- Super Admin: `http://localhost:8000/admin/`

## 🧪 Test Credentials

### Customer
```
Phone: +1234567890
Password: password123
```

### Store Admin
Check your database or create one via Django admin:
```bash
# In Django admin, go to Store Admins → Add Store Admin
# Or use Django shell:
python manage.py shell
from apps.admins.models import StoreAdmin
from apps.outlets.models import Outlet

outlet = Outlet.objects.first()
admin = StoreAdmin.objects.create_user(
    username='storeadmin1',
    password='password123',
    outlet=outlet
)
```

### Super Admin
Create via command:
```bash
python manage.py createsuperuser
```

## 🔧 Troubleshooting

### "Still showing customer login page"
- Make sure you're accessing the correct URL:
  - Store Admin: `/admin/login` (not `/customer/login`)
  - Super Admin: `http://localhost:8000/admin/` (Django admin, not Next.js)

### "401 Unauthorized" on Store Admin Login
- Check username and password are correct
- Verify the store admin exists and is active
- Check Django server logs for detailed error

### "Can't access Django Admin"
- Make sure Django server is running on port 8000
- Create a superuser if you haven't: `python manage.py createsuperuser`
- Check `ALLOWED_HOSTS` in `settings.py`

## 📝 Notes

- **Store Admin** = Kitchen staff at a specific outlet (uses Next.js frontend)
- **Super Admin** = HQ management (uses Django admin panel)
- **Customer** = End users ordering food (uses Next.js frontend)

All three have separate login pages and different dashboards!
