import React from 'react';
import Story from '../components/Story';
import CTA from '../components/CTA';
import { motion } from 'framer-motion';

const ServicesPage = () => {
  return (
    <div className="pt-24 bg-premium-dark text-white">
      {/* Header banner */}
      <div className="container mx-auto px-6 md:px-12 pt-12 pb-8 border-b border-white/10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <span className="text-white/60 uppercase tracking-[0.3em] text-xs font-semibold block mb-4">
            Services & Expertise
          </span>
          <h1 className="text-5xl md:text-7xl font-serif leading-tight mb-6">
            Bespoke Services for Visionary Brands
          </h1>
          <p className="text-lg md:text-xl text-white/70 font-light max-w-2xl">
            We deliver thoughtful visual systems, high-performance digital platforms, and strategic design solutions tailored to elevate your presence.
          </p>
        </motion.div>
      </div>

      {/* Main Services component with cards & imagery */}
      <Story />

      {/* Call to action section */}
      <CTA />
    </div>
  );
};

export default ServicesPage;

