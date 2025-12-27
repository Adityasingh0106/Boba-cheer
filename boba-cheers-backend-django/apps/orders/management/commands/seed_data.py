"""
Management command to seed database with initial data.
"""
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from apps.outlets.models import Outlet
from apps.admins.models import StoreAdmin
from apps.products.models import Product, ProductCategory
from decimal import Decimal

User = get_user_model()


class Command(BaseCommand):
    help = 'Seed database with initial data'

    def handle(self, *args, **options):
        self.stdout.write('Seeding database...')

        # Create outlets
        outlet1, created = Outlet.objects.get_or_create(
            name='Downtown Branch',
            defaults={
                'address': '123 Main Street, City Center',
                'is_active': True
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS('[OK] Created outlet: Downtown Branch'))
        else:
            self.stdout.write('[INFO] Outlet already exists: Downtown Branch')

        outlet2, created = Outlet.objects.get_or_create(
            name='Mall Branch',
            defaults={
                'address': '456 Shopping Mall, Level 2',
                'is_active': True
            }
        )
        if created:
            self.stdout.write(self.style.SUCCESS('[OK] Created outlet: Mall Branch'))
        else:
            self.stdout.write('[INFO] Outlet already exists: Mall Branch')

        # Create store admins
        admin1, created = StoreAdmin.objects.get_or_create(
            username='downtown_admin',
            defaults={
                'outlet': outlet1,
                'is_active': True
            }
        )
        if created:
            admin1.set_password('password123')
            admin1.save()
            self.stdout.write(self.style.SUCCESS('[OK] Created store admin: downtown_admin'))
        else:
            self.stdout.write('[INFO] Store admin already exists: downtown_admin')

        admin2, created = StoreAdmin.objects.get_or_create(
            username='mall_admin',
            defaults={
                'outlet': outlet2,
                'is_active': True
            }
        )
        if created:
            admin2.set_password('password123')
            admin2.save()
            self.stdout.write(self.style.SUCCESS('[OK] Created store admin: mall_admin'))
        else:
            self.stdout.write('[INFO] Store admin already exists: mall_admin')

        # Create products
        products_data = [
            # Mocktails
            {'name': 'Strawberry Mojito', 'category': ProductCategory.MOCKTAILS, 'price': 250, 'description': 'Fresh strawberries with mint and lime'},
            {'name': 'Blue Lagoon', 'category': ProductCategory.MOCKTAILS, 'price': 280, 'description': 'Blue curacao mocktail with lemon'},
            
            # Milkshakes
            {'name': 'Chocolate Oreo Shake', 'category': ProductCategory.MILKSHAKES, 'price': 220, 'description': 'Rich chocolate shake with crushed Oreos'},
            {'name': 'Mango Shake', 'category': ProductCategory.MILKSHAKES, 'price': 200, 'description': 'Creamy mango shake'},
            
            # Refreshers
            {'name': 'Lemon Iced Tea', 'category': ProductCategory.REFRESHERS, 'price': 150, 'description': 'Refreshing lemon-flavored iced tea'},
            {'name': 'Peach Iced Tea', 'category': ProductCategory.REFRESHERS, 'price': 160, 'description': 'Sweet peach-flavored iced tea'},
            
            # Snacks
            {'name': 'French Fries', 'category': ProductCategory.SNACKS, 'price': 120, 'description': 'Crispy golden french fries'},
            {'name': 'Cheese Nachos', 'category': ProductCategory.SNACKS, 'price': 180, 'description': 'Tortilla chips with cheese sauce'},
            
            # Waffles
            {'name': 'Belgian Waffle', 'category': ProductCategory.WAFFLES, 'price': 240, 'description': 'Classic Belgian waffle with maple syrup'},
            {'name': 'Nutella Waffle', 'category': ProductCategory.WAFFLES, 'price': 280, 'description': 'Waffle topped with Nutella and banana'},
        ]

        products_created = 0
        for product_data in products_data:
            product, created = Product.objects.get_or_create(
                name=product_data['name'],
                defaults={
                    'category': product_data['category'],
                    'base_price': Decimal(str(product_data['price'])),
                    'description': product_data['description'],
                    'global_active': True
                }
            )
            if created:
                products_created += 1

        if products_created > 0:
            self.stdout.write(self.style.SUCCESS(f'[OK] Created {products_created} products'))
        else:
            self.stdout.write('[INFO] All products already exist')

        # Create test user
        user, created = User.objects.get_or_create(
            phone_number='+1234567890',
            defaults={
                'is_blocked': False
            }
        )
        if created:
            user.set_password('password123')
            user.save()
            self.stdout.write(self.style.SUCCESS('[OK] Created test user'))
        else:
            self.stdout.write('[INFO] Test user already exists')

        self.stdout.write('\n[SUCCESS] Seeding completed successfully!\n')
        self.stdout.write('Test Credentials:')
        self.stdout.write('=' * 60)
        self.stdout.write('Customer:')
        self.stdout.write('  Phone: +1234567890')
        self.stdout.write('  Password: password123\n')
        self.stdout.write('Store Admin (Downtown):')
        self.stdout.write('  Username: downtown_admin')
        self.stdout.write('  Password: password123\n')
        self.stdout.write('Store Admin (Mall):')
        self.stdout.write('  Username: mall_admin')
        self.stdout.write('  Password: password123')
        self.stdout.write('=' * 60 + '\n')





