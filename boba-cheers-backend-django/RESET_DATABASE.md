# 🔄 Reset Database - Fix "Table Already Exists" Error

## Problem
The database already has tables from the Node.js/Prisma backend, causing Django migrations to fail.

## Solution Options

### **Option 1: Drop All Tables (Recommended for Fresh Start)**

This will delete all existing tables and data, then create fresh Django tables.

```powershell
# Connect to PostgreSQL
psql -U aditya -h localhost -p 5432 -d boba
```

Then run:
```sql
-- Drop all tables
DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
GRANT ALL ON SCHEMA public TO aditya;
\q
```

Then run Django migrations:
```bash
python manage.py migrate
```

---

### **Option 2: Use Python Script**

```bash
python fix_existing_tables.py
```

Choose option 1 to drop all tables.

---

### **Option 3: Fake Migrations (If Tables Match)**

If your existing tables match Django structure, you can fake the migrations:

```bash
python manage.py migrate --fake users
python manage.py migrate --fake outlets
python manage.py migrate --fake products
python manage.py migrate --fake orders
python manage.py migrate --fake admins
python manage.py migrate
```

---

### **Option 4: Use Different Database**

Create a new database for Django:

```sql
CREATE DATABASE boba_django;
```

Then update `.env`:
```env
DB_NAME=boba_django
```

---

## ✅ Recommended Steps

**For a clean start (recommended):**

```powershell
# 1. Drop all tables
psql -U aditya -h localhost -p 5432 -d boba -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public; GRANT ALL ON SCHEMA public TO aditya;"

# 2. Run Django migrations
cd "D:\Boba Cheers documentation\boba-cheers-backend-django"
python manage.py migrate

# 3. Seed data
python manage.py seed_data
```

---

## 🎯 Quick Fix Command

Run this in PowerShell:

```powershell
psql -U aditya -h localhost -p 5432 -d boba -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public; GRANT ALL ON SCHEMA public TO aditya;"
python manage.py migrate
python manage.py seed_data
```

This will:
1. ✅ Delete all existing tables
2. ✅ Create fresh Django tables
3. ✅ Populate with test data

---

**After this, your database will be connected and ready!** 🎉






