'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from './utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverEffect?: boolean;
  glow?: boolean;
  glass?: boolean;
  delay?: number;
}

export function Card({
  children,
  className,
  hoverEffect = false,
  glow = false,
  glass = true,
  delay = 0,
  ...props
}: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={hoverEffect ? { y: -4, scale: 1.01, transition: { duration: 0.2 } } : undefined}
      className={cn(
        "rounded-2xl border transition-all duration-300 p-6 relative overflow-hidden",
        // Glassmorphism default styling
        glass 
          ? "bg-slate-900/40 backdrop-blur-md border-white/5 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] dark:bg-slate-950/40 dark:border-white/5" 
          : "bg-white border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] dark:bg-slate-900 dark:border-white/5",
        // Glow effect
        glow && "before:absolute before:inset-0 before:-z-10 before:bg-gradient-to-r before:from-green-500/10 before:to-teal-500/10 before:opacity-100 before:blur-xl",
        className
      )}
      {...props}
    >
      {/* Dynamic glowing ambient indicator for premium design */}
      {glow && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 blur-3xl rounded-full pointer-events-none -mr-16 -mt-16" />
      )}
      {children}
    </motion.div>
  );
}
export default Card;
