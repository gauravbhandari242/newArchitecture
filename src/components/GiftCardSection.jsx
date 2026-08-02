import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GiftCardSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState('$50');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsModalOpen(false);
    }, 2000);
  };

  return (
    <section className="relative w-full bg-[#96978F] text-white overflow-hidden py-10 sm:py-14 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-stretch min-h-0 lg:min-h-[400px]">
          
          {/* Left Column: Image with centered "GIFT CARD" overlay */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative overflow-hidden min-h-[260px] sm:min-h-[320px] lg:min-h-[380px] group shadow-xl flex items-center justify-center rounded-sm"
          >
            <img 
              src="/img/gift-card.jpg" 
              alt="Gift card greenery plants" 
              className="absolute inset-0 w-full h-full object-cover filter brightness-[0.82] group-hover:scale-105 transition-transform duration-1000"
            />
            {/* Dark vignette gradient */}
            <div className="absolute inset-0 bg-black/35 group-hover:bg-black/25 transition-colors duration-500"></div>

            {/* "GIFT CARD" centered overlay text */}
            <div className="relative z-10 text-center px-4">
              <motion.h3 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-serif text-2xl sm:text-4xl lg:text-5xl tracking-[0.2em] text-white uppercase drop-shadow-md font-normal"
              >
                GIFT CARD
              </motion.h3>
            </div>
          </motion.div>

          {/* Right Column: Gift details & Call to action */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="flex flex-col justify-center px-4 sm:px-8 md:px-10 py-6 sm:py-8 bg-[#96978F] rounded-sm"
          >
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl text-white mb-4 sm:mb-6 leading-[1.2] tracking-tight">
              Give the Gift of Greenery
            </h2>

            <p className="text-white/90 text-sm sm:text-base font-light leading-relaxed mb-6 sm:mb-8 max-w-xl">
              Plants are as thoughtful a gift as flowers and last much longer. With a gift card, you can brighten up someone's home, office or dorm room with a potted plant of their choice. They're available in any denomination and we'll mail it for free!
            </p>

            <div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-block border border-white/80 text-white bg-white/10 hover:bg-white hover:text-[#1A1A1A] transition-all duration-300 px-6 sm:px-8 py-3.5 font-serif text-xs sm:text-sm tracking-wide shadow-sm hover:shadow-lg active:scale-98 cursor-pointer"
              >
                Purchase a Gift Card
              </button>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Interactive Purchase Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-[#121212] text-white p-6 sm:p-8 max-w-md w-full border border-white/20 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-white/60 hover:text-white text-xl p-2"
              >
                ✕
              </button>

              {!submitted ? (
                <div>
                  <span className="text-premium-accent uppercase tracking-widest text-[10px] sm:text-xs font-semibold block mb-2">
                    Select Denomination
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-white mb-4">
                    Plant Gift Card
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] sm:text-xs uppercase tracking-wider text-white/70 mb-2">
                        Choose Amount
                      </label>
                      <div className="grid grid-cols-4 gap-2">
                        {['$25', '$50', '$100', '$200'].map((amount) => (
                          <button
                            key={amount}
                            type="button"
                            onClick={() => setSelectedAmount(amount)}
                            className={`py-2.5 text-center border text-xs sm:text-sm font-medium transition-all ${
                              selectedAmount === amount 
                                ? 'bg-white text-black border-white' 
                                : 'border-white/20 text-white/80 hover:border-white/50'
                            }`}
                          >
                            {amount}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] sm:text-xs uppercase tracking-wider text-white/70 mb-1.5">
                        Recipient Email
                      </label>
                      <input 
                        type="email" 
                        required 
                        placeholder="friend@example.com" 
                        className="w-full bg-white/5 border border-white/20 px-3.5 py-2.5 text-white text-xs sm:text-sm focus:outline-none focus:border-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] sm:text-xs uppercase tracking-wider text-white/70 mb-1.5">
                        Personal Message
                      </label>
                      <textarea 
                        rows="3" 
                        placeholder="Happy Birthday! Hope this adds some vibrant greenery to your space." 
                        className="w-full bg-white/5 border border-white/20 px-3.5 py-2.5 text-white text-xs sm:text-sm focus:outline-none focus:border-white transition-colors resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-white text-black py-3.5 uppercase text-xs tracking-widest font-semibold hover:bg-white/90 transition-colors mt-2"
                    >
                      Send {selectedAmount} Gift Card
                    </button>
                  </form>
                </div>
              ) : (
                <div className="text-center py-6">
                  <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-3 text-xl text-green-400">
                    ✓
                  </div>
                  <h3 className="font-serif text-xl mb-1">Gift Card Sent!</h3>
                  <p className="text-white/70 text-xs sm:text-sm font-light">
                    Your greenery gift card for {selectedAmount} has been mailed successfully.
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GiftCardSection;

