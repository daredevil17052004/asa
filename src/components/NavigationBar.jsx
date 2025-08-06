import React, { memo } from 'react';
import { motion } from 'framer-motion';

// Scroll to section util
const scrollToSection = (id) => {
  const section = document.getElementById(id);
  if (section) section.scrollIntoView({ behavior: 'smooth' });
};

const NavigationBar = ({ isLoaded, activeSection }) => {
  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: isLoaded ? 0 : -80, opacity: isLoaded ? 1 : 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="backdrop-blur-md bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="text-2xl font-bold">
              <span className='text-[var(--text-2)]'>M</span>
              <span className='text-[var(--text-2)]'>S</span>
              <span className='text-[var(--primary-2)]'>.</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize transition-all duration-300 hover:text-[var(--text-2)] relative ${
                    activeSection === item ? 'text-[var(--text-2)]' : 'text-[var(--text-3)]'
                  }`}
                >
                  {item}
                  {activeSection === item && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[var(--accent-2)] rounded-full"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Mobile Menu Icon */}
            <div className="md:hidden">
              <button className="text-white/80 hover:text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default memo(NavigationBar);
