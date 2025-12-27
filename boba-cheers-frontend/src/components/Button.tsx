'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-2xl font-bold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        primary: 
          'bg-brand-pink hover:bg-brand-pink/90 text-white shadow-neon-pink hover:shadow-neon-pink',
        secondary: 
          'bg-brand-orange hover:bg-brand-orange/90 text-white shadow-neon-orange hover:shadow-neon-orange',
        teal: 
          'bg-brand-teal hover:bg-brand-teal/90 text-brand-dark-slate shadow-neon-teal hover:shadow-neon-teal',
        purple: 
          'bg-brand-purple hover:bg-brand-purple/90 text-white shadow-neon-purple hover:shadow-neon-purple',
        outline: 
          'border-2 border-brand-pink text-brand-pink hover:bg-brand-pink hover:text-white',
        ghost: 
          'hover:bg-gray-100 text-gray-900 dark:hover:bg-gray-800 dark:text-white',
        gradient: 
          'bg-gradient-pink-orange text-white shadow-vibrant hover:shadow-neon-pink',
        destructive: 
          'bg-red-500 hover:bg-red-600 text-white shadow-soft',
      },
      size: {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
        xl: 'px-10 py-5 text-xl',
        icon: 'w-11 h-11',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
  animate?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading, animate = true, children, disabled, ...props }, ref) => {
    const ButtonComponent = animate ? motion.button : 'button';
    const motionProps = animate ? {
      whileHover: { scale: 1.05 },
      whileTap: { scale: 0.95 },
    } : {};

    return (
      <ButtonComponent
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref as any}
        disabled={disabled || isLoading}
        {...motionProps}
        {...props}
      >
        {isLoading ? (
          <>
            <motion.svg
              className="h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </motion.svg>
            <span>Loading...</span>
          </>
        ) : (
          children
        )}
      </ButtonComponent>
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants };

