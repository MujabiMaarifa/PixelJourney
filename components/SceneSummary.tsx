
import React from 'react';
import { motion } from 'framer-motion';

const concepts = [
  { title: "Points", desc: "Fundamental (x,y) coordinates" },
  { title: "Lines", desc: "Vertex pairs for wireframes" },
  { title: "Line Loop", desc: "Closed polyline boundaries" },
  { title: "Polygons", desc: "Filled solid surface fragments" },
  { title: "Attributes", desc: "Width, color, and line types" },
  { title: "DDA", desc: "Float-based incremental raster" },
  { title: "Bresenham", desc: "Efficient integer-only logic" },
  { title: "8-Way Symmetry", desc: "Optimized circular math" }
];

const SceneSummary: React.FC = () => {
  return (
    <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center p-10 overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,#0e7490_0%,transparent_70%)]" />
      
      <div className="relative z-10 w-full max-w-6xl space-y-12">
        <div className="text-center space-y-2">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-cyan-500 font-mono-tech text-xs tracking-[1em] uppercase"
          >
            Terminal_Recap
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-6xl font-mono-tech font-black text-white tracking-tighter"
          >
            CORE_CONCEPTS
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {concepts.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05, borderColor: "rgba(34, 211, 238, 0.5)" }}
              className="p-6 bg-slate-900/50 border border-white/5 backdrop-blur-md rounded-2xl group transition-all"
            >
              <div className="text-[10px] font-mono-tech text-cyan-500/40 mb-2 uppercase">Module_0{i+1}</div>
              <div className="text-white font-mono-tech font-bold text-lg group-hover:text-cyan-400 transition-colors">{c.title}</div>
              <div className="text-slate-400 text-xs mt-2 font-light leading-relaxed">{c.desc}</div>
              
              <div className="mt-4 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                 {[...Array(3)].map((_, j) => (
                   <div key={j} className="w-1 h-1 rounded-full bg-cyan-500 animate-pulse" style={{ animationDelay: `${j * 0.2}s` }} />
                 ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-center"
        >
          <div className="inline-block px-8 py-3 bg-white/5 border border-white/10 rounded-full font-mono-tech text-[10px] text-slate-500 uppercase tracking-widest">
            Scanline Conversion // Frame_Buffer_Complete
          </div>
        </motion.div>
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute left-10 top-0 bottom-0 w-px bg-white/5" />
      <div className="absolute right-10 top-0 bottom-0 w-px bg-white/5" />
    </div>
  );
};

export default SceneSummary;
