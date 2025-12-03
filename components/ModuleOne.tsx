import React, { useState, useEffect, useRef } from 'react';
import { BreathingPhase } from '../types';

const ModuleOne: React.FC = () => {
  const [phase, setPhase] = useState<BreathingPhase>(BreathingPhase.INHALE);
  const [timeLeft, setTimeLeft] = useState(4);
  
  // Ref to track total elapsed time in the 19s cycle
  // 0-4s: Inhale
  // 4-11s: Hold
  // 11-19s: Exhale
  const cycleTimeRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      cycleTimeRef.current += 1;
      const t = cycleTimeRef.current;

      // Reset cycle at 19s
      if (t >= 19) {
        cycleTimeRef.current = 0;
      }

      // Determine Phase and Countdown based on current cycle second
      if (t < 4) {
        setPhase(BreathingPhase.INHALE);
        setTimeLeft(4 - t);
      } else if (t < 11) {
        setPhase(BreathingPhase.HOLD);
        setTimeLeft(11 - t);
      } else {
        setPhase(BreathingPhase.EXHALE);
        setTimeLeft(19 - t);
      }

    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full relative z-10 w-full max-w-md mx-auto px-6">
      
      {/* Central Focus Element */}
      <div className="relative mb-12">
        {/* The visual breathing indicator is largely handled by the global background nebula, 
            but we add a sharp focus point here */}
        <div className={`w-48 h-48 rounded-full border border-blue-500/30 flex items-center justify-center
          transition-all duration-1000
          ${phase === BreathingPhase.INHALE ? 'scale-125 opacity-100 shadow-[0_0_50px_rgba(59,130,246,0.5)]' : ''}
          ${phase === BreathingPhase.HOLD ? 'scale-125 opacity-80 shadow-[0_0_30px_rgba(59,130,246,0.3)] animate-pulse' : ''}
          ${phase === BreathingPhase.EXHALE ? 'scale-100 opacity-50 shadow-none' : ''}
        `}>
           <div className="w-2 h-2 bg-white rounded-full blur-[1px]" />
        </div>
        
        {/* Orbiting particles for ethereal effect */}
        <div className="absolute inset-0 animate-[spin_10s_linear_infinite] opacity-30">
           <div className="absolute top-0 left-1/2 w-1 h-1 bg-blue-300 rounded-full shadow-[0_0_10px_white]" />
        </div>
      </div>

      <div className="text-center space-y-4">
        <h2 className={`text-4xl font-light tracking-[0.2em] uppercase transition-all duration-1000
           ${phase === BreathingPhase.INHALE ? 'text-blue-100 blur-[0.5px]' : 'text-blue-300/50 blur-[1px]'}
        `}>
          {phase}
        </h2>
        
        <div className="h-16 flex items-center justify-center">
            <span key={timeLeft} className="text-6xl font-mono font-bold text-white/90 animate-[ping_1s_cubic-bezier(0,0,0.2,1)_1]">
              {timeLeft}
            </span>
        </div>
        
        <p className="text-sm text-gray-400 font-mono tracking-widest mt-8 uppercase opacity-60">
          Sync your mind
        </p>
      </div>
    </div>
  );
};

export default ModuleOne;