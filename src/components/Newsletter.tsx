import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Check, Sparkles } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim()) {
      setError('Please provide an email address');
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please provide a valid email format');
    } else {
      setIsSubmitting(true);
      try {
        const response = await fetch('https://formspree.io/f/xwvdqlgz', {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: email,
            subject: 'Newsletter Subscription Notification',
            message: `New subscriber signed up: ${email}`
          }),
        });

        if (response.ok) {
          setIsSubscribed(true);
          setError('');
          setEmail('');
        } else {
          setError('Failed to subscribe. Please try again later.');
        }
      } catch (err) {
        setError('An unexpected error occurred. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <section className="py-20 bg-[#111111] text-white relative overflow-hidden border-t border-white/5">
      {/* Visual background grids / glows */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-orange-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/2 right-1/4 translate-y-1/2 w-96 h-96 bg-[#F59E0B]/5 rounded-full blur-[120px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="glass-card-dark p-8 sm:p-12 md:p-16 rounded-3xl shadow-2xl">
          <div className="max-w-2xl mx-auto flex flex-col gap-6">
            
            <div className="inline-flex items-center gap-2 self-center bg-orange-500/10 border border-orange-500/20 px-4.5 py-1.5 rounded-full text-[#F59E0B]">
              <Sparkles size={12} className="animate-pulse" />
              <span className="text-[10px] font-extrabold uppercase tracking-widest leading-none">
                Elite Intelligence
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Access Private Off-Market Reports
            </h2>
            <p className="text-zinc-400 font-light text-sm sm:text-base leading-relaxed">
              Subscribe to our monthly private brief. Receive updates on highly confidential, off-market real estate listings and premium asset opportunities directly to your mailbox.
            </p>

            <AnimatePresence mode="wait">
              {!isSubscribed ? (
                <motion.form 
                  key="subscribe-form"
                  initial={{ opacity: 1, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubscribe} 
                  className="mt-4"
                  noValidate
                >
                  <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto relative">
                    <div className="relative flex-1">
                      <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
                      <input
                        type="email"
                        placeholder="client@luxuryliving.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError('');
                        }}
                        className={`w-full bg-white/5 border backdrop-blur-md ${
                          error ? 'border-red-500' : 'border-white/10 focus:border-[#F59E0B]'
                        } rounded-full pl-11 pr-4 py-3.5 text-sm text-zinc-200 focus:outline-none transition-all duration-300`}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-[#F59E0B] hover:brightness-110 text-white font-bold text-sm px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg shadow-orange-500/15 hover:shadow-orange-500/25 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Subscribing...</span>
                        </>
                      ) : (
                        'Subscribe'
                      )}
                    </button>
                  </div>
                  {error && (
                    <motion.p 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-red-500 text-xs mt-2.5 font-medium"
                    >
                      {error}
                    </motion.p>
                  )}
                </motion.form>
              ) : (
                <motion.div
                  key="subscribe-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center justify-center gap-2 text-[#F59E0B] bg-orange-500/10 border border-orange-500/20 px-6 py-3 rounded-full max-w-md mx-auto mt-4"
                >
                  <Check size={16} className="shrink-0" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Welcome to the Circle. Verification email sent.
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </div>
    </section>
  );
}
