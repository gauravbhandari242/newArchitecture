import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CTA = () => {
  return (
    <section id="contact" className="py-14 sm:py-20 md:py-24 relative overflow-hidden bg-premium-accent text-white">
      {/* Abstract geometric shapes */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -30, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"
      ></motion.div>
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          x: [0, -40, 0],
          y: [0, 40, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-0 left-0 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-black/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none"
      ></motion.div>
      
      <div className="container mx-auto px-4 sm:px-6 md:px-12 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <span className="uppercase tracking-[0.2em] text-xs sm:text-sm text-white/80 font-medium mb-4 block">Ready to start?</span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif mb-6 sm:mb-8 leading-[1.15]">
            Let's build something extraordinary.
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/80 font-light mb-8 sm:mb-10 max-w-xl mx-auto">
            Whether you have a fully formed vision or just an inkling of an idea, we're here to help bring it to life with precision and style.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <a
                href="mailto:gaurav@gmail.com"
                className="inline-flex items-center justify-center bg-white text-premium-dark px-8 sm:px-10 py-4 uppercase tracking-widest text-xs sm:text-sm font-semibold hover:bg-premium-light transition-colors duration-300 shadow-md w-full sm:w-auto"
              >
                Start a Conversation
              </a>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center border border-white text-white px-8 sm:px-10 py-4 uppercase tracking-widest text-xs sm:text-sm font-semibold hover:bg-white hover:text-premium-dark transition-all duration-300 w-full sm:w-auto"
              >
                Contact Form
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
