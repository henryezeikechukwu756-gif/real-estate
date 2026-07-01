import React, { useState, useLayoutEffect } from 'react';
import { motion, AnimatePresence, HTMLMotionProps } from 'motion/react';

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface AnimatedButtonProps extends HTMLMotionProps<'button'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'glow';
  glowColor?: string;
  className?: string;
  icon?: React.ReactNode;
}

export default function AnimatedButton({
  children,
  variant = 'primary',
  glowColor = 'rgba(245, 158, 11, 0.4)', // Default amber orange glow
  className = '',
  icon,
  onPointerDown,
  ...props
}: AnimatedButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [count, setCount] = useState(0);

  // Clean up ripples after animation finishes
  useLayoutEffect(() => {
    if (ripples.length > 0) {
      const timer = setTimeout(() => {
        setRipples([]);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [ripples]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    
    // Calculate size of ripple to cover the entire button
    const size = Math.max(rect.width, rect.height) * 2;
    
    // Calculate click coordinates relative to the button
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const newRipple: Ripple = {
      id: count,
      x,
      y,
      size,
    };

    setRipples((prev) => [...prev, newRipple]);
    setCount((prev) => prev + 1);
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-[#F59E0B] text-white hover:brightness-110 shadow-lg shadow-orange-500/20';
      case 'secondary':
        return 'bg-white text-brand-black hover:bg-zinc-100 shadow-md border border-zinc-200 dark:bg-zinc-800 dark:text-white dark:border-zinc-700 dark:hover:bg-zinc-700';
      case 'outline':
        return 'bg-transparent text-white border border-white/25 hover:bg-white/10 hover:border-white/40';
      case 'glow':
        return 'bg-brand-black text-white border border-brand-orange/40 hover:border-brand-orange shadow-lg';
      default:
        return '';
    }
  };

  return (
    <motion.button
      {...props}
      onPointerDown={(e) => {
        handlePointerDown(e);
        onPointerDown?.(e);
      }}
      whileHover={{ 
        scale: 1.03,
        boxShadow: variant === 'glow' ? `0 0 20px ${glowColor}` : undefined
      }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      className={`relative overflow-hidden select-none cursor-pointer font-bold px-6 py-3 rounded-xl transition-colors inline-flex items-center justify-center gap-2 ${getVariantStyles()} ${className}`}
    >
      {/* Background Glow Animation for Glow variant */}
      {variant === 'glow' && (
        <span className="absolute inset-0 bg-gradient-to-r from-brand-orange/10 via-amber-500/10 to-brand-orange/10 animate-pulse-subtle -z-10" />
      )}

      {/* Actual button content */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
        {icon && <span className="shrink-0">{icon}</span>}
      </span>

      {/* Ripple elements container */}
      <span className="absolute inset-0 pointer-events-none z-0">
        <AnimatePresence>
          {ripples.map((ripple) => (
            <motion.span
              key={ripple.id}
              initial={{ transform: 'scale(0)', opacity: 0.5 }}
              animate={{ transform: 'scale(1)', opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                left: ripple.x,
                top: ripple.y,
                width: ripple.size,
                height: ripple.size,
                borderRadius: '50%',
                backgroundColor: variant === 'secondary' ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.3)',
              }}
            />
          ))}
        </AnimatePresence>
      </span>
    </motion.button>
  );
}
