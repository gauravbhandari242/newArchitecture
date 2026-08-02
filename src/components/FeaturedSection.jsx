import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const projects = [
  {
    id: 1,
    title: 'Minimalist Haven',
    category: 'Architecture',
    image: '/img/project-1.jpg',
    gridClass: 'col-span-1 md:col-span-8 aspect-[4/3] md:aspect-auto md:h-[420px]',
  },
  {
    id: 2,
    title: 'Urban Oasis',
    category: 'Interior',
    image: '/img/project-2.jpg',
    gridClass: 'col-span-1 md:col-span-4 aspect-[3/4] md:aspect-auto md:h-[420px]',
  },
  {
    id: 3,
    title: 'The Retreat',
    category: 'Lifestyle',
    image: '/img/project-3.jpg',
    gridClass: 'col-span-1 md:col-span-6 aspect-square md:h-[350px]',
  },
  {
    id: 4,
    title: 'Modern Serenity',
    category: 'Design',
    image: '/img/project-4.jpg',
    gridClass: 'col-span-1 md:col-span-6 aspect-[4/3] md:h-[350px]',
  },
];

const FeaturedSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="portfolio" className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <div className="mb-8 md:mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 md:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl text-premium-dark mb-4">Selected Works</h2>
            <p className="text-premium-gray font-light text-sm sm:text-base md:text-lg">A curated selection of our most recent projects, demonstrating our commitment to quality, detail, and spatial harmony.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Link to="/portfolio" className="uppercase tracking-widest text-xs sm:text-sm text-premium-dark border-b border-premium-dark pb-1 hover:text-premium-accent hover:border-premium-accent transition-colors whitespace-nowrap">
              View All Projects
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className={`group relative overflow-hidden bg-gray-100 cursor-pointer ${project.gridClass}`}
              onClick={() => setSelectedProject(project)}
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Always visible on mobile, hover on desktop */}
              <div className="absolute bottom-0 left-0 p-4 sm:p-6 md:p-8 w-full md:translate-y-4 md:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 flex justify-between items-end bg-gradient-to-t from-black/60 via-black/20 to-transparent md:bg-none">
                <div>
                  <span className="text-white/80 text-[10px] sm:text-xs uppercase tracking-widest block mb-1.5">{project.category}</span>
                  <h3 className="text-lg sm:text-xl md:text-2xl text-white font-serif">{project.title}</h3>
                </div>
                <Link 
                  to="/portfolio"
                  onClick={(e) => e.stopPropagation()}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white flex items-center justify-center transform rotate-[-45deg] group-hover:rotate-0 transition-transform duration-500 flex-shrink-0"
                >
                  <span className="text-premium-dark text-lg sm:text-xl leading-none">→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Quick View Modal */}
      {selectedProject && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white max-w-3xl w-full overflow-hidden shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors cursor-pointer text-lg"
            >
              ✕
            </button>
            <div className="aspect-video w-full overflow-hidden">
              <img 
                src={selectedProject.image} 
                alt={selectedProject.title} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8">
              <span className="text-premium-accent uppercase tracking-widest text-[10px] sm:text-xs font-semibold block mb-2">
                {selectedProject.category}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-premium-dark mb-3">
                {selectedProject.title}
              </h3>
              <p className="text-premium-gray font-light text-sm sm:text-base leading-relaxed mb-6">
                A meticulously crafted project showcasing our expertise in {selectedProject.category.toLowerCase()} design. Every detail was carefully considered to create a harmonious and impactful experience.
              </p>
              <Link 
                to="/portfolio"
                onClick={() => setSelectedProject(null)}
                className="inline-block bg-premium-dark text-white px-8 py-3.5 uppercase tracking-widest text-xs font-semibold hover:bg-premium-gray transition-colors duration-300"
              >
                View Full Project
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default FeaturedSection;
