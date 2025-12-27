'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Card } from '@/components/Card';
import { Mascot } from '@/components/Mascot';
import { User, Lock, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { authApi } from '@/lib/api';
import { useAuthStore } from '@/store/authStore';

export default function AdminLoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await authApi.loginStoreAdmin(formData);
      
      if (response.data.success && response.data.data) {
        const { admin, access_token } = response.data.data;
        
        login(
          {
            id: admin.id,
            username: admin.username,
            role: 'store_admin',
            outletId: admin.outlet?.id || admin.outlet_id,
          },
          access_token
        );
        
        toast.success('Admin login successful!');
        router.push('/admin/dashboard');
      } else {
        toast.error(response.data.message || 'Login failed');
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Login failed. Please try again.';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md relative z-10">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back to Home</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card variant="glass" className="p-8 bg-gray-800/95 backdrop-blur-xl border border-gray-700">
            {/* Header with Chef Mascot */}
            <div className="text-center mb-8">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mb-6"
              >
                <div className="relative inline-block">
                  <Mascot state="celebrate" size="lg" />
                  {/* Chef Hat - using emoji for now */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 text-4xl">
                    👨‍🍳
                  </div>
                </div>
              </motion.div>
              <h1 className="text-4xl font-black text-white mb-2">
                Store Admin
              </h1>
              <p className="text-gray-400 text-sm">Kitchen Dashboard Login</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                type="text"
                label="Username"
                placeholder="Enter your username"
                icon={<User className="w-5 h-5" />}
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                required
                className="bg-gray-700 border-gray-600 text-white"
              />

              <Input
                type="password"
                label="Password"
                placeholder="Enter your password"
                icon={<Lock className="w-5 h-5" />}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                className="bg-gray-700 border-gray-600 text-white"
              />

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold"
                isLoading={isLoading}
              >
                Log in
              </Button>
            </form>

            {/* Footer Links */}
            <div className="mt-6 pt-6 border-t border-gray-700 text-center text-sm text-gray-400">
              <p>
                Not an admin?{' '}
                <Link
                  href="/customer/login"
                  className="text-teal-400 hover:text-teal-300 font-semibold"
                >
                  Customer Portal
                </Link>
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Mascot at bottom */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 pointer-events-none opacity-50">
          <Mascot state="wink" size="md" />
        </div>
      </div>
    </div>
  );
}
