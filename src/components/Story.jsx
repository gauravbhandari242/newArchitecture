import React, { useState } from 'react';
import { motion } from 'framer-motion';

const services = [
  {
    num: '01',
    title: 'Brand Identity',
    desc: 'Creating cohesive visual systems that communicate your core values and resonate with your target audience across all touchpoints.',
    image: '/img/service-brand.jpg',
    tags: ['Logo & Marks', 'Brand Guidelines', 'Typography System', 'Visual Assets']
  },
  {
    num: '02',
    title: 'Digital Design',
    desc: 'Crafting intuitive, engaging, and highly performant digital experiences tailored to modern web and mobile platforms.',
    image: '/img/service-digital.jpg',
    tags: ['UI/UX Architecture', 'Web Applications', 'Design Systems', 'Prototyping']
  },
  {
    num: '03',
    title: 'Art Direction',
    desc: 'Guiding the visual narrative through meticulous planning, photography, and stylistic choices to elevate your brand presence.',
    image: '/img/service-art.jpg',
    tags: ['Creative Direction', 'Editorial Design', 'Photography', 'Visual Strategy']
  },
  {
    num: '04',
    title: 'Brand Strategy',
    desc: 'Defining core positioning, market analysis, and strategic roadmaps to ensure long-term growth and market distinction.',
    image: '/img/service-strategy.jpg',
    tags: ['Market Research', 'Brand Positioning', 'Content Strategy', 'Growth Plan']
  }
];

const Story = () => {
  const [activeImage, setActiveImage] = useState(services[0].image);

  return (
    <section id="services" className="py-24 md:py-32 bg-premium-dark text-white relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-premium-accent uppercase tracking-[0.3em] text-xs font-semibold block mb-4"
          >
            What We Do
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-serif leading-tight"
          >
            Expertise that drives transformation & spatial elegance.
          </motion.h2>
        </div>

        {/* Detailed Service Cards Grid with Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {services.map((service, index) => (
            <motion.div 
              key={service.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              onMouseEnter={() => setActiveImage(service.image)}
              className="group relative bg-white/5 border border-white/10 overflow-hidden hover:border-white/30 transition-all duration-500 rounded-sm flex flex-col justify-between"
            >
              {/* Image Container with Overlay */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-premium-dark via-transparent to-transparent opacity-80"></div>
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 text-xs font-mono tracking-widest border border-white/10">
                  {service.num}
                </div>
              </div>

              {/* Service Details */}
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-serif mb-4 group-hover:text-premium-accent transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-white/70 font-light leading-relaxed mb-6 text-sm md:text-base">
                    {service.desc}
                  </p>
                </div>

                {/* Service Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {service.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className="text-xs px-2.5 py-1 bg-white/10 text-white/80 rounded-full font-light hover:bg-white/20 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Design Process / Studio Story Section with Story Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center pt-16 border-t border-white/10">
          
          <div>
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-white/60 uppercase tracking-[0.2em] text-xs font-medium block mb-4"
            >
              Our Philosophy
            </motion.span>
            <motion.h3 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-3xl md:text-4xl font-serif mb-6 leading-snug"
            >
              Meticulous craft meets forward-thinking digital design.
            </motion.h3>
            <p className="text-white/70 font-light leading-relaxed mb-6">
              Every project is an opportunity to push creative boundaries. We combine research-driven insights with aesthetic discipline to produce work that stands out and stands the test of time.
            </p>
            <div className="space-y-4 font-light text-white/80 text-sm">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-white"></span>
                <span>Tailored strategy for brand positioning</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-white"></span>
                <span>Responsive & performant digital execution</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-white"></span>
                <span>End-to-end creative direction & support</span>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative h-[400px] md:h-[500px] overflow-hidden border border-white/10 rounded-sm shadow-2xl group"
          >
            <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-transparent transition-colors duration-500"></div>
            <img 
              src="/img/story.jpg" 
              alt="Design process studio" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Story;

