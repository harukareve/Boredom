import React, { useState } from 'react';
import { generateMicroTask } from '../services/geminiService';
import { TaskState } from '../types';
import { RefreshCw, Check, Zap } from 'lucide-react';

const ModuleTwo: React.FC = () => {
  const [state, setState] = useState<TaskState>({ status: 'idle', task: null });

  const handleInitiate = async () => {
    setState({ status: 'loading', task: null });
    const task = await generateMicroTask();
    setState({ status: 'generated', task });
  };

  const handleComplete = () => {
    setState({ ...state, status: 'completed' });
    // Reset after animation
    setTimeout(() => {
      setState({ status: 'idle', task: null });
    }, 3500); // Wait for star animation
  };

  return (
    <div className="flex flex-col items-center justify-center h-full relative z-10 w-full max-w-lg mx-auto px-6">
      
      {state.status === 'completed' && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-12 h-12 bg-white rounded-full shadow-[0_0_100px_rgba(255,255,255,1)] animate-star-launch"></div>
        </div>
      )}

      {state.status === 'idle' && (
        <button
          onClick={handleInitiate}
          className="group relative w-64 h-64 rounded-full flex items-center justify-center transition-all duration-500 hover:scale-105"
        >
          <div className="absolute inset-0 bg-orange-500/10 rounded-full blur-xl group-hover:bg-orange-500/20 transition-all duration-500" />
          <div className="relative z-10 border border-orange-500/30 w-full h-full rounded-full flex items-center justify-center glass-panel">
            <span className="text-2xl font-mono tracking-widest text-orange-100 group-hover:text-white transition-colors">
              INITIATE
            </span>
          </div>
          {/* Decorative rings */}
          <div className="absolute inset-[-10px] border border-orange-500/10 rounded-full animate-[spin_8s_linear_infinite]" />
          <div className="absolute inset-[-20px] border border-dashed border-orange-500/10 rounded-full animate-[spin_12s_linear_infinite_reverse]" />
        </button>
      )}

      {state.status === 'loading' && (
        <div className="flex flex-col items-center gap-4">
           <div className="w-16 h-16 border-4 border-orange-500/30 border-t-orange-500 rounded-full animate-spin" />
           <p className="font-mono text-orange-300 animate-pulse">Establishing Uplink...</p>
        </div>
      )}

      {state.status === 'generated' && state.task && (
        <div className="w-full glass-panel p-8 rounded-2xl border border-orange-500/20 shadow-[0_0_30px_rgba(234,88,12,0.1)] transform transition-all duration-500 scale-100 opacity-100">
           <div className="flex items-center gap-3 mb-6 text-orange-400">
              <Zap className="w-5 h-5" />
              <h3 className="font-mono text-sm uppercase tracking-wider">Gravity Well Detected</h3>
           </div>
           
           <p className="text-2xl font-light leading-relaxed mb-8 text-white">
             "{state.task}"
           </p>

           <div className="flex gap-4">
             <button 
               onClick={handleInitiate}
               className="flex-1 py-3 px-4 rounded-lg border border-white/10 hover:bg-white/5 text-gray-400 hover:text-white transition-all flex items-center justify-center gap-2 font-mono text-sm"
             >
               <RefreshCw className="w-4 h-4" /> REGENERATE
             </button>
             <button 
               onClick={handleComplete}
               className="flex-[2] py-3 px-4 rounded-lg bg-orange-600 hover:bg-orange-500 text-white shadow-lg shadow-orange-900/50 transition-all flex items-center justify-center gap-2 font-mono text-sm font-bold"
             >
               <Check className="w-4 h-4" /> COMPLETE
             </button>
           </div>
           
           <div className="mt-4 flex justify-between text-xs text-gray-500 font-mono">
              <span>EST. TIME: 5 MIN</span>
              <span>PRIORITY: IMMEDIATE</span>
           </div>
        </div>
      )}

      {state.status === 'completed' && (
        <div className="text-center animate-pulse">
           <h2 className="text-3xl font-light text-white mb-2">Orbit Achieved</h2>
           <p className="text-gray-400 font-mono text-sm">Momentum restored.</p>
        </div>
      )}

    </div>
  );
};

export default ModuleTwo;