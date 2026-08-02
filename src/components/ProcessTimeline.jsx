import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Discovery & Research',
    description: 'We immerse ourselves in understanding your brand, audience, and competitive landscape through in-depth workshops and research sessions.',
    icon: '🔍',
  },
  {
    num: '02',
    title: 'Strategy & Planning',
    description: 'We define the strategic roadmap — aligning goals, user journeys, and content architecture into a cohesive plan.',
    icon: '📐',
  },
  {
    num: '03',
    title: 'Design & Prototyping',
    description: 'Our designers create high-fidelity mockups and interactive prototypes, iterating until every detail is perfected.',
    icon: '🎨',
  },
  {
    num: '04',
    title: 'Development & Launch',
    description: 'We engineer pixel-perfect, performant solutions and deploy with rigorous testing and ongoing support post-launch.',
    icon: '🚀',
  },
];

const ProcessTimeline = () => {
  return (
    <section className="py-16 sm:py-20 md:py-28 bg-premium-light overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 md:mb-20"
        >
          <span className="text-premium-gray uppercase tracking-[0.2em] text-[10px] sm:text-xs font-semibold mb-3 block">
            How We Work
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-premium-dark leading-tight max-w-2xl mx-auto">
            A proven process for exceptional results.
          </h2>
        </motion.div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-0 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-[52px] left-[12.5%] right-[12.5%] h-[1px] bg-premium-dark/15 z-0"></div>

          {steps.map((step, index) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative flex flex-col items-center text-center px-2 md:px-4 group"
            >
              {/* Step number circle */}
              <div className="relative z-10 w-[72px] h-[72px] sm:w-[88px] sm:h-[88px] rounded-full bg-white border-2 border-premium-dark/15 flex flex-col items-center justify-center mb-6 group-hover:border-premium-accent group-hover:shadow-lg transition-all duration-500">
                <span className="text-xl sm:text-2xl mb-0.5">{step.icon}</span>
                <span className="text-[10px] font-mono text-premium-gray/60 tracking-widest">{step.num}</span>
              </div>

              {/* Content */}
              <h3 className="text-premium-dark font-sans text-base sm:text-lg font-medium tracking-tight mb-2 group-hover:text-premium-accent transition-colors duration-300">
                {step.title}
              </h3>
              <p className="text-premium-gray/70 text-xs sm:text-sm font-light leading-relaxed max-w-[260px]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
