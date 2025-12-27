# 🎯 Final Steps to Complete Django Backend

## ⚠️ CRITICAL: Database Reset Required

The database still has Prisma tables. You **MUST** reset it first!

---

## ✅ **Step 1: Reset Database**

**Option A: Use PowerShell Script (Easiest)**

```powershell
cd "D:\Boba Cheers documentation\boba-cheers-backend-django"
.\RESET_DB.ps1
```

Type `yes` when prompted.

**Option B: Manual Command**

```powershell
psql -U aditya -h localhost -p 5432 -d boba -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public; GRANT ALL ON SCHEMA public TO aditya;"
```

**Expected Output:**
```
DROP SCHEMA
CREATE SCHEMA
GRANT
```

---

## ✅ **Step 2: Run Migrations**

After database is reset, run:

```powershell
cd "D:\Boba Cheers documentation\boba-cheers-backend-django"
.\venv\Scripts\python.exe manage.py migrate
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

**✅ If you see "OK" for all, you're done!**

---

## ✅ **Step 3: Seed Database**

```powershell
.\venv\Scripts\python.exe manage.py seed_data
```

---

## ✅ **Step 4: Start Server**

```powershell
.\venv\Scripts\python.exe manage.py runserver
```

---

## ✅ **Step 5: Test**

Open: `http://localhost:8000/health/`

Should return:
```json
{
  "success": true,
  "message": "Server is healthy"
}
```

---

## 🎉 **Success Checklist**

After completing all steps:

- ✅ Database reset (no Prisma tables)
- ✅ All migrations applied
- ✅ Seed data created
- ✅ Server starts without errors
- ✅ Health endpoint works
- ✅ Login endpoint returns JWT token

---

## 🐛 **If Migrations Still Fail**

If you still get "relation already exists" error:

1. **Verify database is empty:**
   ```powershell
   psql -U aditya -h localhost -p 5432 -d boba -c "\dt"
   ```
   Should show: "Did not find any relations."

2. **If tables still exist, drop them manually:**
   ```sql
   DROP TABLE IF EXISTS users CASCADE;
   DROP TABLE IF EXISTS outlets CASCADE;
   DROP TABLE IF EXISTS products CASCADE;
   DROP TABLE IF EXISTS orders CASCADE;
   DROP TABLE IF EXISTS order_items CASCADE;
   DROP TABLE IF EXISTS store_admins CASCADE;
   DROP TABLE IF EXISTS outlet_product_availability CASCADE;
   ```

3. **Then run migrations again**

---

**Start with Step 1 (database reset) - this is the blocker!** 🚀


