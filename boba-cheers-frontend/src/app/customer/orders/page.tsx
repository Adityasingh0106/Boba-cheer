'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/Card';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Coffee, Clock, CheckCircle, Truck, MapPin, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { orderApi } from '@/lib/api';
import { useAuthStore } from '@/store/authStore';

interface OrderItem {
  id: string;
  product: {
    name: string;
  };
  quantity: number;
  item_price: string;
}

interface Order {
  id: string;
  outlet_name: string;
  order_type_display: string;
  status: string;
  status_display: string;
  total_amount: string;
  order_items: OrderItem[];
  created_at: string;
}

const statusConfig: Record<string, { label: string; variant: 'warning' | 'info' | 'success' | 'default'; icon: any; color: string }> = {
  PENDING: {
    label: 'Pending',
    variant: 'warning',
    icon: Clock,
    color: 'text-yellow-600',
  },
  PREPARING: {
    label: 'Preparing',
    variant: 'info',
    icon: Coffee,
    color: 'text-blue-600',
  },
  READY: {
    label: 'Ready',
    variant: 'success',
    icon: CheckCircle,
    color: 'text-green-600',
  },
  COMPLETED: {
    label: 'Completed',
    variant: 'default',
    icon: Truck,
    color: 'text-brand-green-600',
  },
  CANCELLED: {
    label: 'Cancelled',
    variant: 'danger',
    icon: Clock,
    color: 'text-red-600',
  },
};

export default function OrdersPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/customer/login');
      return;
    }

    loadOrders();
  }, [isAuthenticated, router]);

  const loadOrders = async () => {
    try {
      const response = await orderApi.getAll();
      if (response.data.success && response.data.data) {
        setOrders(response.data.data);
      }
    } catch (error: any) {
      toast.error('Failed to load orders');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brand-cream-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">⏳</div>
          <p className="text-brand-brown-600">Loading orders...</p>
        </div>
      </div>
    );
  }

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

            <Link href="/customer/menu">
              <Button variant="primary" size="md">
                Order Again
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-brand-brown-900 mb-2">
            My Orders
          </h1>
          <p className="text-brand-brown-600">
            Track and manage your orders
          </p>
        </div>

        {/* Orders List */}
        <div className="space-y-6 max-w-4xl">
          {orders.map((order) => {
            const statusInfo = statusConfig[order.status] || statusConfig.PENDING;
            const StatusIcon = statusInfo.icon;

            return (
              <Card key={order.id} variant="premium" hover>
                <CardContent className="p-6">
                  {/* Order Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-brand-brown-900 mb-1">
                        Order #{order.id.slice(0, 8)}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-brand-brown-600">
                        <span>{formatDate(order.created_at)}</span>
                        <span>{formatTime(order.created_at)}</span>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{order.outlet_name}</span>
                        </div>
                        <span>• {order.order_type_display}</span>
                      </div>
                    </div>
                    <Badge variant={statusInfo.variant}>
                      <StatusIcon className="w-4 h-4" />
                      {statusInfo.label}
                    </Badge>
                  </div>

                  {/* Order Items */}
                  <div className="space-y-2 mb-4">
                    {order.order_items.map((item) => (
                      <div key={item.id} className="flex justify-between text-brand-brown-700">
                        <span>
                          {item.quantity}x {item.product.name}
                        </span>
                        <span className="font-semibold">
                          ${(parseFloat(item.item_price) * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Order Footer */}
                  <div className="pt-4 border-t border-brand-cream-200 flex items-center justify-between">
                    <div className="text-2xl font-bold text-brand-green-600">
                      ${parseFloat(order.total_amount).toFixed(2)}
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/customer/orders/${order.id}`}>
                        <Button variant="outline" size="md">
                          View Details
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </Link>
                      {order.status === 'COMPLETED' && (
                        <Button variant="primary" size="md">
                          Reorder
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Progress Indicator for Active Orders */}
                  {(order.status === 'PENDING' || order.status === 'PREPARING' || order.status === 'READY') && (
                    <div className="mt-4 pt-4 border-t border-brand-cream-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-brand-brown-700">
                          Order Progress
                        </span>
                        <span className="text-sm text-brand-brown-600">
                          {order.status === 'PENDING' && 'Just placed'}
                          {order.status === 'PREPARING' && 'Being prepared'}
                          {order.status === 'READY' && 'Ready for pickup'}
                        </span>
                      </div>
                      <div className="w-full h-2 bg-brand-cream-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-brand-green-500 to-brand-green-600 rounded-full transition-all duration-500"
                          style={{
                            width:
                              order.status === 'PENDING'
                                ? '25%'
                                : order.status === 'PREPARING'
                                ? '60%'
                                : '100%',
                          }}
                        />
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {orders.length === 0 && (
          <div className="text-center py-16">
            <div className="text-8xl mb-6">📦</div>
            <h2 className="text-3xl font-bold text-brand-brown-900 mb-4">
              No orders yet
            </h2>
            <p className="text-lg text-brand-brown-600 mb-8">
              Start ordering your favorite drinks and snacks!
            </p>
            <Link href="/customer/menu">
              <Button variant="primary" size="lg">
                Browse Menu
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
