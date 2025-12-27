# 🧋 Boba Cheers Frontend

Frontend application for the Boba Cheers Multi-Outlet Food & Beverage Ordering Platform.

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **State Management:** Zustand
- **Real-Time:** Socket.io Client
- **HTTP Client:** Axios
- **Forms:** React Hook Form + Zod

## 📋 Prerequisites

- Node.js 20+ installed
- Backend server running (`http://localhost:5000`)
- npm or yarn package manager

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Create `.env.local` file:

```bash
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

### 3. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/                 # Next.js App Router
│   ├── customer/        # Customer portal pages
│   ├── admin/           # Store admin pages
│   └── super-admin/     # Super admin pages
├── components/          # Reusable components
│   ├── ui/              # shadcn/ui components
│   ├── customer/        # Customer-specific
│   └── admin/           # Admin-specific
├── lib/                 # Utilities
│   ├── api.ts           # Axios client
│   ├── socket.ts        # Socket.io client
│   └── utils.ts         # Helper functions
├── store/               # Zustand stores
│   ├── authStore.ts
│   ├── cartStore.ts
│   └── orderStore.ts
└── types/               # TypeScript types
```

## 🎨 Features

### Customer Portal
- ✅ Phone-based authentication
- ✅ Outlet & table selection
- ✅ Menu browsing with filters
- ✅ Product customization
- ✅ Cart management
- ✅ Real-time order tracking

### Store Admin Dashboard
- ✅ Kitchen order dashboard (Kanban)
- ✅ Real-time audio alerts
- ✅ Order status management
- ✅ Local stock control

### Super Admin Dashboard
- ✅ Outlet management
- ✅ Global menu management
- ✅ Staff management
- ✅ User blocking system

## 🔌 API Integration

The app connects to the backend at `http://localhost:5000/api/v1`

### Available Endpoints
- `POST /auth/login` - User login
- `GET /products?outletId=xxx` - Get menu
- `POST /orders` - Create order
- `PATCH /orders/:id/status` - Update status

## 🌐 Socket.io Events

### Kitchen Namespace (`/kitchen`)
- `join-outlet` - Join outlet room
- `new-order` - Receive new orders
- `update-order-status` - Update status

### User Namespace (`/user`)
- `track-order` - Track order
- `status-update` - Receive updates

## 📜 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
npm run format       # Format with Prettier
```

## 📝 License

MIT








