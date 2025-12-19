'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Twitter, Github, X, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from "next/link";

export const Footer: React.FC = () => {
  /* Newsletter logic temporarily commented out
const [email, setEmail] = useState('');
const [error, setError] = useState('');
const [showPopup, setShowPopup] = useState(false);

const validateEmail = (email: string) => {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );
};

const handleSubscribe = (e: React.FormEvent) => {
  e.preventDefault();
  if (!email) {
    setError('Please enter your email address.');
    return;
  }
  if (!validateEmail(email)) {
    setError('Please enter a valid email address.');
    return;
  }

  // Simulate API call/Success
  setError('');
  setEmail('');
  setShowPopup(true);
};
  */

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#000017] relative pt-24 pb-12 overflow-hidden">
      {/* Decorative Top Glow & Gradient Line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-aceguard-blue-primary/30 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-32 bg-aceguard-blue-primary/5 blur-[80px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:justify-between gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6 lg:flex-1">
            <div className="flex items-center space-x-3">
              <Image
                src="/images/Ace-Guard-Logo-BG-Remove-1.png"
                alt="AceGuard Logo"
                width={50}
                height={50}
                priority
              />
              <span className="text-xl font-rajdhani font-bold text-white">ACEGUARD</span>
            </div>
            <p className="text-aceguard-text-secondary font-inter text-sm leading-relaxed">
              Decentralized Bot Detection for Digital Trust. The Behavior Validation Layer for Human Activity on Bittensor.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:flex-1">
            <h4 className="text-white font-rajdhani font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3 font-inter text-aceguard-text-secondary">
              <li><a href="#how-it-works" className="hover:text-aceguard-blue-primary transition-colors">How It Works</a></li>
              <li><a href="#vision" className="hover:text-aceguard-blue-primary transition-colors">Our Vision</a></li>
              <li><a href="#roadmap" className="hover:text-aceguard-blue-primary transition-colors">Roadmap</a></li>
              <li>
                <Link href="/AceGuard_Whitepaper_v3.pdf" target='_blank'>
                    Whitepaper
                </Link>
              </li>
            </ul>
          </div>

          {/* Community & Dev */}
          <div className="lg:flex-1">
            <h4 className="text-white font-rajdhani font-bold text-lg mb-6">Community</h4>
            <ul className="space-y-3 font-inter text-aceguard-text-secondary">
              <li>
                <a href="https://x.com/Aceguard87" target="_blank" className="flex items-center gap-2 hover:text-aceguard-blue-primary transition-colors">
                  <Twitter className="w-4 h-4" /> Twitter / X
                </a>
              </li>
              <li>
                <a href="https://discord.com/channels/799672011265015819/1440040487984824340" target="_blank" className="flex items-center gap-2 hover:text-aceguard-blue-primary transition-colors">
                  <span className="w-4 h-4 flex items-center justify-center font-bold text-xs bg-white/10 rounded">D</span> Discord
                </a>
              </li>
              <li>
                <div className="relative group w-fit">
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="flex items-center gap-2 text-aceguard-text-secondary/60 cursor-not-allowed transition-colors"
                  >
                    <Github className="w-4 h-4" /> GitHub
                  </a>

                  {/* Coming Soon Tooltip */}
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none transform translate-y-2 group-hover:translate-y-0 z-20">
                    <div className="bg-aceguard-blue-primary text-white text-[10px] font-bold font-rajdhani uppercase tracking-widest py-1.5 px-3 rounded shadow-[0_0_15px_rgba(0,97,184,0.4)] whitespace-nowrap relative">
                      Coming Soon
                      {/* Triangle */}
                      <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-aceguard-blue-primary rotate-45"></div>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter - Temporarily hidden */}
          {/* <div>
            <h4 className="text-white font-rajdhani font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-sm text-aceguard-text-secondary mb-4">Stay updated on AceGuard's subnet development and integrations.</p>
            <form onSubmit={handleSubscribe} className="flex flex-col space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter your email"
                className={`bg-white/5 border ${error ? 'border-red-500' : 'border-white/10'} rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-aceguard-blue-primary transition-colors`}
              />
              {error && <p className="text-red-500 text-xs">{error}</p>}
              <button
                type="submit"
                className="bg-aceguard-blue-primary hover:bg-blue-600 text-white font-rajdhani font-bold uppercase py-2 rounded-lg transition-all shadow-[0_0_15px_rgba(0,97,184,0.2)] hover:shadow-[0_0_20px_rgba(0,97,184,0.4)]"
              >
                Subscribe
              </button>
            </form>
          </div> */}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 font-inter">
          <div className="flex items-center gap-2">
            <span>Built on</span>
            <span className="text-white font-semibold">Bittensor</span>
          </div>
          <div className="flex gap-6">
            <span>© {currentYear} AceGuard</span>
            {/* Incase For Future Updates Commenting Out  */}
            {/* <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a> */}
          </div>
        </div>
      </div>

      {/* Success Popup Modal - Commented out */}
      {/*
      <AnimatePresence>
        {showPopup && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
             <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowPopup(false)}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
             />
             
             <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative bg-[#000017] border border-aceguard-blue-primary/30 p-8 rounded-2xl max-w-md w-full shadow-[0_0_50px_rgba(0,97,184,0.15)] text-center overflow-hidden"
             >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-aceguard-blue-primary to-transparent" />
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-aceguard-blue-primary/10 blur-[40px] rounded-full pointer-events-none" />

                <button 
                  onClick={() => setShowPopup(false)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="mb-6 flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-aceguard-blue-primary/10 flex items-center justify-center border border-aceguard-blue-primary/20 shadow-[0_0_20px_rgba(0,97,184,0.2)]">
                    <CheckCircle className="w-8 h-8 text-aceguard-blue-primary" />
                  </div>
                </div>

                <h3 className="text-2xl font-rajdhani font-bold text-white mb-3 uppercase tracking-wide">
                  Subscription Confirmed
                </h3>
                
                <p className="text-aceguard-text-secondary font-inter mb-8">
                  Thank you for subscribing to AceGuard! You've been successfully added to the list. We'll keep you updated on subnet development, detection capabilities, and platform integrations.
                </p>

                <button 
                  onClick={() => setShowPopup(false)}
                  className="w-full bg-aceguard-blue-primary hover:bg-blue-600 text-white font-rajdhani font-bold uppercase py-3 rounded-lg transition-all shadow-[0_0_15px_rgba(0,97,184,0.2)] hover:shadow-[0_0_20px_rgba(0,97,184,0.4)]"
                >
                  Close
                </button>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
      */}
    </footer>
  );
};