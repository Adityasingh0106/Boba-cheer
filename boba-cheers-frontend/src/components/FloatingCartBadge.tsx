'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';

interface FloatingCartBadgeProps {
  itemCount: number;
  total: number;
  href?: string;
}

export function FloatingCartBadge({ itemCount, total, href = '/customer/cart' }: FloatingCartBadgeProps) {
  if (itemCount === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <Link href={href}>
          <motion.div
            className="bg-gradient-pink-orange rounded-full px-6 py-4 shadow-vibrant flex items-center gap-4 cursor-pointer"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 60, 172, 0.6)' }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="relative">
              <ShoppingCart className="w-6 h-6 text-white" />
              <motion.div
                className="absolute -top-2 -right-2 w-5 h-5 bg-brand-yellow rounded-full flex items-center justify-center text-xs font-bold text-brand-dark-slate"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500 }}
              >
                {itemCount}
              </motion.div>
            </div>
            <div className="text-white">
              <div className="text-sm font-medium opacity-90">Cart Total</div>
              <div className="text-xl font-bold">${total.toFixed(2)}</div>
            </div>
          </motion.div>
        </Link>
      </motion.div>
    </AnimatePresence>
  );
}








