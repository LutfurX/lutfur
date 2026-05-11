import React from 'react';
import { motion } from 'motion/react';

interface Skill {
  name: string;
  level: number;
}

export default function SkillBars({ skills }: { skills: Skill[] }) {
  return (
    <div className="space-y-4">
      {skills.map((skill, index) => (
        <SkillItem key={index} skill={skill} index={index} />
      ))}
    </div>
  );
}

const SkillItem: React.FC<{ skill: Skill; index: number }> = ({ skill, index }) => {
  const [displayLevel, setDisplayLevel] = React.useState(skill.level);

  React.useEffect(() => {
    const interval = setInterval(() => {
      const variation = Math.floor(Math.random() * 7) - 3; // -3 to +3
      let nextValue = skill.level + variation;
      if (nextValue > 100) nextValue = 100;
      if (nextValue < 0) nextValue = 0;
      setDisplayLevel(nextValue);
    }, 1000 + Math.random() * 1000);

    return () => clearInterval(interval);
  }, [skill.level]);

  return (
    <div className="space-y-1 group">
      <div className="flex justify-between items-end">
        <span className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest">{skill.name}</span>
        <div className="flex items-center gap-2">
          <motion.span 
            key={displayLevel}
            initial={{ opacity: 0, y: -2 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[9px] font-mono text-cyan-400 font-bold"
          >
            {displayLevel}%
          </motion.span>
        </div>
      </div>
      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 p-[1px]">
        <motion.div
          initial={{ width: 0 }}
          animate={{ 
            width: `${displayLevel}%`
          }}
          transition={{ 
            width: { duration: 1, ease: "easeInOut" },
            initial: { duration: 1.5, delay: index * 0.2 }
          }}
          className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 relative shadow-[0_0_10px_rgba(6,182,212,0.5)]"
        >
          {/* Energy Flow Animation */}
          <motion.div 
            animate={{ x: ['-100%', '200%'] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute inset-0 bg-white/40 w-1/2 skew-x-12 blur-sm"
          />
        </motion.div>
      </div>
    </div>
  );
}
