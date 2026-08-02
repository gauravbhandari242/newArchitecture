import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: 150, suffix: '+', label: 'Projects Delivered', description: 'Completed worldwide' },
  { value: 12, suffix: '+', label: 'Years Experience', description: 'In the industry' },
  { value: 98, suffix: '%', label: 'Client Satisfaction', description: 'Repeat partnerships' },
  { value: 35, suffix: '+', label: 'Design Awards', description: 'International recognition' },
];

const CountUp = ({ target, suffix, inView }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span className="tabular-nums">
      {count}{suffix}
    </span>
  );
};

const StatsCounter = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-16 sm:py-20 md:py-28 bg-premium-dark overflow-hidden">
      {/* Subtle background gradient orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-premium-accent/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 md:px-12 relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-premium-accent uppercase tracking-[0.3em] text-[10px] sm:text-xs font-semibold block mb-3">
            Our Track Record
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white leading-tight">
            Numbers that speak volumes.
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="relative text-center p-6 sm:p-8 bg-white/5 border border-white/10 rounded-sm group hover:bg-white/10 hover:border-white/20 transition-all duration-500"
            >
              {/* Number */}
              <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-2 group-hover:text-premium-accent transition-colors duration-500">
                <CountUp target={stat.value} suffix={stat.suffix} inView={isInView} />
              </div>
              {/* Label */}
              <h3 className="text-white text-sm sm:text-base font-medium tracking-wide mb-1">
                {stat.label}
              </h3>
              {/* Description */}
              <p className="text-white/50 text-xs sm:text-sm font-light">
                {stat.description}
              </p>

              {/* Subtle accent line on hover */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-12 h-[2px] bg-premium-accent transition-all duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
