# 🚀 Boba Cheers - Complete Setup Guide

## 📋 Prerequisites

Before starting, ensure you have:

- ✅ **Node.js** 20+ installed ([Download](https://nodejs.org/))
- ✅ **PostgreSQL** 16+ running
- ✅ **Redis** server running (optional for now)
- ✅ **Git** installed

---

## 🗄️ Database Setup

### Your PostgreSQL Configuration:
```
Host: localhost
Port: 5432
Database: boba
Username: aditya
Password: aditya123
```

### 1. Create Database (if not exists)

**Option A: Using psql command line:**
```bash
psql -U aditya -h localhost -p 5432
```

Then run:
```sql
CREATE DATABASE boba;
\q
```

**Option B: Using pgAdmin:**
1. Open pgAdmin
2. Right-click on "Databases"
3. Create → Database
4. Name: `boba`
5. Click "Save"

**Option C: Database already exists:**
If the `boba` database already exists, you're good to go! ✅

---

## 🔧 Backend Setup

### Step 1: Navigate to Backend Folder
```bash
cd "D:\Boba Cheers documentation\boba-cheers-backend"
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- Express, Socket.io, Prisma
- TypeScript, JWT, bcrypt
- Redis client, Zod validation
- And all other dependencies (~30 packages)

**Expected Time:** 2-3 minutes

### Step 3: Generate Prisma Client
```bash
npm run prisma:generate
```

This creates the TypeScript types for database access.

### Step 4: Run Database Migrations
```bash
npm run prisma:migrate
```

This will:
- Create all 7 tables in your `boba` database
- Set up indexes and relationships
- Show migration summary

**Tables Created:**
1. `users` - Customers
2. `outlets` - Store locations
3. `store_admins` - Staff members
4. `products` - Menu items
5. `outlet_product_availability` - Local stock
6. `orders` - Customer orders
7. `order_items` - Order line items

### Step 5: Seed Database with Test Data
```bash
npm run prisma:seed
```

This will populate:
- ✅ 2 Outlets (Downtown Branch, Mall Branch)
- ✅ 2 Store Admins (downtown_admin, mall_admin)
- ✅ 10 Products (Mocktails, Milkshakes, Waffles, etc.)
- ✅ 1 Test User (+1234567890)

You should see:
```
🌱 Seeding database...
✅ Created outlets
✅ Created store admins
✅ Created products
✅ Created test user

🎉 Seeding completed successfully!

📋 Test Credentials:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Customer:
  Phone: +1234567890
  Password: password123

Store Admin (Downtown):
  Username: downtown_admin
  Password: password123

Store Admin (Mall):
  Username: mall_admin
  Password: password123
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

### Step 6: Start Backend Server
```bash
npm run dev
```

You should see:
```
╔════════════════════════════════════════════════╗
║   🧋 Boba Cheers Backend Server Started 🧋   ║
╠════════════════════════════════════════════════╣
║  Environment: development                      ║
║  Port: 5000                                    ║
║  URL: http://localhost:5000                    ║
╚════════════════════════════════════════════════╝
```

**✅ Backend is now running!**

### Optional: Open Prisma Studio (Database GUI)
In a new terminal:
```bash
cd "D:\Boba Cheers documentation\boba-cheers-backend"
npm run prisma:studio
```

Opens at: http://localhost:5555

You can view/edit all database records here! 🎨

---

## 🎨 Frontend Setup

### Step 1: Navigate to Frontend Folder
Open a **NEW TERMINAL** (keep backend running), then:
```bash
cd "D:\Boba Cheers documentation\boba-cheers-frontend"
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- Next.js 14, React 18
- Tailwind CSS, TypeScript
- Axios, Socket.io client
- Zustand, React Hook Form
- And all other dependencies (~40 packages)

**Expected Time:** 2-3 minutes

### Step 3: Start Frontend Server
```bash
npm run dev
```

You should see:
```
  ▲ Next.js 14.0.4
  - Local:        http://localhost:3000
  - Network:      http://192.168.x.x:3000

 ✓ Ready in 2.5s
```

**✅ Frontend is now running!**

---

## ✅ Verify Everything Works

### 1. Test Backend API
Open your browser or Postman:

**Health Check:**
```
GET http://localhost:5000/health
```

Should return:
```json
{
  "success": true,
  "message": "Server is healthy",
  "timestamp": "2025-12-03T..."
}
```

**Test Login:**
```
POST http://localhost:5000/api/v1/auth/login
Content-Type: application/json

{
  "phoneNumber": "+1234567890",
  "password": "password123"
}
```

Should return:
```json
{
  "success": true,
  "message": "Authentication successful",
  "data": {
    "user": { ... },
    "accessToken": "eyJhbG...",
    "refreshToken": "eyJhbG..."
  }
}
```

**Get Products:**
```
GET http://localhost:5000/api/v1/products
```

Should return 10 products! 🎉

### 2. Test Frontend
Open browser:
```
http://localhost:3000
```

You should see:
```
🧋 Boba Cheers
Multi-Outlet F&B Ordering Platform

[Customer Portal] [Store Admin] [Super Admin]

✅ Backend API Complete
✅ Real-time Socket.io
🚧 Frontend In Progress...
```

---

## 🎯 What to Test

### Backend API Endpoints (Use Postman/Insomnia)

**Authentication:**
```bash
# Register new user
POST http://localhost:5000/api/v1/auth/register
Body: { "phoneNumber": "+9876543210", "password": "test123" }

# Login user
POST http://localhost:5000/api/v1/auth/login
Body: { "phoneNumber": "+1234567890", "password": "password123" }

# Get profile (needs Authorization: Bearer <token>)
GET http://localhost:5000/api/v1/auth/profile
```

**Outlets:**
```bash
GET http://localhost:5000/api/v1/outlets
GET http://localhost:5000/api/v1/outlets/:id
```

**Products:**
```bash
# Get all products
GET http://localhost:5000/api/v1/products

# Get products for specific outlet
GET http://localhost:5000/api/v1/products?outletId=<outlet-id>

# Filter by category
GET http://localhost:5000/api/v1/products?category=MOCKTAILS
```

**Orders (Requires Authentication):**
```bash
# Create order
POST http://localhost:5000/api/v1/orders
Authorization: Bearer <your-token>
Body: {
  "outletId": "<outlet-id>",
  "orderType": "TAKEAWAY",
  "items": [
    {
      "productId": "<product-id>",
      "quantity": 2,
      "customizations": {}
    }
  ]
}

# Get my orders
GET http://localhost:5000/api/v1/orders
Authorization: Bearer <your-token>
```

---

## 🐛 Troubleshooting

### Issue: "Cannot connect to database"
**Solution:**
1. Verify PostgreSQL is running:
   ```bash
   psql -U aditya -h localhost -p 5432 -d boba
   ```
2. Check `.env` file has correct credentials
3. Ensure `boba` database exists

### Issue: "Port 5000 already in use"
**Solution:**
Change port in `.env`:
```
PORT=5001
```

### Issue: "Redis connection failed"
**Solution:**
Redis is optional for now. If not running, the app will still work but without caching.

To install Redis:
- **Windows:** Download from [redis.io](https://redis.io/download)
- **Mac:** `brew install redis && brew services start redis`
- **Linux:** `sudo apt install redis-server`

### Issue: "Module not found" errors
**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: Frontend won't start
**Solution:**
```bash
cd boba-cheers-frontend
rm -rf .next node_modules
npm install
npm run dev
```

---

## 📁 Project Structure Overview

```
D:\Boba Cheers documentation\
│
├── 📄 boba cheers documentation.pdf
├── 📄 Flow diagrams (.png files)
│
├── 🟢 boba-cheers-backend/          ← Backend API
│   ├── .env                          ← Database config (already set!)
│   ├── src/
│   │   ├── config/                   ← DB, Redis, Socket.io
│   │   ├── modules/                  ← API modules
│   │   │   ├── auth/
│   │   │   ├── orders/
│   │   │   ├── products/
│   │   │   ├── outlets/
│   │   │   ├── admins/
│   │   │   └── payments/
│   │   └── server.ts                 ← Entry point
│   └── prisma/
│       ├── schema.prisma             ← Database schema
│       └── seed.ts                   ← Test data
│
└── 🟡 boba-cheers-frontend/         ← Frontend App
    ├── .env.local                    ← API config (already set!)
    ├── src/
    │   ├── app/                      ← Next.js pages
    │   ├── lib/
    │   │   ├── api.ts                ← API client
    │   │   └── socket.ts             ← Socket.io client
    │   └── store/
    │       ├── authStore.ts          ← Auth state
    │       └── cartStore.ts          ← Cart state
    └── package.json
```

---

## 🎉 Success Checklist

After setup, you should have:

- ✅ Backend running at http://localhost:5000
- ✅ Frontend running at http://localhost:3000
- ✅ Database `boba` with 7 tables
- ✅ 10 products seeded
- ✅ 2 outlets created
- ✅ Test credentials working
- ✅ API responding to requests
- ✅ Prisma Studio accessible (optional)

---

## 📚 Next Steps

### Test the System:
1. ✅ Test user login via Postman
2. ✅ Create a test order
3. ✅ View orders in Prisma Studio
4. ✅ Test real-time Socket.io connection

### Continue Development:
- 🚧 Build frontend UI components
- 🚧 Customer portal pages
- 🚧 Kitchen dashboard
- 🚧 Admin dashboards

---

## 🆘 Need Help?

### Useful Commands:

**Backend:**
```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run prisma:studio    # Open database GUI
npm run prisma:migrate   # Run new migrations
```

**Frontend:**
```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run lint             # Check for errors
```

### Check Logs:
- Backend logs appear in the terminal
- Frontend logs in browser console (F12)

---

## 🎊 You're All Set!

Both backend and frontend are now configured and running with your database credentials.

**What works right now:**
- ✅ Full REST API with 25+ endpoints
- ✅ Real-time Socket.io
- ✅ Database with test data
- ✅ Authentication system
- ✅ Order management
- ✅ Admin features

**Ready to test!** 🚀

Open:
- API: http://localhost:5000/health
- Frontend: http://localhost:3000
- Prisma Studio: http://localhost:5555 (after running `npm run prisma:studio`)








