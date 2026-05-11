/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Calendar, User, Cpu, Shield, Zap, Volume2, VolumeX, Power, Terminal, Activity } from 'lucide-react';
import StarField from './components/StarField';
import Radar from './components/Radar';
import SkillBars from './components/SkillBars';
import ConsoleLogs from './components/ConsoleLogs';
import GlitchImage from './components/GlitchImage';
import SciFiPet from './components/SciFiPet';
import DynamicHUD from './components/DynamicHUD';
import SecretInfoCard from './components/SecretInfoCard';
import UserLiveCard from './components/UserLiveCard';
import TerminalSimulator from './components/TerminalSimulator';
import NetworkActivity from './components/NetworkActivity';

export default function App() {
  const [appStage, setAppStage] = useState<'intro' | 'loading' | 'ready'>('intro');
  const [introText, setIntroText] = useState('');
  const [countdown, setCountdown] = useState(5);
  const [isMuted, setIsMuted] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingStatus, setLoadingStatus] = useState('Initializing Core');
  const [logs, setLogs] = useState<string[]>(['SYSTEM BOOT SUCCESSFUL', 'KERNEL LOADED', 'ESTABLISHING NEURAL LINK...']);
  const [skillLevels, setSkillLevels] = useState({ psych: 95, tech: 88, creative: 92 });
  const audioRef = useRef<HTMLAudioElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  // UI Sound Effects
  const playUISound = useCallback((type: 'hover' | 'click') => {
    if (isMuted) return;
    const sounds = {
      hover: 'https://www.soundjay.com/buttons/sounds/button-29.mp3',
      click: 'https://www.soundjay.com/buttons/sounds/button-10.mp3'
    };
    const audio = new Audio(sounds[type]);
    audio.volume = 0.2;
    audio.play().catch(() => {});
  }, [isMuted]);

  const fullIntroText = "WELCOME TO LUTFUR'S SYSTEM...";

  // Log message generator
  useEffect(() => {
    if (appStage !== 'ready') return;
    const messages = [
      'SECURE PROTOCOL ESTABLISHED',
      'SYLHET SECTOR BEACON: ACTIVE',
      'ENCRYPTING DATA STREAM...',
      'OPTIMIZING NEURAL INTERFACE',
      'CORE TEMPERATURE: STABLE',
      'SCANNING FOR VULNERABILITIES',
      'MEMORY ALLOCATION: OPTIMAL',
      'UPLOADING CREATIVE ASSETS...'
    ];

    const interval = setInterval(() => {
      setLogs(prev => [...prev.slice(-4), messages[Math.floor(Math.random() * messages.length)]]);
    }, 4000);

    return () => clearInterval(interval);
  }, [appStage]);

  // Skill level fluctuation
  useEffect(() => {
    if (appStage !== 'ready') return;
    const interval = setInterval(() => {
      setSkillLevels(prev => ({
        psych: Math.min(Math.max(prev.psych + (Math.random() - 0.5), 90), 99),
        tech: Math.min(Math.max(prev.tech + (Math.random() - 0.5), 85), 95),
        creative: Math.min(Math.max(prev.creative + (Math.random() - 0.5), 88), 98)
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, [appStage]);

  // Audio handling with interaction unlock
  useEffect(() => {
    const playAudio = () => {
      if (audioRef.current && !isMuted) {
        audioRef.current.volume = 0.3;
        audioRef.current.play().then(() => {
          document.removeEventListener('click', playAudio);
          document.removeEventListener('touchstart', playAudio);
        }).catch(() => {});
      }
    };

    document.addEventListener('click', playAudio, { once: true });
    document.addEventListener('touchstart', playAudio, { once: true });

    return () => {
      document.removeEventListener('click', playAudio);
      document.removeEventListener('touchstart', playAudio);
    };
  }, [isMuted]);

  // Typing effect and Countdown logic for Intro
  useEffect(() => {
    if (appStage === 'intro') {
      let index = 0;
      const typeTimer = setInterval(() => {
        setIntroText(fullIntroText.slice(0, index));
        index++;
        if (index > fullIntroText.length) {
          clearInterval(typeTimer);
          
          // Start countdown after typing finishes
          let count = 5;
          const countTimer = setInterval(() => {
            count--;
            setCountdown(count);
            if (count === 0) {
              clearInterval(countTimer);
              setAppStage('loading');
            }
          }, 1000);
        }
      }, 100);
      return () => {
        clearInterval(typeTimer);
      };
    }
  }, [appStage]);

  // Audio handling once initialized
  useEffect(() => {
    if (appStage === 'ready') {
      const scrollReset = () => {
        if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
        window.scrollTo(0, 0);
      };
      
      // Execute multiple times to combat any late layout shifts
      scrollReset();
      const timer1 = setTimeout(scrollReset, 100);
      const timer2 = setTimeout(scrollReset, 500);
      const timer3 = setTimeout(scrollReset, 1000);

      if (audioRef.current && !isMuted) {
        audioRef.current.play().catch(() => {});
      }

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    }
  }, [appStage, isMuted]);

  useEffect(() => {
    if (appStage === 'loading') {
      const duration = 3500; // 3.5 seconds for a smooth load
      const startTime = Date.now();
      
      const updateProgress = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(1, elapsed / duration);
        const percentage = Math.floor(progress * 100);
        
        setLoadingProgress(percentage);
        
        // Update status text based on percentage milestones
        if (percentage < 15) setLoadingStatus('Initializing Core...');
        else if (percentage < 35) setLoadingStatus('Calibrating Star Field...');
        else if (percentage < 55) setLoadingStatus('Synching Sylhet Sector Beacon...');
        else if (percentage < 75) setLoadingStatus('Encrypting Personnel ID SCN-77901...');
        else if (percentage < 95) setLoadingStatus('Powering Glow Matrix...');
        else setLoadingStatus('System Operational');

        if (progress < 1) {
          requestAnimationFrame(updateProgress);
        } else {
          setTimeout(() => setAppStage('ready'), 600);
        }
      };

      const animationId = requestAnimationFrame(updateProgress);
      return () => cancelAnimationFrame(animationId);
    }
  }, [appStage]);

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div ref={scrollContainerRef} className="fixed inset-0 bg-black text-white font-sans overflow-y-auto overflow-x-hidden">
      {/* Background Star Field */}
      <StarField />
      
      {/* CRT Scanlines Overlay */}
      <div className="fixed inset-0 scanlines pointer-events-none z-50 opacity-20" />

      {/* Background Audio */}
      <audio
        ref={audioRef}
        loop
        playsInline
      >
        <source src="https://files.catbox.moe/3dsjmi.mp3" type="audio/mpeg" />
      </audio>

      <AnimatePresence mode="wait">
        {appStage === 'intro' && (
          <motion.div
            key="intro-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black px-4"
          >
            <div className="w-full max-w-xl -mt-20">
              <div className="font-mono text-cyan-500 mb-20">
                <div className="text-[10px] md:text-xs opacity-50 mb-8 tracking-[0.3em]">{'>'} INITIALIZING SECURE LINK...</div>
                <div className="text-xl md:text-3xl tracking-[0.2em] font-bold glow-text-cyan leading-relaxed">
                  <span className="inline">{introText}</span>
                  <motion.span 
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="inline-block w-2 h-6 md:w-3 md:h-8 bg-cyan-500 ml-2 align-middle" 
                  />
                </div>
              </div>
              
              {introText === fullIntroText && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center mt-20"
                >
                  <div className="flex flex-col items-center gap-6">
                    <div className="text-[10px] md:text-sm font-mono text-cyan-400 uppercase tracking-[0.5em] glow-text-cyan flex items-center gap-4">
                      <span>ACCESS SYSTEM IN</span>
                      <span className="bg-cyan-500/20 px-3 py-1 rounded border border-cyan-500/50 min-w-[3rem] text-center">
                        {countdown}S
                      </span>
                    </div>

                    <div className="flex gap-2">
                       {[5, 4, 3, 2, 1].map((num) => (
                         <motion.div
                           key={num}
                           animate={{ 
                             opacity: countdown === num ? 1 : 0.2,
                             scale: countdown === num ? 1.2 : 1,
                             backgroundColor: countdown === num ? 'rgba(6, 182, 212, 1)' : 'rgba(6, 182, 212, 0.1)'
                           }}
                           className="w-2 h-2 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                         />
                       ))}
                    </div>
                  </div>

                  <div className="mt-12 text-[8px] font-mono text-zinc-500 uppercase tracking-widest opacity-50">
                    Security Level 9 // Biometric Verification Required
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {appStage === 'loading' && (
          <motion.div
            key="loading-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black"
          >
            <div className="w-full max-w-md px-8">
              <div className="mb-8 flex justify-between items-end font-mono">
                <div className="space-y-1">
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-[10px] text-cyan-500 uppercase tracking-widest"
                  >
                    System Loading...
                  </motion.div>
                  <div className="text-xs text-white uppercase tracking-[0.2em] h-4 flex items-center justify-between">
                    <span>{loadingStatus}</span>
                    <span className="text-[10px] text-cyan-500/30 font-mono">
                      [0x{Math.random().toString(16).slice(2, 6).toUpperCase()}]
                    </span>
                  </div>
                </div>
                <div className="text-cyan-400 text-sm font-bold glow-text-cyan">
                  {loadingProgress}%
                </div>
              </div>
              
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: `${loadingProgress}%` }}
                  transition={{ ease: "easeInOut" }}
                  className="h-full bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,1)]"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className={`relative z-10 flex flex-col items-center pt-24 pb-40 min-h-full px-4 md:px-8 transition-all duration-1000 ${appStage === 'ready' ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
        
        {/* Audio Toggle */}
        <div className="absolute top-8 right-8 z-50">
          <button
            onClick={toggleMute}
            className="p-3 rounded-full bg-white/5 border border-white/10 text-cyan-400 hover:scale-110 transition-transform active:scale-95"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
        </div>

        <div className="absolute bottom-8 right-8 hidden lg:block opacity-40 text-right">
           <div className="text-[10px] font-mono tracking-widest uppercase mb-2">Navigation: Sylhet Sector</div>
           <div className="text-[10px] font-mono opacity-60">24.8949° N, 91.8687° E</div>
        </div>        {/* Profile Card */}
        <motion.div
          animate={appStage === 'ready' ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative max-w-xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          {/* Main ID Card */}
          <div className="lg:col-span-12 relative">
             {/* Decorative Corner Borders */}
             <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-cyan-500 rounded-tl-xl glow-cyan z-20" />
             <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-cyan-500 rounded-br-xl glow-cyan z-20" />

            <div className="bg-zinc-900/60 backdrop-blur-3xl border border-white/10 p-8 rounded-2xl shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent pointer-events-none" />

              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                {/* Visuals Column */}
                <div className="flex flex-col items-center gap-6">
                  {/* Profile Picture Frame with Glitch */}
                  <div className="relative">
                    <GlitchImage src="https://i.ibb.co.com/yFypXL5J/1000070875-removebg-preview.png" />
                    
                    {/* Spinning Ring */}
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                      className="absolute -inset-2 border border-dashed border-cyan-500/30 rounded-full"
                    />
                  </div>

                  {/* Desktop Radar */}
                  <div className="hidden md:block w-32 h-32 opacity-80">
                    <Radar />
                  </div>
                </div>

                {/* Information Column */}
                <div className="flex-1 space-y-6 relative z-10 w-full">
                  <div>
                    <motion.h1 
                      animate={appStage === 'ready' ? { letterSpacing: "0.2em" } : { letterSpacing: "0.1em" }}
                      className="text-2xl md:text-4xl font-bold font-mono text-cyan-400 glow-text-cyan uppercase"
                    >
                      LUTFUR RAHMAN
                    </motion.h1>
                    <div className="flex items-center gap-3 mt-1">
                      <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.4em]">Personnel ID: SCN-77901</p>
                      <div className="flex gap-1 h-2">
                        {[...Array(5)].map((_, i) => <div key={i} className="w-1 bg-cyan-500/40" />)}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-[10px] font-mono text-cyan-500 uppercase tracking-widest mb-2 border-b border-cyan-500/20 pb-1">
                        <User className="w-3 h-3" /> Core Identity
                      </div>
                      <InfoItem icon={<Calendar className="w-4 h-4 text-cyan-400" />} label="DATE OF BIRTH" value="20 DECEMBER" />
                      <InfoItem icon={<MapPin className="w-4 h-4 text-cyan-400" />} label="LOCATION" value="SYLHET, BANGLADESH" />
                      <InfoItem icon={<Shield className="w-4 h-4 text-cyan-400" />} label="SECURITY CLASS" value="Classified - Level X" />
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-[10px] font-mono text-cyan-500 uppercase tracking-widest mb-2 border-b border-cyan-500/20 pb-1">
                        <Zap className="w-3 h-3" /> Neural Specs
                      </div>
                      <SkillBars skills={[
                        { name: 'Psychology', level: skillLevels.psych },
                        { name: 'Technology', level: skillLevels.tech },
                        { name: 'Creativity', level: skillLevels.creative }
                      ]} />
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-between items-center pt-6 border-t border-white/5">
                    <div className="flex gap-4">
                      <Badge icon={<Cpu className="w-4 h-4" />} />
                      <Badge icon={<Activity className="w-4 h-4" />} />
                    </div>
                    <motion.button
                      onMouseEnter={() => playUISound('hover')}
                      onClick={() => playUISound('click')}
                      whileHover={{ scale: 1.05, backgroundColor: "rgba(6, 182, 212, 0.2)" }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-2 rounded border border-cyan-500/50 text-[10px] font-mono uppercase tracking-widest hover:border-cyan-400 transition-all glow-cyan-box"
                    >
                      Establish Contact
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* System Console Overlay (Desktop) */}
              <div className="hidden lg:block absolute bottom-4 left-8 text-[8px] font-mono text-cyan-500/40">
                <ConsoleLogs logs={logs} />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Dynamic System Stats HUD - Moved to flow between card and pet */}
        {appStage === 'ready' && <DynamicHUD />}

        {/* Secret Information Access */}
        {appStage === 'ready' && <SecretInfoCard />}

        {/* Sci-Fi Pet Section */}
        {appStage === 'ready' && <SciFiPet />}

        {/* Visitor Dynamic Live Data - Moved above More Resources */}
        {appStage === 'ready' && <UserLiveCard />}

        {appStage === 'ready' && <TerminalSimulator />}
        {appStage === 'ready' && <NetworkActivity />}

        {/* Footer info */}

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 mb-8 flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-3">
            <motion.div 
              animate={{ scaleX: [0, 1, 0], opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="h-[1px] w-8 bg-gradient-to-r from-transparent to-cyan-500"
            />
            <motion.div
              animate={{ 
                opacity: [0.4, 1, 0.4],
                textShadow: [
                  "0 0 0px rgba(6,182,212,0)",
                  "0 0 10px rgba(6,182,212,0.8)",
                  "0 0 0px rgba(6,182,212,0)"
                ]
              }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="text-[11px] font-mono uppercase tracking-[0.6em] text-cyan-400 font-medium"
            >
              More Resources.....
            </motion.div>
            <motion.div 
              animate={{ scaleX: [0, 1, 0], opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="h-[1px] w-8 bg-gradient-to-l from-transparent to-cyan-500"
            />
          </div>

          <motion.a 
            href="https://lutfurxdark.blogspot.com/?m=1"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, letterSpacing: "0.4em" }}
            className="group relative px-8 py-2 overflow-hidden"
          >
            <div className="relative z-10 text-[12px] font-mono uppercase tracking-[0.3em] text-cyan-300 transition-all duration-300 group-hover:text-white glow-text-cyan">
              MY BLOG
            </div>
            <div className="absolute inset-0 border border-cyan-500/30 rounded-full group-hover:border-cyan-500 transition-colors" />
            <motion.div 
              animate={{ opacity: [0, 0.2, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="absolute inset-0 bg-cyan-500/10 blur-sm rounded-full"
            />
          </motion.a>

          <motion.a 
            href="https://psychologicalmind.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, letterSpacing: "0.2em" }}
            className="group relative px-8 py-2 overflow-hidden mt-2"
          >
            <div className="relative z-10 text-[12px] font-sans md:font-mono uppercase tracking-widest text-cyan-300 transition-all duration-300 group-hover:text-white glow-text-cyan text-center">
              PSYCHOLOGY TEST BY LUTFUR
            </div>
            <div className="absolute inset-0 border border-cyan-500/30 rounded-full group-hover:border-cyan-500 transition-colors" />
            <motion.div 
              animate={{ opacity: [0, 0.2, 0] }}
              transition={{ repeat: Infinity, duration: 1.8 }}
              className="absolute inset-0 bg-cyan-500/10 blur-sm rounded-full"
            />
          </motion.a>
        </motion.div>
      </main>
    </div>
  );
}

function InfoItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4 group/item">
      <div className="p-2 rounded-lg bg-white/5 border border-white/5 group-hover/item:border-cyan-500/30 transition-colors">
        {icon}
      </div>
      <div>
        <div className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest">{label}</div>
        <div className="text-sm font-medium tracking-wide text-zinc-300 group-hover/item:text-cyan-400 transition-colors">{value}</div>
      </div>
    </div>
  );
}

function Badge({ icon }: { icon: React.ReactNode }) {
  return (
    <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-zinc-500 hover:text-cyan-400 hover:border-cyan-500/30 transition-all cursor-crosshair">
      {icon}
    </div>
  );
}
