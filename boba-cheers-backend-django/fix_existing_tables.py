"""
Script to handle existing database tables.
Run this to either drop tables or fake migrations.
"""
import os
import django
from django.conf import settings

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'boba_cheers.settings')
django.setup()

from django.db import connection

def check_existing_tables():
    """Check what tables exist in the database."""
    with connection.cursor() as cursor:
        cursor.execute("""
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_schema = 'public'
            ORDER BY table_name;
        """)
        tables = cursor.fetchall()
        
        print("📊 Existing tables in database:")
        for table in tables:
            print(f"   - {table[0]}")
        
        return [table[0] for table in tables]

def drop_all_tables():
    """Drop all tables (WARNING: This deletes all data!)."""
    print("\n⚠️  WARNING: This will delete ALL tables and data!")
    response = input("Are you sure? Type 'yes' to continue: ")
    
    if response.lower() != 'yes':
        print("❌ Cancelled.")
        return False
    
    with connection.cursor() as cursor:
        # Drop all tables
        cursor.execute("""
            DO $$ DECLARE
                r RECORD;
            BEGIN
                FOR r IN (SELECT tablename FROM pg_tables WHERE schemaname = 'public') LOOP
                    EXECUTE 'DROP TABLE IF EXISTS ' || quote_ident(r.tablename) || ' CASCADE';
                END LOOP;
            END $$;
        """)
        
        print("✅ All tables dropped.")
        return True

if __name__ == '__main__':
    print("🔍 Checking existing database tables...\n")
    tables = check_existing_tables()
    
    if tables:
        print(f"\n⚠️  Found {len(tables)} existing tables.")
        print("\nOptions:")
        print("1. Drop all tables and start fresh (recommended for new setup)")
        print("2. Fake migrations (if tables match Django structure)")
        print("3. Exit")
        
        choice = input("\nEnter choice (1/2/3): ")
        
        if choice == '1':
            if drop_all_tables():
                print("\n✅ Now run: python manage.py migrate")
        elif choice == '2':
            print("\n📝 To fake migrations, run:")
            print("   python manage.py migrate --fake users")
            print("   python manage.py migrate --fake outlets")
            print("   python manage.py migrate --fake products")
            print("   python manage.py migrate --fake orders")
            print("   python manage.py migrate --fake admins")
        else:
            print("Exiting...")
    else:
        print("✅ No existing tables. You can run migrations normally.")






