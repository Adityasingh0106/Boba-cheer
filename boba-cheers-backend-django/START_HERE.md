# 🚀 START HERE - Complete Django Backend Setup

## ⚡ Quick Start (3 Commands)

### **1. Reset Database (Drop Prisma Tables)**

```powershell
psql -U aditya -h localhost -p 5432 -d boba -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public; GRANT ALL ON SCHEMA public TO aditya;"
```

### **2. Run Setup Script**

```powershell
cd "D:\Boba Cheers documentation\boba-cheers-backend-django"
.\reset_and_migrate.ps1
```

### **3. Start Server**

```powershell
py manage.py runserver
```

**That's it!** Your Django backend will be running at `http://localhost:8000`

---

## 📋 Manual Steps (If Script Doesn't Work)

### Step 1: Navigate to Project

```powershell
cd "D:\Boba Cheers documentation\boba-cheers-backend-django"
```

### Step 2: Activate Virtual Environment

```powershell
venv\Scripts\activate
```

### Step 3: Reset Database

```powershell
psql -U aditya -h localhost -p 5432 -d boba -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public; GRANT ALL ON SCHEMA public TO aditya;"
```

### Step 4: Create Migrations

```powershell
py manage.py makemigrations
```

### Step 5: Run Migrations

```powershell
py manage.py migrate
```

### Step 6: Seed Database

```powershell
py manage.py seed_data
```

### Step 7: Start Server

```powershell
py manage.py runserver
```

---

## ✅ Verify It's Working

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

### Test 4: Django Admin
Open: `http://localhost:8000/admin/`

Login with superuser (create one with `py manage.py createsuperuser`)

---

## 🎯 Current Status

- ✅ **Code:** 100% Complete
- ⚠️ **Database:** Needs reset + migrations
- ⏳ **Testing:** Ready to test after migrations

---

## 🐛 Common Issues

### "relation already exists"
→ Run Step 1 (reset database) again

### "module not found"
→ Make sure virtual environment is activated: `venv\Scripts\activate`

### "database connection failed"
→ Check `.env` file has correct credentials

---

## 📚 Full Documentation

See `COMPLETE_SETUP.md` for detailed step-by-step instructions.

---

**Ready to start? Run the 3 commands above!** 🚀




