
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { playPulseSound } from '../services/sfxService';

interface ScenePointsProps {
  duration: number;
  currentTime: number;
}

const ScenePoints: React.FC<ScenePointsProps> = ({ duration, currentTime }) => {
  const points = [...Array(12)].map((_, i) => ({
    x: (Math.sin(i * 1.5) * 35 + 50),
    y: (Math.cos(i * 1.5) * 35 + 50),
    id: i
  }));

  const lastPlayedIdx = useRef<number>(-1);

  useEffect(() => {
    points.forEach((_, i) => {
      const appearTime = (i / points.length) * (duration * 0.8);
      if (currentTime >= appearTime && lastPlayedIdx.current < i) {
        playPulseSound(600 + i * 50, 0.08, 'sine');
        lastPlayedIdx.current = i;
      }
    });
  }, [currentTime, duration, points]);

  return (
    <div className="absolute inset-0 bg-slate-950 grid-bg">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-[600px] h-[600px] border border-cyan-500/10">
          {points.map((p, i) => {
            const appearTime = (i / points.length) * (duration * 0.8);
            const isVisible = currentTime >= appearTime;
            const progress = isVisible ? Math.min(1, (currentTime - appearTime) / 0.5) : 0;

            return (
              <motion.div
                key={i}
                animate={{ 
                  scale: isVisible ? 1 : 0, 
                  opacity: isVisible ? 1 : 0,
                  boxShadow: isVisible ? `0 0 ${20 * progress}px #22d3ee` : "none"
                }}
                className="absolute w-4 h-4 bg-cyan-400"
                style={{ left: `${p.x}%`, top: `${p.y}%`, transform: 'translate(-50%, -50%)' }}
              >
                <div className="absolute -top-6 -left-2 text-[10px] font-mono-tech text-cyan-500/60 whitespace-nowrap">
                  P({Math.floor(p.x * 10)}, {Math.floor(p.y * 10)})
                </div>
              </motion.div>
            );
          })}
          
          <div className="absolute -bottom-10 left-0 text-cyan-500/20 text-[9px] font-mono-tech uppercase tracking-[0.5em]">
            Coordinate_System // Buffer_Active
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScenePoints;
