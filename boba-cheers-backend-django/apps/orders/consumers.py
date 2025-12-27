"""
WebSocket consumers for real-time order updates.
"""
import json
from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async
from django.contrib.auth import get_user_model

User = get_user_model()


class KitchenConsumer(AsyncWebsocketConsumer):
    """WebSocket consumer for kitchen dashboard."""
    
    async def connect(self):
        """Handle WebSocket connection for kitchen."""
        self.outlet_id = self.scope['url_route']['kwargs']['outlet_id']
        self.group_name = f'outlet_{self.outlet_id}'
        
        # Join outlet group
        await self.channel_layer.group_add(
            self.group_name,
            self.channel_name
        )
        
        await self.accept()
        
        await self.send(text_data=json.dumps({
            'type': 'joined',
            'outlet_id': self.outlet_id,
            'message': 'Connected to outlet orders'
        }))
    
    async def disconnect(self, close_code):
        """Handle WebSocket disconnection."""
        await self.channel_layer.group_discard(
            self.group_name,
            self.channel_name
        )
    
    async def new_order(self, event):
        """Receive new order event."""
        await self.send(text_data=json.dumps({
            'type': 'new_order',
            'data': event['order']
        }))
    
    async def receive(self, text_data):
        """Receive message from WebSocket."""
        data = json.loads(text_data)
        
        if data['type'] == 'update_order_status':
            # Handle status update from kitchen
            # This would typically update the order in the database
            # For now, just acknowledge
            await self.send(text_data=json.dumps({
                'type': 'status_update_ack',
                'order_id': data.get('order_id'),
                'status': data.get('status')
            }))


class UserConsumer(AsyncWebsocketConsumer):
    """WebSocket consumer for customer order tracking."""
    
    async def connect(self):
        """Handle WebSocket connection for user."""
        self.order_id = self.scope['url_route']['kwargs']['order_id']
        self.group_name = f'order_{self.order_id}'
        
        # Join order group
        await self.channel_layer.group_add(
            self.group_name,
            self.channel_name
        )
        
        await self.accept()
        
        await self.send(text_data=json.dumps({
            'type': 'connected',
            'order_id': self.order_id,
            'message': 'Tracking order'
        }))
    
    async def disconnect(self, close_code):
        """Handle WebSocket disconnection."""
        await self.channel_layer.group_discard(
            self.group_name,
            self.channel_name
        )
    
    async def status_update(self, event):
        """Receive status update event."""
        await self.send(text_data=json.dumps({
            'type': 'status_update',
            'order_id': event['order_id'],
            'status': event['status'],
            'updated_at': event['updated_at']
        }))






