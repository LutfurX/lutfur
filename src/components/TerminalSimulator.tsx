import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Terminal } from 'lucide-react';

export default function TerminalSimulator() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState<{ type: 'command' | 'response' | 'system', text: string }[]>([
    { type: 'system', text: 'INITIALIZING SECURE TERMINAL...' },
    { type: 'system', text: 'TYPE "help" FOR AVAILABLE COMMANDS.' }
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  const isInitialMount = useRef(true);

  useEffect(() => {
    // Avoid scrolling on mount or very shortly after
    if (isInitialMount.current) {
      const timer = setTimeout(() => {
        isInitialMount.current = false;
      }, 2000);
      return () => clearTimeout(timer);
    }
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [output]);

  const handleCommand = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && input.trim()) {
      const cmd = input.trim().toLowerCase();
      const newOutput = [...output, { type: 'command' as const, text: `> ${input}` }];
      
      let response = '';
      if (cmd === 'help') {
        response = 'AVAILABLE COMMANDS: scan, bypass, ping, clear';
      } else if (cmd === 'scan') {
        response = 'SCANNING LOCAL SUBNET... NO VULNERABILITIES DETECTED.';
      } else if (cmd === 'bypass') {
        response = 'ACCESS DENIED. REQUIRED CLEARANCE: LEVEL X.';
      } else if (cmd === 'ping') {
        response = 'PONG. CONNECTION STABLE. LATENCY: 12ms';
      } else if (cmd === 'clear') {
        setOutput([]);
        setInput('');
        return;
      } else {
        response = `COMMAND NOT RECOGNIZED: ${cmd}`;
      }
      
      setOutput([...newOutput, { type: 'response', text: response }]);
      setInput('');
    }
  };

  return (
    <div className="w-full max-w-xl px-4 md:px-0 mb-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-black/40 backdrop-blur-md border border-cyan-500/20 rounded-xl overflow-hidden relative shadow-[0_0_20px_rgba(6,182,212,0.05)]"
      >
        <div className="p-3 bg-cyan-900/20 border-b border-cyan-500/20 flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">Uplink Terminal v2.1</span>
        </div>
        
        <div className="p-4 h-48 overflow-y-auto font-mono text-[10px] sm:text-xs">
          <div className="space-y-2">
            {output.map((line, i) => (
              <div key={i} className={
                line.type === 'command' ? 'text-white' : 
                line.type === 'system' ? 'text-cyan-400' : 
                'text-zinc-400 tracking-wider'
              }>
                {line.text}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
        </div>
        
        <div className="p-3 bg-black/60 border-t border-cyan-500/20 flex items-center gap-3">
          <span className="text-cyan-400 font-mono text-sm animate-pulse">{'>'}</span>
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleCommand}
            className="bg-transparent border-none outline-none text-white font-mono text-[10px] sm:text-xs w-full placeholder:text-zinc-700"
            placeholder="Enter command..."
            autoComplete="off"
            spellCheck="false"
          />
        </div>
      </motion.div>
    </div>
  );
}
