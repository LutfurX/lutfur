import React from 'react';
import { motion } from 'motion/react';
import { Zap, Shield, Battery, Target } from 'lucide-react';

export default function SciFiPet() {
  return (
    <div className="flex flex-col items-center gap-8 mt-24 w-full max-w-2xl px-4">
      {/* Section Header */}
      <div className="flex flex-col items-center gap-2 mb-4">
         <h2 className="text-3xl md:text-5xl font-bold font-mono text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-400 to-cyan-400 tracking-tighter glow-text-purple">
           LUTFUR's PET
         </h2>
         <div className="h-1 w-32 bg-gradient-to-r from-transparent via-purple-500 to-transparent mt-2" />
      </div>

      <div className="relative group perspective-1000">
        {/* Floating Animation Wrapper */}
        <motion.div
          animate={{ 
            y: [-10, 10, -10],
            rotateZ: [-1, 1, -1]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 6, 
            ease: "easeInOut" 
          }}
          className="relative"
        >
          {/* Main Image Container */}
          <div className="relative w-full max-w-lg rounded-3xl overflow-hidden border-2 border-purple-500/20 shadow-[0_0_50px_rgba(168,85,247,0.1)] transition-all duration-500 group-hover:border-purple-500/40">
            <img 
              src="https://i.ibb.co.com/tpr9HQks/1000113769-removebg-preview.png" 
              alt="Cyber Pet" 
              className="w-full h-auto object-contain scale-105 group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100 drop-shadow-[0_0_20px_rgba(168,85,247,0.4)]"
              referrerPolicy="no-referrer"
            />
            
            {/* Hologram Overlay Lines (subtle for transparency) */}
            <div className="absolute inset-0 scanlines opacity-10 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-purple-950/40 via-transparent to-transparent" />

            {/* Pulsing Aura */}
            <motion.div 
              animate={{ opacity: [0.2, 0.5, 0.2] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute inset-0 bg-purple-500/10 mix-blend-color-dodge"
            />
          </div>

          {/* Floating Data Tags */}
          <motion.div 
            animate={{ x: [-5, 5, -5] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute -top-6 -right-12 hidden md:flex items-center gap-3 bg-black/60 backdrop-blur-md border border-purple-500/40 px-4 py-2 rounded-lg"
          >
            <Zap className="w-4 h-4 text-purple-400 animate-pulse" />
            <div className="font-mono text-[10px]">
              <div className="text-zinc-500 uppercase tracking-widest">Power Level</div>
              <div className="text-purple-400 font-bold">128.5% OVERCHARGE</div>
            </div>
          </motion.div>

          <motion.div 
             animate={{ x: [5, -5, 5] }}
             transition={{ repeat: Infinity, duration: 5 }}
            className="absolute bottom-1/2 -left-16 hidden md:flex items-center gap-3 bg-black/60 backdrop-blur-md border border-cyan-500/40 px-4 py-2 rounded-lg"
          >
            <Shield className="w-4 h-4 text-cyan-400" />
            <div className="font-mono text-[10px]">
              <div className="text-zinc-500 uppercase tracking-widest">Protocol</div>
              <div className="text-cyan-400 font-bold">SENTINEL MODE</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Decorative HUD Elements around the image */}
        <div className="absolute -inset-8 pointer-events-none border border-purple-500/10 rounded-[3rem] opacity-40 animate-pulse" />
        <div className="absolute top-1/2 -right-8 w-px h-32 bg-gradient-to-b from-transparent via-purple-500 to-transparent" />
        <div className="absolute top-1/2 -left-8 w-px h-32 bg-gradient-to-b from-transparent via-cyan-500 to-transparent" />
      </div>

      {/* Pet Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full mt-8">
        <PetStat icon={<Battery className="w-4 h-4" />} label="STAMINA" value="INFINITE" color="text-purple-400" />
        <PetStat icon={<Target className="w-4 h-4" />} label="ACCURACY" value="99.9%" color="text-cyan-400" />
        <PetStat icon={<Shield className="w-4 h-4" />} label="INTEGRITY" value="OPTIMAL" color="text-green-400" />
        <PetStat icon={<Zap className="w-4 h-4" />} label="ENERGY" value="PULSING" color="text-pink-400" />
      </div>

      {/* System Warning/Info */}
      <div className="mt-8 p-4 border border-purple-500/20 rounded-xl bg-purple-500/5 w-full flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-purple-500 animate-ping" />
          <span className="text-[10px] font-mono text-purple-300 uppercase tracking-[0.2em]">Neural Link with Host Lutfur: Established</span>
        </div>
        <div className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest hidden sm:block">
          Serial: PD-2077-X
        </div>
      </div>
    </div>
  );
}

function PetStat({ icon, label, value, color }: { icon: React.ReactNode, label: string, value: string, color: string }) {
  return (
    <div className="bg-zinc-900/40 border border-white/5 p-4 rounded-xl flex flex-col items-center gap-2 group hover:border-purple-500/30 transition-all">
      <div className={`${color} opacity-60 group-hover:opacity-100 transition-opacity`}>{icon}</div>
      <div className="text-[8px] font-mono text-zinc-500 tracking-tighter uppercase">{label}</div>
      <div className={`text-xs font-bold font-mono tracking-widest ${color}`}>{value}</div>
    </div>
  );
}
