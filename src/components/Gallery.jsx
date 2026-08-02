import React from 'react';
import { motion } from 'framer-motion';

const images = [
  '/img/gallery-1.jpg',
  '/img/gallery-2.jpg',
  '/img/gallery-3.jpg',
  '/img/gallery-4.jpg',
  '/img/gallery-5.jpg',
  '/img/gallery-6.jpg'
];

const Gallery = () => {
  return (
    <section className="py-24 bg-premium-light">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl text-premium-dark mb-4">Inspiration</h2>
          <div className="w-12 h-[1px] bg-premium-dark mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative overflow-hidden bg-gray-200 ${
                index === 0 || index === 3 ? 'aspect-square' : 'aspect-[4/5]'
              }`}
            >
              <img 
                src={src} 
                alt={`Gallery image ${index + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-premium-dark/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
