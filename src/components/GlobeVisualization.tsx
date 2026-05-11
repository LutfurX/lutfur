import React, { useEffect, useRef } from 'react';
import createGlobe from 'cobe';
import { motion } from 'motion/react';

interface GlobeVisualizationProps {
  lat: number;
  long: number;
}

export default function GlobeVisualization({ lat, long }: GlobeVisualizationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let phi = 0;
    let time = 0;

    if (!canvasRef.current) return;

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: 520,
      height: 520,
      phi: 0,
      theta: 0.3,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [1, 1, 1],
      markerColor: [0.1, 0.8, 1],
      glowColor: [0.1, 0.4, 0.8],
      markers: [
        { location: [lat, long], size: 0.1 }
      ],
      onRender: (state: any) => {
        // Center the globe on the provided lat/long
        const targetPhi = -long * (Math.PI / 180) + Math.PI / 2;
        const targetTheta = lat * (Math.PI / 180);

        // Slowly drift phi slightly around the target for a cool effect
        phi += 0.005;
        state.phi = targetPhi + Math.sin(phi) * 0.3;
        state.theta = targetTheta;
        
        // Animate the marker size
        time += 0.08;
        const beepingSize = 0.04 + 0.06 * Math.abs(Math.sin(time));
        state.markers[0].size = beepingSize;
      }
    } as any);

    return () => {
      globe.destroy();
    };
  }, [lat, long]);

  return (
    <div className="w-full flex flex-col justify-center items-center relative overflow-hidden py-10">
      
      {/* Hologram Projector Base */}
      <div className="absolute bottom-[20px] w-64 h-32 flex justify-center items-center z-0 pt-16 mt-8">
        {/* Outer Glow Ring */}
        <div className="absolute w-[200px] h-[50px] border-2 border-cyan-500/20 rounded-[100%] shadow-[0_0_30px_rgba(6,182,212,0.3)] pointer-events-none" />
        
        {/* Dashed Rotating Ring 1 */}
        <div className="absolute w-[180px] h-[45px] border-t-2 border-b-2 border-dashed border-cyan-400/40 rounded-[100%] animate-[spin_12s_linear_infinite] pointer-events-none" />
        
        {/* Dashed Rotating Ring 2 (Anti-spin) */}
        <div className="absolute w-[140px] h-[35px] border-l-2 border-r-2 border-dashed border-cyan-300/30 rounded-[100%] animate-[spin_8s_linear_infinite_reverse] pointer-events-none" />
        
        {/* Inner Tech Ring */}
        <div className="absolute w-[100px] h-[25px] border-2 border-cyan-400/50 rounded-[100%] pointer-events-none" style={{ boxShadow: 'inset 0 0 15px rgba(6,182,212,0.5)' }} />
        
        {/* Core Light Emitter */}
        <div className="absolute w-[60px] h-[15px] bg-cyan-400/80 rounded-[100%] blur-[4px] shadow-[0_-10px_40px_15px_rgba(6,182,212,0.8)] pointer-events-none" />
        <div className="absolute w-[20px] h-[8px] bg-white rounded-[100%] blur-[2px] pointer-events-none" />

        {/* Upward Light Beam / Cone */}
        <div 
          className="absolute bottom-[30px] w-[180px] h-[160px] bg-gradient-to-t from-cyan-400/30 via-cyan-400/10 to-transparent blur-[8px] pointer-events-none"
          style={{ clipPath: 'polygon(30% 100%, 70% 100%, 100% 0, 0 0)' }}
        />
        
        {/* Secondary Inner Beam */}
        <div 
          className="absolute bottom-[30px] w-[80px] h-[180px] bg-gradient-to-t from-cyan-300/40 via-cyan-300/5 to-transparent blur-[4px] pointer-events-none mix-blend-screen"
          style={{ clipPath: 'polygon(40% 100%, 60% 100%, 100% 0, 0 0)' }}
        />
        
        {/* Floating Particles in Beam (Simulated with simple dots) */}
        <div className="absolute inset-x-0 bottom-[30px] h-[150px] overflow-hidden pointer-events-none">
           {[...Array(8)].map((_, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, y: 150, x: Math.random() * 80 - 40 }}
               animate={{ 
                 opacity: [0, 0.8, 0], 
                 y: -20,
                 x: Math.random() * 80 - 40
               }}
               transition={{ 
                 duration: 2 + Math.random() * 2, 
                 repeat: Infinity, 
                 delay: Math.random() * 2 
               }}
               className="absolute left-1/2 bottom-0 w-1 h-1 bg-cyan-200 rounded-full blur-[1px]"
             />
           ))}
        </div>
      </div>

      {/* Earth Globe Container (Floating) */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: [0, -15, 0] }} // Float animation
        transition={{ 
          opacity: { duration: 1.5, ease: "easeOut" },
          y: { duration: 4, ease: "easeInOut", repeat: Infinity }
        }}
        className="relative w-[260px] h-[260px] flex justify-center items-center z-10 mb-12"
      >
        <canvas
          ref={canvasRef}
          style={{ 
            width: 260, 
            height: 260,
            opacity: 1, 
            cursor: 'grab',
            contain: 'layout paint size',
          }}
        />
        {/* Globe Surface Glare/Glow */}
        <div className="absolute inset-0 rounded-full shadow-[inset_0_0_50px_rgba(6,182,212,0.4)] pointer-events-none mix-blend-screen" />
      </motion.div>

    </div>
  );
}
