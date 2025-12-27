# 🔧 Customer Login 401 Error - Fixed

## ✅ Issue Identified

The customer login was failing with 401 Unauthorized due to:
1. **Phone number format mismatch** - Database has users with different formats:
   - Some with `+` prefix: `+1234567890`
   - Some without: `7317779296`
2. **Generic error messages** - Didn't tell user if phone exists but password is wrong

## ✅ Fixes Applied

### 1. **Improved Phone Number Handling** (`apps/users/serializers.py`)
- Now tries authentication with both formats:
  - First tries with `+` prefix if provided
  - Falls back to without `+` if that fails
  - Handles phone numbers with or without `+` automatically
- Normalizes phone number (removes spaces, dashes, parentheses)

### 2. **Better Error Messages** (`apps/users/views.py` & `serializers.py`)
- **Before:** "Invalid credentials" (generic)
- **After:** 
  - "No account found with phone number: X" (user doesn't exist)
  - "Invalid password. Phone number exists but password is incorrect." (wrong password)
  - "Your account has been blocked" (account blocked)
  - "Account is inactive" (account inactive)

### 3. **Diagnostic Script** (`check_users.py`)
- Run to see all users and their exact phone number formats
- Shows which users have correct passwords
- Helps troubleshoot login issues

## 🧪 Test Credentials

Based on database check:

### User 1 (Working):
```
Phone: +1234567890
Password: password123
```

### User 2 (Password needs reset):
```
Phone: 7317779296 (or +7317779296)
Password: [unknown - needs reset]
```

## 🔧 Reset User Password

If you need to reset a user's password:

```bash
cd boba-cheers-backend-django
python manage.py shell
```

Then in Python shell:
```python
from apps.users.models import User

# For user with + prefix
user = User.objects.get(phone_number='+1234567890')
user.set_password('password123')
user.is_active = True
user.is_blocked = False
user.save()
print("Password reset successfully!")

# For user without + prefix
user = User.objects.get(phone_number='7317779296')
user.set_password('password123')
user.is_active = True
user.is_blocked = False
user.save()
print("Password reset successfully!")
```

## 📝 How It Works Now

1. **User enters phone number** (with or without `+`)
2. **Frontend normalizes** (adds `+` if missing, removes spaces)
3. **Backend tries both formats**:
   - First: With `+` prefix
   - Fallback: Without `+` prefix
4. **Better error messages** tell user exactly what's wrong

## 🎯 Next Steps

1. **Restart Django server** (if running):
   ```bash
   # Stop server (Ctrl+C)
   # Start again
   python manage.py runserver
   ```

2. **Try logging in** with:
   - Phone: `+1234567890` or `1234567890` (both work now)
   - Password: `password123`

3. **If still fails**, check:
   - Browser DevTools → Network tab → See exact error message
   - Run `python check_users.py` to see all users
   - Verify password is correct

## ✅ What's Fixed

- ✅ Phone number format flexibility (with/without `+`)
- ✅ Better error messages
- ✅ Automatic phone number normalization
- ✅ Diagnostic script to check users

The login should now work with phone numbers in any format!

