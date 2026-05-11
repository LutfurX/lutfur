import React from 'react';
import { motion } from 'motion/react';

export default function GlitchImage({ src }: { src: string }) {
  return (
    <motion.div 
      whileHover="hover"
      className="relative w-48 h-48 rounded-full overflow-hidden border-2 border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.4)] group"
    >
      {/* Base Image */}
      <img 
        src={src} 
        alt="Profile" 
        className="w-full h-full object-contain p-2 transition-transform duration-500 group-hover:scale-110 drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]"
        referrerPolicy="no-referrer"
      />
      
      {/* Glitch Layers (Visible on Hover) */}
      <motion.div
        variants={{
          hover: { x: [0, -5, 5, -2, 0], opacity: [0, 0.4, 0.2, 0.5, 0] }
        }}
        transition={{ repeat: Infinity, duration: 0.2 }}
        className="absolute inset-0 bg-red-500/30 mix-blend-screen pointer-events-none hidden group-hover:block"
        style={{ clipPath: 'inset(10% 0 50% 0)' }}
      />
      <motion.div
        variants={{
          hover: { x: [0, 5, -5, 2, 0], opacity: [0, 0.4, 0.2, 0.5, 0] }
        }}
        transition={{ repeat: Infinity, duration: 0.2, delay: 0.05 }}
        className="absolute inset-0 bg-cyan-500/30 mix-blend-screen pointer-events-none hidden group-hover:block"
        style={{ clipPath: 'inset(60% 0 10% 0)' }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-cyan-500/15 pointer-events-none" />
      <div className="absolute inset-0 bg-cyan-500/10 mix-blend-overlay" />
    </motion.div>
  );
}
