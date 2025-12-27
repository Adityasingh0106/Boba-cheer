'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Card } from '@/components/Card';
import { Mascot } from '@/components/Mascot';
import { Phone, Lock, ArrowRight, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { authApi } from '@/lib/api';
import { useAuthStore } from '@/store/authStore';

export default function CustomerRegisterPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    phone_number: '',
    password: '',
    confirm_password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Validation
    if (formData.password !== formData.confirm_password) {
      toast.error('Passwords do not match');
      setIsLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      setIsLoading(false);
      return;
    }

    try {
      // Normalize phone number: remove spaces, ensure + prefix
      const normalizedPhone = formData.phone_number.trim().replace(/\s+/g, '');
      const phoneWithPlus = normalizedPhone.startsWith('+') 
        ? normalizedPhone 
        : `+${normalizedPhone}`;
      
      const response = await authApi.register({
        phone_number: phoneWithPlus,
        password: formData.password,
      });
      
      if (response.data.success && response.data.data) {
        const { user, access_token } = response.data.data;
        
        login(
          {
            id: user.id,
            phoneNumber: user.phone_number,
            role: 'user',
          },
          access_token
        );
        
        toast.success('🎉 Account created successfully!');
        router.push('/customer/select-context');
      } else {
        toast.error(response.data.message || 'Registration failed');
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Registration failed. Please try again.';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md relative z-10">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Link
            href="/customer/login"
            className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Login</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card variant="glass" className="p-8 bg-gray-800/95 backdrop-blur-xl border border-gray-700">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="mb-4 flex justify-center">
                <Mascot state="celebrate" size="md" />
              </div>
              <h1 className="text-4xl font-black text-white mb-2">
                Create Account
              </h1>
              <p className="text-gray-400">
                Join Boba Cheers and start ordering!
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                type="tel"
                label="Phone Number"
                placeholder="+1234567890"
                icon={<Phone className="w-5 h-5" />}
                value={formData.phone_number}
                onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
                required
                className="bg-gray-700 border-gray-600 text-white"
              />

              <Input
                type="password"
                label="Password"
                placeholder="At least 6 characters"
                icon={<Lock className="w-5 h-5" />}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                minLength={6}
                className="bg-gray-700 border-gray-600 text-white"
              />

              <Input
                type="password"
                label="Confirm Password"
                placeholder="Re-enter your password"
                icon={<Lock className="w-5 h-5" />}
                value={formData.confirm_password}
                onChange={(e) => setFormData({ ...formData, confirm_password: e.target.value })}
                required
                minLength={6}
                className="bg-gray-700 border-gray-600 text-white"
              />

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold"
                isLoading={isLoading}
              >
                Create Account
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </form>

            {/* Login Link */}
            <p className="text-center text-sm text-gray-400 mt-6">
              Already have an account?{' '}
              <Link
                href="/customer/login"
                className="text-orange-400 hover:text-orange-300 font-bold transition-colors"
              >
                Sign In →
              </Link>
            </p>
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

