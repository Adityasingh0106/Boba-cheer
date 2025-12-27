'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/Card';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Coffee, CheckCircle, ChefHat, Package, Bell, LogOut, Volume2, VolumeX } from 'lucide-react';
import toast from 'react-hot-toast';
import { orderApi } from '@/lib/api';
import { useAuthStore } from '@/store/authStore';

interface OrderItem {
  product_name: string;
  quantity: number;
  customizations: Record<string, any>;
}

interface Order {
  id: string;
  outlet_id: string;
  order_type: string;
  table_number: string | null;
  status: 'PENDING' | 'PREPARING' | 'READY' | 'COMPLETED' | 'CANCELLED';
  total_amount: string;
  items: OrderItem[];
  created_at: string;
  isNew?: boolean;
}

const statusColumns = [
  { key: 'PENDING', label: 'Pending', color: 'bg-pink-500', bgColor: 'bg-pink-500/20', borderColor: 'border-pink-500' },
  { key: 'PREPARING', label: 'Preparing', color: 'bg-yellow-500', bgColor: 'bg-yellow-500/20', borderColor: 'border-yellow-500' },
  { key: 'READY', label: 'Ready', color: 'bg-green-500', bgColor: 'bg-green-500/20', borderColor: 'border-green-500' },
  { key: 'COMPLETED', label: 'Complete', color: 'bg-gray-500', bgColor: 'bg-gray-500/20', borderColor: 'border-gray-500' },
];

