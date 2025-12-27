# 🚀 Quick Start - Test Database Connection

## Step 1: Create .env File

Create `.env` file in `boba-cheers-backend-django/` folder:

```env
SECRET_KEY=django-insecure-change-this-in-production-boba-cheers-2024
DEBUG=True

DB_NAME=boba
DB_USER=aditya
DB_PASSWORD=aditya123
DB_HOST=localhost
DB_PORT=5432

REDIS_HOST=localhost
REDIS_PORT=6379
CELERY_BROKER_URL=redis://localhost:6379/0
CELERY_RESULT_BACKEND=redis://localhost:6379/0
```

## Step 2: Test Database Connection

### Option A: Using Test Script

```bash
cd "D:\Boba Cheers documentation\boba-cheers-backend-django"
python test_db_connection.py
```

### Option B: Using Django Shell

```bash
python manage.py shell
```

Then in the shell:
```python
from django.db import connection
connection.ensure_connection()
print("✅ Connected!")
```

### Option C: Using Django Commands

```bash
# This will try to connect and show errors if any
python manage.py check --database default
```

## Step 3: Run Migrations (Creates Tables)

```bash
python manage.py makemigrations
python manage.py migrate
```

If migrations run successfully, **database is connected!** ✅

## Step 4: Verify Tables Created

```bash
python manage.py dbshell
```

Then in PostgreSQL shell:
```sql
\dt
```

You should see tables like:
- users
- outlets
- products
- orders
- etc.

## 🐛 Troubleshooting

### Error: "could not connect to server"

**Solution:**
1. Check if PostgreSQL is running:
   ```bash
   # Windows: Check Services
   # Or try:
   psql -U aditya -h localhost -p 5432 -d postgres
   ```

2. Verify database exists:
   ```sql
   -- Connect to PostgreSQL
   psql -U aditya -h localhost -p 5432
   
   -- List databases
   \l
   
   -- If 'boba' doesn't exist, create it:
   CREATE DATABASE boba;
   ```

### Error: "password authentication failed"

**Solution:**
- Double-check `.env` file has correct password: `aditya123`
- Verify PostgreSQL user exists and has correct password

### Error: "database does not exist"

**Solution:**
```sql
CREATE DATABASE boba;
```

### Error: "module not found: psycopg2"

**Solution:**
```bash
pip install psycopg2-binary
```

---

## ✅ Success Indicators

You'll know the database is connected when:

1. ✅ `python manage.py migrate` runs without errors
2. ✅ Tables are created in database
3. ✅ `python manage.py dbshell` connects successfully
4. ✅ Django server starts without database errors

---

## 🧪 Quick Test

Run this command to test everything:

```bash
python manage.py check
```

If it says "System check identified no issues", you're good! ✅






