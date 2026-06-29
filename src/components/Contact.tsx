import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, ShieldAlert } from 'lucide-react';

interface ContactProps {
  prefilledSubject?: string;
}

export default function Contact({ prefilledSubject }: ContactProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  // Validation & feedback states
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Prefill the subject if the prop updates
  useEffect(() => {
    if (prefilledSubject) {
      setSubject(`Inquiry: ${prefilledSubject}`);
    }
  }, [prefilledSubject]);

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};

    if (!fullName.trim()) {
      tempErrors.fullName = 'Full Name is required';
    } else if (fullName.trim().length < 3) {
      tempErrors.fullName = 'Name must be at least 3 characters long';
    }

    if (!email.trim()) {
      tempErrors.email = 'Email Address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Please provide a valid email format';
    }

    if (!phoneNumber.trim()) {
      tempErrors.phoneNumber = 'Phone Number is required';
    } else if (!/^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s\./0-9]*$/.test(phoneNumber)) {
      tempErrors.phoneNumber = 'Please provide a valid phone number';
    }

    if (!subject.trim()) {
      tempErrors.subject = 'Subject is required';
    }

    if (!message.trim()) {
      tempErrors.message = 'Message is required';
    } else if (message.trim().length < 10) {
      tempErrors.message = 'Please provide a descriptive inquiry (min 10 characters)';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (validate()) {
      setIsSubmitting(true);
      try {
        const response = await fetch('https://formspree.io/f/xwvdqlgz', {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: fullName,
            email: email,
            phone: phoneNumber,
            subject: subject,
            message: message,
          }),
        });

        if (response.ok) {
          setIsSubmitted(true);
          // Reset state after success
          setFullName('');
          setEmail('');
          setPhoneNumber('');
          setSubject('');
          setMessage('');
          setErrors({});
        } else {
          setSubmitError('Failed to send inquiry. Please try again later.');
        }
      } catch (err) {
        setSubmitError('An unexpected error occurred. Please check your connection and try again.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <section 
      id="contact" 
      className="py-24 sm:py-32 bg-[#F5F5F5] dark:bg-[#111111] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title block */}
        <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col gap-4">
          <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#F59E0B]">
            Client Concierge
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-black dark:text-white tracking-tight">
            Begin Your Acquisition
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 font-light leading-relaxed text-sm sm:text-base">
            Reach out to our elite broker team today. Fill out our responsive portal below, or contact our private client offices directly.
          </p>
        </div>

        {/* Content Split Pane */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Side: Business Info & Embedded Google Maps Frame */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            <div className="flex flex-col gap-6">
              <h3 className="text-2xl font-extrabold text-brand-black dark:text-white">
                Corporate Headquarters
              </h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm font-light leading-relaxed">
                Our primary brokerage and private viewing offices are nestled in the heart of Beverly Hills, hosting state-of-the-art structural briefings weekly.
              </p>
            </div>

            {/* Direct Details list */}
            <div className="flex flex-col gap-6 text-zinc-600 dark:text-zinc-300">
              
              {/* Company */}
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-orange-500/10 rounded-xl text-[#F59E0B] flex items-center justify-center shrink-0">
                  <span className="font-extrabold text-base">R</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Company</span>
                  <span className="text-base font-extrabold text-brand-black dark:text-white">Real Estate</span>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-orange-500/10 rounded-xl text-[#F59E0B] flex items-center justify-center shrink-0">
                  <Phone size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Phone</span>
                  <a href="tel:00123456789" className="text-base font-extrabold text-brand-black dark:text-white hover:text-[#F59E0B] transition-colors">
                    00 123 456 789
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-orange-500/10 rounded-xl text-[#F59E0B] flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Email</span>
                  <a href="mailto:info@realestate.com" className="text-base font-extrabold text-brand-black dark:text-white hover:text-[#F59E0B] transition-colors">
                    info@realestate.com
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-orange-500/10 rounded-xl text-[#F59E0B] flex items-center justify-center shrink-0">
                  <MapPin size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Address</span>
                  <span className="text-base font-extrabold text-brand-black dark:text-white">
                    742 Evergreen Terrace, Beverly Hills, CA 90210
                  </span>
                </div>
              </div>

            </div>

            {/* Embedded Google Maps Frame */}
            <div className="w-full h-64 rounded-3xl overflow-hidden shadow-lg border border-zinc-100 dark:border-white/5 relative bg-zinc-100 dark:bg-zinc-900">
              <iframe
                title="Office Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13214.390886737562!2d-118.41165439433433!3d34.068921008588534!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d147ab%3A0xd6c7c37982244ec4!2sBeverly%20Hills%2C%20CA!5e0!3m2!1sen!2sus!4v1719623000000!5m2!1sen!2sus"
                className="w-full h-full border-0 grayscale dark:invert dark:opacity-80"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Side: Contact Form and Success Handler */}
          <div className="lg:col-span-7">
            <div className="glass-card-light dark:glass-card-dark p-8 sm:p-10 rounded-3xl shadow-xl relative overflow-hidden hover:shadow-2xl hover:border-[#F59E0B]/30 transition-all duration-300">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleFormSubmit}
                    className="flex flex-col gap-6"
                    noValidate
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                          Full Name
                        </label>
                        <input
                          type="text"
                          placeholder="Alexandra Sterling"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className={`w-full bg-white/50 dark:bg-[#111111]/40 border backdrop-blur-md rounded-xl px-4 py-3 text-zinc-800 dark:text-zinc-200 text-sm focus:outline-none transition-all duration-300 ${errors.fullName ? 'border-red-500 focus:border-red-500' : 'border-zinc-200 dark:border-white/10 focus:border-[#F59E0B]'}`}
                        />
                        {errors.fullName && (
                          <span className="text-red-500 text-xs flex items-center gap-1 mt-1 font-medium">
                            <ShieldAlert size={12} /> {errors.fullName}
                          </span>
                        )}
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                          Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="client@luxuryliving.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={`w-full bg-white/50 dark:bg-[#111111]/40 border backdrop-blur-md rounded-xl px-4 py-3 text-zinc-800 dark:text-zinc-200 text-sm focus:outline-none transition-all duration-300 ${errors.email ? 'border-red-500 focus:border-red-500' : 'border-zinc-200 dark:border-white/10 focus:border-[#F59E0B]'}`}
                        />
                        {errors.email && (
                          <span className="text-red-500 text-xs flex items-center gap-1 mt-1 font-medium">
                            <ShieldAlert size={12} /> {errors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Phone Number */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          placeholder="+1 (555) 019-2834"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          className={`w-full bg-white/50 dark:bg-[#111111]/40 border backdrop-blur-md rounded-xl px-4 py-3 text-zinc-800 dark:text-zinc-200 text-sm focus:outline-none transition-all duration-300 ${errors.phoneNumber ? 'border-red-500 focus:border-red-500' : 'border-zinc-200 dark:border-white/10 focus:border-[#F59E0B]'}`}
                        />
                        {errors.phoneNumber && (
                          <span className="text-red-500 text-xs flex items-center gap-1 mt-1 font-medium">
                            <ShieldAlert size={12} /> {errors.phoneNumber}
                          </span>
                        )}
                      </div>

                      {/* Subject */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                          Subject
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Schedule Private Viewing"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className={`w-full bg-white/50 dark:bg-[#111111]/40 border backdrop-blur-md rounded-xl px-4 py-3 text-zinc-800 dark:text-zinc-200 text-sm focus:outline-none transition-all duration-300 ${errors.subject ? 'border-red-500 focus:border-red-500' : 'border-zinc-200 dark:border-white/10 focus:border-[#F59E0B]'}`}
                        />
                        {errors.subject && (
                          <span className="text-red-500 text-xs flex items-center gap-1 mt-1 font-medium">
                            <ShieldAlert size={12} /> {errors.subject}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                        Your Message
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Please describe your interest, preferred timeline, or assets requirements..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className={`w-full bg-white/50 dark:bg-[#111111]/40 border backdrop-blur-md rounded-xl px-4 py-3 text-zinc-800 dark:text-zinc-200 text-sm focus:outline-none resize-none transition-all duration-300 ${errors.message ? 'border-red-500 focus:border-red-500' : 'border-zinc-200 dark:border-white/10 focus:border-[#F59E0B]'}`}
                      />
                      {errors.message && (
                        <span className="text-red-500 text-xs flex items-center gap-1 mt-1 font-medium">
                          <ShieldAlert size={12} /> {errors.message}
                        </span>
                      )}
                    </div>

                    {/* Submit Button */}
                    {submitError && (
                      <div className="text-red-500 text-xs flex items-center gap-2 font-medium justify-center bg-red-500/10 py-3 px-4 rounded-xl border border-red-500/20">
                        <ShieldAlert size={14} className="shrink-0" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full mt-2 bg-[#F59E0B] hover:brightness-110 text-white py-4 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 shadow-lg shadow-orange-500/20 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          <span>Send Concierge Message</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  // Elegant Animated Success Panel
                  <motion.div
                    key="success-panel"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                      className="w-16 h-16 bg-brand-orange/15 rounded-full flex items-center justify-center text-brand-orange mb-6 border border-brand-orange/30"
                    >
                      <CheckCircle size={36} />
                    </motion.div>

                    <h3 className="text-2xl font-black text-brand-black dark:text-white mb-2">
                      Inquiry Dispatched Successfully
                    </h3>
                    <p className="text-zinc-500 dark:text-zinc-300 font-light max-w-md text-sm sm:text-base leading-relaxed mb-8">
                      Your message has been sent successfully. An elite real estate advisor will analyze your requirements and contact you within the next 2 business hours.
                    </p>

                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="bg-brand-black hover:bg-zinc-800 dark:bg-brand-orange dark:hover:bg-amber-500 text-white dark:text-brand-black px-6 py-2.5 rounded-full font-bold text-xs cursor-pointer"
                    >
                      Submit Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
