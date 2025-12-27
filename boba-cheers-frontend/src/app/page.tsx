'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/Button';
import { Mascot } from '@/components/Mascot';
import { FloatingBubbles } from '@/components/FloatingBubbles';
import { Coffee, ArrowRight } from 'lucide-react';
import { orderApi } from '@/lib/api';
import { useAuthStore } from '@/store/authStore';

export default function HomePage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const [lastOrder, setLastOrder] = useState<any>(null);

  useEffect(() => {
    if (isAuthenticated) {
      loadLastOrder();
    }
  }, [isAuthenticated]);

  const loadLastOrder = async () => {
    try {
      const response = await orderApi.getAll();
      if (response.data.success && response.data.data && response.data.data.length > 0) {
        const orders = response.data.data;
        const mostRecent = orders.sort(
          (a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        )[0];
        setLastOrder(mostRecent);
      }
    } catch (error) {
      console.error('Failed to load last order:', error);
    }
  };

  const handleGetStarted = () => {
    if (isAuthenticated) {
      router.push('/customer/select-context');
    } else {
      router.push('/customer/login');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-500 via-pink-600 to-purple-700 relative overflow-hidden">
      <FloatingBubbles />
      
      {/* Floating Boba Mascots */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-20 left-10"
          animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <div className="text-6xl">🧋</div>
        </motion.div>
        <motion.div
          className="absolute top-40 right-20"
          animate={{ y: [0, 15, 0], rotate: [0, -5, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
        >
          <div className="text-5xl">🧋</div>
        </motion.div>
        <motion.div
          className="absolute bottom-32 left-1/4"
          animate={{ y: [0, -10, 0], rotate: [0, 3, -3, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
        >
          <div className="text-4xl">🧋</div>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          {/* Large Mascot */}
          <motion.div
            animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="mb-8"
          >
            <Mascot state="celebrate" size="xl" className="mx-auto" />
          </motion.div>

          {/* Brand Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-7xl md:text-8xl font-black text-white mb-4 tracking-tight"
          >
            Boba
            <br />
            <span className="bg-gradient-to-r from-yellow-200 to-orange-200 bg-clip-text text-transparent">
              Cheers
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-2xl md:text-3xl text-white/90 font-medium mb-12"
          >
            Pure Happiness in a Cup
          </motion.p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col gap-4 w-full max-w-md"
        >
          {/* Customer Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              variant="primary"
              size="xl"
              onClick={handleGetStarted}
              className="bg-pink-500 hover:bg-pink-600 text-white font-bold text-lg py-6 rounded-2xl shadow-lg flex-1"
            >
              Get Started
            </Button>
            <Link href="/customer/login" className="flex-1">
              <Button
                variant="secondary"
                size="xl"
                className="bg-teal-500 hover:bg-teal-600 text-white font-bold text-lg py-6 rounded-2xl shadow-lg w-full"
              >
                Customer Login
              </Button>
            </Link>
          </div>

          {/* Admin Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2 border-t border-white/20">
            <Link href="/admin/login" className="flex-1">
              <Button
                variant="outline"
                size="lg"
                className="bg-white/10 hover:bg-white/20 text-white border-white/30 font-semibold text-base py-4 rounded-xl shadow-lg w-full backdrop-blur-sm"
              >
                🏪 Store Admin Login
              </Button>
            </Link>
            <Link href="http://localhost:8000/admin/" target="_blank" className="flex-1">
              <Button
                variant="outline"
                size="lg"
                className="bg-white/10 hover:bg-white/20 text-white border-white/30 font-semibold text-base py-4 rounded-xl shadow-lg w-full backdrop-blur-sm"
              >
                👔 Super Admin (Django)
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Quick Reorder (if authenticated) */}
        {isAuthenticated && lastOrder && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-12 w-full max-w-md"
          >
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
              <h3 className="text-white font-bold text-lg mb-3">Quick Reorder</h3>
              <div className="space-y-2 mb-4">
                {lastOrder.order_items?.slice(0, 3).map((item: any, idx: number) => (
                  <div key={idx} className="text-white/90 text-sm">
                    {item.quantity}x {item.product?.name || 'Item'}
                  </div>
                ))}
              </div>
              <Link href="/customer/select-context">
                <Button
                  variant="outline"
                  size="md"
                  className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30"
                >
                  Reorder Now
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
