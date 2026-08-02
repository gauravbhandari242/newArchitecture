import React from 'react';
import AboutImage from './AboutImage';
import AboutText from './AboutText';

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-premium-light">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          <AboutImage />
          <AboutText />
        </div>
      </div>
    </section>
  );
};

export default About;
