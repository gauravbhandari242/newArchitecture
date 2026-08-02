import React from 'react';
import { motion } from 'framer-motion';

const brands = [
  'Meridian', 'Velvet', 'Prism', 'Bloom', 'Arcane', 'Solstice',
  'Vertex', 'Eclipse', 'Horizon', 'Aether',
];

const LogoMarquee = () => {
  return (
    <section className="py-10 sm:py-14 md:py-16 bg-premium-light border-y border-premium-dark/10 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 mb-8 md:mb-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-premium-gray uppercase tracking-[0.25em] text-[10px] sm:text-xs font-semibold">
            Trusted by Industry Leaders
          </span>
        </motion.div>
      </div>

      {/* Marquee Container */}
      <div className="relative">
        {/* Gradient fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-premium-light to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-premium-light to-transparent z-10 pointer-events-none"></div>

        {/* Scrolling track */}
        <div className="flex animate-marquee">
          {[...brands, ...brands, ...brands].map((brand, index) => (
            <div
              key={index}
              className="flex-shrink-0 flex items-center justify-center mx-6 sm:mx-10 md:mx-14 group"
            >
              <span className="font-serif text-xl sm:text-2xl md:text-3xl text-premium-dark/25 group-hover:text-premium-dark/60 transition-colors duration-500 tracking-[0.1em] whitespace-nowrap select-none">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoMarquee;
