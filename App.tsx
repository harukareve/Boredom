import React, { useState } from 'react';
import Background from './components/Background';
import NavBar from './components/NavBar';
import ModuleOne from './components/ModuleOne';
import ModuleTwo from './components/ModuleTwo';
import ModuleThree from './components/ModuleThree';
import { ModuleType } from './types';

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleType>(ModuleType.MICRO_LUMINOSITY);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-white selection:bg-cyan-500/30">
      
      {/* Dynamic Background */}
      <Background activeModule={activeModule} />

      {/* Main Content Area */}
      <main className="relative z-10 w-full h-full pb-24 pt-8">
        <div className="h-full transition-opacity duration-500 ease-in-out">
          {activeModule === ModuleType.MICRO_LUMINOSITY && <ModuleOne />}
          {activeModule === ModuleType.GRAVITY_LAUNCH && <ModuleTwo />}
          {activeModule === ModuleType.CHAOS_DECOMPOSITION && <ModuleThree />}
        </div>
      </main>

      {/* Navigation */}
      <NavBar currentModule={activeModule} setModule={setActiveModule} />

      {/* Header / Logo Overlay */}
      <div className="absolute top-6 left-6 z-20 pointer-events-none opacity-50">
        <h1 className="font-mono text-xs tracking-[0.3em] text-white">boredom_</h1>
        <div className="h-px w-12 bg-white/30 mt-2"></div>
      </div>
    </div>
  );
};

export default App;