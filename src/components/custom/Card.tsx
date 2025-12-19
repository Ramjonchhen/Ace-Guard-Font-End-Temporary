import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  highlight?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', highlight = false }) => {
  return (
    <div 
      className={`
        relative overflow-hidden rounded-xl border backdrop-blur-md
        transition-all duration-300 group
        ${highlight 
          ? 'bg-aceguard-blue-primary/10 border-aceguard-blue-primary/50 shadow-[0_0_30px_rgba(0,97,184,0.2)]' 
          : 'bg-[#000017]/60 border-white/10 hover:border-aceguard-blue-primary/40 hover:bg-aceguard-blue-secondary/20 hover:shadow-[0_0_20px_rgba(0,97,184,0.15)]'
        }
        ${className}
      `}
    >
      {/* Decorative Tech Corners */}
      <div className={`absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 rounded-tl-xl transition-colors duration-300 ${highlight ? 'border-aceguard-blue-primary' : 'border-white/5 group-hover:border-aceguard-blue-primary/50'}`} />
      <div className={`absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 rounded-br-xl transition-colors duration-300 ${highlight ? 'border-aceguard-blue-primary' : 'border-white/5 group-hover:border-aceguard-blue-primary/50'}`} />
      
      {children}
    </div>
  );
};