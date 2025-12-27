# 🔧 Fix Migration Error - UUID Compatibility

## Problem
Django Admin is trying to create a foreign key to User model, but it expects integer/text ID, not UUID.

## Solution

### Step 1: Delete Existing Migrations (if any)

```bash
# Delete migration files (keep __init__.py)
Remove-Item apps\users\migrations\*.py -Exclude __init__.py -ErrorAction SilentlyContinue
Remove-Item apps\outlets\migrations\*.py -Exclude __init__.py -ErrorAction SilentlyContinue
Remove-Item apps\products\migrations\*.py -Exclude __init__.py -ErrorAction SilentlyContinue
Remove-Item apps\orders\migrations\*.py -Exclude __init__.py -ErrorAction SilentlyContinue
Remove-Item apps\admins\migrations\*.py -Exclude __init__.py -ErrorAction SilentlyContinue
```

### Step 2: Delete Migration Records from Database

```bash
python manage.py dbshell
```

Then in PostgreSQL:
```sql
DELETE FROM django_migrations WHERE app IN ('users', 'outlets', 'products', 'orders', 'admins');
\q
```

### Step 3: Create Fresh Migrations

```bash
python manage.py makemigrations users
python manage.py makemigrations outlets
python manage.py makemigrations products
python manage.py makemigrations orders
python manage.py makemigrations admins
```

### Step 4: Run Migrations

```bash
python manage.py migrate
```

---

## Alternative: Use Integer ID Instead of UUID

If you prefer to avoid UUID issues, we can change User model to use Integer ID:

1. Change `id = models.UUIDField(...)` to `id = models.AutoField(primary_key=True)`
2. Update all foreign keys accordingly
3. Recreate migrations

---

## Quick Fix (Recommended)

Run these commands in order:

```powershell
# 1. Delete app migrations
cd "D:\Boba Cheers documentation\boba-cheers-backend-django"
Get-ChildItem -Path apps\*\migrations\*.py -Exclude __init__.py | Remove-Item

# 2. Create fresh migrations
python manage.py makemigrations

# 3. Run migrations
python manage.py migrate
```

If it still fails, the database might have partial migrations. In that case:

```sql
-- Connect to database
psql -U aditya -h localhost -p 5432 -d boba

-- Drop all tables
DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
GRANT ALL ON SCHEMA public TO aditya;
\q
```

Then run migrations again.






