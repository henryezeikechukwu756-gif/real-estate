import { motion } from 'motion/react';
import { Home, Shield, Percent, Compass, FileText, HeartHandshake } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: Home,
      title: 'Luxury Homes',
      desc: 'Exclusive portfolio of state-of-the-art estates with architectural excellence and premium finishes.'
    },
    {
      icon: Shield,
      title: 'Trusted Agents',
      desc: 'Highly experienced real estate advisors maintaining absolute discretion and local expertise.'
    },
    {
      icon: Percent,
      title: 'Affordable Pricing',
      desc: 'Bespoke structural investment valuations, clear fee guidelines, and maximum portfolio returns.'
    },
    {
      icon: Compass,
      title: 'Modern Architecture',
      desc: 'Cutting-edge layouts optimized for spatial flow, environmental harmony, and smart home automation.'
    },
    {
      icon: FileText,
      title: 'Fast Documentation',
      desc: 'Expedited legal closures, organized tax filings, and efficient deed execution handlers.'
    },
    {
      icon: HeartHandshake,
      title: 'Customer Satisfaction',
      desc: 'Unwavering commitment to client goals, backed by lifelong property support and advisory.'
    }
  ];

  return (
    <section 
      id="why-choose-us" 
      className="py-24 sm:py-32 bg-[#F5F5F5] dark:bg-[#111111] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col gap-4">
          <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#F59E0B]">
            Our Edge
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-black dark:text-white tracking-tight">
            Why Choose Us
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
            We deliver a comprehensive suite of luxury real estate services structured to provide supreme comfort and strategic property gains.
          </p>
        </div>
 
        {/* Features Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, scale: 1.02 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="glass-card-light dark:glass-card-dark p-8 rounded-3xl shadow-xl group hover:shadow-2xl hover:border-[#F59E0B]/50 transition-all duration-300 flex flex-col gap-6 cursor-pointer"
              >
                {/* Icon Circle Container */}
                <div className="w-14 h-14 rounded-2xl bg-orange-500/10 dark:bg-orange-500/5 text-[#F59E0B] flex items-center justify-center transition-all duration-500 group-hover:bg-[#F59E0B] group-hover:text-white group-hover:scale-110 shadow-lg shadow-orange-500/5 group-hover:shadow-orange-500/20 shrink-0">
                  <Icon size={24} className="transition-transform duration-500 group-hover:rotate-6" />
                </div>
 
                {/* Text Block */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-extrabold text-brand-black dark:text-white transition-colors group-hover:text-[#F59E0B]">
                    {feat.title}
                  </h3>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm font-light leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
