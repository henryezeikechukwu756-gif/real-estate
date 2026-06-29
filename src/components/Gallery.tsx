import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';
import { ChevronLeft, ChevronRight, X, ZoomIn, Grid } from 'lucide-react';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItemIdx, setSelectedItemIdx] = useState<number | null>(null);

  // Filter gallery items
  const filteredItems = GALLERY_ITEMS.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  const categories = ['All', 'Exterior', 'Interior', 'Outdoor'];

  // Handle keyboard navigation for Lightbox (Left, Right, Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedItemIdx === null) return;
      if (e.key === 'ArrowRight') {
        handleNextImage();
      } else if (e.key === 'ArrowLeft') {
        handlePrevImage();
      } else if (e.key === 'Escape') {
        setSelectedItemIdx(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItemIdx, filteredItems]);

  const handleNextImage = () => {
    if (selectedItemIdx === null) return;
    setSelectedItemIdx((prev) => (prev !== null && prev < filteredItems.length - 1 ? prev + 1 : 0));
  };

  const handlePrevImage = () => {
    if (selectedItemIdx === null) return;
    setSelectedItemIdx((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredItems.length - 1));
  };

  return (
    <section 
      id="gallery" 
      className="py-24 sm:py-32 bg-[#F5F5F5] dark:bg-[#111111] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-4">
          <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#F59E0B]">
            Visual Immersion
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-black dark:text-white tracking-tight">
            Residence Gallery
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
            Take an exclusive visual journey inside our outstanding estates. Admire the structural flow, bespoke material selections, and serene outdoor settings.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setSelectedItemIdx(null); // Reset selection
              }}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeCategory === category
                  ? 'bg-[#F59E0B] text-white shadow-md'
                  : 'bg-white/50 dark:bg-white/5 border border-zinc-200/60 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:text-[#F59E0B] dark:hover:text-[#F59E0B] backdrop-blur-md'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedItemIdx(idx)}
                className="glass-card-light dark:glass-card-dark relative aspect-square rounded-3xl overflow-hidden shadow-lg group cursor-pointer hover:shadow-2xl hover:scale-[1.02] hover:border-[#F59E0B]/50 transition-all duration-300"
              >
                {/* Image */}
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />

                {/* Text and Zoom Icon overlay */}
                <div className="absolute inset-0 flex flex-col justify-between p-6 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 text-white z-10">
                  <div className="self-end bg-[#F59E0B] text-white p-2 rounded-xl shadow-md">
                    <ZoomIn size={16} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] font-extrabold tracking-wider uppercase text-[#F59E0B]">
                      {item.category}
                    </span>
                    <h3 className="text-lg font-bold leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-zinc-300 text-xs font-light line-clamp-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {selectedItemIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-black/90 backdrop-blur-md p-4"
          >
            {/* Backdrop click to close */}
            <div className="absolute inset-0 z-0" onClick={() => setSelectedItemIdx(null)} />

            {/* Header: counter + close button */}
            <div className="relative z-10 flex items-center justify-between h-16 max-w-7xl mx-auto w-full text-white">
              <span className="font-mono text-sm tracking-wide text-zinc-400">
                {selectedItemIdx + 1} / {filteredItems.length}
              </span>
              <button
                onClick={() => setSelectedItemIdx(null)}
                className="p-2.5 rounded-full bg-white/5 hover:bg-[#F59E0B] hover:text-white transition-colors cursor-pointer"
                title="Close (Esc)"
              >
                <X size={20} />
              </button>
            </div>

            {/* Center: Image & Side control arrows */}
            <div className="relative z-10 flex-1 flex items-center justify-center max-w-7xl mx-auto w-full gap-4">
              
              {/* Prev Button */}
              <button
                onClick={handlePrevImage}
                className="absolute left-2 sm:static p-3 rounded-full bg-white/5 text-white hover:bg-[#F59E0B] hover:text-white transition-colors shrink-0 cursor-pointer"
                title="Previous Image"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Central Active Image Container */}
              <div className="max-h-[70vh] max-w-[90vw] md:max-w-[70vw] relative rounded-2xl overflow-hidden shadow-2xl bg-zinc-950/80 border border-white/10 backdrop-blur-md">
                <motion.img
                  key={filteredItems[selectedItemIdx].id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  src={filteredItems[selectedItemIdx].image}
                  alt={filteredItems[selectedItemIdx].title}
                  className="w-full h-full max-h-[70vh] object-contain mx-auto"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Next Button */}
              <button
                onClick={handleNextImage}
                className="absolute right-2 sm:static p-3 rounded-full bg-white/5 text-white hover:bg-[#F59E0B] hover:text-white transition-colors shrink-0 cursor-pointer"
                title="Next Image"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Footer: Metadata block */}
            <div className="relative z-10 text-center max-w-2xl mx-auto w-full pb-8 text-white flex flex-col gap-2">
              <span className="text-xs uppercase font-extrabold tracking-[0.2em] text-[#F59E0B]">
                {filteredItems[selectedItemIdx].category}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold leading-tight">
                {filteredItems[selectedItemIdx].title}
              </h3>
              <p className="text-zinc-400 text-sm font-light">
                {filteredItems[selectedItemIdx].description}
              </p>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
