'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Coffee, ShoppingBag, Sparkles, Zap, Heart, Star } from 'lucide-react';
import { Button } from '@/components/Button';
import { Mascot } from '@/components/Mascot';
import { FloatingBubbles } from '@/components/FloatingBubbles';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white overflow-hidden relative">
      <FloatingBubbles />
      
      {/* Navigation */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 glass-dark backdrop-blur-xl border-b border-white/10"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              className="flex items-center gap-3"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-12 h-12 bg-gradient-pink-orange rounded-2xl flex items-center justify-center shadow-neon-pink">
                <Coffee className="w-7 h-7 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-pink-orange bg-clip-text text-transparent">
                Boba Cheers
              </span>
            </motion.div>
            <div className="hidden md:flex items-center gap-4">
              <Link href="/customer/login">
                <Button variant="ghost" size="md">
                  Sign In
                </Button>
              </Link>
              <Link href="/customer/login">
                <Button variant="primary" size="md">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Background Gradient Orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-pink/20 rounded-full blur-3xl" />
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-brand-teal/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-brand-purple/20 rounded-full blur-3xl" />

        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-pink-orange rounded-full text-white font-bold shadow-neon-pink"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="w-5 h-5" />
                <span>Order Happiness in a Cup!</span>
              </motion.div>
              
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-tight">
                <span className="block text-gray-900">Sip the</span>
                <span className="block text-gradient-pink-orange">
                  Sweetness
                </span>
                <span className="block text-gray-900">You Deserve!</span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                Fresh boba, amazing snacks, and instant happiness delivered right to your doorstep. 
                Order from multiple outlets and track every sip! 🧋✨
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/customer/login">
                  <Button variant="gradient" size="xl" className="w-full sm:w-auto">
                    <ShoppingBag className="w-6 h-6" />
                    Start Ordering
                  </Button>
                </Link>
                
                <Link href="/admin/login">
                  <Button variant="outline" size="xl" className="w-full sm:w-auto">
                    Store Admin
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <motion.div
                className="grid grid-cols-3 gap-6 pt-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {[
                  { value: '10K+', label: 'Happy Sips', icon: Heart },
                  { value: '50+', label: 'Menu Items', icon: Coffee },
                  { value: '4.9', label: 'Rating', icon: Star },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    className="text-center"
                    whileHover={{ scale: 1.1 }}
                  >
                    <stat.icon className="w-6 h-6 mx-auto mb-2 text-brand-pink" />
                    <div className="text-3xl font-black bg-gradient-pink-orange bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Content - Mascot */}
            <motion.div
              className="relative hidden lg:flex items-center justify-center"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative">
                {/* Mascot */}
                <Mascot state="excited" size="xl" className="scale-[2.5]" />
                
                {/* Floating Elements */}
                <motion.div
                  className="absolute -top-10 -left-10 text-6xl"
                  animate={{ rotate: [0, 10, -10, 0], y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  🧋
                </motion.div>
                <motion.div
                  className="absolute -bottom-10 -right-10 text-5xl"
                  animate={{ rotate: [0, -10, 10, 0], y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                >
                  🍰
                </motion.div>
                <motion.div
                  className="absolute top-0 right-0 text-4xl"
                  animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                >
                  ✨
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-50 to-white relative">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-4">
              Why Everyone{' '}
              <span className="text-gradient-pink-orange">Loves Us</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're not just another food app. We're your happiness delivery service! 🎉
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '⚡',
                title: 'Lightning Fast',
                description: 'Order in seconds, delivered in minutes. Because waiting is so yesterday!',
                color: 'from-brand-pink to-brand-orange',
              },
              {
                icon: '🎯',
                title: 'Multi-Outlet Magic',
                description: 'Mix and match from different stores. One cart, endless possibilities!',
                color: 'from-brand-teal to-brand-purple',
              },
              {
                icon: '📍',
                title: 'Live Tracking',
                description: 'Watch your order come to life with real-time updates. It's like magic! ✨',
                color: 'from-brand-orange to-brand-yellow',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <motion.div
                  className="card-vibrant p-8 h-full"
                  whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(255, 60, 172, 0.3)' }}
                >
                  <motion.div
                    className={`w-20 h-20 bg-gradient-to-br ${feature.color} rounded-3xl flex items-center justify-center text-4xl mb-6 shadow-vibrant`}
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    {feature.icon}
                  </motion.div>
                  <h3 className="text-2xl font-black text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-vibrant opacity-90" />
        <FloatingBubbles />
        
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Mascot state="celebrate" size="lg" className="mb-8 mx-auto" />
            
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              Ready for Your First Sip?
            </h2>
            <p className="text-2xl text-white/90 mb-10 max-w-2xl mx-auto">
              Join thousands of happy customers enjoying fresh boba delivered with love! 💖
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/customer/login">
                <Button variant="secondary" size="xl" className="bg-white text-brand-pink hover:bg-gray-100">
                  <Zap className="w-6 h-6" />
                  Start Ordering Now
                </Button>
              </Link>
              <Link href="/super-admin/login">
                <Button variant="outline" size="xl" className="border-white text-white hover:bg-white hover:text-brand-purple">
                  Super Admin Login
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-brand-dark-slate text-white">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-pink-orange rounded-xl flex items-center justify-center">
                  <Coffee className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-black">Boba Cheers</span>
              </div>
              <p className="text-gray-400 text-sm">
                Bringing happiness, one sip at a time! 🧋✨
              </p>
            </div>
            
            {['Company', 'Support', 'Legal'].map((section, i) => (
              <div key={i}>
                <h4 className="font-bold mb-4 text-brand-pink">{section}</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li><Link href="#" className="hover:text-brand-teal transition-colors">About Us</Link></li>
                  <li><Link href="#" className="hover:text-brand-teal transition-colors">Careers</Link></li>
                  <li><Link href="#" className="hover:text-brand-teal transition-colors">Contact</Link></li>
                </ul>
              </div>
            ))}
          </div>
          
          <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
            <p>Made with 💖 by Boba Cheers Team © 2024. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}








