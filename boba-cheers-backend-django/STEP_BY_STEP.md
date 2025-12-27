# 🎯 Step-by-Step: Complete Django Backend Setup

## ✅ Step 1: Reset Database

**Run this command in PowerShell:**

```powershell
psql -U aditya -h localhost -p 5432 -d boba -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public; GRANT ALL ON SCHEMA public TO aditya;"
```

**Expected Output:**
```
DROP SCHEMA
CREATE SCHEMA
GRANT
```

**If you get an error**, try connecting manually:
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

---

## ✅ Step 2: Navigate to Project & Activate Venv

```powershell
cd "D:\Boba Cheers documentation\boba-cheers-backend-django"
venv\Scripts\activate
```

You should see `(venv)` in your prompt.

---

## ✅ Step 3: Create All Migrations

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
Migrations for 'products':
  apps/products/migrations/0001_initial.py
    - Create model Product
    - Create model OutletProductAvailability
Migrations for 'orders':
  apps/orders/migrations/0001_initial.py
    - Create model Order
    - Create model OrderItem
Migrations for 'admins':
  apps/admins/migrations/0001_initial.py
    - Create model StoreAdmin
```

---

## ✅ Step 4: Run Migrations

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

**✅ If you see "OK" for all migrations, you're done!**

---

## ✅ Step 5: Seed Database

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
```

---

## ✅ Step 6: Start Server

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

## ✅ Step 7: Test It Works

### Test 1: Health Check
Open browser: `http://localhost:8000/health/`

Should return:
```json
{
  "success": true,
  "message": "Server is healthy",
  "timestamp": "..."
}
```

### Test 2: User Login
```bash
POST http://localhost:8000/api/v1/auth/login/
Content-Type: application/json

{
  "phone_number": "+1234567890",
  "password": "password123"
}
```

Should return JWT token!

### Test 3: Get Products
```bash
GET http://localhost:8000/api/v1/products/
```

Should return 10 products!

---

## 🎉 Success!

If all steps completed without errors, your Django backend is **100% complete and operational!**

---

## 🐛 If You Get Errors

### "relation already exists"
→ Make sure Step 1 (database reset) completed successfully

### "No such file or directory"
→ Make sure you're in the correct directory:
```powershell
cd "D:\Boba Cheers documentation\boba-cheers-backend-django"
```

### "module not found"
→ Activate virtual environment:
```powershell
venv\Scripts\activate
```

---

**Ready? Start with Step 1!** 🚀


