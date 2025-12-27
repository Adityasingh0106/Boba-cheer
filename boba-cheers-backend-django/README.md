# 🧋 Boba Cheers Backend (Django)

Django REST API for the Boba Cheers Multi-Outlet Food & Beverage Ordering Platform.

## 🛠️ Tech Stack

- **Framework:** Django 5.0 + Django REST Framework
- **Language:** Python 3.11+
- **Database:** PostgreSQL
- **Real-Time:** Django Channels (WebSocket)
- **Background Jobs:** Celery + Redis
- **Authentication:** JWT (djangorestframework-simplejwt)
- **API Docs:** drf-spectacular (Swagger/OpenAPI)

## 📋 Prerequisites

- Python 3.11+ installed
- PostgreSQL 16+ running
- Redis server (optional, for Channels/Celery)
- pip package manager

## 🚀 Quick Start

### 1. Create Virtual Environment

```bash
cd boba-cheers-backend-django
python -m venv venv

# Windows
venv\Scripts\activate

# Mac/Linux
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Environment Setup

Create `.env` file:

```bash
cp .env.example .env
```

Update `.env` with your database credentials:
```env
DB_NAME=boba
DB_USER=aditya
DB_PASSWORD=aditya123
DB_HOST=localhost
DB_PORT=5432
```

### 4. Database Setup

```bash
# Create migrations
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Create superuser (optional)
python manage.py createsuperuser
```

### 5. Load Seed Data

```bash
python manage.py loaddata fixtures/initial_data.json
```

### 6. Start Development Server

```bash
# Start Django server
python manage.py runserver

# In another terminal, start Celery worker (optional)
celery -A boba_cheers worker -l info

# Start Channels/WebSocket server (for real-time)
daphne -b 0.0.0.0 -p 8000 boba_cheers.asgi:application
```

Server will start at `http://localhost:8000`

## 📁 Project Structure

```
boba-cheers-backend-django/
├── boba_cheers/          # Project settings
│   ├── settings.py       # Django settings
│   ├── urls.py           # URL routing
│   ├── asgi.py           # ASGI (WebSocket)
│   ├── wsgi.py           # WSGI (HTTP)
│   └── celery_app.py     # Celery config
├── apps/
│   ├── users/            # User authentication
│   ├── outlets/          # Store locations
│   ├── products/         # Menu products
│   ├── orders/           # Order management
│   ├── admins/           # Admin operations
│   ├── payments/         # Payment processing
│   └── health/           # Health check
├── manage.py
└── requirements.txt
```

## 🔌 API Endpoints

### Health Check
- `GET /health/` - Server health status

### Authentication
- `POST /api/v1/auth/register/` - Register new user
- `POST /api/v1/auth/login/` - User login
- `POST /api/v1/auth/admin/login/` - Store admin login
- `GET /api/v1/auth/profile/` - Get current user profile

### Outlets
- `GET /api/v1/outlets/` - List all outlets
- `GET /api/v1/outlets/{id}/` - Get outlet details

### Products
- `GET /api/v1/products/` - List products (filter by outletId, category)
- `GET /api/v1/products/{id}/` - Get product details
- `PATCH /api/v1/products/{id}/stock/` - Toggle stock (store admin)

### Orders
- `POST /api/v1/orders/` - Create order
- `GET /api/v1/orders/` - List orders
- `GET /api/v1/orders/{id}/` - Get order details
- `PATCH /api/v1/orders/{id}/status/` - Update order status

### Admin
- `GET /api/v1/admin/store-admins/` - List store admins
- `POST /api/v1/admin/store-admins/` - Create store admin
- `PATCH /api/v1/admin/users/{id}/block/` - Block/unblock user

### API Documentation
- `GET /api/schema/` - OpenAPI schema
- `GET /api/docs/` - Swagger UI

## 🔐 Authentication

The API uses JWT Bearer tokens:

```bash
Authorization: Bearer <your_access_token>
```

Access tokens expire in 15 minutes. Refresh tokens last 7 days.

## 🌐 WebSocket (Django Channels)

### Kitchen Namespace (`/ws/kitchen/`)
- Connect with `outlet_id` in query params
- Receive `new_order` events
- Send `update_order_status` events

### User Namespace (`/ws/user/`)
- Connect with `order_id` in query params
- Receive `status_update` events

## 🧪 Testing

```bash
# Run tests
python manage.py test

# Run with coverage
coverage run --source='.' manage.py test
coverage report
```

## 📜 Management Commands

```bash
python manage.py runserver          # Start development server
python manage.py makemigrations     # Create migrations
python manage.py migrate            # Apply migrations
python manage.py createsuperuser    # Create admin user
python manage.py shell              # Django shell
python manage.py collectstatic      # Collect static files
```

## 🐳 Docker Support (Coming Soon)

```bash
docker-compose up
```

## 🔒 Security Features

- ✅ CSRF protection
- ✅ SQL injection prevention (Django ORM)
- ✅ XSS protection
- ✅ JWT authentication
- ✅ Password hashing (Django's PBKDF2)
- ✅ CORS configuration
- ✅ User blocking system

## 📝 License

MIT






