import React, { useState } from 'react';
import { decomposeChaos } from '../services/geminiService';
import { DecompositionResult } from '../types';
import { Terminal, ArrowRight, Loader2 } from 'lucide-react';

const ModuleThree: React.FC = () => {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'input' | 'analyzing' | 'result'>('input');
  const [result, setResult] = useState<DecompositionResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setStatus('analyzing');
    const data = await decomposeChaos(input);
    setResult(data);
    setStatus('result');
  };

  const handleReset = () => {
    setStatus('input');
    setInput('');
    setResult(null);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full relative z-10 w-full max-w-2xl mx-auto px-6 pb-20">
      
      {status === 'input' && (
        <form onSubmit={handleSubmit} className="w-full glass-panel p-1 rounded-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-black/40 rounded-xl p-6 border border-cyan-500/10">
            <label className="flex items-center gap-2 text-cyan-400 font-mono text-sm mb-4">
              <Terminal className="w-4 h-4" /> INPUT_CHAOS_SOURCE
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe the overwhelming problem here..."
              className="w-full bg-transparent text-lg text-white placeholder-gray-600 outline-none resize-none h-32 font-light"
              autoFocus
            />
            <div className="flex justify-end mt-4">
              <button
                type="submit"
                disabled={!input.trim()}
                className="bg-cyan-900/30 hover:bg-cyan-800/50 text-cyan-300 border border-cyan-500/30 px-6 py-2 rounded-lg font-mono text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                DECOMPOSE <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </form>
      )}

      {status === 'analyzing' && (
        <div className="flex flex-col items-center text-cyan-400 font-mono">
          <Loader2 className="w-12 h-12 animate-spin mb-4" />
          <p className="text-sm tracking-widest animate-pulse">PARSING STRUCTURE...</p>
          <div className="mt-4 w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-cyan-500 w-1/2 animate-[translateX_1s_ease-in-out_infinite]" />
          </div>
        </div>
      )}

      {status === 'result' && result && (
        <div className="w-full space-y-4 animate-in fade-in zoom-in-95 duration-500">
          
          {/* Analysis Card */}
          <div className="glass-panel border-l-4 border-l-cyan-500 p-6 rounded-r-xl">
             <h3 className="text-xs font-mono text-cyan-400 mb-2 uppercase">Analysis Output</h3>
             <p className="text-gray-200 leading-relaxed">{result.analysis}</p>
          </div>

          {/* Steps Container */}
          <div className="grid gap-4 md:grid-cols-2">
            
            {/* Step 1 */}
            <div className="bg-cyan-950/20 border border-cyan-500/20 p-5 rounded-xl hover:border-cyan-500/40 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-mono bg-cyan-500/20 text-cyan-300 px-2 py-1 rounded">STEP 01</span>
                <span className="text-xs font-mono text-gray-500">5 MIN</span>
              </div>
              <p className="text-white font-medium">{result.step1}</p>
            </div>

            {/* Step 2 */}
            <div className="bg-white/5 border border-white/10 p-5 rounded-xl hover:border-white/20 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-mono bg-white/10 text-gray-300 px-2 py-1 rounded">STEP 02</span>
                <span className="text-xs font-mono text-gray-500">PLANNING</span>
              </div>
              <p className="text-gray-300">{result.step2}</p>
            </div>

          </div>

          <button 
            onClick={handleReset}
            className="w-full text-center py-4 text-sm font-mono text-gray-500 hover:text-white transition-colors"
          >
            [ PROCESS NEW INPUT ]
          </button>

        </div>
      )}
    </div>
  );
};

export default ModuleThree;