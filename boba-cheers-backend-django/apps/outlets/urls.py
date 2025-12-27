"""
Outlet URLs.
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import OutletViewSet

router = DefaultRouter()
router.register(r'', OutletViewSet, basename='outlet')

app_name = 'outlets'

urlpatterns = [
    path('', include(router.urls)),
]






