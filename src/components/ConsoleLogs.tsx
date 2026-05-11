import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal } from 'lucide-react';

export default function ConsoleLogs({ logs }: { logs: string[] }) {
  return (
    <div className="flex flex-col gap-1 w-48">
      <div className="flex items-center gap-2 mb-1 border-b border-cyan-500/10 pb-1">
        <Terminal className="w-2.5 h-2.5" />
        <span className="text-[7px] tracking-[0.2em] font-bold">SYSTEM_OUTPUT</span>
      </div>
      <AnimatePresence mode="popLayout">
        {logs.map((log, i) => (
          <motion.div
            key={`${log}-${i}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-1"
          >
            <span className="text-cyan-500/60 font-bold">{'>'}</span>
            <span className="truncate">{log}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
