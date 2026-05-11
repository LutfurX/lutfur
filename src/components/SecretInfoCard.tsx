import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Unlock, AlertTriangle, X } from 'lucide-react';

export default function SecretInfoCard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [isError, setIsError] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPass = password.trim().toLowerCase();
    
    if (cleanPass === 'sound' || cleanPass === 'sex') {
      // Success: Redirect to the specified URL
      window.open('https://www.livegore.com/extreme', '_blank');
      setIsModalOpen(false);
      setPassword('');
      return;
    }

    // Failure: Play denied audio and show error
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
    setIsError(true);
    setTimeout(() => setIsError(false), 3000);
  };

  return (
    <div className="w-full max-w-xl px-4 md:px-0 mb-12">
      <audio ref={audioRef} src="https://files.catbox.moe/vro0c9.mp3" />
      
      <motion.div 
        whileHover={{ scale: 1.02 }}
        onClick={() => setIsModalOpen(true)}
        className="cursor-pointer bg-red-500/5 hover:bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-center justify-between group transition-all"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 bg-red-500/20 rounded-lg group-hover:animate-pulse">
            <Lock className="w-4 h-4 text-red-500" />
          </div>
          <div className="text-left">
            <div className="text-[10px] font-mono tracking-widest text-red-500/80 font-bold uppercase">Restriction Overruled</div>
            <div className="text-sm font-mono text-zinc-300 uppercase tracking-tighter">Get Secret Information</div>
          </div>
        </div>
        <div className="text-[10px] font-mono text-zinc-500 animate-pulse">ENCRYPTED</div>
      </motion.div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/95 backdrop-blur-xl"
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-zinc-900 border border-red-500/30 p-8 rounded-2xl shadow-[0_0_50px_rgba(239,68,68,0.2)] overflow-hidden"
            >
              {/* Scanline Effect */}
              <div className="absolute inset-0 scanlines opacity-10 pointer-events-none" />

              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors z-20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col items-center text-center space-y-6 relative z-10">
                <motion.div 
                  animate={isError ? { x: [-5, 5, -5, 5, 0], filter: "drop-shadow(0 0 10px rgba(239,68,68,0.5))" } : {}}
                  className={`p-4 rounded-full ${isError ? 'bg-red-500/20' : 'bg-red-500/10'}`}
                >
                  {isError ? <AlertTriangle className="w-10 h-10 text-red-500" /> : <Lock className="w-10 h-10 text-red-500" />}
                </motion.div>

                <div className="space-y-4">
                  <h3 className="text-xl font-mono text-white uppercase tracking-tighter border-b border-white/10 pb-4">System Authentication</h3>
                  
                  <div className="space-y-3 bg-red-500/5 p-4 rounded-lg border border-red-500/10">
                    <p className="text-xs font-mono text-red-400 font-bold uppercase tracking-widest">Riddle / ধাঁধা:</p>
                    <div className="space-y-2">
                       <p className="text-sm font-sans text-zinc-300 leading-relaxed italic">"Name a things that can make anything in the world"</p>
                       <p className="text-sm font-sans text-zinc-400 leading-relaxed">"এমন একটি জিনিসের নাম যেটা এই পৃথিবীর যেকোনো কিছু সৃষ্টি করতে পারে।"</p>
                    </div>
                    <div className="pt-2">
                      <span className="text-[10px] font-mono bg-zinc-800 text-zinc-400 px-2 py-1 rounded">Hint: The word start with "S"</span>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="w-full space-y-4">
                  <div className="relative">
                    <input 
                      type="text"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="ENTER ANSWER"
                      className="w-full bg-black/50 border border-white/10 rounded-lg p-4 text-center font-mono text-sm tracking-widest text-red-500 placeholder:text-zinc-700 focus:outline-none focus:border-red-500/50 transition-all uppercase"
                    />
                  </div>

                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="w-full bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-red-500 font-mono text-xs py-4 rounded-lg uppercase tracking-widest transition-all glow-red-box"
                  >
                    Authorize Access
                  </motion.button>
                </form>

                <AnimatePresence>
                  {isError && (
                    <motion.div 
                      key="error-text"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-red-500 font-mono text-[10px] tracking-widest flex items-center gap-2"
                    >
                      <AlertTriangle className="w-3 h-3" />
                      ACCESS DENIED: INCORRECT ANSWER
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
