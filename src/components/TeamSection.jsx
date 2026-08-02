import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedinIn } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const team = [
  {
    name: 'Sarah Mitchell',
    role: 'Creative Director',
    image: '/img/gallery-1.jpg',
    bio: 'Award-winning designer with 15 years of experience in brand identity and visual storytelling.',
    linkedin: 'https://linkedin.com',
    twitter: 'https://x.com',
  },
  {
    name: 'James Nakamura',
    role: 'Lead Developer',
    image: '/img/gallery-2.jpg',
    bio: 'Full-stack architect passionate about building performant and accessible digital experiences.',
    linkedin: 'https://linkedin.com',
    twitter: 'https://x.com',
  },
  {
    name: 'Priya Sharma',
    role: 'Design Strategist',
    image: '/img/gallery-3.jpg',
    bio: 'Blending market insights with creative thinking to craft brands that resonate deeply with audiences.',
    linkedin: 'https://linkedin.com',
    twitter: 'https://x.com',
  },
  {
    name: 'Alex Petrov',
    role: 'Art Director',
    image: '/img/gallery-4.jpg',
    bio: 'Specializing in editorial design and visual direction for premium lifestyle and architecture brands.',
    linkedin: 'https://linkedin.com',
    twitter: 'https://x.com',
  },
];

const TeamSection = () => {
  return (
    <section className="py-16 sm:py-20 md:py-28 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 md:mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-4"
        >
          <div>
            <span className="text-premium-gray uppercase tracking-[0.2em] text-[10px] sm:text-xs font-semibold mb-3 block">
              The People
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-premium-dark leading-tight max-w-lg">
              Meet the minds behind the magic.
            </h2>
          </div>
          <p className="text-premium-gray font-light text-sm sm:text-base max-w-sm leading-relaxed">
            A multidisciplinary team of designers, strategists, and developers united by a passion for exceptional craft.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden aspect-[3/4] mb-3 sm:mb-5 bg-gray-100 rounded-sm">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter grayscale-[30%] group-hover:grayscale-0"
                />
                {/* Hover overlay with bio */}
                <div className="absolute inset-0 bg-premium-dark/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-4 sm:p-5 md:p-6">
                  <p className="text-white/90 text-[10px] sm:text-xs md:text-sm font-light leading-relaxed translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100 hidden sm:block">
                    {member.bio}
                  </p>
                  {/* Social icons */}
                  <div className="flex gap-2 sm:gap-3 mt-3 sm:mt-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-200">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/30 flex items-center justify-center text-white/70 hover:bg-white/20 hover:text-white transition-colors cursor-pointer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <FaLinkedinIn size={12} />
                    </a>
                    <a
                      href={member.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/30 flex items-center justify-center text-white/70 hover:bg-white/20 hover:text-white transition-colors cursor-pointer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <FaXTwitter size={12} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Member Info */}
              <h3 className="text-premium-dark font-sans text-sm sm:text-base md:text-lg font-medium tracking-tight group-hover:text-premium-accent transition-colors duration-300">
                {member.name}
              </h3>
              <p className="text-premium-gray text-[10px] sm:text-xs md:text-sm font-light mt-0.5">
                {member.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
