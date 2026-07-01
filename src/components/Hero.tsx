import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import AnimatedButton from './AnimatedButton';

export default function Hero() {
  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-black pt-24 pb-12 lg:py-20"
    >
      {/* Background Image with Dark Overlays */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80" 
          alt="Luxury Modern Estate" 
          className="w-full h-full object-cover object-center scale-105 animate-subtle-zoom"
          referrerPolicy="no-referrer"
        />
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/40 to-brand-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black/70 via-transparent to-brand-black/20" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24 text-center w-full h-full flex flex-col justify-center items-center">
        <div className="flex flex-col gap-6 items-center max-w-3xl">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-brand-orange/15 border border-brand-orange/30 px-4 py-1.5 rounded-full"
          >
            <Sparkles size={14} className="text-brand-orange animate-pulse-subtle" />
            <span className="text-xs uppercase font-bold tracking-[0.15em] text-brand-orange">
              Exclusive New Release
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight text-center"
          >
            Modern Home <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange via-amber-400 to-brand-orange bg-[size:200%_auto] animate-gradient-shimmer">
              For Sale
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl text-zinc-300 font-light leading-relaxed text-center max-w-2xl"
          >
            Luxury homes designed for comfort, elegance, and modern living. Elevate your lifestyle with exquisite architectural lines and standard-defining details.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-4 w-full sm:w-auto"
          >
            <AnimatedButton 
              onClick={() => handleScrollToSection('properties')}
              variant="primary"
              className="px-8 py-4 text-lg w-full sm:w-auto"
              icon={<ArrowRight size={16} />}
            >
              View Property
            </AnimatedButton>
            <AnimatedButton 
              onClick={() => handleScrollToSection('contact')}
              variant="outline"
              className="px-8 py-4 text-lg w-full sm:w-auto bg-white/10 backdrop-blur-md hover:bg-white/20"
            >
              Schedule Tour
            </AnimatedButton>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
