# 🔧 Login 401 Error - Troubleshooting Guide

## ✅ **Good News: Authentication Backend Works!**

The test script confirms:
- ✅ User exists: `+1234567890`
- ✅ Password is correct: `password123`
- ✅ Authentication backend is working

## 🔍 **Possible Issues:**

### 1. **Frontend Request Format**

**Check:** Is the frontend sending the correct field names?

**Backend Expects:**
```json
{
  "phone_number": "+1234567890",
  "password": "password123"
}
```

**Frontend Should Send:**
```typescript
{
  phone_number: formData.phone_number,
  password: formData.password
}
```

### 2. **Phone Number Format**

**Important:** The phone number must match EXACTLY, including:
- The `+` sign
- No spaces
- Exact format: `+1234567890`

### 3. **Check Browser Network Tab**

1. Open browser DevTools (F12)
2. Go to Network tab
3. Try to login
4. Check the request:
   - **URL:** Should be `http://localhost:8000/api/v1/auth/login/`
   - **Method:** POST
   - **Payload:** Check if `phone_number` and `password` are correct
   - **Response:** Check the error message

### 4. **Common Issues:**

#### Issue A: Phone Number Mismatch
**Symptom:** User not found
**Fix:** Ensure phone number matches exactly (case-sensitive, includes +)

#### Issue B: Password Hash Issue
**Symptom:** Password incorrect even though it's right
**Fix:** Run seed command again:
```bash
python manage.py seed_data
```

#### Issue C: User is Blocked
**Symptom:** "Your account has been blocked"
**Fix:** Check Django admin or unblock user:
```python
user = User.objects.get(phone_number='+1234567890')
user.is_blocked = False
user.save()
```

#### Issue D: User is Inactive
**Symptom:** "Account is inactive"
**Fix:** Activate user:
```python
user = User.objects.get(phone_number='+1234567890')
user.is_active = True
user.save()
```

## 🧪 **Test Login via API Directly:**

Use Postman or curl to test:

```bash
curl -X POST http://localhost:8000/api/v1/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{
    "phone_number": "+1234567890",
    "password": "password123"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Authentication successful",
  "data": {
    "user": {
      "id": "...",
      "phone_number": "+1234567890",
      "is_blocked": false,
      "date_joined": "..."
    },
    "access_token": "...",
    "refresh_token": "..."
  }
}
```

## 🔧 **Quick Fixes:**

### Fix 1: Reset User Password
```bash
cd "D:\Boba Cheers documentation\boba-cheers-backend-django"
.\venv\Scripts\python.exe manage.py shell
```

Then in shell:
```python
from apps.users.models import User
user = User.objects.get(phone_number='+1234567890')
user.set_password('password123')
user.is_active = True
user.is_blocked = False
user.save()
print("User reset successfully!")
```

### Fix 2: Re-seed Database
```bash
cd "D:\Boba Cheers documentation\boba-cheers-backend-django"
.\venv\Scripts\python.exe manage.py seed_data
```

### Fix 3: Check Frontend Request
Open browser console and check:
1. What data is being sent?
2. What error is returned?
3. Is the API URL correct?

## 📋 **Test Credentials (After Seeding):**

```
Phone: +1234567890
Password: password123
```

## 🎯 **Next Steps:**

1. **Check Browser Network Tab** - See exact request/response
2. **Verify Phone Number Format** - Must match exactly
3. **Test with curl/Postman** - Bypass frontend to isolate issue
4. **Check Django Logs** - See detailed error message

The authentication backend is working, so the issue is likely:
- Request format mismatch
- Phone number format mismatch  
- User state (blocked/inactive)

