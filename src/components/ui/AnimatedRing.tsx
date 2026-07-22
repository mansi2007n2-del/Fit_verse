'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedRingProps {
  value: number; // Current value
  max: number; // Target max value
  size?: number; // Diamater of the circle
  strokeWidth?: number; // Thickness of the ring
  primaryColor?: string; // Color of the progress ring
  secondaryColor?: string; // Color of the background track
  label?: string; // Text centered inside the ring
  subLabel?: string; // Secondary text inside the ring
  showPercentage?: boolean;
}

export function AnimatedRing({
  value,
  max,
  size = 120,
  strokeWidth = 10,
  primaryColor = '#00E676', // Green
  secondaryColor = 'rgba(255,255,255,0.05)',
  label,
  subLabel,
  showPercentage = false
}: AnimatedRingProps) {
  const safeMax = max <= 0 ? 1 : max;
  const percentage = Math.min(Math.max((value / safeMax) * 100, 0), 100);
  
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background Circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={secondaryColor}
          strokeWidth={strokeWidth}
        />
        
        {/* Animated Progress Circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={primaryColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          strokeLinecap="round"
          className="drop-shadow-[0_0_6px_rgba(0,230,118,0.3)]"
        />
      </svg>
      
      {/* Center Labels */}
      <div className="absolute flex flex-col items-center justify-center text-center px-2">
        {label !== undefined ? (
          <span className="text-xl font-extrabold text-white leading-none tracking-tight">
            {label}
          </span>
        ) : showPercentage ? (
          <span className="text-xl font-extrabold text-white leading-none tracking-tight">
            {Math.round(percentage)}%
          </span>
        ) : null}
        
        {subLabel && (
          <span className="text-[10px] text-slate-400 font-medium uppercase mt-0.5 tracking-wider leading-none">
            {subLabel}
          </span>
        )}
      </div>
    </div>
  );
}
export default AnimatedRing;
