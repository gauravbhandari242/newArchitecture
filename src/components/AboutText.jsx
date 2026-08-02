import React from 'react';
import { motion } from 'framer-motion';

const AboutText = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      className="order-1 md:order-2 flex flex-col justify-center"
    >
      <span className="text-premium-gray uppercase tracking-[0.2em] text-xs font-semibold mb-6 block">Our Approach</span>
      <h2 className="text-4xl md:text-5xl lg:text-6xl text-premium-dark mb-8 leading-tight">
        Design rooted in strategy & aesthetics.
      </h2>
      <div className="w-12 h-[1px] bg-premium-dark mb-8"></div>
      <p className="text-premium-gray/80 text-lg leading-relaxed mb-8 font-light">
        We believe in the power of minimalism. By stripping away the unnecessary, we create focus on what truly matters. Our work is characterized by strong typography, generous whitespace, and a commitment to timeless design principles.
      </p>
      <p className="text-premium-gray/80 text-lg leading-relaxed font-light mb-10">
        Every pixel is considered, every interaction refined, to build digital spaces that feel as good as they look.
      </p>
      
      <div>
        <a href="#services" className="group inline-flex items-center gap-4 text-premium-dark tracking-widest text-sm uppercase">
          <span className="relative overflow-hidden">
            Read our story
            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-premium-dark transform origin-left transition-transform duration-300 scale-x-100 group-hover:scale-x-0"></span>
          </span>
          <span className="transform transition-transform duration-300 group-hover:translate-x-2">→</span>
        </a>
      </div>
    </motion.div>
  );
};

export default AboutText;
