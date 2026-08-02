import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PurposeSection = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="py-8 sm:py-10 md:py-12 bg-white text-premium-dark overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
          
          {/* Left Column: Architectural photography */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative h-[250px] sm:h-[320px] md:h-[380px] w-full overflow-hidden rounded-sm group shadow-md"
          >
            <img 
              src="/img/purpose-design.jpg" 
              alt="Designing Built Environments with Purpose" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
          </motion.div>

          {/* Right Column: Title, Subheading & Toggle Paragraph */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="flex flex-col justify-center py-2"
          >
            <h2 className="font-sans text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-premium-dark font-medium leading-[1.15] tracking-tight mb-4 sm:mb-5 max-w-xl">
              Designing Built Environments with Purpose
            </h2>

            <p className="text-premium-dark/85 text-sm sm:text-base md:text-lg font-normal leading-relaxed mb-4 max-w-lg">
              Our practice demonstrates a meticulous approach, integrating aesthetic appeal with measurable performance metrics.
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
                  <p className="text-premium-gray/80 text-xs sm:text-sm font-light leading-relaxed mb-4 pt-2 border-t border-gray-200 max-w-lg">
                    We believe that true design harmony stems from a deep understanding of spatial dynamics, material authenticity, and human experience. From concept to final detailing, our studio crafts spaces that inspire long-term value and spatial clarity.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="inline-flex items-center justify-center bg-black text-white px-7 sm:px-9 py-3 rounded-full uppercase tracking-wider text-xs font-semibold hover:bg-neutral-800 active:scale-98 transition-all duration-300 shadow-sm cursor-pointer"
              >
                {isExpanded ? 'Show Less' : 'Learn More'}
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>

  );
};

export default PurposeSection;
