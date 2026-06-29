import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data';
import { Quote, Star } from 'lucide-react';

export default function Testimonials() {
  return (
    <section 
      id="testimonials" 
      className="py-24 sm:py-32 bg-white dark:bg-[#111111] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col gap-4">
          <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#F59E0B]">
            Client Voices
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-black dark:text-white tracking-tight">
            Trusted By High-Net-Worth Buyers
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
            Read stories of how we have structured seamless property acquisitions and sales for our prestigious clients worldwide.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test, index) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -6, scale: 1.015 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card-light dark:glass-card-dark p-8 rounded-3xl relative flex flex-col justify-between hover:shadow-2xl hover:border-[#F59E0B]/30 transition-all duration-300 cursor-pointer"
            >
              {/* Quotation mark decoration */}
              <div className="absolute top-6 right-8 text-[#F59E0B]/15 dark:text-[#F59E0B]/10 group-hover:text-[#F59E0B]/35 transition-colors">
                <Quote size={56} strokeWidth={1} />
              </div>

              {/* Stars rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-[#F59E0B] text-[#F59E0B]" />
                ))}
              </div>

              {/* Content text */}
              <p className="text-zinc-600 dark:text-zinc-300 font-light text-sm sm:text-base leading-relaxed mb-8 relative z-10 italic">
                "{test.content}"
              </p>

              {/* Author Info Block */}
              <div className="flex items-center gap-4 border-t border-zinc-200/50 dark:border-white/5 pt-6">
                <img 
                  src={test.avatar} 
                  alt={test.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#F59E0B]/30 group-hover:border-[#F59E0B] transition-colors"
                  referrerPolicy="no-referrer"
                />
                <div className="flex flex-col">
                  <span className="font-extrabold text-sm text-brand-black dark:text-white">
                    {test.name}
                  </span>
                  <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 tracking-wide uppercase">
                    {test.role} {test.company ? `• ${test.company}` : ''}
                  </span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
