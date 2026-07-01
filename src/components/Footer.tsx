import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export default function Footer() {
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

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#111111] text-white pt-20 pb-10 border-t border-white/5 relative z-10 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-white/5">
          
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div 
              className="flex items-center gap-2 cursor-pointer self-start group"
              onClick={() => handleScrollToSection('home')}
            >
              <div className="w-10 h-10 rounded-lg bg-[#F59E0B] flex items-center justify-center text-white font-extrabold text-xl shadow-lg shadow-orange-500/20 transition-transform duration-300 group-hover:scale-105">
                G
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-lg tracking-wider text-white">
                  GOLDEN WORLD REAL ESTATE
                </span>
                <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-[#F59E0B]">
                  Premium Luxury Properties
                </span>
              </div>
            </div>
            
            <p className="text-zinc-400 font-light text-sm sm:text-base leading-relaxed max-w-sm">
              An award-winning agency specialising in curating structural masterpieces and securing high-appreciating, luxury real estate investments for discerning clients globally.
            </p>

            {/* Social Icons list */}
            <div className="flex items-center gap-3 mt-2">
              {[
                { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100064807957396' },
                { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
                { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
                { icon: Twitter, label: 'Twitter', href: 'https://twitter.com' }
              ].map((soc, idx) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={idx}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white/5 hover:bg-[#F59E0B] hover:text-white rounded-full transition-all duration-300 transform hover:-translate-y-1 text-zinc-400 border border-white/5"
                    aria-label={soc.label}
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <h3 className="text-sm font-extrabold uppercase tracking-[0.15em] text-[#F59E0B] border-l-2 border-[#F59E0B] pl-3">
              Quick Navigation
            </h3>
            <ul className="flex flex-col gap-3.5 text-zinc-400 text-sm font-light">
              {[
                { id: 'home', label: 'Home Page' },
                { id: 'about', label: 'About The Property' },
                { id: 'properties', label: 'Featured Listings' },
                { id: 'gallery', label: 'Residence Gallery' },
                { id: 'contact', label: 'Contact Us' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleScrollToSection(link.id)}
                    className="hover:text-[#F59E0B] hover:translate-x-1 transition-all flex items-center gap-1.5 cursor-pointer text-left"
                  >
                    <ArrowRight size={12} className="text-[#F59E0B]" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <h3 className="text-sm font-extrabold uppercase tracking-[0.15em] text-[#F59E0B] border-l-2 border-[#F59E0B] pl-3">
              Contact Information
            </h3>
            <ul className="flex flex-col gap-4 text-zinc-400 text-sm font-light">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#F59E0B] shrink-0 mt-0.5" />
                <span>No. 1 Salami Street, Mende, Maryland, Lagos</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#F59E0B] shrink-0" />
                <a href="tel:08061294754" className="hover:text-[#F59E0B] transition-colors">
                  0806 129 4754
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#F59E0B] shrink-0" />
                <a href="mailto:info@goldenworldrealestate.com" className="hover:text-[#F59E0B] transition-colors">
                  info@goldenworldrealestate.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-10 text-zinc-500 text-xs font-light">
          <span>© {currentYear} Golden World Real Estate. All Rights Reserved.</span>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#F59E0B] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#F59E0B] transition-colors">Terms of Representation</a>
            <a href="#" className="hover:text-[#F59E0B] transition-colors">SEC Disclosures</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
