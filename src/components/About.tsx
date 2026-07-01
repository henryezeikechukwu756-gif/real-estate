import { motion } from 'motion/react';
import { Award, ShieldCheck, TrendingUp, Sparkles } from 'lucide-react';

export default function About() {
  const metrics = [
    {
      icon: Award,
      title: 'Structural Masterpieces',
      desc: 'Sourced from elite, award-winning architects worldwide.'
    },
    {
      icon: ShieldCheck,
      title: 'Uncompromising Discretion',
      desc: 'Absolute privacy and legal compliance for high-profile clients.'
    },
    {
      icon: TrendingUp,
      title: 'Practical Value Addition',
      desc: 'Every acquisition represents a calculated strategic investment.'
    }
  ];

  return (
    <section 
      id="about" 
      className="py-24 sm:py-32 bg-white dark:bg-brand-black transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Images & Visual Accents */}
          <div className="lg:col-span-5 relative">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[3/4]"
            >
              <img 
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80" 
                alt="Luxury Interior Living Area" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/40 via-transparent to-transparent" />
            </motion.div>

            {/* floating badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-4 right-4 sm:-bottom-6 sm:-right-6 bg-white/80 dark:bg-[#111111]/80 backdrop-blur-xl text-brand-black dark:text-white p-4 sm:p-6 rounded-2xl shadow-2xl flex flex-col gap-1.5 border border-white/30 dark:border-white/10 max-w-[160px] sm:max-w-[200px]"
            >
              <span className="font-mono text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F59E0B]">$1.2B+</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300 leading-snug">
                Exclusive Transaction Value
              </span>
            </motion.div>
          </div>
 
          {/* Right Side: Philosophy Content */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#F59E0B]">
                Corporate Philosophy
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-black dark:text-white leading-tight tracking-tight">
                About Our Real Estate Practice
              </h2>
            </div>
 
            {/* Professional Rewrite of Flyer text */}
            <div className="flex flex-col gap-6 text-zinc-600 dark:text-zinc-300 font-light leading-relaxed text-base sm:text-lg">
              <p className="border-l-4 border-[#F59E0B] pl-5 italic font-medium text-brand-black dark:text-white">
                "Real estate is the ultimate practical field of value creation. It is the study and discipline of applying visionary ideas to create, optimize, and add long-term physical and financial value to a space."
              </p>
              <p>
                At <span className="font-bold text-brand-black dark:text-[#F59E0B]">Golden World Real Estate</span>, we do not simply broker transactions; we craft strategic equity pathways. We specialize in curating properties that represent the perfect synthesis of architectural brilliance and compounding asset value.
              </p>
              <p>
                Whether securing a private penthouse overlooking central skylines or a secluded coastal manor, we apply rigorous market intelligence and meticulous structural analysis to guarantee that your home provides both deep spiritual comfort and high physical asset performance.
              </p>
            </div>
 
            {/* Key Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-4">
              {metrics.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -6, scale: 1.02 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="p-5 glass-card-light dark:glass-card-dark rounded-2xl flex flex-col gap-3 group transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5 cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-[#F59E0B] transition-transform duration-300 group-hover:scale-110">
                      <Icon size={20} />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-brand-black dark:text-white text-sm">
                        {item.title}
                      </h4>
                      <p className="text-zinc-500 dark:text-zinc-400 text-xs font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
