'use client';

import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from '@/lib/constants';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  // Track active section for highlighting
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -50% 0px',
      threshold: 0
    };

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const sections = ['hero', ...NAV_ITEMS.map(item => item.href.substring(1))];
    
    sections.forEach(id => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      setTimeout(() => {
        const navHeight = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - navHeight;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }, 100);
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled ? 'bg-aceguard-dark-bg/90 backdrop-blur-md py-4 border-white/5' : 'bg-transparent py-6 border-transparent'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center">
        {/* Left Side: Logo */}
        <div className="flex-1 flex justify-start">
          <a href="#" className="flex items-center space-x-3 group" onClick={(e) => scrollToSection(e, '#hero')}>
            <span className="text-2xl font-rajdhani font-bold text-white tracking-wider">ACEGUARD</span>
          </a>
        </div>

        {/* Center: Navigation Links (Desktop) */}
        <div className="hidden md:flex items-center justify-center space-x-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className={`transition-colors font-inter text-sm uppercase tracking-wide font-medium relative group py-1 ${
                  isActive ? 'text-aceguard-blue-primary' : 'text-aceguard-text-secondary hover:text-aceguard-blue-primary'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span 
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-aceguard-blue-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Right Side: CTA & Mobile Toggle */}
        <div className="flex-1 flex justify-end items-center gap-4">
          {/* <button className="hidden md:block bg-aceguard-blue-primary hover:bg-blue-600 text-white px-6 py-2 rounded-full font-rajdhani font-bold text-sm uppercase tracking-wider transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(0,97,184,0.3)]">
            Launch App
          </button> */}

          <button 
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors z-50 relative"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-aceguard-dark-bg fixed top-0 left-0 right-0 z-40 overflow-y-auto"
          >
            <div className="flex flex-col items-center justify-center min-h-screen p-8 space-y-8">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    className={`text-2xl font-rajdhani font-bold transition-colors ${
                      isActive ? 'text-aceguard-blue-primary' : 'text-white hover:text-aceguard-blue-primary'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
               <button className="w-full max-w-xs bg-aceguard-blue-primary text-white px-8 py-4 rounded-full font-bold font-rajdhani uppercase tracking-wider shadow-[0_0_20px_rgba(0,97,184,0.2)]">
                Launch App
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};