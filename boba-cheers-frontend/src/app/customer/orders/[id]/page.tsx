'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Badge } from '@/components/Badge';
import { Coffee, CheckCircle2, Clock, ChefHat, Package, ArrowLeft, Home } from 'lucide-react';
import toast from 'react-hot-toast';
import { orderApi } from '@/lib/api';
import { useAuthStore } from '@/store/authStore';

interface OrderItem {
  id: string;
  product: {
    id: string;
    name: string;
    image_url: string | null;
  };
  quantity: number;
  customizations: Record<string, any>;
  item_price: string;
}

interface Order {
  id: string;
  outlet_name: string;
  order_type: string;
  order_type_display: string;
  table_number: string | null;
  status: 'PENDING' | 'PREPARING' | 'READY' | 'COMPLETED' | 'CANCELLED';
  status_display: string;
  total_amount: string;
  order_items: OrderItem[];
  created_at: string;
  updated_at: string;
}

const statusSteps = [
  { key: 'PENDING', label: 'Order Sent', icon: Package, color: 'bg-blue-500' },
  { key: 'PREPARING', label: 'Preparing', icon: ChefHat, color: 'bg-yellow-500' },
  { key: 'READY', label: 'Ready', icon: CheckCircle2, color: 'bg-green-500' },
  { key: 'COMPLETED', label: 'Completed', icon: CheckCircle2, color: 'bg-purple-500' },
];

