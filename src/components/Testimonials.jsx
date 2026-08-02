import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    quote: "Their approach to design is nothing short of extraordinary. They transformed our brand identity and the results exceeded every expectation we had. Truly world-class work.",
    name: "Alexandra Chen",
    role: "CEO, Meridian Labs",
    initials: "AC",
  },
  {
    id: 2,
    quote: "Working with this team was a turning point for our company. The attention to detail, the strategic thinking, and the sheer beauty of the final product were remarkable.",
    name: "Marcus Rivera",
    role: "Founder, Bloom Collective",
    initials: "MR",
  },
  {
    id: 3,
    quote: "From concept to execution, the entire experience was seamless. They didn't just design a website — they crafted an experience that our customers genuinely love.",
    name: "Sophie Nakamura",
    role: "Creative Director, Velvet Studios",
    initials: "SN",
  },
  {
    id: 4,
    quote: "I've worked with many agencies over the years, but the level of craftsmanship and passion here is unmatched. Our digital presence has never looked this refined.",
    name: "Daniel Okafor",
    role: "VP Marketing, Prism Ventures",
    initials: "DO",
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 sm:py-20 md:py-28 bg-premium-light relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-12 left-8 text-[200px] sm:text-[280px] font-serif text-premium-dark/[0.03] leading-none select-none pointer-events-none">
        "
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 md:mb-16"
        >
          <span className="text-premium-gray uppercase tracking-[0.2em] text-[10px] sm:text-xs font-semibold mb-3 block">
            Client Voices
          </span>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-premium-dark leading-tight max-w-xl">
              What our clients are saying.
            </h2>
            {/* Navigation dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-500 cursor-pointer ${
                    current === index
                      ? 'bg-premium-dark w-8'
                      : 'bg-premium-dark/20 hover:bg-premium-dark/40'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Testimonial Cards - Show 2 at a time on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <AnimatePresence mode="wait">
            {[0, 1].map((offset) => {
              const index = (current + offset) % testimonials.length;
              const testimonial = testimonials[index];
              return (
                <motion.div
                  key={`${current}-${offset}`}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -25 }}
                  transition={{ duration: 0.6, delay: offset * 0.1 }}
                  className="bg-white p-8 sm:p-10 border border-premium-dark/10 rounded-sm shadow-sm hover:shadow-lg transition-shadow duration-500 flex flex-col justify-between"
                >
                  {/* Quote icon */}
                  <div>
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" className="text-premium-accent/30 mb-6">
                      <path d="M3 21c3 0 7-1 7-8V5H3v6h4c0 3.5-2 5-4 5v5zm13 0c3 0 7-1 7-8V5h-7v6h4c0 3.5-2 5-4 5v5z" fill="currentColor"/>
                    </svg>
                    <p className="text-premium-dark/80 text-base sm:text-lg font-light leading-relaxed italic mb-8">
                      "{testimonial.quote}"
                    </p>
                  </div>

                  {/* Client info */}
                  <div className="flex items-center gap-4 pt-6 border-t border-premium-dark/10">
                    <div className="w-12 h-12 rounded-full bg-premium-dark flex items-center justify-center text-white font-serif text-sm tracking-wider">
                      {testimonial.initials}
                    </div>
                    <div>
                      <h4 className="text-premium-dark font-medium text-sm sm:text-base tracking-wide">
                        {testimonial.name}
                      </h4>
                      <p className="text-premium-gray text-xs sm:text-sm font-light">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
