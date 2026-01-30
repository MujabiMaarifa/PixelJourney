
import React from 'react';
import { motion } from 'framer-motion';

interface ScenePolygonProps {
  duration: number;
}

const ScenePolygon: React.FC<ScenePolygonProps> = ({ duration }) => {
  const points = [
    { x: 30, y: 30 },
    { x: 70, y: 20 },
    { x: 80, y: 60 },
    { x: 40, y: 80 },
    { x: 20, y: 55 },
  ];

  const drawingDuration = duration * 0.4;
  const fillDelay = duration * 0.4;
  const fillDuration = duration * 0.4;

  const pathData = `M ${points[0].x} ${points[0].y} ` + 
                   points.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ') + 
                   ' Z';

  return (
    <div className="absolute inset-0 bg-slate-950 grid-bg flex items-center justify-center overflow-hidden">
      <div className="relative w-[700px] h-[700px]">
        <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
          {/* Wireframe Outline */}
          <motion.path
            d={pathData}
            fill="none"
            stroke="#22d3ee"
            strokeWidth="0.4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: drawingDuration, ease: "easeInOut" }}
          />

          {/* Polygon Fill Animation */}
          <motion.path
            d={pathData}
            fill="rgba(34, 211, 238, 0.15)"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: fillDelay, duration: fillDuration, ease: "circOut" }}
          />

          {/* Triangulation Lines (Technical detail) */}
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.4 }} transition={{ delay: fillDelay + 0.5 }}>
            <line x1={points[0].x} y1={points[0].y} x2={points[2].x} y2={points[2].y} stroke="#22d3ee" strokeWidth="0.1" strokeDasharray="1 1" />
            <line x1={points[0].x} y1={points[0].y} x2={points[3].x} y2={points[3].y} stroke="#22d3ee" strokeWidth="0.1" strokeDasharray="1 1" />
          </motion.g>

          {/* Vertices */}
          {points.map((p, i) => (
            <motion.g 
              key={i} 
              initial={{ scale: 0 }} 
              animate={{ scale: 1 }} 
              transition={{ delay: (i * drawingDuration) / points.length }}
            >
              <circle cx={p.x} cy={p.y} r="1.2" fill="#06b6d4" />
            </motion.g>
          ))}
        </svg>

        <div className="absolute bottom-10 left-10 font-mono-tech text-cyan-500/60 uppercase text-[10px] space-y-1">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: fillDelay }}>
            Primitive: GL_POLYGON
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: fillDelay + 0.2 }}>
            Fill_Algorithm: Scanline_Conversion
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: fillDelay + 0.4 }}>
            Raster_Status: Solid_Fragment_Gen
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ScenePolygon;
