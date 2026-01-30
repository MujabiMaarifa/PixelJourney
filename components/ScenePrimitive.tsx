
import React from 'react';
import { motion } from 'framer-motion';
import { SceneType } from '../types';

interface ScenePrimitiveProps {
  type: SceneType;
  duration: number;
}

const ScenePrimitive: React.FC<ScenePrimitiveProps> = ({ type, duration }) => {
  const points = [
    { x: 20, y: 30 },
    { x: 80, y: 30 },
    { x: 80, y: 70 },
    { x: 20, y: 70 },
    { x: 50, y: 50 },
  ];

  const getPath = () => {
    switch (type) {
      case SceneType.LINES:
        return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y} M ${points[2].x} ${points[2].y} L ${points[3].x} ${points[3].y}`;
      case SceneType.STRIP:
        return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y} L ${points[2].x} ${points[2].y} L ${points[3].x} ${points[3].y}`;
      case SceneType.LOOP:
        return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y} L ${points[2].x} ${points[2].y} L ${points[3].x} ${points[3].y} Z`;
      case SceneType.POLYGON:
        return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y} L ${points[2].x} ${points[2].y} L ${points[3].x} ${points[3].y} Z`;
      default:
        return "";
    }
  };

  return (
    <div className="absolute inset-0 bg-slate-950 grid-bg flex items-center justify-center">
      <div className="relative w-[600px] h-[600px] border border-cyan-500/10">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Main Geometry */}
          <motion.path
            d={getPath()}
            fill={type === SceneType.POLYGON ? "rgba(6, 182, 212, 0.2)" : "none"}
            stroke="#22d3ee"
            strokeWidth="0.5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: duration, ease: "easeInOut" }}
          />
          
          {/* Vertices */}
          {points.slice(0, type === SceneType.LINES ? 4 : 5).map((p, i) => (
            <motion.g key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: (i * (duration / 10)) }}>
              <circle cx={p.x} cy={p.y} r="1.5" fill="#06b6d4" className="filter drop-shadow-[0_0_5px_#22d3ee]" />
              <text x={p.x + 2} y={p.y - 2} fill="#06b6d4" fontSize="2" className="font-mono-tech opacity-50">V{i}</text>
            </motion.g>
          ))}
        </svg>

        {/* Technical Label Overlay */}
        <div className="absolute top-4 right-4 text-right font-mono-tech text-[10px] text-cyan-500/60 uppercase tracking-widest">
          <div className="text-white font-bold">{type}</div>
          <div>Mode: Primitive_Assembly</div>
          <div>Vertex_Count: {points.length}</div>
          <div>Fill_State: {type === SceneType.POLYGON ? 'TRUE' : 'FALSE'}</div>
        </div>
        
        {/* Animated Scanning Line */}
        <motion.div 
          className="absolute left-0 w-full h-px bg-cyan-500/20 z-10"
          animate={{ top: ['0%', '100%', '0%'] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />

        {/* Decorative Grid Numbers */}
        <div className="absolute -left-8 top-0 h-full flex flex-col justify-between font-mono-tech text-[8px] text-slate-700">
          <span>000</span><span>128</span><span>256</span><span>384</span><span>512</span>
        </div>
      </div>
    </div>
  );
};

export default ScenePrimitive;