export default function KitchenDashboardPage() {
  const router = useRouter();
  const { user, logout, isAuthenticated } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [wsConnected, setWsConnected] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const wsRef = useRef<WebSocket | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const outletId = user?.outletId;

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'store_admin') {
      router.push('/admin/login');
      return;
    }

    if (!outletId) {
      toast.error('No outlet assigned');
      return;
    }

    loadOrders();
    connectWebSocket();
    setupAudio();

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [isAuthenticated, user, outletId, router]);

  const setupAudio = () => {
    // Create audio element for alerts
    const audio = new Audio();
    // Use a simple beep sound (can be replaced with actual audio file)
    audio.src = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBTGH0fPTgjMGHm7A7+OZUhAMT6fk8LplHAY4kdfyzHksBSR3x/DdkEAKFF606euoVRQKRp/g8r5sIQUxh9Hz04IzBh5uwO/jmVIQDE+n5PC6ZRwGOJHX8sx5LAUkd8fw3ZBAC';
    audio.volume = 0.7;
    audioRef.current = audio;
  };

  const playAudioAlert = () => {
    if (audioEnabled && audioRef.current) {
      audioRef.current.play().catch((error) => {
        console.error('Error playing audio:', error);
      });
    }
  };

  const loadOrders = async () => {
    if (!outletId) return;
    
    try {
      const response = await orderApi.getAll({ outletId });
      if (response.data.success && response.data.data) {
        // Map backend response to frontend format
        // Backend returns 'order_items', frontend expects 'items'
        const mappedOrders = response.data.data.map((order: any) => ({
          ...order,
          items: order.order_items || order.items || [],
        }));
        setOrders(mappedOrders);
      }
    } catch (error: any) {
      toast.error('Failed to load orders');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const connectWebSocket = () => {
    if (!outletId) return;

    // Use WS URL from env or default to Django Channels WebSocket
    const wsUrl = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:8000';
    const ws = new WebSocket(`${wsUrl}/ws/kitchen/${outletId}/`);

    ws.onopen = () => {
      console.log('Kitchen WebSocket connected');
      setWsConnected(true);
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        
        if (data.type === 'new_order') {
          // New order received - play audio alert
          playAudioAlert();
          
          // Add new order with highlight
          // Map backend response: order_items -> items
          const newOrder: Order = {
            ...data.data,
            items: data.data.order_items || data.data.items || [],
            isNew: true,
          };
          
          setOrders((prev) => [newOrder, ...prev]);
          
          // Remove highlight after 5 seconds
          setTimeout(() => {
            setOrders((prev) =>
              prev.map((order) =>
                order.id === newOrder.id ? { ...order, isNew: false } : order
              )
            );
          }, 5000);
          
          toast.success('🔔 New order received!');
        }
      } catch (error) {
        console.error('Error parsing WebSocket message:', error);
      }
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
      setWsConnected(false);
    };

    ws.onclose = () => {
      console.log('WebSocket disconnected');
      setWsConnected(false);
      
      // Attempt to reconnect
      setTimeout(() => {
        if (outletId) {
          connectWebSocket();
        }
      }, 3000);
    };

    wsRef.current = ws;
  };

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const response = await orderApi.updateStatus(orderId, newStatus);
      if (response.data.success) {
        setOrders((prev) =>
          prev.map((order) =>
            order.id === orderId ? { ...order, status: newStatus as any, isNew: false } : order
          )
        );
        toast.success('Order status updated');
      }
    } catch (error: any) {
      toast.error('Failed to update order status');
      console.error(error);
    }
  };

  const getOrdersByStatus = (status: string) => {
    return orders.filter((order) => order.status === status);
  };

  const handleLogout = () => {
    logout();
    router.push('/admin/login');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brand-cream-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">⏳</div>
          <p className="text-brand-brown-600">Loading kitchen dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="border-b border-gray-700 sticky top-0 z-50 bg-gray-800/95 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                <Coffee className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Orders</h1>
                <p className="text-sm text-gray-400">Kitchen Management</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {wsConnected ? (
                  <div className="flex items-center gap-2 text-green-400 text-sm">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span>Live</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <div className="w-2 h-2 bg-gray-500 rounded-full" />
                    <span>Connecting...</span>
                  </div>
                )}
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAudioEnabled(!audioEnabled)}
                title={audioEnabled ? 'Disable audio alerts' : 'Enable audio alerts'}
                className="border-gray-600 text-gray-300 hover:bg-gray-700"
              >
                {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </Button>
              
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleLogout}
                className="border-gray-600 text-gray-300 hover:bg-gray-700"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Kanban Board */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statusColumns.map((column) => {
            const columnOrders = getOrdersByStatus(column.key);
            
            return (
              <div key={column.key} className="flex flex-col">
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <h2 className="text-lg font-bold text-white">
                      {column.label}
                    </h2>
                    <Badge variant="default" className="ml-auto bg-gray-700 text-gray-300">
                      {columnOrders.length}
                    </Badge>
                  </div>
                </div>
                
                <div className="flex-1 space-y-3 overflow-y-auto max-h-[calc(100vh-250px)]">
                  <AnimatePresence>
                    {columnOrders.map((order) => (
                      <motion.div
                        key={order.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className={order.isNew ? 'animate-pulse' : ''}
                      >
                        <Card
                          variant="glass"
                          className={`p-4 bg-gray-800 border-2 ${
                            order.isNew
                              ? `${column.borderColor} ring-4 ${column.borderColor} shadow-lg`
                              : 'border-gray-700'
                          }`}
                        >
                          <div className="space-y-3">
                            {/* Order Header */}
                            <div className="flex items-start justify-between">
                              <div>
                                <h3 className="font-bold text-white text-sm">
                                  {order.order_type === 'DINE_IN' ? 'Table' : 'Store'}
                                </h3>
                                {order.table_number && (
                                  <p className="text-xs text-gray-400">
                                    {order.table_number}
                                  </p>
                                )}
                                <p className="text-xs text-gray-500 mt-1">
                                  {new Date(order.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </p>
                              </div>
                              {order.isNew && (
                                <Badge variant="info" className="animate-bounce bg-pink-500 text-white">
                                  <Bell className="w-3 h-3" />
                                  NEW
                                </Badge>
                              )}
                            </div>

                            {/* Order Items */}
                            <div className="space-y-1">
                              {order.items.slice(0, 2).map((item, idx) => (
                                <div key={idx} className="text-xs text-gray-300">
                                  {item.quantity}x {item.product_name}
                                </div>
                              ))}
                              {order.items.length > 2 && (
                                <div className="text-xs text-gray-500">
                                  +{order.items.length - 2} more
                                </div>
                              )}
                            </div>

                            {/* Total */}
                            <div className="pt-2 border-t border-gray-700">
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-white text-sm">
                                  ${parseFloat(order.total_amount).toFixed(2)}
                                </span>
                              </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2 pt-2">
                              {order.status === 'PENDING' && (
                                <Button
                                  variant="primary"
                                  size="sm"
                                  className="flex-1 bg-pink-500 hover:bg-pink-600 text-white"
                                  onClick={() => updateOrderStatus(order.id, 'PREPARING')}
                                >
                                  <ChefHat className="w-4 h-4 mr-1" />
                                  Accept
                                </Button>
                              )}
                              {order.status === 'PREPARING' && (
                                <Button
                                  variant="primary"
                                  size="sm"
                                  className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white"
                                  onClick={() => updateOrderStatus(order.id, 'READY')}
                                >
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Ready
                                </Button>
                              )}
                              {order.status === 'READY' && (
                                <Button
                                  variant="primary"
                                  size="sm"
                                  className="flex-1 bg-green-500 hover:bg-green-600 text-white"
                                  onClick={() => updateOrderStatus(order.id, 'COMPLETED')}
                                >
                                  <Package className="w-4 h-4 mr-1" />
                                  Complete
                                </Button>
                              )}
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  
                  {columnOrders.length === 0 && (
                    <div className="text-center py-8 text-gray-500 text-sm">
                      No orders
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
