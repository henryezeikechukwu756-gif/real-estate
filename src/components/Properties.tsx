import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROPERTIES } from '../data';
import { Property } from '../types';
import { Sparkles, MapPin, BedDouble, Bath, Square, Search, X, Calendar, Phone, Mail } from 'lucide-react';
import AnimatedButton from './AnimatedButton';

interface PropertiesProps {
  heroFilters: { location: string; type: string; priceRange: string } | null;
  onSelectPropertyForInquiry: (propertyName: string) => void;
}

export default function Properties({ heroFilters, onSelectPropertyForInquiry }: PropertiesProps) {
  const [selectedType, setSelectedType] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedPrice, setSelectedPrice] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Selected property for the Quick View modal
  const [activeModalProperty, setActiveModalProperty] = useState<Property | null>(null);
  const [activeModalImageIndex, setActiveModalImageIndex] = useState(0);

  // Sync with Hero filters
  useEffect(() => {
    if (heroFilters) {
      if (heroFilters.location) setSelectedLocation(heroFilters.location);
      if (heroFilters.type) setSelectedType(heroFilters.type);
      if (heroFilters.priceRange) setSelectedPrice(heroFilters.priceRange);
    }
  }, [heroFilters]);

  // Unique property types and locations for filtering menus
  const propertyTypes = ['All', 'Villa', 'Penthouse', 'Mansion', 'Apartment'];
  const locations = ['All', 'Beverly Hills', 'Manhattan', 'Miami', 'Los Angeles', 'Chicago'];

  // Filtering Logic
  const filteredProperties = PROPERTIES.filter((property) => {
    // Search Query match
    const matchesSearch = 
      property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.location.toLowerCase().includes(searchQuery.toLowerCase());

    // Type match
    const matchesType = selectedType === 'All' || property.type === selectedType;

    // Location match
    const matchesLocation = 
      selectedLocation === 'All' || 
      property.location.toLowerCase().includes(selectedLocation.toLowerCase());

    // Price match
    let matchesPrice = true;
    if (selectedPrice === 'under-1.5') {
      matchesPrice = property.price < 1500000;
    } else if (selectedPrice === '1.5-3.0') {
      matchesPrice = property.price >= 1500000 && property.price <= 3000000;
    } else if (selectedPrice === 'over-3.0') {
      matchesPrice = property.price > 3000000;
    }

    return matchesSearch && matchesType && matchesLocation && matchesPrice;
  });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const handleOpenModal = (property: Property) => {
    setActiveModalProperty(property);
    setActiveModalImageIndex(0);
  };

  const handleInquireFromModal = (propertyName: string) => {
    setActiveModalProperty(null);
    onSelectPropertyForInquiry(propertyName);
  };

  return (
    <section 
      id="properties" 
      className="py-24 sm:py-32 bg-[#F5F5F5] dark:bg-[#111111] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-4">
          <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#F59E0B]">
            Curated Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-black dark:text-white tracking-tight">
            Featured Residences
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
            Explore our hand-picked properties designed for luxurious living and outstanding physical asset performance. Use the advanced filters to refine your search.
          </p>
        </div>
 
        {/* Filter Toolbar Card */}
        <div className="glass-card-light dark:glass-card-dark p-6 rounded-3xl shadow-xl mb-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* Search input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-zinc-400 dark:text-zinc-300 uppercase tracking-wider">Search Keyword</label>
              <div className="relative">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input 
                  type="text"
                  placeholder="e.g. Amber Oasis, Hills..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/40 dark:bg-white/5 border border-zinc-200/60 dark:border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-zinc-800 dark:text-zinc-200 text-sm focus:border-[#F59E0B] focus:outline-none transition-all duration-300 backdrop-blur-md"
                />
              </div>
            </div>
 
            {/* Type selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-zinc-400 dark:text-zinc-300 uppercase tracking-wider">Property Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full bg-white/40 dark:bg-white/5 border border-zinc-200/60 dark:border-white/10 rounded-xl px-4 py-2.5 text-zinc-800 dark:text-zinc-200 text-sm focus:border-[#F59E0B] focus:outline-none transition-all duration-300 backdrop-blur-md"
              >
                {propertyTypes.map((type) => (
                  <option key={type} value={type} className="bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200">{type === 'All' ? 'All Types' : type}</option>
                ))}
              </select>
            </div>
 
            {/* Location selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-zinc-400 dark:text-zinc-300 uppercase tracking-wider">Location</label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full bg-white/40 dark:bg-white/5 border border-zinc-200/60 dark:border-white/10 rounded-xl px-4 py-2.5 text-zinc-800 dark:text-zinc-200 text-sm focus:border-[#F59E0B] focus:outline-none transition-all duration-300 backdrop-blur-md"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc} className="bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200">{loc === 'All' ? 'All Locations' : loc}</option>
                ))}
              </select>
            </div>
 
            {/* Price selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-zinc-400 dark:text-zinc-300 uppercase tracking-wider">Budget Limit</label>
              <select
                value={selectedPrice}
                onChange={(e) => setSelectedPrice(e.target.value)}
                className="w-full bg-white/40 dark:bg-white/5 border border-zinc-200/60 dark:border-white/10 rounded-xl px-4 py-2.5 text-zinc-800 dark:text-zinc-200 text-sm focus:border-[#F59E0B] focus:outline-none transition-all duration-300 backdrop-blur-md"
              >
                <option value="All" className="bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200">Any Budget</option>
                <option value="under-1.5" className="bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200">Under $1.5M</option>
                <option value="1.5-3.0" className="bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200">$1.5M - $3.0M</option>
                <option value="over-3.0" className="bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200">Over $3.0M</option>
              </select>
            </div>

          </div>
        </div>

        {/* Properties Grid Container */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProperties.map((property) => (
                <motion.div
                  key={property.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="glass-card-light dark:glass-card-dark rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between group transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl"
                >
                  {/* Property Image & Badges */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={property.image} 
                      alt={property.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 via-transparent to-transparent" />
                    
                    {/* Floating Badges */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="bg-[#111111]/80 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                        {property.type}
                      </span>
                      {property.featured && (
                        <span className="bg-[#F59E0B] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1 shadow-md">
                          <Sparkles size={11} className="animate-spin-slow" />
                          Featured
                        </span>
                      )}
                    </div>
 
                    <div className="absolute bottom-4 right-4 bg-[#111111]/85 backdrop-blur-md text-white px-4 py-1.5 rounded-2xl text-lg font-extrabold tracking-tight border border-white/10">
                      {formatCurrency(property.price)}
                    </div>
                  </div>
 
                  {/* Property Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500 text-xs font-medium">
                        <MapPin size={13} className="text-[#F59E0B]" />
                        <span>{property.location}</span>
                      </div>
                      <h3 className="text-xl font-extrabold text-brand-black dark:text-white leading-tight transition-colors group-hover:text-[#F59E0B]">
                        {property.title}
                      </h3>
                      <p className="text-zinc-500 dark:text-zinc-400 text-sm font-light leading-relaxed line-clamp-2">
                        {property.description}
                      </p>
                    </div>
 
                    {/* Features Badges */}
                    <div className="grid grid-cols-3 gap-2 border-y border-zinc-100 dark:border-white/5 py-4 my-2 text-zinc-600 dark:text-zinc-300 font-medium">
                      <div className="flex items-center gap-2 justify-center">
                        <BedDouble size={16} className="text-[#F59E0B] shrink-0" />
                        <span className="text-xs">{property.bedrooms} Beds</span>
                      </div>
                      <div className="flex items-center gap-2 justify-center border-x border-zinc-100 dark:border-white/5">
                        <Bath size={16} className="text-[#F59E0B] shrink-0" />
                        <span className="text-xs">{property.bathrooms} Baths</span>
                      </div>
                      <div className="flex items-center gap-2 justify-center">
                        <Square size={14} className="text-[#F59E0B] shrink-0" />
                        <span className="text-xs">{property.area} sqft</span>
                      </div>
                    </div>
 
                    {/* View Details CTA */}
                    <AnimatedButton
                      onClick={() => handleOpenModal(property)}
                      variant="secondary"
                      className="w-full py-3.5 rounded-2xl font-bold text-sm text-[#F59E0B] border border-[#F59E0B]/20 bg-[#F59E0B]/5 hover:bg-[#F59E0B]/10 hover:text-[#F59E0B] hover:border-[#F59E0B]/30 dark:bg-[#F59E0B]/5 dark:text-[#F59E0B] dark:border-[#F59E0B]/20"
                    >
                      View Property Details
                    </AnimatedButton>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center bg-white dark:bg-brand-black p-12 rounded-3xl shadow-md border border-black/5 dark:border-white/5 max-w-lg mx-auto">
            <p className="text-zinc-400 mb-4">No exclusive properties found matching your specific filters.</p>
            <AnimatedButton
              onClick={() => {
                setSelectedType('All');
                setSelectedLocation('All');
                setSelectedPrice('All');
                setSearchQuery('');
              }}
              variant="primary"
              className="px-6 py-2.5 rounded-full text-xs"
            >
              Reset Filters
            </AnimatedButton>
          </div>
        )}

      </div>

      {/* Quick View Lightbox Modal */}
      <AnimatePresence>
        {activeModalProperty && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
          >
            {/* Backdrop click closer */}
            <div className="absolute inset-0" onClick={() => setActiveModalProperty(null)} />
 
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative bg-white/90 dark:bg-[#111111]/90 backdrop-blur-2xl text-brand-black dark:text-white rounded-3xl overflow-hidden max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl z-10 border border-white/20 dark:border-white/10"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveModalProperty(null)}
                className="absolute top-4 right-4 bg-black/60 text-white hover:bg-[#F59E0B] hover:text-white p-2 rounded-full transition-colors z-20"
              >
                <X size={20} />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                
                {/* Modal Left Side: Multi-image Gallery Carousel */}
                <div className="lg:col-span-7 bg-zinc-950 flex flex-col justify-between">
                  {/* Big Image Viewer */}
                  <div className="relative aspect-[4/3] w-full bg-brand-black flex items-center justify-center overflow-hidden">
                    <img 
                      src={activeModalProperty.galleryImages[activeModalImageIndex]} 
                      alt={activeModalProperty.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-4 left-4 bg-brand-black/75 text-white px-3 py-1 rounded-xl text-xs font-bold">
                      Image {activeModalImageIndex + 1} of {activeModalProperty.galleryImages.length}
                    </div>
                  </div>

                  {/* Thumbnail Selector */}
                  <div className="p-4 bg-zinc-900/90 border-t border-white/5 flex gap-3 overflow-x-auto justify-center">
                    {activeModalProperty.galleryImages.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveModalImageIndex(idx)}
                        className={`relative w-20 h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                          activeModalImageIndex === idx ? 'border-brand-orange scale-105 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="Thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Modal Right Side: Property Overview & Agency Info */}
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-8 bg-white dark:bg-[#121212]">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500 text-xs font-semibold uppercase tracking-wider">
                      <MapPin size={12} className="text-brand-orange" />
                      {activeModalProperty.location}
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-black dark:text-white leading-tight">
                      {activeModalProperty.title}
                    </h3>

                    <div className="text-2xl font-black text-brand-orange">
                      {formatCurrency(activeModalProperty.price)}
                    </div>

                    <div className="h-px bg-zinc-100 dark:bg-white/5 my-1" />

                    <h4 className="text-sm font-extrabold uppercase tracking-wider text-zinc-400">Description</h4>
                    <p className="text-zinc-500 dark:text-zinc-300 font-light text-sm leading-relaxed">
                      {activeModalProperty.description}
                    </p>

                    <div className="h-px bg-zinc-100 dark:bg-white/5 my-1" />

                    {/* Specifications */}
                    <h4 className="text-sm font-extrabold uppercase tracking-wider text-zinc-400">Specifications</h4>
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div className="bg-brand-gray-light dark:bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1">
                        <BedDouble size={16} className="text-brand-orange" />
                        <span className="text-xs font-bold text-brand-black dark:text-white">{activeModalProperty.bedrooms} Beds</span>
                      </div>
                      <div className="bg-brand-gray-light dark:bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1">
                        <Bath size={16} className="text-brand-orange" />
                        <span className="text-xs font-bold text-brand-black dark:text-white">{activeModalProperty.bathrooms} Baths</span>
                      </div>
                      <div className="bg-brand-gray-light dark:bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1">
                        <Square size={14} className="text-brand-orange" />
                        <span className="text-xs font-bold text-brand-black dark:text-white">{activeModalProperty.area} sqft</span>
                      </div>
                    </div>
                  </div>

                  {/* Immediate Action buttons */}
                  <div className="flex flex-col gap-3">
                    <AnimatedButton
                      onClick={() => handleInquireFromModal(activeModalProperty.title)}
                      variant="primary"
                      className="w-full py-4 text-brand-black bg-gradient-to-r from-brand-orange to-amber-500 hover:brightness-110 font-bold text-sm"
                      icon={<Mail size={16} />}
                    >
                      Send Property Inquiry
                    </AnimatedButton>
                    
                    <motion.a
                      href="https://wa.me/2348061294754"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full border border-zinc-200 dark:border-white/10 hover:border-brand-orange hover:bg-white/5 py-4 rounded-xl font-bold text-sm text-center flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <Phone size={14} />
                      WhatsApp Agent Direct
                    </motion.a>
                  </div>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
