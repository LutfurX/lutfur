import React from 'react';
import { motion } from 'motion/react';

export default function Radar() {
  return (
    <div className="relative w-full h-full rounded-full border border-cyan-500/30 overflow-hidden bg-cyan-950/20">
      {/* Grid Lines */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-full h-[1px] bg-cyan-500/10" />
        <div className="h-full w-[1px] bg-cyan-500/10" />
      </div>
      <div className="absolute inset-0 border border-cyan-500/10 rounded-full m-4" />
      <div className="absolute inset-0 border border-cyan-500/10 rounded-full m-8" />
      
      {/* Rotating Sweep */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        className="absolute inset-0 origin-center bg-gradient-conic from-cyan-500/40 via-transparent to-transparent"
        style={{
          background: 'conic-gradient(from 0deg, rgba(6, 182, 212, 0.4), transparent 90deg)'
        }}
      />

      {/* Target Blips */}
      <motion.div 
        animate={{ opacity: [0, 1, 0], scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
        className="absolute top-1/4 left-1/3 w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(6,182,212,1)]"
      />
      <motion.div 
        animate={{ opacity: [0, 1, 0], scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 3, delay: 1.2 }}
        className="absolute bottom-1/3 right-1/4 w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(6,182,212,1)]"
      />
    </div>
  );
}
