import React from 'react';
import { motion } from 'framer-motion';

const AboutImage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="order-2 md:order-1 relative"
    >
      <div className="aspect-[3/4] md:aspect-square overflow-hidden bg-gray-200">
        <img 
          src="/img/about.jpg" 
          alt="Studio interior" 
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
        />
      </div>
      <div className="absolute -bottom-8 -right-8 w-1/2 aspect-square bg-premium-accent/10 -z-10 hidden md:block"></div>
    </motion.div>
  );
};

export default AboutImage;
