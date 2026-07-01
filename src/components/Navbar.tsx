import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon, Home, Info, Home as HouseIcon, Image, Phone, Sparkles } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Navbar({ darkMode, toggleDarkMode }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navLinks = [
    { id: 'home', label: 'Home', icon: HouseIcon },
    { id: 'about', label: 'About', icon: Info },
    { id: 'properties', label: 'Properties', icon: HouseIcon },
    { id: 'gallery', label: 'Gallery', icon: Image },
    { id: 'contact', label: 'Contact', icon: Phone },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Is scrolled state for header style change
      setIsScrolled(window.scrollY > 20);

      // Scroll Progress Bar calculation
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      // Detect active section on scroll
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 120; // offset for sticky header

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky navbar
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
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? darkMode
              ? 'glass-nav-dark shadow-lg'
              : 'glass-nav-light shadow-md'
            : 'bg-transparent border-b border-transparent'
        }`}
        id="navbar-header"
      >
        {/* Scroll Progress Bar */}
        <div className="absolute top-0 left-0 h-[3px] bg-brand-orange transition-all duration-100" style={{ width: `${scrollProgress}%` }} />
 
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div 
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => handleScrollToSection('home')}
            >
              <div className="w-10 h-10 rounded-lg bg-[#F59E0B] flex items-center justify-center text-white font-extrabold text-xl shadow-lg shadow-orange-500/20 transition-transform duration-300 group-hover:scale-105">
                G
              </div>
              <div className="flex flex-col">
                <span className={`font-extrabold text-lg tracking-wider select-none transition-colors duration-300 ${
                  isScrolled && !darkMode ? 'text-brand-black' : 'text-white'
                }`}>
                  GOLDEN WORLD REAL ESTATE
                </span>
                <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-brand-orange select-none">
                  Premium Luxury Properties
                </span>
              </div>
            </div>
 
            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleScrollToSection(link.id)}
                    className={`relative px-4 py-2 rounded-full text-sm font-medium tracking-wide transition-all duration-300 hover:text-brand-orange ${
                      isActive 
                        ? 'text-brand-orange font-semibold' 
                        : isScrolled && !darkMode 
                          ? 'text-zinc-600 hover:text-brand-black' 
                          : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-nav-bg"
                        className={`absolute inset-0 rounded-full -z-10 ${
                          isScrolled && !darkMode ? 'bg-zinc-100' : 'bg-white/5'
                        }`}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    {link.label}
                  </button>
                );
              })}
            </nav>
 
            {/* Utility Buttons */}
            <div className="hidden md:flex items-center gap-4">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className={`p-2.5 rounded-full transition-colors cursor-pointer ${
                  isScrolled && !darkMode
                    ? 'bg-zinc-100 hover:bg-zinc-200 text-zinc-600'
                    : 'bg-white/5 hover:bg-white/10 text-zinc-300'
                } hover:text-brand-orange`}
                title="Toggle Theme"
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
 
              {/* Inquiry Button */}
              <button
                onClick={() => handleScrollToSection('contact')}
                className="flex items-center gap-2 bg-[#F59E0B] hover:brightness-110 text-white px-5 py-2.5 rounded-full font-bold text-sm transition-all duration-300 shadow-lg shadow-orange-500/20 cursor-pointer"
              >
                <Sparkles size={14} className="animate-pulse" />
                CONTACT AGENT
              </button>
            </div>
 
            {/* Mobile Actions Container */}
            <div className="flex md:hidden items-center gap-3">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-full transition-colors ${
                  isScrolled && !darkMode
                    ? 'bg-zinc-100 text-zinc-600 hover:text-brand-orange'
                    : 'bg-white/5 text-zinc-300 hover:text-brand-orange'
                }`}
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
 
              {/* Mobile Burger Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2 rounded-full transition-colors ${
                  isScrolled && !darkMode
                    ? 'bg-zinc-100 text-zinc-600 hover:text-brand-orange'
                    : 'bg-white/5 text-zinc-300 hover:text-brand-orange'
                }`}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>
 
      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className={`fixed inset-x-0 top-20 z-40 md:hidden border-b py-6 px-4 flex flex-col gap-4 shadow-2xl transition-colors duration-300 ${
              darkMode 
                ? 'bg-zinc-950/90 backdrop-blur-xl border-white/5' 
                : 'bg-white/95 backdrop-blur-xl border-zinc-200/80'
            }`}
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                const Icon = link.icon;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleScrollToSection(link.id)}
                    className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-left font-medium transition-all duration-300 ${
                      isActive
                        ? 'bg-brand-orange/10 text-brand-orange font-semibold'
                        : darkMode
                          ? 'text-zinc-300 hover:bg-white/5'
                          : 'text-zinc-700 hover:bg-zinc-100'
                    }`}
                  >
                    <Icon size={16} />
                    {link.label}
                  </button>
                );
              })}
            </div>
 
            <div className={`h-px my-1 ${darkMode ? 'bg-white/5' : 'bg-zinc-200'}`} />
 
            <button
              onClick={() => handleScrollToSection('contact')}
              className="flex items-center justify-center gap-2 bg-[#F59E0B] text-white w-full py-3.5 rounded-xl font-bold hover:brightness-110 shadow-lg shadow-orange-500/20"
            >
              CONTACT AGENT
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
