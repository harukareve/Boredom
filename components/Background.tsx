import React, { useEffect, useRef } from 'react';
import { ModuleType } from '../types';

interface BackgroundProps {
  activeModule: ModuleType;
}

const Background: React.FC<BackgroundProps> = ({ activeModule }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Determine nebula color based on module
  const getNebulaColor = () => {
    switch (activeModule) {
      case ModuleType.MICRO_LUMINOSITY: return 'rgba(60, 100, 255, 0.15)'; // Blue
      case ModuleType.GRAVITY_LAUNCH: return 'rgba(255, 140, 0, 0.15)'; // Orange
      case ModuleType.CHAOS_DECOMPOSITION: return 'rgba(0, 255, 200, 0.15)'; // Cyan
      default: return 'rgba(255, 255, 255, 0.1)';
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', resize);
    resize();

    // Particle System
    const particles: { x: number; y: number; size: number; speedX: number; speedY: number; opacity: number }[] = [];
    const particleCount = 150;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5,
        speedX: (Math.random() - 0.5) * 0.2,
        speedY: (Math.random() - 0.5) * 0.2,
        opacity: Math.random() * 0.8 + 0.1,
      });
    }

    let animationId: number;

    const draw = () => {
      // Clear with trail effect
      ctx.fillStyle = 'rgba(5, 5, 5, 0.2)'; 
      ctx.fillRect(0, 0, width, height);

      // Draw Particles
      ctx.fillStyle = 'white';
      particles.forEach((p) => {
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Update position
        p.x += p.speedX;
        p.y += p.speedY;

        // Wrap around screen
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
      });
      ctx.globalAlpha = 1;

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <canvas ref={canvasRef} className="absolute inset-0" />
      {/* Central Breathing Nebula */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div 
          className="w-[60vw] h-[60vw] md:w-[30vw] md:h-[30vw] rounded-full blur-[80px] animate-cosmic-breathe transition-colors duration-1000 ease-in-out"
          style={{ backgroundColor: getNebulaColor() }}
        />
      </div>
    </div>
  );
};

export default Background;