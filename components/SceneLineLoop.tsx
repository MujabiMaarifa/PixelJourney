
import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SceneLineLoopProps {
  duration: number;
  currentTime: number;
}

const SceneLineLoop: React.FC<SceneLineLoopProps> = ({ duration, currentTime }) => {
  // Define a set of vertices that form a recognizable but complex shape
  const points = [
    { x: 30, y: 25, label: "V0" },
    { x: 70, y: 20, label: "V1" },
    { x: 85, y: 55, label: "V2" },
    { x: 50, y: 85, label: "V3" },
    { x: 15, y: 60, label: "V4" },
  ];

  // Timing constants
  const segmentDrawingTime = duration * 0.6; // 60% for segments
  const loopClosingTime = duration * 0.2;     // 20% for closing the loop
  const totalAnimationTime = segmentDrawingTime + loopClosingTime;

  // Calculate progress for the main polyline
  const drawingProgress = Math.min(1, currentTime / segmentDrawingTime);
  
  // Calculate progress for the closing segment (V4 -> V0)
  const loopProgress = Math.max(0, Math.min(1, (currentTime - segmentDrawingTime) / loopClosingTime));

  const particles = useMemo(() => 
    [...Array(30)].map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      speed: Math.random() * 8 + 4,
    })), []);

  return (
    <div className="absolute inset-0 bg-slate-950 grid-bg flex items-center justify-center overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute bg-cyan-500 rounded-full"
            style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
            animate={{ y: [0, -1000], opacity: [0, 0.5, 0] }}
            transition={{ duration: p.speed, repeat: Infinity, ease: "linear" }}
          />
        ))}
      </div>

      <div className="relative w-[700px] h-[700px] flex items-center justify-center">
        {/* Technical HUD Overlay inside the scene */}
        <div className="absolute top-0 left-0 w-full flex justify-between px-10 pt-10 font-mono-tech text-[10px] text-cyan-500/40 uppercase tracking-[0.3em]">
          <div className="flex flex-col gap-1">
            <span className="text-white font-bold opacity-100">Primitive: GL_LINE_LOOP</span>
            <span>Raster_Pipeline: active</span>
            <span>Vertex_Buffer: 0x44F2</span>
          </div>
          <div className="text-right flex flex-col gap-1">
            <span>Status: {loopProgress >= 1 ? "Loop_Closed" : drawingProgress >= 1 ? "Connecting_Origin" : "Assembling_Segments"}</span>
            <div className="flex gap-1 justify-end">
              {[...Array(5)].map((_, i) => (
                <div key={i} className={`w-1 h-1 rounded-full ${currentTime / duration > i * 0.2 ? 'bg-cyan-400' : 'bg-slate-800'}`} />
              ))}
            </div>
          </div>
        </div>

        <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
          {/* Main Polyline (Cyan) */}
          <motion.path
            d={`M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y} L ${points[2].x} ${points[2].y} L ${points[3].x} ${points[3].y} L ${points[4].x} ${points[4].y}`}
            fill="none"
            stroke="#22d3ee"
            strokeWidth="0.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: drawingProgress }}
            transition={{ ease: "linear", duration: 0.1 }}
          />

          {/* Closing Line (Pink/Magenta to highlight the "Loop" part) */}
          <motion.line
            x1={points[4].x} y1={points[4].y}
            x2={points[0].x} y2={points[0].y}
            stroke="#f472b6"
            strokeWidth="0.8"
            strokeDasharray="1 1"
            initial={{ pathLength: 0 }}
            animate={{ 
              pathLength: loopProgress,
              strokeWidth: loopProgress >= 1 ? 1.2 : 0.8,
              opacity: loopProgress > 0 ? 1 : 0
            }}
            transition={{ ease: "linear", duration: 0.1 }}
          />

          {/* Glowing Closing Effect */}
          {loopProgress > 0 && (
            <motion.line
              x1={points[4].x} y1={points[4].y}
              x2={points[0].x} y2={points[0].y}
              stroke="#f472b6"
              strokeWidth="4"
              className="blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: loopProgress * 0.3 }}
            />
          )}

          {/* Vertices and Labels */}
          {points.map((p, i) => {
            const appearTime = (i / points.length) * segmentDrawingTime;
            const isVisible = currentTime >= appearTime;
            
            return (
              <motion.g key={i} animate={{ scale: isVisible ? 1 : 0, opacity: isVisible ? 1 : 0 }}>
                {/* Vertex Point */}
                <circle cx={p.x} cy={p.y} r="1.2" fill="#06b6d4" />
                
                {/* Vertex ID Label */}
                <text 
                  x={p.x + 3} 
                  y={p.y - 3} 
                  fill="#22d3ee" 
                  fontSize="2.5" 
                  className="font-mono-tech font-bold opacity-60"
                >
                  {p.label}
                </text>

                {/* Pulsing Aura for active vertices */}
                <motion.circle 
                  cx={p.x} cy={p.y} r="1.2" 
                  fill="none" 
                  stroke="#22d3ee" 
                  strokeWidth="0.2"
                  animate={{ scale: [1, 5], opacity: [0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }} 
                />
              </motion.g>
            );
          })}
        </svg>

        {/* Central Concept Highlight Text */}
        <AnimatePresence>
          {loopProgress > 0 && loopProgress < 1 && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute pointer-events-none"
            >
              <div className="bg-pink-500/10 border border-pink-500/40 backdrop-blur-md px-4 py-2 rounded-xl">
                <span className="text-pink-400 font-mono-tech text-[10px] uppercase tracking-widest font-bold">
                  Auto_Connect: First_to_Last
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Closing status line at bottom */}
        <div className="absolute bottom-10 w-full flex justify-center gap-12 font-mono-tech text-[9px] text-slate-600 uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${drawingProgress >= 1 ? 'bg-cyan-500 shadow-[0_0_8px_#22d3ee]' : 'bg-slate-800'}`} />
            Path_Complete
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${loopProgress >= 1 ? 'bg-pink-500 shadow-[0_0_8px_#f472b6]' : 'bg-slate-800'}`} />
            Closed_Topology
          </div>
        </div>
      </div>
    </div>
  );
};

export default SceneLineLoop;
