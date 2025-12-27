"""
Python script to reset database - drops all tables.
Run this: python reset_database.py
"""
import os
import django
import sys

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'boba_cheers.settings')
django.setup()

from django.db import connection

def reset_database():
    """Drop all tables in the database."""
    print("Resetting database...")
    print("WARNING: This will DELETE all existing tables and data!")
    
    confirm = input("\nType 'yes' to continue: ")
    if confirm.lower() != 'yes':
        print("Cancelled.")
        return False
    
    try:
        with connection.cursor() as cursor:
            # Drop all tables
            print("\nDropping all tables...")
            cursor.execute("""
                DO $$ DECLARE
                    r RECORD;
                BEGIN
                    FOR r IN (SELECT tablename FROM pg_tables WHERE schemaname = 'public') LOOP
                        EXECUTE 'DROP TABLE IF EXISTS ' || quote_ident(r.tablename) || ' CASCADE';
                    END LOOP;
                END $$;
            """)
            
            # Also drop sequences
            cursor.execute("""
                DO $$ DECLARE
                    r RECORD;
                BEGIN
                    FOR r IN (SELECT sequence_name FROM information_schema.sequences WHERE sequence_schema = 'public') LOOP
                        EXECUTE 'DROP SEQUENCE IF EXISTS ' || quote_ident(r.sequence_name) || ' CASCADE';
                    END LOOP;
                END $$;
            """)
            
            print("SUCCESS: All tables dropped successfully!")
            print("\nDatabase is now empty and ready for Django migrations.")
            print("\nNext steps:")
            print("   python manage.py migrate")
            print("   python manage.py seed_data")
            return True
            
    except Exception as e:
        print(f"ERROR: {str(e)}")
        return False

if __name__ == '__main__':
    reset_database()

