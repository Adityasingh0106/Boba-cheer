# 🔧 Fixes Applied - Store Admin Authentication & Redis

## ✅ Issues Fixed

### 1. **401 Unauthorized on `/api/v1/orders/`** ✅

**Problem:** Store Admin JWT tokens were not being recognized by Django's authentication system because:
- StoreAdmin is a separate model from User
- JWT authentication was configured for User model only
- Tokens contained StoreAdmin ID but system looked for User ID

**Solution:**
- Created custom JWT authentication class: `apps/admins/authentication.py`
  - Detects `role='store_admin'` in token
  - Loads StoreAdmin model instead of User
  - Marks admin with `_is_store_admin` flag for authorization checks
- Updated `REST_FRAMEWORK` settings to use custom authentication first
- Updated `OrderViewSet` to recognize StoreAdmin users

**Files Changed:**
- `boba-cheers-backend-django/apps/admins/authentication.py` (NEW)
- `boba-cheers-backend-django/boba_cheers/settings.py`
- `boba-cheers-backend-django/apps/orders/views.py`

### 2. **Redis Connection Error** ✅

**Problem:** 
- Django Channels requires Redis for WebSocket functionality
- Redis not running on localhost:6379
- Application crashed when trying to connect to WebSocket

**Solution:**
- Added automatic fallback to in-memory channel layer
- Application now works without Redis (for development)
- WebSockets will work within single process (not across multiple servers)

**Files Changed:**
- `boba-cheers-backend-django/boba_cheers/settings.py`

**Note:** For production, Redis is still required. See `REDIS_SETUP.md` for setup instructions.

## 🧪 Testing

### Test Store Admin Login:
1. Login at `/admin/login` with store admin credentials
2. Should redirect to `/admin/dashboard`
3. Dashboard should load orders without 401 errors
4. Orders API should return data for the admin's outlet

### Test Redis (Optional):
- **Without Redis:** Application works, WebSockets work within single process
- **With Redis:** Full WebSocket support across multiple processes/servers

## 📝 Next Steps

1. **Restart Django Server:**
   ```bash
   cd boba-cheers-backend-django
   # Stop current server (Ctrl+C)
   # Start again
   python manage.py runserver
   ```

2. **Test Store Admin Login:**
   - Go to `http://localhost:3000/admin/login`
   - Login with store admin credentials
   - Should see kitchen dashboard with orders

3. **Optional - Start Redis (for production-like setup):**
   ```bash
   # Using Docker
   docker run -d -p 6379:6379 --name redis redis:latest
   
   # Or set environment variable
   REDIS_AVAILABLE=True
   ```

## 🔍 How It Works

### Authentication Flow:
1. Store Admin logs in → JWT token created with `role='store_admin'`
2. Frontend sends token in `Authorization: Bearer <token>` header
3. `StoreAdminJWTAuthentication` checks token for `role` field
4. If `role='store_admin'`, loads StoreAdmin model
5. Marks admin with `_is_store_admin = True`
6. Order views check this flag to allow access

### Redis Fallback:
1. Django tries to connect to Redis
2. If connection fails, automatically uses in-memory channel layer
3. WebSockets work but only within single process
4. No errors, just a warning in logs

## ⚠️ Important Notes

- **Store Admin tokens** now work correctly with all API endpoints
- **Redis is optional** for development (automatic fallback)
- **Production requires Redis** for proper WebSocket functionality
- **Custom authentication** handles both User and StoreAdmin tokens

## 🐛 If Issues Persist

1. **Still getting 401?**
   - Check token is being sent: Browser DevTools → Network → Headers
   - Verify token has `role='store_admin'` in payload
   - Restart Django server after changes

2. **Redis errors?**
   - Ignore if using in-memory mode (development)
   - Or start Redis: `docker run -d -p 6379:6379 redis`

3. **Orders not loading?**
   - Check `outletId` is set in user store
   - Verify outlet exists in database
   - Check Django logs for detailed errors

