'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export function FloatingBubbles() {
  const [mounted, setMounted] = useState(false);
  const [screenHeight, setScreenHeight] = useState(1000);

  useEffect(() => {
    setMounted(true);
    setScreenHeight(window.innerHeight);
  }, []);

  const bubbles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 60 + 20,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 10 + 10,
    xOffset: Math.random() * 100 - 50,
    color: [
      'rgba(255, 60, 172, 0.15)',
      'rgba(48, 229, 229, 0.15)',
      'rgba(255, 154, 60, 0.15)',
      'rgba(125, 46, 255, 0.15)',
      'rgba(255, 229, 39, 0.15)',
    ][Math.floor(Math.random() * 5)],
  }));

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {bubbles.map((bubble) => (
        <motion.div
          key={bubble.id}
          className="absolute rounded-full blur-xl"
          style={{
            width: bubble.size,
            height: bubble.size,
            left: `${bubble.left}%`,
            bottom: '-10%',
            background: bubble.color,
          }}
          animate={{
            y: [0, -screenHeight - 100],
            x: [0, bubble.xOffset],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: bubble.duration,
            delay: bubble.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

