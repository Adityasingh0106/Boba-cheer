"""
WebSocket routing for orders.
"""
from django.urls import re_path
from . import consumers

websocket_urlpatterns = [
    re_path(r'ws/kitchen/(?P<outlet_id>[^/]+)/$', consumers.KitchenConsumer.as_asgi()),
    re_path(r'ws/user/(?P<order_id>[^/]+)/$', consumers.UserConsumer.as_asgi()),
]






