import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ThriveSection = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="py-16 sm:py-20 md:py-28 bg-[#F0EBE3] overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left Column: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-col justify-center"
          >
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] text-[#1A1A1A] font-normal leading-[1.15] tracking-tight mb-6 sm:mb-8 max-w-md">
              We're here to help you thrive
            </h2>

            <p className="text-[#3A3A3A]/80 text-sm sm:text-base font-light leading-relaxed mb-4 max-w-md">
              After years of personal and professional experience, we founded Bloom Coaching to help individuals and teams make their business dreams a reality. With our comprehensive guided resources, you'll unearth renewed confidence and tactics to help your business thrive.
            </p>

            {/* Toggled Paragraph */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="text-[#3A3A3A]/70 text-xs sm:text-sm font-light leading-relaxed mb-4 pt-3 border-t border-[#1A1A1A]/10 max-w-md">
                    Our coaching programs are built on a foundation of empathy, data-driven insights, and actionable frameworks. Whether you're launching a startup, scaling your operations, or navigating a career pivot, we provide the mentorship and strategic guidance you need. From one-on-one sessions to team workshops, every engagement is tailored to your unique goals and challenges — empowering you to unlock your full potential and build lasting success.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-4 sm:mt-6">
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="inline-block bg-[#1A1A1A] text-white px-8 sm:px-10 py-4 text-sm sm:text-base font-medium tracking-wide hover:bg-[#333] transition-colors duration-300 shadow-sm cursor-pointer"
              >
                {isExpanded ? 'Show Less' : 'Learn more'}
              </button>
            </div>
          </motion.div>

          {/* Right Column: Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative overflow-hidden aspect-[4/5] sm:aspect-[3/4] rounded-sm group shadow-lg">
              <img
                src="/img/thrive-coaching.jpg"
                alt="Bloom Coaching — helping you thrive"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ThriveSection;
