"""
WSGI config for Boba Cheers project.
"""
import os
from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'boba_cheers.settings')

application = get_wsgi_application()






