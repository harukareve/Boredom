import React from 'react';
import { Waves, Rocket, Snowflake } from 'lucide-react';
import { ModuleType } from '../types';

interface NavBarProps {
  currentModule: ModuleType;
  setModule: (m: ModuleType) => void;
}

const NavBar: React.FC<NavBarProps> = ({ currentModule, setModule }) => {
  const getIconColor = (isActive: boolean, type: ModuleType) => {
    if (!isActive) return 'text-gray-500 hover:text-gray-300';
    switch (type) {
      case ModuleType.MICRO_LUMINOSITY: return 'text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.8)]';
      case ModuleType.GRAVITY_LAUNCH: return 'text-orange-400 drop-shadow-[0_0_8px_rgba(251,146,60,0.8)]';
      case ModuleType.CHAOS_DECOMPOSITION: return 'text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]';
    }
  };

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <div className="glass-panel px-8 py-4 rounded-full flex gap-12 transition-all duration-300">
        
        <button 
          onClick={() => setModule(ModuleType.MICRO_LUMINOSITY)}
          className={`transform transition-all duration-300 ${currentModule === ModuleType.MICRO_LUMINOSITY ? 'scale-125' : 'scale-100'}`}
          aria-label="Micro-Luminosity"
        >
          <Waves className={`w-6 h-6 ${getIconColor(currentModule === ModuleType.MICRO_LUMINOSITY, ModuleType.MICRO_LUMINOSITY)}`} />
        </button>

        <button 
          onClick={() => setModule(ModuleType.GRAVITY_LAUNCH)}
          className={`transform transition-all duration-300 ${currentModule === ModuleType.GRAVITY_LAUNCH ? 'scale-125' : 'scale-100'}`}
          aria-label="Gravity Launch"
        >
          <Rocket className={`w-6 h-6 ${getIconColor(currentModule === ModuleType.GRAVITY_LAUNCH, ModuleType.GRAVITY_LAUNCH)}`} />
        </button>

        <button 
          onClick={() => setModule(ModuleType.CHAOS_DECOMPOSITION)}
          className={`transform transition-all duration-300 ${currentModule === ModuleType.CHAOS_DECOMPOSITION ? 'scale-125' : 'scale-100'}`}
          aria-label="Chaos Decomposition"
        >
          <Snowflake className={`w-6 h-6 ${getIconColor(currentModule === ModuleType.CHAOS_DECOMPOSITION, ModuleType.CHAOS_DECOMPOSITION)}`} />
        </button>

      </div>
    </div>
  );
};

export default NavBar;