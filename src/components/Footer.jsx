import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const handleSmoothScroll = (sectionId) => (e) => {
    e.preventDefault();
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-premium-dark text-white pt-16 sm:pt-20 pb-8 sm:pb-10">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 md:gap-12 mb-12 sm:mb-16">
          <div className="col-span-2">
            <Link to="/" className="font-serif text-2xl sm:text-3xl font-bold tracking-wider mb-4 sm:mb-6 block">
              SPROUT.
            </Link>
            <p className="text-white/60 font-light max-w-sm leading-relaxed text-sm sm:text-base">
              A design studio focused on creating digital experiences that inspire, engage, and elevate brands to their fullest potential.
            </p>
          </div>
          
          <div>
            <h4 className="uppercase tracking-widest text-xs sm:text-sm font-semibold mb-4 sm:mb-6">Navigation</h4>
            <ul className="space-y-3 sm:space-y-4">
              <li><Link to="/about" className="text-white/60 hover:text-white transition-colors text-sm sm:text-base">About Us</Link></li>
              <li><Link to="/portfolio" className="text-white/60 hover:text-white transition-colors text-sm sm:text-base">Portfolio</Link></li>
              <li><Link to="/services" className="text-white/60 hover:text-white transition-colors text-sm sm:text-base">Services</Link></li>
              <li><Link to="/contact" className="text-white/60 hover:text-white transition-colors text-sm sm:text-base">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="uppercase tracking-widest text-xs sm:text-sm font-semibold mb-4 sm:mb-6">Connect</h4>
            <div className="flex space-x-4 sm:space-x-6 mb-6 sm:mb-8">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors" aria-label="Instagram">
                <FaInstagram size={18} className="sm:w-5 sm:h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors" aria-label="Twitter">
                <FaTwitter size={18} className="sm:w-5 sm:h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors" aria-label="LinkedIn">
                <FaLinkedin size={18} className="sm:w-5 sm:h-5" />
              </a>
            </div>
            <a href="mailto:gaurav@gmail.com" className="text-white/60 hover:text-white transition-colors block text-sm sm:text-base mb-1">gaurav@gmail.com</a>
            <a href="tel:+918595650016" className="text-white/60 hover:text-white transition-colors block text-sm sm:text-base">+91 85956 50016</a>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center text-xs sm:text-sm text-white/40 gap-3 sm:gap-4">
          <p>&copy; {new Date().getFullYear()} Sprout Studio. All rights reserved.</p>
          <div className="flex space-x-4 sm:space-x-6">
            <a href="#" onClick={(e) => { e.preventDefault(); alert('Privacy Policy page coming soon.'); }} className="hover:text-white transition-colors cursor-pointer">Privacy Policy</a>
            <a href="#" onClick={(e) => { e.preventDefault(); alert('Terms of Service page coming soon.'); }} className="hover:text-white transition-colors cursor-pointer">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
