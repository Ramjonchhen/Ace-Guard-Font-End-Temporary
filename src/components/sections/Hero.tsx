'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, ExternalLink, AlertTriangle, User } from 'lucide-react';
import Image from 'next/image';
import Link from "next/link";

export const Hero: React.FC = () => {
  const scrollToHowItWorks = () => {
    const element = document.getElementById('how-it-works');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-aceguard-dark-bg">
      {/* Dynamic Background */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-aceguard-blue-primary/10 via-transparent to-transparent opacity-50 pointer-events-none" />

      {/* 3D Grid Floor */}
      <div className="absolute bottom-0 left-0 w-full h-[50vh] opacity-30 pointer-events-none"
        style={{
          background: 'linear-gradient(transparent 0%, #000017 100%), linear-gradient(0deg, rgba(0, 97, 184, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 97, 184, 0.1) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 50px 50px, 50px 50px',
          transform: 'perspective(500px) rotateX(60deg) translateY(100px) scale(2)'
        }}
      />

      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Visual Content (Left on desktop) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="order-2 lg:order-1 relative h-[500px] lg:h-[600px] w-full flex items-center justify-center"
        >
          {/* Tech Viz Container */}
          <div className="relative w-full h-full max-w-[600px] max-h-[600px] flex items-center justify-center lg:justify-start">

            {/* Logo Group Animation */}
            <motion.div
              className="relative w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] md:w-[390px] md:h-[390px] flex items-center justify-center"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Glow Effect behind logo */}
              <div className="absolute inset-0 bg-aceguard-blue-primary/10 blur-[60px] rounded-full scale-110" />

              {/* Logo Image */}
              <Image
                src="/images/Ace-Guard-Logo-BG-Remove-1.png"
                alt="AceGuard Logo"
                width={480}
                height={480}
                className="relative z-10 w-full h-full object-contain drop-shadow-[0_0_40px_rgba(0,97,184,0.25)] -translate-y-12 md:-translate-y-16"
                priority
              />

              {/* Holographic HUD Card - Security Dashboard Style */}
              <motion.div
                className="absolute z-20
                             /* Mobile: Centered below the logo */
                             right-15 -translate-x-1/2 top-[65%] sm:top-[62%]
                             w-[90%] max-w-[320px] h-auto

                             /* Desktop: Bottom right placement */
                             lg:top-auto lg:bottom-[5%] lg:right-[-25%] lg:left-auto lg:translate-x-0 lg:w-70

                             /* Styling: Increased transparency to 20% opacity on background */
                             bg-[#000017]/10 backdrop-blur-sm border border-aceguard-blue-primary/30 rounded-lg p-3 flex flex-col shadow-[0_0_30px_rgba(0,97,184,0.2)]"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                {/* Tech corners */}
                <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-aceguard-blue-primary" />
                <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-aceguard-blue-primary" />
                <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-aceguard-blue-primary" />
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-aceguard-blue-primary" />

                {/* Header: System Status */}
                <div className="flex justify-between items-center mb-2 shrink-0 border-b border-white/5 pb-1.5">
                  <div className="flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5 text-aceguard-blue-primary" />
                    <div className="text-[10px] sm:text-xs text-aceguard-blue-primary font-rajdhani tracking-widest font-bold">SYSTEM SECURE</div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                    </span>
                    <div className="text-[9px] sm:text-[10px] text-emerald-400 font-mono tracking-wider font-semibold">ACTIVE</div>
                  </div>
                </div>

                {/* Body: Bot Detection Scenario */}
                <div className="flex flex-col gap-1.5 w-full">
                  {/* Entry 1 */}
                  <div className="flex items-center justify-between px-2 py-1 rounded bg-white/5 border border-white/5 w-full">
                    <div className="flex items-center gap-2">
                      <User className="w-3 h-3 text-gray-400 shrink-0" />
                      <span className="text-[10px] font-mono text-gray-300 whitespace-nowrap">USR_921A</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 sm:w-12 h-1 bg-gray-700 rounded-full overflow-hidden shrink-0">
                        <div className="h-full bg-emerald-500 w-[100%]" />
                      </div>
                      <span className="text-[9px] font-mono text-emerald-400 w-8 text-right">OK</span>
                    </div>
                  </div>

                  {/* Entry 2 - Bot */}
                  <div className="flex items-center justify-between px-2 py-1 rounded bg-red-500/10 border border-red-500/30 relative overflow-hidden w-full">
                    <div className="absolute inset-0 bg-red-500/5 animate-pulse" />
                    <div className="flex items-center gap-2 relative z-10">
                      <AlertTriangle className="w-3 h-3 text-red-500 shrink-0" />
                      <span className="text-[10px] font-mono text-white font-bold whitespace-nowrap">USR_22G6</span>
                    </div>
                    <div className="flex items-center gap-2 relative z-10">
                      <div className="w-8 sm:w-12 h-1 bg-red-900/50 rounded-full overflow-hidden shrink-0">
                        <div className="h-full bg-red-500 w-[100%]" />
                      </div>
                      <span className="text-[9px] font-mono text-red-400 font-bold w-12 text-right">DETECTED</span>
                    </div>
                  </div>

                  {/* Entry 3 */}
                  <div className="flex items-center justify-between px-2 py-1 rounded bg-white/5 border border-white/5 w-full">
                    <div className="flex items-center gap-2">
                      <User className="w-3 h-3 text-gray-400 shrink-0" />
                      <span className="text-[10px] font-mono text-gray-300 whitespace-nowrap">USR_44B2</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 sm:w-12 h-1 bg-gray-700 rounded-full overflow-hidden shrink-0">
                        <div className="h-full bg-emerald-500 w-[100%]" />
                      </div>
                      <span className="text-[9px] font-mono text-emerald-400 w-8 text-right">OK</span>
                    </div>
                  </div>
                </div>

                {/* Footer: Hash */}
                <div className="mt-2 pt-2 border-t border-white/5 w-full flex justify-between items-center text-[8px] sm:text-[9px] text-gray-500 font-mono tracking-widest uppercase px-1">
                  <span className="truncate mr-2">ID: 8F2A-SECURE</span>
                  <span className="whitespace-nowrap">LIVE_FEED</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Text Content (Right) */}
        <div className="order-1 lg:order-2 flex flex-col justify-center text-left relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <a
              href="https://taostats.io/subnets/87/chart"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aceguard-blue-secondary/20 border border-aceguard-blue-primary/30 mb-6 backdrop-blur-sm hover:bg-aceguard-blue-primary/10 hover:border-aceguard-blue-primary/60 transition-all cursor-pointer group"
            >
              <span className="w-2 h-2 rounded-full bg-aceguard-blue-primary animate-pulse" />
              <span className="text-xs font-rajdhani font-bold tracking-widest text-aceguard-blue-primary uppercase">Subnet 87 Live on Bittensor</span>
              <ExternalLink className="w-3 h-3 text-aceguard-blue-primary/70 group-hover:text-aceguard-blue-primary transition-colors" />
            </a>

            <h1 className="text-6xl lg:text-8xl font-rajdhani font-bold text-white leading-none mb-2 tracking-wide">
              ACEGUARD
            </h1>

            <h2 className="text-3xl lg:text-4xl font-rajdhani font-bold text-gray-200 leading-[1.1] mb-6">
              The First <span className="text-transparent bg-clip-text bg-gradient-to-r from-aceguard-blue-primary to-blue-400">Gaming Security</span> Subnet
            </h2>
            <h3 className="text-xl lg:text-2xl font-inter font-medium text-gray-400 mb-8">
              Detecting artificial behavior in competitive systems where trust matters.
            </h3>
            <p className="text-lg text-gray-400 font-inter leading-relaxed max-w-xl mb-10">
              Built on Bittensor's decentralized infrastructure, AceGuard delivers AI-powered bot detection for online gaming platforms. <br /> Online poker. We start with you.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToHowItWorks}
                className="px-8 py-4 bg-aceguard-blue-primary hover:bg-blue-600 text-white font-rajdhani font-bold text-lg rounded transition-all shadow-[0_0_20px_rgba(0,97,184,0.3)] hover:shadow-[0_0_30px_rgba(0,97,184,0.5)] uppercase tracking-widest relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative">Explore Subnet</span>
              </button>

              <Link href="/AceGuard_Whitepaper_v3.pdf" target='_blank'>
                <button
                  className="w-full sm:w-auto px-8 py-4 border border-white/20
               hover:border-aceguard-blue-primary/50 hover:bg-white/5
               text-white font-rajdhani font-bold text-lg roundedclip
               transition-all uppercase tracking-widest opacity-90"
                >
                  Whitepaper
                </button>
              </Link>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};