export default function OrderTrackingPage() {
  const router = useRouter();
  const params = useParams();
  const { isAuthenticated } = useAuthStore();
  const orderId = params.id as string;
  
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [wsConnected, setWsConnected] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/customer/login');
      return;
    }

    loadOrder();
    connectWebSocket();

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [orderId, isAuthenticated, router]);

  const loadOrder = async () => {
    try {
      const response = await orderApi.getById(orderId);
      if (response.data.success && response.data.data) {
        setOrder(response.data.data);
      } else {
        toast.error('Order not found');
        router.push('/customer/orders');
      }
    } catch (error: any) {
      toast.error('Failed to load order');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const connectWebSocket = () => {
    // Use WS URL from env or default to Django Channels WebSocket
    const wsUrl = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:8000';
    const ws = new WebSocket(`${wsUrl}/ws/user/${orderId}/`);

    ws.onopen = () => {
      console.log('WebSocket connected');
      setWsConnected(true);
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        
        if (data.type === 'status_update') {
          // Update order status
          setOrder((prev) => {
            if (!prev) return prev;
            return {
              ...prev,
              status: data.status,
              updated_at: data.updated_at,
            };
          });

          // Show notification
          if (data.status === 'READY') {
            toast.success('🎉 Your order is ready!');
          } else if (data.status === 'PREPARING') {
            toast.success('👨‍🍳 Your order is being prepared!');
          } else if (data.status === 'COMPLETED') {
            toast.success('✅ Order completed! Thank you!');
          }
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
      
      // Attempt to reconnect after 3 seconds
      setTimeout(() => {
        if (orderId) {
          connectWebSocket();
        }
      }, 3000);
    };

    wsRef.current = ws;
  };

  const getStatusIndex = (status: string) => {
    return statusSteps.findIndex((step) => step.key === status);
  };

  const getCurrentStatusIndex = () => {
    if (!order) return -1;
    return getStatusIndex(order.status);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brand-cream-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">⏳</div>
          <p className="text-brand-brown-600">Loading order...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brand-cream-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-brand-brown-900 mb-4">Order not found</h2>
          <Link href="/customer/orders">
            <Button variant="primary">View All Orders</Button>
          </Link>
        </div>
      </div>
    );
  }

  const currentStatusIndex = getCurrentStatusIndex();

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-cream-50 to-white">
      {/* Header */}
      <header className="glass border-b border-brand-cream-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-brand-green-600 to-brand-green-700 rounded-full flex items-center justify-center">
                <Coffee className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-brand-green-700 to-brand-green-600 bg-clip-text text-transparent">
                Boba Cheers
              </span>
            </Link>
            <div className="flex items-center gap-2">
              {wsConnected ? (
                <div className="flex items-center gap-2 text-green-600 text-sm">
                  <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse" />
                  <span>Live</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <div className="w-2 h-2 bg-gray-400 rounded-full" />
                  <span>Connecting...</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link
          href="/customer/orders"
          className="inline-flex items-center gap-2 text-brand-brown-600 hover:text-brand-green-600 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="font-medium">Back to Orders</span>
        </Link>

        <div className="max-w-4xl mx-auto">
          {/* Order Header */}
          <Card variant="premium" className="mb-6">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-brand-brown-900 mb-2">
                    Order #{order.id.slice(0, 8)}
                  </h1>
                  <p className="text-brand-brown-600">
                    {order.outlet_name} • {order.order_type_display}
                    {order.table_number && ` • Table ${order.table_number}`}
                  </p>
                </div>
                <Badge
                  variant={order.status === 'COMPLETED' ? 'success' : 'default'}
                  className="text-lg px-4 py-2"
                >
                  {order.status_display}
                </Badge>
              </div>
              <div className="text-2xl font-bold text-brand-green-600">
                ${parseFloat(order.total_amount).toFixed(2)}
              </div>
            </div>
          </Card>

          {/* Status Progress Bar */}
          <Card variant="premium" className="mb-6">
            <div className="p-6">
              <h2 className="text-xl font-bold text-brand-brown-900 mb-6">
                Order Status
              </h2>
              <div className="relative">
                {/* Progress Line */}
                <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200">
                  <motion.div
                    className="h-full bg-brand-green-600"
                    initial={{ width: 0 }}
                    animate={{
                      width: `${((currentStatusIndex + 1) / statusSteps.length) * 100}%`,
                    }}
                    transition={{ duration: 0.5 }}
                  />
                </div>

                {/* Status Steps */}
                <div className="relative flex justify-between">
                  {statusSteps.map((step, index) => {
                    const isActive = index <= currentStatusIndex;
                    const isCurrent = index === currentStatusIndex;
                    const Icon = step.icon;

                    return (
                      <div key={step.key} className="flex flex-col items-center">
                        <motion.div
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            isActive
                              ? isCurrent
                                ? 'bg-brand-green-600 scale-110'
                                : step.color
                              : 'bg-gray-200'
                          } text-white shadow-lg`}
                          animate={{
                            scale: isCurrent ? [1, 1.1, 1] : 1,
                          }}
                          transition={{
                            duration: 2,
                            repeat: isCurrent ? Infinity : 0,
                          }}
                        >
                          <Icon className="w-6 h-6" />
                        </motion.div>
                        <p
                          className={`mt-2 text-sm font-semibold ${
                            isActive ? 'text-brand-brown-900' : 'text-gray-400'
                          }`}
                        >
                          {step.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Card>

          {/* Order Items */}
          <Card variant="premium" className="mb-6">
            <div className="p-6">
              <h2 className="text-xl font-bold text-brand-brown-900 mb-4">
                Order Items
              </h2>
              <div className="space-y-4">
                {order.order_items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-4 bg-brand-cream-50 rounded-lg"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-brand-cream-100 to-brand-cream-200 rounded-lg flex items-center justify-center text-3xl">
                      {item.product.image_url ? (
                        <img
                          src={item.product.image_url}
                          alt={item.product.name}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      ) : (
                        '🧋'
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-brand-brown-900">
                        {item.product.name}
                      </h3>
                      <p className="text-sm text-brand-brown-600">
                        Quantity: {item.quantity} × ${parseFloat(item.item_price).toFixed(2)}
                      </p>
                      {Object.keys(item.customizations).length > 0 && (
                        <p className="text-xs text-brand-brown-500 mt-1">
                          Customizations: {JSON.stringify(item.customizations)}
                        </p>
                      )}
                    </div>
                    <div className="text-lg font-bold text-brand-green-600">
                      ${(parseFloat(item.item_price) * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Actions */}
          <div className="flex gap-4">
            <Link href="/customer/menu" className="flex-1">
              <Button variant="primary" size="lg" className="w-full">
                <Home className="w-5 h-5 mr-2" />
                Order Again
              </Button>
            </Link>
            <Link href="/customer/orders" className="flex-1">
              <Button variant="outline" size="lg" className="w-full">
                View All Orders
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

