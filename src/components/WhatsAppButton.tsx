import { motion } from 'motion/react';
import { MessageSquare } from 'lucide-react';

export default function WhatsAppButton() {
  const whatsappUrl = 'https://wa.me/2348061294754?text=Hello,%20I%20am%20interested%20in%20your%20luxury%20properties.';

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1.5 }}
      whileHover={{ scale: 1.1, translateY: -4 }}
      className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-[#20ba5a] cursor-pointer group"
      aria-label="Contact Agent on WhatsApp"
    >
      {/* Pulse ring animation */}
      <span className="absolute inset-0 w-full h-full rounded-full bg-[#25D366]/40 animate-ping pointer-events-none group-hover:bg-[#25D366]/60" />

      {/* WhatsApp Icon */}
      <MessageSquare className="w-6 h-6 fill-white" />
      
      {/* Tooltip */}
      <span className="absolute right-16 scale-0 group-hover:scale-100 bg-brand-black text-white text-xs font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl transition-all shadow-md shrink-0 pointer-events-none border border-white/5">
        Chat with Agent
      </span>
    </motion.a>
  );
}
