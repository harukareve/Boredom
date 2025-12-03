import React, { useState, useEffect, useRef } from 'react';
import { BreathingPhase } from '../types';

const ModuleOne: React.FC = () => {
  const [displayPhase, setDisplayPhase] = useState<BreathingPhase>(BreathingPhase.INHALE);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  // Timer Refs
  const cycleTimeRef = useRef(0);
  const lastUpdateRef = useRef(Date.now());

  useEffect(() => {
    const animate = () => {
      const now = Date.now();
      const delta = (now - lastUpdateRef.current) / 1000;
      lastUpdateRef.current = now;

      cycleTimeRef.current += delta;
      
      // Reset cycle at 19s
      if (cycleTimeRef.current >= 19) {
        cycleTimeRef.current = 0;
      }

      const t = cycleTimeRef.current;
      let nextPhase = BreathingPhase.INHALE;

      // Determine correct phase
      // Inhale: 0-4s
      // Hold: 4-11s
      // Exhale: 11-19s
      if (t < 4) {
        nextPhase = BreathingPhase.INHALE;
      } else if (t < 11) {
        nextPhase = BreathingPhase.HOLD;
      } else {
        nextPhase = BreathingPhase.EXHALE;
      }

      // Handle Phase Transition
      setDisplayPhase((prevPhase) => {
        if (prevPhase !== nextPhase && !isTransitioning) {
          // Trigger transition out
          setIsTransitioning(true);
          
          // Wait for fade out, then switch text and fade in
          setTimeout(() => {
            setDisplayPhase(nextPhase);
            setIsTransitioning(false);
          }, 800); // Duration matches CSS transition
          
          return prevPhase; // Keep showing old phase during fade out
        }
        return prevPhase;
      });

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [isTransitioning]); // Dep on isTransitioning to prevent re-triggering mid-transition

  const getPhaseColor = () => {
    switch(displayPhase) {
      case BreathingPhase.INHALE: return 'text-blue-200';
      case BreathingPhase.HOLD: return 'text-purple-200';
      case BreathingPhase.EXHALE: return 'text-cyan-200';
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full relative z-10 w-full max-w-md mx-auto px-6">
      
      {/* Central Focus Element */}
      <div className="relative mb-12">
        {/* Static decorative center, the main breathing is global */}
        <div className={`w-48 h-48 rounded-full border border-white/5 flex items-center justify-center transition-all duration-[2000ms]
          ${displayPhase === BreathingPhase.INHALE ? 'scale-110 opacity-100 shadow-[0_0_60px_rgba(59,130,246,0.2)]' : ''}
          ${displayPhase === BreathingPhase.HOLD ? 'scale-125 opacity-80 shadow-[0_0_40px_rgba(168,85,247,0.2)]' : ''}
          ${displayPhase === BreathingPhase.EXHALE ? 'scale-100 opacity-60 shadow-none' : ''}
        `}>
           <div className="w-1 h-1 bg-white rounded-full blur-[1px] opacity-50" />
        </div>
        
        {/* Orbiting particles */}
        <div className="absolute inset-0 animate-[spin_12s_linear_infinite] opacity-20">
           <div className="absolute top-0 left-1/2 w-1 h-1 bg-white rounded-full shadow-[0_0_15px_white]" />
        </div>
        <div className="absolute inset-4 animate-[spin_15s_linear_infinite_reverse] opacity-10">
           <div className="absolute bottom-0 left-1/2 w-1 h-1 bg-blue-300 rounded-full" />
        </div>
      </div>

      <div className="text-center space-y-8 min-h-[160px] flex flex-col justify-center">
        {/* 
           Wrapper controls the enter/exit fade transition.
           Inner H2 controls the rhythmic 2s breathing pulse.
        */}
        <div 
          className={`transition-all duration-1000 ease-in-out transform
            ${isTransitioning ? 'opacity-0 blur-lg scale-95' : 'opacity-100 blur-0 scale-100'}
          `}
        >
          <h2 
            className={`text-5xl font-light tracking-[0.3em] uppercase animate-rhythmic-pulse ${getPhaseColor()}`}
          >
            {displayPhase}
          </h2>
        </div>
        
        <p className="text-xs text-gray-500 font-mono tracking-[0.4em] uppercase opacity-40">
          Sync your mind
        </p>
      </div>
    </div>
  );
};

export default ModuleOne;