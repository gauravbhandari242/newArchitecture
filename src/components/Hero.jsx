import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
  const handleSmoothScroll = (e) => {
    e.preventDefault();
    const target = document.getElementById('portfolio');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative min-h-[100svh] md:min-h-[85vh] lg:h-[88vh] w-full flex items-center justify-center overflow-hidden bg-premium-dark py-20 md:py-20">
      {/* Background Image with cinematic zoom effect */}
      <motion.div 
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 z-0 parallax-bg"
        style={{
          backgroundImage: 'url("/img/hero.jpg")',
        }}
      >
        <div className="absolute inset-0 bg-black/45"></div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center flex flex-col items-center pt-8">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white/80 uppercase tracking-[0.25em] text-[10px] sm:text-sm mb-4 font-medium"
        >
          Elevating Your Brand
        </motion.p>
        
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-serif mb-6 max-w-4xl leading-[1.15] flex flex-wrap justify-center overflow-hidden">
          {["We", "create", "digital", "experiences", "that", "inspire."].map((word, index) => (
            <motion.span
              key={index}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block mr-2 sm:mr-4 md:mr-5 pb-1"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4"
        >
          <a
            href="#portfolio"
            onClick={handleSmoothScroll}
            className="inline-block bg-white text-premium-dark px-8 sm:px-10 py-3.5 sm:py-4 uppercase tracking-widest text-xs sm:text-sm font-medium hover:bg-premium-light transition-colors duration-300"
          >
            Explore Work
          </a>
          <Link
            to="/contact"
            className="inline-block border border-white text-white px-8 sm:px-10 py-3.5 sm:py-4 uppercase tracking-widest text-xs sm:text-sm font-medium hover:bg-white hover:text-premium-dark transition-all duration-300"
          >
            Get in Touch
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
      >
        <span className="text-white/70 text-[10px] sm:text-xs tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-[1px] h-8 sm:h-10 bg-white/30 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 40, 40] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-full h-full bg-white absolute top-[-100%]"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
