'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/Card';
import { Coffee, Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';
import { orderApi, paymentApi } from '@/lib/api';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';

export default function CartPage() {
  const router = useRouter();
  const { items, outletId, orderType, tableNumber, updateQuantity, removeItem, clearCart, getTotalAmount } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/customer/login');
      return;
    }

    if (!outletId || !orderType) {
      router.push('/customer/select-context');
      return;
    }

    if (items.length === 0) {
      // Cart is empty, but don't redirect - show empty state
    }
  }, [isAuthenticated, outletId, orderType, items.length, router]);

  const handleQuantityChange = (productId: string, change: number) => {
    const item = items.find((i) => i.productId === productId);
    if (!item) return;

    const newQuantity = item.quantity + change;
    if (newQuantity <= 0) {
      removeItem(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const subtotal = getTotalAmount();
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  const handleCheckout = async () => {
    if (!outletId || !orderType) {
      toast.error('Please select order context');
      router.push('/customer/select-context');
      return;
    }

    setIsLoading(true);
    try {
      // Create order
      const orderData = {
        outlet_id: outletId,
        order_type: orderType,
        table_number: orderType === 'DINE_IN' ? tableNumber : null,
        items: items.map((item) => ({
          product_id: item.productId,
          quantity: item.quantity,
          customizations: item.customizations,
        })),
      };

      const orderResponse = await orderApi.create(orderData);
      
      if (orderResponse.data.success && orderResponse.data.data) {
        const order = orderResponse.data.data;
        
        // Create payment order (mock for now)
        const paymentResponse = await paymentApi.createOrder({
          orderId: order.id,
          amount: total,
        });

        if (paymentResponse.data.success) {
          // For now, just mock payment success
          await paymentApi.mockSuccess(order.id);
          
          toast.success('Order placed successfully!');
          clearCart();
          router.push(`/customer/orders/${order.id}`);
        } else {
          toast.error('Payment initialization failed');
        }
      } else {
        toast.error(orderResponse.data.message || 'Failed to create order');
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Checkout failed. Please try again.';
      toast.error(errorMessage);
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-brand-cream-50 to-white">
        <header className="glass border-b border-brand-cream-200">
          <div className="container mx-auto px-4 py-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-brand-green-600 to-brand-green-700 rounded-full flex items-center justify-center">
                <Coffee className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-brand-green-700 to-brand-green-600 bg-clip-text text-transparent">
                Boba Cheers
              </span>
            </Link>
          </div>
        </header>

        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <div className="text-8xl mb-6">🛒</div>
            <h1 className="text-4xl font-bold text-brand-brown-900 mb-4">
              Your cart is empty
            </h1>
            <p className="text-lg text-brand-brown-600 mb-8">
              Looks like you haven't added anything to your cart yet
            </p>
            <Link href="/customer/menu">
              <Button variant="primary" size="lg">
                <ShoppingBag className="w-5 h-5" />
                Browse Menu
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-cream-50 to-white">
      {/* Header */}
      <header className="glass border-b border-brand-cream-200">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-brand-green-600 to-brand-green-700 rounded-full flex items-center justify-center">
              <Coffee className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-brand-green-700 to-brand-green-600 bg-clip-text text-transparent">
              Boba Cheers
            </span>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link
          href="/customer/menu"
          className="inline-flex items-center gap-2 text-brand-brown-600 hover:text-brand-green-600 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="font-medium">Continue Shopping</span>
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <h1 className="text-3xl font-bold text-brand-brown-900 mb-6">
              Shopping Cart ({items.length} items)
            </h1>

            {items.map((item) => (
              <Card key={item.productId} variant="premium">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    {/* Product Image Placeholder */}
                    <div className="w-24 h-24 bg-gradient-to-br from-brand-cream-100 to-brand-cream-200 rounded-2xl flex items-center justify-center text-5xl flex-shrink-0">
                      🧋
                    </div>

                    {/* Product Details */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-bold text-brand-brown-900">
                            {item.productName}
                          </h3>
                          <p className="text-sm text-brand-brown-600">
                            ${item.basePrice.toFixed(2)} each
                          </p>
                          {Object.keys(item.customizations).length > 0 && (
                            <p className="text-xs text-brand-brown-500 mt-1">
                              Customizations: {JSON.stringify(item.customizations)}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => removeItem(item.productId)}
                          className="text-red-500 hover:text-red-700 transition-colors p-2"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="text-xl font-bold text-brand-green-600">
                          ${item.totalPrice.toFixed(2)}
                        </div>

                        <div className="flex items-center gap-3">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleQuantityChange(item.productId, -1)}
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="font-bold text-brand-brown-900 w-8 text-center">
                            {item.quantity}
                          </span>
                          <Button
                            variant="primary"
                            size="icon"
                            onClick={() => handleQuantityChange(item.productId, 1)}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card variant="premium" className="sticky top-8">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-brand-brown-700">
                    <span>Subtotal</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-brand-brown-700">
                    <span>Tax (8%)</span>
                    <span className="font-semibold">${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-brand-cream-200 pt-2 mt-2">
                    <div className="flex justify-between text-xl font-bold text-brand-brown-900">
                      <span>Total</span>
                      <span className="text-brand-green-600">${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="text-sm text-brand-brown-600 space-y-1">
                  <p>Order Type: <span className="font-semibold">{orderType === 'DINE_IN' ? 'Dine-In' : 'Takeaway'}</span></p>
                  {orderType === 'DINE_IN' && tableNumber && (
                    <p>Table: <span className="font-semibold">{tableNumber}</span></p>
                  )}
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={handleCheckout}
                  isLoading={isLoading}
                >
                  Proceed to Checkout
                </Button>

                <div className="text-center text-sm text-brand-brown-600">
                  <p>🔒 Secure checkout guaranteed</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
