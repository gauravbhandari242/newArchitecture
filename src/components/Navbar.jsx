import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === '/';
  const shouldBeSolid = isScrolled || !isHomePage;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.top = `-${window.scrollY}px`;
    } else {
      const scrollY = document.body.style.top;
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.top = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
      }
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.top = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          shouldBeSolid
            ? 'bg-premium-light/95 backdrop-blur-md shadow-sm py-3 sm:py-4'
            : 'bg-transparent py-4 sm:py-6'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <Link
            to="/"
            className={`font-sans text-base sm:text-lg md:text-xl font-light tracking-[0.2em] sm:tracking-[0.3em] uppercase transition-colors relative z-[60] ${
              mobileMenuOpen
                ? 'text-premium-dark'
                : shouldBeSolid
                ? 'text-premium-dark'
                : 'text-white'
            }`}
          >
            Architecture
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-6 lg:gap-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-xs lg:text-sm tracking-widest uppercase transition-colors hover:opacity-70 ${
                  location.pathname === link.path ? 'opacity-100 font-medium' : ''
                } ${shouldBeSolid ? 'text-premium-gray' : 'text-white/90'}`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className={`px-5 lg:px-6 py-2 border transition-all duration-300 text-xs lg:text-sm tracking-widest uppercase ${
                shouldBeSolid
                  ? 'border-premium-dark text-premium-dark hover:bg-premium-dark hover:text-white'
                  : 'border-white text-white hover:bg-white hover:text-premium-dark'
              }`}
            >
              GET IN TOUCH
            </Link>
          </nav>

          {/* Mobile Toggle Button */}
          <button
            className={`md:hidden relative z-[60] p-2 -mr-2`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? (
              <X className="text-premium-dark" size={24} />
            ) : (
              <Menu
                className={shouldBeSolid ? 'text-premium-dark' : 'text-white'}
                size={24}
              />
            )}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay - completely separate from header */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[55] md:hidden"
          >
            {/* Background */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-premium-light"
            />

            {/* Menu Content - centered */}
            <div className="relative z-10 flex flex-col justify-center items-center h-full px-6">
              <nav className="flex flex-col items-center gap-5 sm:gap-7">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.4, delay: index * 0.06 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`font-serif text-2xl sm:text-3xl transition-colors block text-center ${
                        location.pathname === link.path
                          ? 'text-premium-accent'
                          : 'text-premium-dark hover:text-premium-accent'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.4, delay: navLinks.length * 0.06 }}
                  className="mt-4"
                >
                  <Link
                    to="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-block px-8 py-3 bg-premium-dark text-white uppercase tracking-widest text-xs font-semibold hover:bg-premium-accent transition-colors"
                  >
                    Get in Touch
                  </Link>
                </motion.div>
              </nav>

              {/* Contact info at bottom */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="absolute bottom-8 left-0 right-0 text-center"
              >
                <a
                  href="mailto:gaurav@gmail.com"
                  className="text-premium-gray/60 text-xs sm:text-sm block mb-1 hover:text-premium-dark transition-colors"
                >
                  gaurav@gmail.com
                </a>
                <a
                  href="tel:+918595650016"
                  className="text-premium-gray/60 text-xs sm:text-sm block hover:text-premium-dark transition-colors"
                >
                  +91 85956 50016
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
