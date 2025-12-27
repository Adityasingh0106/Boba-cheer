# 🔐 Admin Login Credentials

## ✅ Store Admins (Kitchen Dashboard)

**URL:** `http://localhost:3000/admin/login`

### Available Store Admins:

#### 1. Downtown Branch Admin
```
Username: downtown_admin
Password: password123
Outlet: Downtown Branch
```

#### 2. Mall Branch Admin
```
Username: mall_admin
Password: password123
Outlet: Mall Branch
```

## ✅ Super Admin (Django Admin Panel)

**URL:** `http://localhost:8000/admin/`

**Status:** ❌ No Super Admin exists yet

**To Create:**
```bash
cd boba-cheers-backend-django
python manage.py createsuperuser
```

Then follow the prompts to create a super admin account.

## 🧪 Testing

### Test Store Admin Login (Backend Verified ✅):
```bash
POST http://localhost:8000/api/v1/auth/admin/login/
Content-Type: application/json

{
  "username": "downtown_admin",
  "password": "password123"
}
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Authentication successful",
  "data": {
    "admin": {
      "id": "...",
      "username": "downtown_admin",
      "outlet": {
        "id": "...",
        "name": "Downtown Branch"
      }
    },
    "access_token": "...",
    "refresh_token": "..."
  }
}
```

## 🔍 Troubleshooting

### If login fails on frontend:

1. **Check Browser Console:**
   - Open DevTools (F12)
   - Go to Console tab
   - Look for errors

2. **Check Network Tab:**
   - Open DevTools (F12)
   - Go to Network tab
   - Try to login
   - Check the request to `/api/v1/auth/admin/login/`
   - See what's being sent and what response you get

3. **Verify Backend is Running:**
   ```bash
   # Should see Django server running on port 8000
   # Check terminal where you ran: python manage.py runserver
   ```

4. **Test API Directly:**
   ```bash
   # Using curl or Postman
   curl -X POST http://localhost:8000/api/v1/auth/admin/login/ \
     -H "Content-Type: application/json" \
     -d '{"username":"downtown_admin","password":"password123"}'
   ```

## 📝 Notes

- ✅ **Store Admins exist** and passwords are correct
- ✅ **Backend API works** (tested successfully)
- ✅ **Outlets exist** and are active
- ❌ **Super Admin doesn't exist** (create with `createsuperuser`)

If frontend login still fails, check:
- Frontend is calling correct endpoint
- CORS is configured correctly
- Token is being stored correctly
- Response handling in frontend code

