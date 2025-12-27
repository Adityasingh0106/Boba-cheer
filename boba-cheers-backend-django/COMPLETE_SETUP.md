# 🎯 Complete Django Backend Setup Guide

## Step-by-Step Instructions

### **Step 1: Reset Database (Drop Prisma Tables)**

**Option A: Using PowerShell (Recommended)**

```powershell
# Connect and drop all tables
psql -U aditya -h localhost -p 5432 -d boba -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public; GRANT ALL ON SCHEMA public TO aditya;"
```

**Option B: Manual Connection**

```powershell
psql -U aditya -h localhost -p 5432 -d boba
```

Then type:
```sql
DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
GRANT ALL ON SCHEMA public TO aditya;
\q
```

**Expected Output:**
```
DROP SCHEMA
CREATE SCHEMA
GRANT
```

---

### **Step 2: Verify Database is Empty**

```powershell
psql -U aditya -h localhost -p 5432 -d boba -c "\dt"
```

Should show: "Did not find any relations."

---

### **Step 3: Navigate to Django Project**

```powershell
cd "D:\Boba Cheers documentation\boba-cheers-backend-django"
```

---

### **Step 4: Activate Virtual Environment**

```powershell
venv\Scripts\activate
```

You should see `(venv)` in your prompt.

---

### **Step 5: Create All Migrations**

```powershell
py manage.py makemigrations
```

**Expected Output:**
```
Migrations for 'users':
  apps/users/migrations/0001_initial.py
    - Create model User
Migrations for 'outlets':
  apps/outlets/migrations/0001_initial.py
    - Create model Outlet
...
```

---

### **Step 6: Run Migrations**

```powershell
py manage.py migrate
```

**Expected Output:**
```
Operations to perform:
  Apply all migrations: admin, auth, contenttypes, sessions, users, outlets, products, orders, admins
Running migrations:
  Applying contenttypes.0001_initial... OK
  Applying auth.0001_initial... OK
  ...
  Applying users.0001_initial... OK
  Applying outlets.0001_initial... OK
  Applying products.0001_initial... OK
  Applying orders.0001_initial... OK
  Applying admins.0001_initial... OK
```

**✅ If you see this, migrations succeeded!**

---

### **Step 7: Seed Database**

```powershell
py manage.py seed_data
```

**Expected Output:**
```
🌱 Seeding database...
✅ Created outlet: Downtown Branch
✅ Created outlet: Mall Branch
✅ Created store admin: downtown_admin
✅ Created store admin: mall_admin
✅ Created 10 products
✅ Created test user

🎉 Seeding completed successfully!

📋 Test Credentials:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Customer:
  Phone: +1234567890
  Password: password123

Store Admin (Downtown):
  Username: downtown_admin
  Password: password123

Store Admin (Mall):
  Username: mall_admin
  Password: password123
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

### **Step 8: Create Superuser (Optional - for Django Admin)**

```powershell
py manage.py createsuperuser
```

Enter:
- Phone number: `+9999999999` (or any number)
- Password: `admin123` (or your choice)

---

### **Step 9: Start Django Server**

```powershell
py manage.py runserver
```

**Expected Output:**
```
Watching for file changes with StatReloader
Performing system checks...

System check identified no issues (0 silenced).
December 06, 2025 - 09:30:00
Django version 5.0.1, using settings 'boba_cheers.settings'
Starting development server at http://127.0.0.1:8000/
Quit the server with CTRL-BREAK.
```

**✅ Server is running!**

---

### **Step 10: Test API Endpoints**

Open browser or Postman:

**Health Check:**
```
GET http://localhost:8000/health/
```

**User Registration:**
```
POST http://localhost:8000/api/v1/auth/register/
Content-Type: application/json

{
  "phone_number": "+9876543210",
  "password": "test123"
}
```

**User Login:**
```
POST http://localhost:8000/api/v1/auth/login/
Content-Type: application/json

{
  "phone_number": "+1234567890",
  "password": "password123"
}
```

**Get Products:**
```
GET http://localhost:8000/api/v1/products/
```

---

### **Step 11: Test Django Admin**

1. Open browser: `http://localhost:8000/admin/`
2. Login with superuser credentials
3. You should see all models (Users, Outlets, Products, Orders, etc.)

---

## 🎉 Success Checklist

After completing all steps, verify:

- ✅ `py manage.py migrate` runs without errors
- ✅ `py manage.py seed_data` creates test data
- ✅ `py manage.py runserver` starts successfully
- ✅ Health endpoint returns: `{"success": true, "message": "Server is healthy"}`
- ✅ Login endpoint returns JWT token
- ✅ Django Admin accessible at `/admin/`
- ✅ Products endpoint returns 10 products

---

## 🐛 Troubleshooting

### Error: "relation already exists"
**Solution:** Make sure you dropped all tables in Step 1.

### Error: "module not found"
**Solution:** 
```powershell
pip install -r requirements.txt
```

### Error: "database connection failed"
**Solution:** Check `.env` file has correct credentials.

### Error: "migration dependencies"
**Solution:** Delete all migration files except `__init__.py`, then:
```powershell
py manage.py makemigrations
py manage.py migrate
```

---

## 📊 What's Next?

After setup is complete:
1. ✅ Test all API endpoints
2. ✅ Test WebSocket connections
3. ✅ Use Django Admin
4. ⏳ Implement Celery tasks (optional)
5. ⏳ Add tests (optional)

---

**Follow these steps in order, and your Django backend will be fully operational!** 🚀




