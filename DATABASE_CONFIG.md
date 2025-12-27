# 🗄️ Database Configuration for Boba Cheers

## Your PostgreSQL Credentials

```
Host: localhost
Port: 5432
Database Name: boba
Username: aditya
Password: aditya123
```

---

## 🔧 Backend Setup (.env file)

### Create `.env` file in `boba-cheers-backend/` folder

Copy and paste this exact content:

```env
# Server Configuration
NODE_ENV=development
PORT=5000
API_VERSION=v1

# Database - YOUR CREDENTIALS
DATABASE_URL="postgresql://aditya:aditya123@localhost:5432/boba?schema=public&connection_limit=20&pool_timeout=10"

# Redis (Optional - can leave as is)
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
REDIS_DB=0

# JWT Authentication (Auto-generated secrets)
JWT_SECRET=boba-cheers-jwt-secret-key-2024-change-in-production
JWT_REFRESH_SECRET=boba-cheers-refresh-secret-key-2024-change-in-production
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# CORS (Frontend URL)
CORS_ORIGIN=http://localhost:3000

# File Upload (Optional for now)
MAX_FILE_SIZE=5242880
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Payment Gateway (Optional - mock works without this)
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret
RAZORPAY_WEBHOOK_SECRET=your-webhook-secret

# SMS/WhatsApp (Optional for now)
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=+1234567890
TWILIO_WHATSAPP_NUMBER=whatsapp:+1234567890

# Google Maps API (Optional for now)
GOOGLE_MAPS_API_KEY=your-google-maps-api-key

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

---

## 🎨 Frontend Setup (.env.local file)

### Create `.env.local` file in `boba-cheers-frontend/` folder

Copy and paste this exact content:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000

# App Configuration
NEXT_PUBLIC_APP_NAME=Boba Cheers
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 🚀 Quick Setup Commands

### Step 1: Create Backend .env
```bash
cd "D:\Boba Cheers documentation\boba-cheers-backend"

# Windows PowerShell:
New-Item -Path .env -ItemType File

# Then open .env and paste the backend config from above
notepad .env
```

### Step 2: Create Frontend .env.local
```bash
cd "D:\Boba Cheers documentation\boba-cheers-frontend"

# Windows PowerShell:
New-Item -Path .env.local -ItemType File

# Then open .env.local and paste the frontend config from above
notepad .env.local
```

### Step 3: Verify Database Exists
```bash
# Connect to PostgreSQL
psql -U aditya -h localhost -p 5432

# Check if 'boba' database exists
\l

# If not, create it:
CREATE DATABASE boba;

# Exit
\q
```

### Step 4: Install & Run Backend
```bash
cd "D:\Boba Cheers documentation\boba-cheers-backend"

npm install
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

### Step 5: Install & Run Frontend (New Terminal)
```bash
cd "D:\Boba Cheers documentation\boba-cheers-frontend"

npm install
npm run dev
```

---

## ✅ Verify Connection

After starting the backend, you should see:

```
[timestamp] INFO: Database connected successfully
[timestamp] INFO: Redis client connected (or skipped if not running)
╔════════════════════════════════════════════════╗
║   🧋 Boba Cheers Backend Server Started 🧋   ║
╠════════════════════════════════════════════════╣
║  Environment: development                      ║
║  Port: 5000                                    ║
║  URL: http://localhost:5000                    ║
╚════════════════════════════════════════════════╝
```

---

## 🐛 Troubleshooting

### Error: "Cannot connect to database"

**Check 1:** Is PostgreSQL running?
```bash
# Check if PostgreSQL service is running
# Windows: Services → PostgreSQL should be "Running"
# Or try connecting:
psql -U aditya -h localhost -p 5432 -d postgres
```

**Check 2:** Does the `boba` database exist?
```sql
-- After connecting to psql:
\l
-- If 'boba' is not in the list, create it:
CREATE DATABASE boba;
```

**Check 3:** Are credentials correct?
- Username: `aditya`
- Password: `aditya123`
- Port: `5432`
- Database: `boba`

### Error: "Port 5000 already in use"

Change in backend `.env`:
```env
PORT=5001
```

Also update frontend `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5001/api/v1
NEXT_PUBLIC_SOCKET_URL=http://localhost:5001
```

### Redis Not Running (Safe to Ignore)

Redis is optional for now. The app will work without it. To install later:
- Download Redis for Windows from [redis.io](https://redis.io/download)
- Or use WSL2: `sudo apt install redis-server`

---

## 📊 What Happens After Setup

### Backend will:
1. ✅ Connect to `boba` database
2. ✅ Create 7 tables (users, outlets, products, orders, etc.)
3. ✅ Seed test data (2 outlets, 10 products, test user)
4. ✅ Start API server on port 5000
5. ✅ Initialize Socket.io for real-time features

### Frontend will:
1. ✅ Start Next.js dev server on port 3000
2. ✅ Connect to backend API
3. ✅ Show landing page with portal links

---

## 🎊 Success!

Once both servers are running:

**Backend:** http://localhost:5000/health  
**Frontend:** http://localhost:3000  
**Database:** Access via Prisma Studio: `npm run prisma:studio`

**Test Credentials:**
```
Customer Login:
  Phone: +1234567890
  Password: password123

Store Admin Login:
  Username: downtown_admin
  Password: password123
```

---

**Need help?** Check `SETUP_GUIDE.md` for detailed instructions! 🚀








