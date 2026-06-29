import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const duration = 1200; // 1.2s total load animation
    const stepTime = 12; // Update every 12ms
    const increment = 100 / (duration / stepTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsDone(true), 200); // Wait a tiny bit before sliding up
          return 100;
        }
        return next;
      });
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 bg-[#111111] flex flex-col items-center justify-center text-white"
        >
          {/* Logo emblem */}
          <div className="flex flex-col items-center gap-6 relative select-none">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, type: 'spring' }}
              className="w-16 h-16 rounded-2xl bg-brand-orange flex items-center justify-center text-brand-black font-black text-3xl shadow-2xl shadow-brand-orange/20 relative"
            >
              R
              <span className="absolute -inset-1 rounded-2xl border border-brand-orange/30 animate-pulse pointer-events-none" />
            </motion.div>

            <div className="flex flex-col items-center text-center">
              <span className="font-extrabold text-xl tracking-wider text-white">
                REAL ESTATE
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-brand-orange mt-0.5">
                taglinehere
              </span>
            </div>
          </div>

          {/* Loading bar */}
          <div className="w-48 h-[2px] bg-white/5 rounded-full mt-10 overflow-hidden relative">
            <div 
              className="h-full bg-brand-orange transition-all duration-75" 
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Progress number */}
          <span className="font-mono text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-3">
            {Math.round(progress)}% Loading Portfolio
          </span>

          <div className="absolute bottom-10 text-zinc-600 text-[10px] uppercase font-bold tracking-[0.25em] flex items-center gap-1.5">
            <Sparkles size={11} className="text-brand-orange animate-pulse" />
            Discreet Wealth Transactions
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
