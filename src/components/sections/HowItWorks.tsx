'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { HOW_IT_WORKS_DATA, UNSPLASH_IMAGES } from '@/lib/constants';
import { SectionTitle } from '../custom/SectionTitle';

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 bg-aceguard-dark-bg relative">
      <div className="container mx-auto px-6">
        <SectionTitle title="How It Works" subtitle="Decentralized Bot Detection Infrastructure" />

        <div className="space-y-24">
          {HOW_IT_WORKS_DATA.map((block, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col lg:flex-row items-center gap-16 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            >
              {/* Text Side */}
              <div className={`flex-1 ${index % 2 === 1 ? 'lg:pl-12' : 'lg:pr-12'}`}>
                <div className="flex items-center gap-4 mb-6">
                  <span className="flex items-center justify-center w-12 h-12 rounded-full border border-aceguard-blue-primary/30 bg-aceguard-blue-primary/10 text-aceguard-blue-primary font-rajdhani font-bold text-xl shadow-[0_0_15px_rgba(0,97,184,0.3)]">
                    0{index + 1}
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-aceguard-blue-primary/30 to-transparent" />
                </div>
                
                <h3 className="text-3xl md:text-4xl font-rajdhani font-bold text-white mb-6 uppercase tracking-wide">
                  {block.title}
                </h3>
                <p className="text-lg text-aceguard-text-secondary font-inter leading-relaxed border-l-2 border-aceguard-blue-primary/20 pl-6">
                  {block.content}
                </p>
              </div>

              {/* Visual Side */}
              <div className="flex-1 w-full flex justify-center">
                <div className="relative w-full max-w-lg aspect-[4/3] bg-[#000017] rounded-xl p-1 group shadow-[0_0_40px_rgba(0,97,184,0.15)] transition-all duration-500 hover:shadow-[0_0_60px_rgba(0,97,184,0.25)]">
                   
                   {/* Animated Border Gradient */}
                   <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-aceguard-blue-primary/20 via-transparent to-aceguard-blue-secondary/40 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                   
                   {/* Corner Accents */}
                   <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-aceguard-blue-primary/50 rounded-tl-xl z-30" />
                   <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-aceguard-blue-primary/50 rounded-br-xl z-30" />

                   {/* Image Container */}
                   <div className="relative w-full h-full rounded-lg overflow-hidden border border-white/5">
                      
                      {/* Color Grade Overlay - Subtle Professional Blue Tint */}
                      <div className="absolute inset-0 bg-aceguard-blue-secondary/20 mix-blend-multiply z-20 pointer-events-none transition-opacity duration-500 group-hover:opacity-0" />
                      
                      {/* Vignette for focus */}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#000017]/80 z-20 pointer-events-none" />

                      {/* Tech Grid Texture Overlay */}
                      <div className="absolute inset-0 opacity-10 z-20 pointer-events-none" style={{backgroundImage: 'url(https://grainy-gradients.vercel.app/noise.svg)'}} />
                      
                      {/* The Image */}
                      <Image 
                        src={UNSPLASH_IMAGES[block.imageType]} 
                        alt={block.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                      />
                      
                      {/* Bottom Label Overlay */}
                      <div className="absolute bottom-6 left-6 z-30 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-aceguard-blue-primary animate-pulse" />
                        <span className="text-xs font-rajdhani font-bold text-white tracking-widest uppercase bg-[#000017]/60 backdrop-blur-md px-3 py-1 rounded border border-white/10">
                          {block.imageType.toUpperCase()}
                        </span>
                      </div>
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};