import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, ShieldAlert, ShieldCheck } from 'lucide-react';

export default function NetworkActivity() {
  const [logs, setLogs] = useState<{ id: number, ip: string, status: 'blocked' | 'allowed', time: string }[]>([]);

  useEffect(() => {
    let idCounter = 0;
    
    const generateIP = () => {
      return `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
    };

    const addLog = () => {
      const now = new Date();
      const newLog = {
        id: idCounter++,
        ip: generateIP(),
        status: Math.random() > 0.3 ? 'blocked' : 'allowed' as 'blocked' | 'allowed',
        time: `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}.${now.getMilliseconds().toString().padStart(3, '0')}`
      };

      setLogs(prev => {
        const newLogs = [newLog, ...prev];
        if (newLogs.length > 5) return newLogs.slice(0, 5);
        return newLogs;
      });
      
      const nextDelay = Math.random() * 3000 + 500;
      setTimeout(addLog, nextDelay);
    };

    const timer = setTimeout(addLog, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full max-w-xl px-4 md:px-0 mb-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-black/40 backdrop-blur-md border border-cyan-500/20 rounded-xl overflow-hidden relative shadow-[0_0_20px_rgba(6,182,212,0.05)]"
      >
        <div className="p-3 bg-cyan-900/10 border-b border-cyan-500/20 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">Network Threat Radar</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping" />
            <span className="text-[8px] font-mono text-zinc-500 uppercase">Live Stream</span>
          </div>
        </div>
        
        <div className="p-4 h-[200px] overflow-hidden relative">
          <div className="absolute inset-x-0 top-4 bottom-4 flex flex-col gap-2">
            <AnimatePresence>
              {logs.map((log) => (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, x: -20, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className={`flex items-center justify-between p-2 rounded-lg border bg-black/40 ${
                    log.status === 'blocked' ? 'border-red-500/20' : 'border-emerald-500/20'
                  }`}
                >
                  <div className="flex flex-col">
                    <span className="text-[10px] sm:text-xs font-mono text-white tracking-widest">{log.ip}</span>
                    <span className="text-[8px] font-mono text-zinc-500">{log.time}</span>
                  </div>
                  
                  <div className={`flex items-center gap-1.5 text-[8px] font-mono uppercase tracking-widest px-2 py-1 rounded ${
                    log.status === 'blocked' ? 'text-red-400 bg-red-500/10' : 'text-emerald-400 bg-emerald-500/10'
                  }`}>
                    {log.status === 'blocked' ? <ShieldAlert className="w-3 h-3" /> : <ShieldCheck className="w-3 h-3" />}
                    {log.status === 'blocked' ? 'BLOCKED' : 'ALLOWED'}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
