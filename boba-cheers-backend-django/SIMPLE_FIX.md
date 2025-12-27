# 🔧 Simple Fix - Database Connection Issue

## Problem
The `users` table already exists from Prisma backend, causing Django migrations to fail.

## ✅ Quick Solution (3 Steps)

### **Step 1: Drop All Tables**

Open PowerShell and run:

```powershell
psql -U aditya -h localhost -p 5432 -d boba -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public; GRANT ALL ON SCHEMA public TO aditya;"
```

**OR** connect to PostgreSQL manually:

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

### **Step 2: Run Django Migrations**

```powershell
cd "D:\Boba Cheers documentation\boba-cheers-backend-django"
py manage.py migrate
```

### **Step 3: Seed Database**

```powershell
py manage.py seed_data
```

---

## ✅ Alternative: Use PowerShell Script

I've created a script that does all of this automatically:

```powershell
cd "D:\Boba Cheers documentation\boba-cheers-backend-django"
.\QUICK_FIX.ps1
```

---

## 🎯 Expected Result

After running migrations, you should see:

```
Operations to perform:
  Apply all migrations: admin, auth, contenttypes, sessions, users, outlets, products, orders, admins
Running migrations:
  Applying contenttypes.0001_initial... OK
  Applying auth.0001_initial... OK
  ...
  Applying users.0001_initial... OK
  Applying outlets.0001_initial... OK
  ...
```

Then after seeding:

```
🌱 Seeding database...
✅ Created outlet: Downtown Branch
✅ Created outlet: Mall Branch
✅ Created store admin: downtown_admin
...
🎉 Seeding completed successfully!
```

---

## ✅ Verify Connection

After migrations, test the connection:

```powershell
py manage.py dbshell
```

Then:
```sql
\dt
```

You should see all Django tables listed!

---

**That's it! Your database will be connected and ready.** 🎉






