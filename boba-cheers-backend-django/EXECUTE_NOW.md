# ⚡ Execute These Commands Now

## ✅ Step 1: Reset Database (CRITICAL - Do This First!)

**Open a NEW PowerShell window and run:**

```powershell
psql -U aditya -h localhost -p 5432 -d boba -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public; GRANT ALL ON SCHEMA public TO aditya;"
```

**Expected Output:**
```
DROP SCHEMA
CREATE SCHEMA
GRANT
```

**⚠️ If this fails**, connect manually:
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

## ✅ Step 2: Run Migrations

**In your Django project terminal (with venv activated):**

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

**✅ If you see "OK" for all, migrations succeeded!**

---

## ✅ Step 3: Seed Database

```powershell
.\venv\Scripts\python.exe manage.py seed_data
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

## ✅ Step 4: Start Server

```powershell
.\venv\Scripts\python.exe manage.py runserver
```

**Expected Output:**
```
Starting development server at http://127.0.0.1:8000/
```

---

## ✅ Step 5: Test It Works

Open browser: `http://localhost:8000/health/`

Should return:
```json
{
  "success": true,
  "message": "Server is healthy"
}
```

---

## 🎉 Success!

If all steps completed, your Django backend is **100% operational!**

---

**Start with Step 1 (database reset) - this is critical!** 🚀


