
import React from 'react';
import { motion } from 'framer-motion';

interface SceneCircleProps {
  duration: number;
}

const SceneCircle: React.FC<SceneCircleProps> = ({ duration }) => {
  const radius = 35;
  const centerX = 50;
  const centerY = 50;

  // 8 octants
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <div className="absolute inset-0 bg-slate-950 grid-bg flex items-center justify-center">
      <div className="relative w-[600px] h-[600px] border border-emerald-500/10">
        <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
          {/* Symmetry Axes */}
          <g className="opacity-20">
            <line x1="0" y1="50" x2="100" y2="50" stroke="#10b981" strokeWidth="0.1" />
            <line x1="50" y1="0" x2="50" y2="100" stroke="#10b981" strokeWidth="0.1" />
            <line x1="15" y1="15" x2="85" y2="85" stroke="#10b981" strokeWidth="0.1" />
            <line x1="15" y1="85" x2="85" y2="15" stroke="#10b981" strokeWidth="0.1" />
          </g>

          {/* Master Octant (calculated) */}
          <motion.path
            d={`M 85 50 A 35 35 0 0 1 74.7 74.7`}
            fill="none"
            stroke="#34d399"
            strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: duration * 0.3, ease: "easeOut" }}
          />

          {/* Mirrored Octants */}
          {angles.slice(1).map((angle, i) => (
            <motion.circle
              key={i}
              cx={centerX + radius * Math.cos((angle * Math.PI) / 180)}
              cy={centerY + radius * Math.sin((angle * Math.PI) / 180)}
              r="1.5"
              fill="#10b981"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: duration * 0.4 + i * (duration * 0.05) }}
              className="filter drop-shadow-[0_0_8px_#10b981]"
            />
          ))}

          {/* Full Ideal Circle */}
          <motion.circle
            cx="50" cy="50" r="35"
            fill="none"
            stroke="#10b981"
            strokeWidth="0.2"
            strokeDasharray="2 1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: duration * 0.8 }}
          />
        </svg>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: duration * 0.2 }}
            className="text-[10px] font-mono-tech text-emerald-500/60 uppercase"
          >
            Decision_Parameter<br/>
            Pk = 3 - 2r
          </motion.div>
        </div>

        <div className="absolute top-4 left-4 font-mono-tech text-[9px] text-emerald-500/50 uppercase">
          <div>algorithm: bresenham_circle</div>
          <div>symmetry: 8_way</div>
          <div>calc_mode: integer_arithmetic</div>
        </div>
      </div>
    </div>
  );
};

export default SceneCircle;
