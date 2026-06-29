import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Home as HomeIcon, DollarSign, ArrowRight, Sparkles } from 'lucide-react';

interface HeroProps {
  onSearch: (filters: { location: string; type: string; priceRange: string }) => void;
}

export default function Hero({ onSearch }: HeroProps) {
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const [priceRange, setPriceRange] = useState('');

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearch({ location, type, priceRange });
    
    // Smooth scroll to properties section
    const propertiesSection = document.getElementById('properties');
    if (propertiesSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = propertiesSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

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
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-16 text-center md:text-left w-full h-full flex flex-col justify-between">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Main Titles */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 self-center md:self-start bg-brand-orange/15 border border-brand-orange/30 px-4 py-1.5 rounded-full"
            >
              <Sparkles size={14} className="text-brand-orange" />
              <span className="text-xs uppercase font-bold tracking-[0.15em] text-brand-orange">
                Exclusive New Release
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight"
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
              className="text-lg sm:text-xl text-zinc-300 font-light max-w-xl leading-relaxed"
            >
              Luxury homes designed for comfort, elegance, and modern living. Elevate your lifestyle with exquisite architectural lines and standard-defining details.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mt-4"
            >
              <button 
                onClick={() => handleScrollToSection('properties')}
                className="px-8 py-4 bg-[#F59E0B] text-white font-bold rounded-xl text-lg hover:brightness-110 transition-all duration-300 shadow-lg shadow-orange-500/20 cursor-pointer flex items-center justify-center gap-2"
              >
                View Property
                <ArrowRight size={16} />
              </button>
              <button 
                onClick={() => handleScrollToSection('contact')}
                className="px-8 py-4 bg-white/10 backdrop-blur-md text-white font-bold rounded-xl text-lg border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer text-center"
              >
                Schedule Tour
              </button>
            </motion.div>
          </div>
 
          {/* Interactive UI Property Search (Card style overlay) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-5 w-full bg-white/10 backdrop-blur-xl border border-white/20 p-6 sm:p-8 rounded-3xl shadow-2xl relative shadow-orange-500/5"
          >
            <div className="absolute top-0 right-8 -translate-y-1/2 bg-[#F59E0B] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
              Custom Concierge
            </div>
            
            <h3 className="text-xl font-bold text-white mb-2">Find Your Ideal Estate</h3>
            <p className="text-zinc-300 text-sm mb-6">Enter specifications to filter our current elite inventory instantly.</p>
 
            <form onSubmit={handleSearchSubmit} className="flex flex-col gap-5">
              
              {/* Location Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                  <MapPin size={12} className="text-[#F59E0B]" />
                  Location
                </label>
                <select 
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#F59E0B] focus:outline-none transition-colors backdrop-blur-md"
                >
                  <option value="" className="bg-zinc-900 text-white">All Locations</option>
                  <option value="Beverly Hills" className="bg-zinc-900 text-white">Beverly Hills, CA</option>
                  <option value="Manhattan" className="bg-zinc-900 text-white">Manhattan, NY</option>
                  <option value="Miami" className="bg-zinc-900 text-white">Miami, FL</option>
                  <option value="Los Angeles" className="bg-zinc-900 text-white">Los Angeles, CA</option>
                  <option value="Chicago" className="bg-zinc-900 text-white">Chicago, IL</option>
                </select>
              </div>
 
              {/* Property Type Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                  <HomeIcon size={12} className="text-[#F59E0B]" />
                  Property Type
                </label>
                <select 
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#F59E0B] focus:outline-none transition-colors backdrop-blur-md"
                >
                  <option value="" className="bg-zinc-900 text-white">All Property Types</option>
                  <option value="Villa" className="bg-zinc-900 text-white">Villa</option>
                  <option value="Penthouse" className="bg-zinc-900 text-white">Penthouse</option>
                  <option value="Mansion" className="bg-zinc-900 text-white">Mansion</option>
                  <option value="Apartment" className="bg-zinc-900 text-white">Apartment</option>
                </select>
              </div>
 
              {/* Price Range Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                  <DollarSign size={12} className="text-[#F59E0B]" />
                  Price Range
                </label>
                <select 
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#F59E0B] focus:outline-none transition-colors backdrop-blur-md"
                >
                  <option value="" className="bg-zinc-900 text-white">Any Budget</option>
                  <option value="under-1.5" className="bg-zinc-900 text-white">Under $1.5M</option>
                  <option value="1.5-3.0" className="bg-zinc-900 text-white">$1.5M - $3.0M</option>
                  <option value="over-3.0" className="bg-zinc-900 text-white">Over $3.0M</option>
                </select>
              </div>
 
              {/* Submit Button */}
              <button 
                type="submit"
                className="w-full mt-2 bg-[#F59E0B] hover:brightness-110 text-white py-3.5 rounded-xl font-bold transition-all duration-300 cursor-pointer shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2"
              >
                <Search size={16} />
                Search Properties
              </button>
 
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
