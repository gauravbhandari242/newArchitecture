import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setEmail('');
      }, 4000);
    }
  };

  return (
    <section className="relative py-16 sm:py-20 md:py-28 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/img/story.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-premium-dark/85"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-premium-accent uppercase tracking-[0.3em] text-[10px] sm:text-xs font-semibold block mb-3">
              Stay Connected
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-4 sm:mb-5 leading-tight">
              Design insights, delivered.
            </h2>
            <p className="text-white/70 text-sm sm:text-base font-light leading-relaxed mb-8 sm:mb-10 max-w-lg mx-auto">
              Subscribe to our newsletter for curated design perspectives, project showcases, and industry insights — delivered monthly.
            </p>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-3 sm:gap-0 max-w-xl mx-auto"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 bg-white/10 backdrop-blur-sm border border-white/20 px-5 py-4 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-white/50 transition-colors sm:rounded-none rounded-sm"
                  />
                  <button
                    type="submit"
                    className="bg-white text-premium-dark px-8 py-4 uppercase tracking-widest text-xs font-semibold hover:bg-premium-light transition-colors duration-300 sm:rounded-none rounded-sm whitespace-nowrap cursor-pointer"
                  >
                    Subscribe
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-3"
                >
                  <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-xl text-green-400">
                    ✓
                  </div>
                  <p className="text-white font-serif text-xl">Welcome aboard!</p>
                  <p className="text-white/60 text-sm font-light">
                    You'll receive your first newsletter soon.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="text-white/30 text-[10px] sm:text-xs mt-4 font-light">
              No spam, ever. Unsubscribe at any time.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
