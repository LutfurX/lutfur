import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Clock, Cpu, Signal, Battery } from 'lucide-react';

export default function DynamicHUD() {
  const [time, setTime] = useState(new Date());
  const [cpuLoad, setCpuLoad] = useState(24);
  const [networkLatency, setNetworkLatency] = useState(42);
  const [energyLevel, setEnergyLevel] = useState(98);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    
    const statInterval = setInterval(() => {
      setCpuLoad(prev => {
        const diff = Math.floor(Math.random() * 5) - 2;
        return Math.min(Math.max(prev + diff, 10), 45);
      });
      
      setNetworkLatency(prev => {
        const diff = Math.floor(Math.random() * 11) - 5;
        return Math.min(Math.max(prev + diff, 20), 80);
      });

      setEnergyLevel(prev => {
        if (prev <= 92) return 98; // "Recharge" spike simulation
        return prev - 0.05;
      });
    }, 2000);

    return () => {
      clearInterval(timer);
      clearInterval(statInterval);
    };
  }, []);

  const formattedTime = time.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const formattedDate = time.toLocaleDateString([], { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();

  return (
    <div className="w-full max-w-xl px-4 md:px-0">
      {/* Clock & Date - Keep Fixed at top for continuity */}
      <div className="fixed top-8 right-8 md:right-24 hidden md:flex flex-col items-end gap-1 opacity-60 z-50 pointer-events-none">
        <div className="flex items-center gap-2 text-cyan-400 font-mono">
          <Clock className="w-3 h-3" />
          <span className="text-xl tracking-widest">{formattedTime}</span>
        </div>
        <div className="text-[9px] font-mono tracking-[0.3em] text-zinc-500 uppercase">
          {formattedDate}
        </div>
      </div>

      {/* Stats Container - Now a proper card in the flow */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-12 mb-12 bg-zinc-900/40 backdrop-blur-xl border border-white/5 p-6 rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 overflow-hidden relative"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-transparent opacity-50 pointer-events-none" />
        
        {/* Core Status & Audio */}
        <div className="space-y-4 relative z-10">
           <div className="space-y-1">
             <div className="text-[10px] font-mono tracking-widest uppercase text-cyan-500/60 font-bold flex items-center gap-2">
               <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
               System Status: Active
             </div>
             <div className="text-[9px] font-mono tracking-tighter text-cyan-400 uppercase flex items-center gap-2">
               Audio: Ambient Stream // Optimized
             </div>
           </div>
           
           <div className="space-y-2">
             <div className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 flex justify-between">
               <span>CPU LOAD</span>
               <span className="text-cyan-400">{cpuLoad}%</span>
             </div>
             <div className="flex items-center gap-3">
               <Cpu className="w-3 h-3 text-cyan-500" />
               <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: `${cpuLoad}%` }}
                    className="h-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.4)]"
                  />
               </div>
             </div>
           </div>
        </div>

        {/* Neural Signal */}
        <div className="space-y-4 relative z-10 md:border-l md:border-white/5 md:pl-6">
           <div className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 flex justify-between">
             <span>NEURAL SIGNAL</span>
             <span className="text-purple-400">{networkLatency} MS</span>
           </div>
           <div className="flex items-center gap-4">
             <Signal className="w-4 h-4 text-purple-500" />
             <div className="flex gap-1 h-4 items-end">
               {[...Array(5)].map((_, i) => (
                 <motion.div 
                   key={i}
                   animate={{ 
                     height: networkLatency > (i * 15 + 20) ? ['20%', '100%', '20%'] : '20%',
                     opacity: networkLatency > (i * 15 + 20) ? 1 : 0.2
                   }}
                   transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }}
                   className="w-1 bg-purple-500 rounded-full shadow-[0_0_5px_rgba(168,85,247,0.4)]"
                 />
               ))}
             </div>
           </div>
        </div>

        {/* Energy Reserve */}
        <div className="space-y-4 relative z-10 md:border-l md:border-white/5 md:pl-6">
           <div className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 flex justify-between">
             <span>ENERGY GRID</span>
             <span className="text-emerald-400">{energyLevel.toFixed(1)}%</span>
           </div>
           <div className="flex items-center gap-4">
             <Battery className="w-4 h-4 text-emerald-500" />
             <div className="relative w-full h-4 border border-emerald-500/30 rounded-sm p-[2px]">
               <motion.div 
                 animate={{ width: `${energyLevel}%` }}
                 className="h-full bg-emerald-500/60 shadow-[0_0_8px_rgba(16,185,129,0.4)]"
               />
               <div className="absolute inset-0 flex gap-[2px] pointer-events-none">
                 {[...Array(12)].map((_, i) => (
                   <div key={i} className="h-full w-full border-r border-black/40" />
                 ))}
               </div>
             </div>
           </div>
        </div>
      </motion.div>
    </div>
  );
}
