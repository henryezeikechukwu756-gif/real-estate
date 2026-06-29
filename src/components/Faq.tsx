import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ_ITEMS } from '../data';
import { Plus, Minus, HelpCircle } from 'lucide-react';

export default function Faq() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id || null);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section 
      id="faq" 
      className="py-24 sm:py-32 bg-[#F5F5F5] dark:bg-[#111111] transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 flex flex-col gap-4">
          <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#F59E0B]">
            Information Hub
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-black dark:text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 font-light text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Find immediate answers regarding luxury listings, private showing bookings, secure cross-border wire transfers, and documentation.
          </p>
        </div>

        {/* Accordion Stack */}
        <div className="flex flex-col gap-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="glass-card-light dark:glass-card-dark rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300"
              >
                {/* Accordion Header */}
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 text-brand-black dark:text-white hover:text-[#F59E0B] dark:hover:text-[#F59E0B] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle size={18} className="text-[#F59E0B] shrink-0" />
                    <span className="font-extrabold text-sm sm:text-base tracking-wide leading-snug">
                      {item.question}
                    </span>
                  </div>
                  <div className={`p-1.5 rounded-full ${isOpen ? 'bg-[#F59E0B] text-white' : 'bg-white/40 dark:bg-white/5 text-zinc-500'} transition-colors shrink-0`}>
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </div>
                </button>

                {/* Accordion Body with Motion */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-2 text-zinc-500 dark:text-zinc-400 font-light text-sm sm:text-base leading-relaxed border-t border-zinc-100 dark:border-white/5">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
