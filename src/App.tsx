import { useState, useEffect } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Properties from './components/Properties';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import BackToTop from './components/BackToTop';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    // Read local storage on initial render
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    // Default to light theme as requested ("Use white backgrounds with plenty of spacing")
    return false;
  });

  const [heroSearchFilters, setHeroSearchFilters] = useState<{
    location: string;
    type: string;
    priceRange: string;
  } | null>(null);

  const [prefilledSubject, setPrefilledSubject] = useState('');

  // Sync dark class on document element
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Lead Funnel Callback: when user inquiries about a specific property
  const handleSelectPropertyForInquiry = (propertyName: string) => {
    setPrefilledSubject(propertyName);
    
    // Smooth scroll down to contact section
    const contactSection = window.document.getElementById('contact');
    if (contactSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-brand-black text-brand-black dark:text-white transition-colors duration-300">
      {/* Brand Page Entry Loader */}
      <Loader />

      {/* Persistent Components */}
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      {/* Main Page Layout Flow */}
      <main>
        {/* Hero Banner with Search Console */}
        <Hero onSearch={setHeroSearchFilters} />

        {/* Corporate Philosophy / About */}
        <About />

        {/* Real Estate Property Collection */}
        <Properties 
          heroFilters={heroSearchFilters} 
          onSelectPropertyForInquiry={handleSelectPropertyForInquiry} 
        />

        {/* Brand Edge Pillar Bento Grid */}
        <WhyChooseUs />

        {/* Rounded Cards Gallery with Full-Screen Lightbox */}
        <Gallery />

        {/* Elite Testimonial grid */}
        <Testimonials />

        {/* Information FAQ accordion stack */}
        <Faq />

        {/* Concierge Map + Validated Contact Portal */}
        <Contact prefilledSubject={prefilledSubject} />

        {/* Monthly Private Brief newsletter subscribe */}
        <Newsletter />
      </main>

      {/* Footer Credentials */}
      <Footer />

      {/* Persistent Layout Utilities */}
      <WhatsAppButton />
      <BackToTop />
    </div>
  );
}
