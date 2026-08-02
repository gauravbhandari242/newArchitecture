import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const services = [
  {
    id: 'server-rack',
    title: 'Server Rack Alignment',
    price: '₹199.00',
    desc: 'Protect uptime with precision rack alignment performed by certified professionals.',
    image: '/img/server-rack.jpg'
  },
  {
    id: 'telepresence',
    title: 'Telepresence Solutions',
    price: '₹14,999.00',
    desc: 'Transform every meeting into a seamless, face-to-face exchange with our fully integrated telepresence suite.',
    image: '/img/telepresence.jpg'
  },
  {
    id: 'drone-maintenance',
    title: 'Industrial Drone Maintenance',
    price: '₹799.00',
    desc: 'Keep your UAVs mission-ready with proactive inspections and precision repairs.',
    image: '/img/drone-maintenance.jpg'
  }
];

const ConsultingServices = () => {
  const [addedItems, setAddedItems] = useState({});
  const [toastMessage, setToastMessage] = useState('');

  const handleAddToCart = (service) => {
    setAddedItems((prev) => ({ ...prev, [service.id]: true }));
    setToastMessage(`Added "${service.title}" to cart!`);

    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  return (
    <section className="py-8 sm:py-10 md:py-12 bg-white text-premium-dark overflow-hidden relative">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-6 z-50 bg-black text-white px-6 py-3 rounded-full shadow-2xl text-xs sm:text-sm font-medium tracking-wide flex items-center gap-2 border border-white/20"
          >
            <span className="w-2 h-2 rounded-full bg-green-400"></span>
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        {/* Section Heading */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-sans text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-premium-dark font-normal tracking-tight mb-5 sm:mb-6 max-w-3xl leading-[1.15]"
        >
          Consulting and<br />Implementation Services
        </motion.h2>

        {/* 3-Column Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col h-full group"
            >
              {/* Image Box */}
              <div className="relative w-full h-44 sm:h-52 md:h-60 overflow-hidden bg-gray-100 mb-4 rounded-sm flex-shrink-0">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Card Text & Price */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-sans text-lg sm:text-xl text-black font-normal tracking-tight mb-1 group-hover:text-neutral-700 transition-colors">
                    {service.title}
                  </h3>

                  <div className="font-sans text-base sm:text-lg text-black font-medium mb-2">
                    {service.price}
                  </div>

                  <p className="text-neutral-600 text-xs sm:text-sm font-light leading-relaxed mb-4 min-h-[48px] sm:min-h-[54px]">
                    {service.desc}
                  </p>
                </div>

                {/* Add to Cart Pill Button */}
                <div className="mt-auto">
                  <button
                    onClick={() => handleAddToCart(service)}
                    className={`w-full py-3 px-5 rounded-full font-sans uppercase tracking-wider text-xs font-semibold transition-all duration-300 shadow-md cursor-pointer ${
                      addedItems[service.id]
                        ? 'bg-neutral-800 text-white border border-neutral-700'
                        : 'bg-black text-white hover:bg-neutral-800 active:scale-98'
                    }`}
                  >
                    {addedItems[service.id] ? 'Added to Cart ✓' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

  );
};

export default ConsultingServices;

