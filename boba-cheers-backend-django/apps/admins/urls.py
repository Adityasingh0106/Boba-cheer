"""
Admin URLs.
"""
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    StoreAdminViewSet,
    store_admin_login,
    user_list,
    toggle_user_block
)

router = DefaultRouter()
router.register(r'store-admins', StoreAdminViewSet, basename='store-admin')

app_name = 'admins'

urlpatterns = [
    path('', include(router.urls)),
    path('users/', user_list, name='user-list'),
    path('users/<uuid:user_id>/block/', toggle_user_block, name='toggle-user-block'),
]

