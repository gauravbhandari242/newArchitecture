import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: "What is your design process?",
    answer: "Our process begins with a deep dive into your brand's core values. We move through discovery, strategy, conceptualization, and finally, meticulous execution. Every step involves close collaboration to ensure the final product aligns perfectly with your vision."
  },
  {
    question: "How long does a typical project take?",
    answer: "A standard website redesign or branding project usually takes between 6 to 8 weeks. However, timelines can vary depending on the scope and complexity of your requirements. We provide a detailed schedule during our initial proposal."
  },
  {
    question: "Do you work with international clients?",
    answer: "Absolutely. While we are based in New York, we collaborate with forward-thinking brands across the globe. Our remote workflow is highly refined to ensure seamless communication regardless of time zones."
  },
  {
    question: "What platforms do you build websites on?",
    answer: "We specialize in modern, high-performance architectures using React and Vite. We prioritize creating completely custom, lightweight, and incredibly fast digital experiences that stand out from standard templates."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-premium-light">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-10 md:mb-14"
        >
          <span className="text-premium-gray uppercase tracking-[0.2em] text-[10px] sm:text-xs font-semibold mb-3 block">Common Questions</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-premium-dark font-serif">Frequently Asked.</h2>
        </motion.div>

        <div className="space-y-1">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="border-b border-premium-gray/20"
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full py-4 sm:py-5 md:py-6 flex justify-between items-center text-left focus:outline-none group"
              >
                <span className="text-lg sm:text-xl md:text-2xl font-serif text-premium-dark group-hover:text-premium-accent transition-colors pr-4">
                  {faq.question}
                </span>
                <span className="ml-4 flex-shrink-0 relative w-5 h-5 flex items-center justify-center">
                  <span className={`absolute w-full h-[1px] bg-premium-dark transition-transform duration-500 ease-in-out ${activeIndex === index ? 'rotate-180 bg-premium-accent' : ''}`}></span>
                  <span className={`absolute h-full w-[1px] bg-premium-dark transition-transform duration-500 ease-in-out ${activeIndex === index ? 'rotate-90 bg-premium-accent opacity-0' : ''}`}></span>
                </span>
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 sm:pb-8 text-premium-gray/80 text-sm sm:text-base md:text-lg font-light leading-relaxed md:pr-12">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

