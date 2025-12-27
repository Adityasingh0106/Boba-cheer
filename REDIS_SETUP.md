# 🔴 Redis Setup Guide

## Issue
The application requires Redis for WebSocket/real-time functionality (Django Channels). If Redis is not running, you'll see:
```
ConnectionError: Error connecting to localhost:6379
```

## ✅ Solutions

### Option 1: Install and Run Redis (Recommended for Production)

#### Windows:
1. **Download Redis for Windows:**
   - Option A: Use WSL2 (Windows Subsystem for Linux)
   - Option B: Download from: https://github.com/microsoftarchive/redis/releases
   - Option C: Use Docker: `docker run -d -p 6379:6379 redis`

2. **Using Docker (Easiest):**
   ```bash
   docker run -d -p 6379:6379 --name redis redis:latest
   ```

3. **Using WSL2:**
   ```bash
   wsl
   sudo apt update
   sudo apt install redis-server
   redis-server
   ```

#### Mac:
```bash
brew install redis
brew services start redis
```

#### Linux:
```bash
sudo apt update
sudo apt install redis-server
sudo systemctl start redis
```

### Option 2: Use In-Memory Channel Layer (Development Only)

The backend has been configured to automatically fall back to in-memory channel layer if Redis is not available. This works for development but **NOT for production** (doesn't work across multiple processes/servers).

**To force in-memory mode:**
```bash
# In your .env file or environment variables
REDIS_AVAILABLE=False
```

**Note:** In-memory mode will show a warning but won't crash. WebSockets will work within a single process.

### Option 3: Disable WebSocket Features Temporarily

If you don't need real-time features right now, you can continue without Redis. The API will work, but:
- ❌ Real-time order updates won't work
- ❌ Kitchen dashboard won't receive live order notifications
- ✅ All other features will work normally

## 🧪 Test Redis Connection

```bash
# Test if Redis is running
redis-cli ping
# Should return: PONG

# Or using Python
python -c "import redis; r = redis.Redis(); print(r.ping())"
```

## 🔧 Configuration

The backend automatically detects Redis availability. Check `boba_cheers/settings.py`:

```python
REDIS_AVAILABLE = os.getenv('REDIS_AVAILABLE', 'False') == 'True'
```

If `REDIS_AVAILABLE=False` or Redis is not running, it uses in-memory channel layer.

## 📝 Current Status

- ✅ **Backend configured** to handle Redis connection failures gracefully
- ✅ **Fallback to in-memory** channel layer if Redis unavailable
- ⚠️ **WebSocket features** require Redis for production
- ✅ **API endpoints** work without Redis

## 🚀 Quick Start (Docker)

```bash
# Start Redis in Docker
docker run -d -p 6379:6379 --name boba-redis redis:latest

# Verify it's running
docker ps | grep redis

# Stop Redis
docker stop boba-redis

# Start Redis again
docker start boba-redis
```

## 🎯 Recommendation

For **development**: Use in-memory mode (automatic fallback) or Docker Redis
For **production**: Must use Redis (Docker, cloud Redis, or dedicated server)

