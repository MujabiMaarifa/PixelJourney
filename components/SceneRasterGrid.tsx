
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { playPulseSound } from '../services/sfxService';

interface SceneRasterGridProps {
  type: 'DDA' | 'BRESENHAM';
  duration: number;
  currentTime: number;
}

const SceneRasterGrid: React.FC<SceneRasterGridProps> = ({ type, duration, currentTime }) => {
  const gridSize = 16;
  const path = [
    { x: 2, y: 14 }, { x: 3, y: 13 }, { x: 4, y: 12 }, { x: 5, y: 11 },
    { x: 6, y: 10 }, { x: 7, y: 9 }, { x: 8, y: 8 }, { x: 9, y: 7 },
    { x: 10, y: 6 }, { x: 11, y: 5 }, { x: 12, y: 4 }, { x: 13, y: 3 }
  ];

  const lastPlayedIdx = useRef<number>(-1);

  useEffect(() => {
    path.forEach((_, i) => {
      const stepTime = (i * (duration / path.length));
      if (currentTime >= stepTime && lastPlayedIdx.current < i) {
        playPulseSound(200 + i * 20, 0.05, 'square');
        lastPlayedIdx.current = i;
      }
    });
  }, [currentTime, duration, path]);

  return (
    <div className="absolute inset-0 bg-slate-950 flex items-center justify-center">
      <div className="relative">
        <motion.div 
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: duration * 0.5 }}
          className="absolute inset-0 z-10 pointer-events-none"
        >
          <svg className="w-full h-full overflow-visible" viewBox={`0 0 ${gridSize} ${gridSize}`}>
            <line 
              x1="2.5" y1="14.5" x2="13.5" y2="3.5" 
              stroke={type === 'DDA' ? "#fbbf24" : "#10b981"} 
              strokeWidth="0.05" 
              strokeDasharray="0.1 0.1"
            />
          </svg>
        </motion.div>

        <div 
          className="grid gap-px bg-slate-800 border border-slate-700 p-px" 
          style={{ gridTemplateColumns: `repeat(${gridSize}, 30px)`, gridTemplateRows: `repeat(${gridSize}, 30px)` }}
        >
          {[...Array(gridSize * gridSize)].map((_, i) => {
            const x = i % gridSize;
            const y = Math.floor(i / gridSize);
            const pathIndex = path.findIndex(p => p.x === x && p.y === y);
            const isActive = pathIndex !== -1 && currentTime >= (pathIndex * (duration / path.length));
            
            return (
              <motion.div
                key={i}
                initial={{ backgroundColor: "rgba(30, 41, 59, 1)" }}
                animate={isActive ? { 
                  backgroundColor: type === 'DDA' ? "rgba(251, 191, 36, 0.4)" : "rgba(16, 185, 129, 0.4)",
                  boxShadow: type === 'DDA' ? "inset 0 0 10px rgba(251, 191, 36, 0.2)" : "inset 0 0 10px rgba(16, 185, 129, 0.2)"
                } : {}}
                className="w-full h-full relative"
              >
                {isActive && type === 'BRESENHAM' && (
                  <div className="absolute inset-0 flex items-center justify-center text-[8px] font-mono-tech text-emerald-400/40">
                    Pk={x-y}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 flex justify-between items-center font-mono-tech text-xs uppercase tracking-widest text-slate-500">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-slate-700" />
            ALGO: {type}
          </div>
          <div>STEP_INC: {(duration / path.length).toFixed(3)}s</div>
          <span>MODE: INTEGER_ONLY</span>
        </div>
      </div>
    </div>
  );
};

export default SceneRasterGrid;
