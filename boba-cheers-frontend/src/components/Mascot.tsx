'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export type MascotState = 
  | 'idle' 
  | 'excited' 
  | 'shake' 
  | 'wink' 
  | 'brewing' 
  | 'celebrate'
  | 'sad';

interface MascotProps {
  state?: MascotState;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function Mascot({ state = 'idle', size = 'md', className = '' }: MascotProps) {
  const [isWinking, setIsWinking] = useState(false);

  const sizeClasses = {
    sm: 'w-16 h-20',
    md: 'w-24 h-32',
    lg: 'w-32 h-40',
    xl: 'w-48 h-60',
  };

  const animations = {
    idle: {
      y: [0, -10, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
    excited: {
      y: [0, -20, 0],
      scale: [1, 1.1, 1],
      transition: {
        duration: 0.6,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
    shake: {
      rotate: [0, -5, 5, -5, 5, 0],
      transition: {
        duration: 0.5,
        repeat: Infinity,
      },
    },
    wink: {
      scale: [1, 1.05, 1],
      transition: {
        duration: 0.3,
      },
    },
    brewing: {
      rotate: [0, 360],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'linear',
      },
    },
    celebrate: {
      y: [0, -30, 0],
      rotate: [0, 10, -10, 0],
      scale: [1, 1.2, 1],
      transition: {
        duration: 0.8,
        repeat: Infinity,
      },
    },
    sad: {
      y: [0, 5, 0],
      transition: {
        duration: 1.5,
        repeat: Infinity,
      },
    },
  };

  useEffect(() => {
    if (state === 'wink') {
      const interval = setInterval(() => {
        setIsWinking(true);
        setTimeout(() => setIsWinking(false), 300);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [state]);

  return (
    <motion.div
      className={`relative ${sizeClasses[size]} ${className}`}
      animate={animations[state]}
    >
      {/* Cup Body */}
      <svg viewBox="0 0 100 130" className="w-full h-full">
        {/* Main Cup */}
        <defs>
          <linearGradient id="cupGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#FEECCF', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#FFD8A8', stopOpacity: 1 }} />
          </linearGradient>
          <filter id="shadow">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.3" />
          </filter>
        </defs>

        {/* Cup Container */}
        <rect
          x="20"
          y="30"
          width="60"
          height="80"
          rx="8"
          fill="url(#cupGradient)"
          stroke="#3D1F00"
          strokeWidth="2"
          filter="url(#shadow)"
        />

        {/* Boba Pearls Inside Cup */}
        <motion.circle
          cx="35"
          cy="90"
          r="5"
          fill="#3C1A00"
          animate={state === 'brewing' ? {
            cy: [90, 70, 90],
            transition: { duration: 1.5, repeat: Infinity },
          } : {}}
        />
        <motion.circle
          cx="50"
          cy="95"
          r="5"
          fill="#6A3F1F"
          animate={state === 'brewing' ? {
            cy: [95, 75, 95],
            transition: { duration: 1.5, repeat: Infinity, delay: 0.2 },
          } : {}}
        />
        <motion.circle
          cx="65"
          cy="92"
          r="5"
          fill="#3C1A00"
          animate={state === 'brewing' ? {
            cy: [92, 72, 92],
            transition: { duration: 1.5, repeat: Infinity, delay: 0.4 },
          } : {}}
        />

        {/* Straw */}
        <rect
          x="70"
          y="10"
          width="6"
          height="40"
          rx="3"
          fill="#FF3CAC"
          stroke="#3D1F00"
          strokeWidth="1"
        />
        <rect
          x="68"
          y="10"
          width="10"
          height="8"
          rx="4"
          fill="#FF3CAC"
          stroke="#3D1F00"
          strokeWidth="1"
        />

        {/* Face */}
        {/* Left Eye */}
        <motion.ellipse
          cx="40"
          cy="55"
          rx={isWinking && state === 'wink' ? "6" : "4"}
          ry={isWinking && state === 'wink' ? "2" : "6"}
          fill="#3D1F00"
          animate={state === 'excited' ? {
            scaleY: [1, 1.2, 1],
            transition: { duration: 0.3, repeat: Infinity },
          } : {}}
        />
        
        {/* Right Eye */}
        <motion.ellipse
          cx="60"
          cy="55"
          rx={isWinking && state === 'wink' ? "6" : "4"}
          ry={isWinking && state === 'wink' ? "2" : "6"}
          fill="#3D1F00"
          animate={state === 'excited' ? {
            scaleY: [1, 1.2, 1],
            transition: { duration: 0.3, repeat: Infinity },
          } : {}}
        />

        {/* Mouth */}
        {state === 'sad' ? (
          <path
            d="M 35 70 Q 50 65 65 70"
            stroke="#3D1F00"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        ) : state === 'excited' || state === 'celebrate' ? (
          <path
            d="M 35 65 Q 50 75 65 65"
            stroke="#3D1F00"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M 35 67 Q 50 72 65 67"
            stroke="#3D1F00"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        )}

        {/* Blush */}
        {(state === 'excited' || state === 'wink' || state === 'celebrate') && (
          <>
            <circle cx="30" cy="60" r="5" fill="#FF82D0" opacity="0.6" />
            <circle cx="70" cy="60" r="5" fill="#FF82D0" opacity="0.6" />
          </>
        )}

        {/* Arms */}
        {state === 'celebrate' ? (
          <>
            {/* Arms up */}
            <motion.path
              stroke="#3D1F00"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              animate={{
                d: [
                  "M 20 50 Q 10 40 15 30",
                  "M 20 50 Q 10 35 18 25",
                  "M 20 50 Q 10 40 15 30",
                ],
                transition: { duration: 0.5, repeat: Infinity },
              }}
              initial={{ d: "M 20 50 Q 10 40 15 30" }}
            />
            <motion.path
              stroke="#3D1F00"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              animate={{
                d: [
                  "M 80 50 Q 90 40 85 30",
                  "M 80 50 Q 90 35 82 25",
                  "M 80 50 Q 90 40 85 30",
                ],
                transition: { duration: 0.5, repeat: Infinity },
              }}
              initial={{ d: "M 80 50 Q 90 40 85 30" }}
            />
          </>
        ) : (
          <>
            {/* Normal arms */}
            <path
              d="M 20 55 Q 10 60 12 70"
              stroke="#3D1F00"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M 80 55 Q 90 60 88 70"
              stroke="#3D1F00"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
          </>
        )}

        {/* Sparkles for excited/celebrate states */}
        {(state === 'excited' || state === 'celebrate') && (
          <>
            <motion.g
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: 0,
              }}
            >
              <path d="M 10 20 L 12 22 L 10 24 L 8 22 Z" fill="#FFE527" />
            </motion.g>
            <motion.g
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: 0.5,
              }}
            >
              <path d="M 90 25 L 92 27 L 90 29 L 88 27 Z" fill="#30E5E5" />
            </motion.g>
            <motion.g
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: 1,
              }}
            >
              <path d="M 50 15 L 52 17 L 50 19 L 48 17 Z" fill="#FF3CAC" />
            </motion.g>
          </>
        )}
      </svg>
    </motion.div>
  );
}

// Wrapper component for different mascot scenarios
interface AnimatedMascotWrapperProps {
  scenario: 'welcome' | 'loading' | 'success' | 'error' | 'empty';
  message?: string;
  className?: string;
}

export function AnimatedMascotWrapper({
  scenario,
  message,
  className = '',
}: AnimatedMascotWrapperProps) {
  const scenarios = {
    welcome: { state: 'excited' as MascotState, defaultMessage: 'Welcome to Boba Cheers!' },
    loading: { state: 'brewing' as MascotState, defaultMessage: 'Brewing your order...' },
    success: { state: 'celebrate' as MascotState, defaultMessage: 'Order placed successfully!' },
    error: { state: 'sad' as MascotState, defaultMessage: 'Oops! Something went wrong' },
    empty: { state: 'idle' as MascotState, defaultMessage: 'Nothing here yet!' },
  };

  const { state, defaultMessage } = scenarios[scenario];

  return (
    <motion.div
      className={`flex flex-col items-center justify-center gap-6 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Mascot state={state} size="xl" />
      <motion.p
        className="text-xl font-bold text-center bg-gradient-pink-orange bg-clip-text text-transparent"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {message || defaultMessage}
      </motion.p>
    </motion.div>
  );
}







