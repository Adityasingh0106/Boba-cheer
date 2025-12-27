'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Input } from '@/components/Input';
import { Mascot } from '@/components/Mascot';
import { ShoppingBag, UtensilsCrossed, MapPin, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { outletApi } from '@/lib/api';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';

interface Outlet {
  id: string;
  name: string;
  address: string;
  is_active: boolean;
}

export default function SelectContextPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { setOrderContext } = useCartStore();
  const [outlets, setOutlets] = useState<Outlet[]>([]);
  const [selectedOutlet, setSelectedOutlet] = useState<string>('');
  const [orderType, setOrderType] = useState<'TAKEAWAY' | 'DINE_IN' | null>(null);
  const [tableNumber, setTableNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingOutlets, setLoadingOutlets] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/customer/login');
      return;
    }

    loadOutlets();
  }, [isAuthenticated, router]);

  const loadOutlets = async () => {
    try {
      const response = await outletApi.getAll();
      if (response.data.success && response.data.data) {
        const activeOutlets = response.data.data.filter((outlet: Outlet) => outlet.is_active);
        setOutlets(activeOutlets);
        if (activeOutlets.length > 0) {
          setSelectedOutlet(activeOutlets[0].id);
        }
      }
    } catch (error: any) {
      toast.error('Failed to load outlets');
      console.error(error);
    } finally {
      setLoadingOutlets(false);
    }
  };

  const handleContinue = () => {
    if (!selectedOutlet) {
      toast.error('Please select an outlet');
      return;
    }

    if (!orderType) {
      toast.error('Please select order type');
      return;
    }

    if (orderType === 'DINE_IN' && !tableNumber.trim()) {
      toast.error('Please enter table number');
      return;
    }

    setOrderContext(
      selectedOutlet,
      orderType,
      orderType === 'DINE_IN' ? tableNumber : undefined
    );

    router.push('/customer/menu');
  };

  if (loadingOutlets) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading outlets...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card variant="glass" className="p-8 bg-gray-800/95 backdrop-blur-xl border border-gray-700">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-black text-white mb-2">
                Choose...
              </h1>
            </div>

            {/* Order Type Selection */}
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setOrderType('TAKEAWAY')}
                className={`p-6 rounded-2xl border-2 transition-all text-left ${
                  orderType === 'TAKEAWAY'
                    ? 'border-orange-500 bg-orange-500/20'
                    : 'border-gray-600 bg-gray-700 hover:border-gray-500'
                }`}
              >
                <div className="flex items-center gap-4 mb-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    orderType === 'TAKEAWAY' ? 'bg-orange-500' : 'bg-gray-600'
                  }`}>
                    <ShoppingBag className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Takeaway</h3>
                    <p className="text-sm text-gray-400">
                      {outlets.find(o => o.id === selectedOutlet)?.name || 'Outlet'}
                    </p>
                  </div>
                </div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setOrderType('DINE_IN')}
                className={`p-6 rounded-2xl border-2 transition-all text-left ${
                  orderType === 'DINE_IN'
                    ? 'border-teal-500 bg-teal-500/20'
                    : 'border-gray-600 bg-gray-700 hover:border-gray-500'
                }`}
              >
                <div className="flex items-center gap-4 mb-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    orderType === 'DINE_IN' ? 'bg-teal-500' : 'bg-gray-600'
                  }`}>
                    <UtensilsCrossed className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Dine-In</h3>
                    <p className="text-sm text-gray-400">Enjoy at restaurant</p>
                  </div>
                </div>
              </motion.button>
            </div>

            {/* Table Number Input (for Dine-In) */}
            {orderType === 'DINE_IN' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6"
              >
                <Input
                  type="text"
                  label="Table Number"
                  placeholder="Enter your table number"
                  icon={<UtensilsCrossed className="w-5 h-5" />}
                  value={tableNumber}
                  onChange={(e) => setTableNumber(e.target.value)}
                  required
                  className="bg-gray-700 border-gray-600 text-white"
                />
              </motion.div>
            )}

            {/* Outlet Selection */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Select an Outlet
              </label>
              <div className="space-y-2">
                {outlets.map((outlet) => (
                  <motion.button
                    key={outlet.id}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setSelectedOutlet(outlet.id)}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      selectedOutlet === outlet.id
                        ? 'border-orange-500 bg-orange-500/20'
                        : 'border-gray-600 bg-gray-700 hover:border-gray-500'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-white">{outlet.name}</h4>
                        <p className="text-sm text-gray-400 mt-1">{outlet.address}</p>
                      </div>
                      {selectedOutlet === outlet.id && (
                        <ArrowRight className="w-5 h-5 text-orange-500" />
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Continue Button */}
            <Button
              variant="primary"
              size="lg"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold"
              onClick={handleContinue}
              disabled={!selectedOutlet || !orderType || (orderType === 'DINE_IN' && !tableNumber.trim())}
            >
              Continue
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Card>
        </motion.div>

        {/* Mascot at bottom */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 pointer-events-none">
          <Mascot state="wink" size="md" />
        </div>
      </div>
    </div>
  );
}
