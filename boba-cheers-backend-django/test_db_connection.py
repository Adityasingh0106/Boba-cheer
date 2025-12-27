"""
Quick script to test database connection.
Run this to verify your database is connected.
"""
import os
import django
from django.conf import settings

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'boba_cheers.settings')
django.setup()

from django.db import connection

def test_connection():
    """Test database connection."""
    try:
        # Try to connect
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
            result = cursor.fetchone()
        
        print("✅ Database connection successful!")
        print(f"✅ Database: {settings.DATABASES['default']['NAME']}")
        print(f"✅ Host: {settings.DATABASES['default']['HOST']}")
        print(f"✅ Port: {settings.DATABASES['default']['PORT']}")
        print(f"✅ User: {settings.DATABASES['default']['USER']}")
        
        # Check if tables exist
        with connection.cursor() as cursor:
            cursor.execute("""
                SELECT table_name 
                FROM information_schema.tables 
                WHERE table_schema = 'public'
                ORDER BY table_name;
            """)
            tables = cursor.fetchall()
            
            if tables:
                print(f"\n✅ Found {len(tables)} tables in database:")
                for table in tables:
                    print(f"   - {table[0]}")
            else:
                print("\n⚠️  No tables found. Run migrations:")
                print("   python manage.py makemigrations")
                print("   python manage.py migrate")
        
        return True
        
    except Exception as e:
        print(f"❌ Database connection failed!")
        print(f"Error: {str(e)}")
        print("\n🔧 Troubleshooting:")
        print("1. Check if PostgreSQL is running")
        print("2. Verify .env file has correct credentials:")
        print("   DB_NAME=boba")
        print("   DB_USER=aditya")
        print("   DB_PASSWORD=aditya123")
        print("   DB_HOST=localhost")
        print("   DB_PORT=5432")
        print("3. Test connection manually:")
        print("   psql -U aditya -h localhost -p 5432 -d boba")
        return False

if __name__ == '__main__':
    print("🔍 Testing database connection...\n")
    test_connection()






