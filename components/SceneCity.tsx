
import React from 'react';
import { motion } from 'framer-motion';

const SceneCity: React.FC = () => {
  return (
    <div className="absolute inset-0 bg-slate-950 overflow-hidden">
      {/* Distant City Lights / Bokeh */}
      {[...Array(15)].map((_, i) => (
        <div 
          key={`bokeh-${i}`}
          className="absolute w-32 h-32 rounded-full bg-cyan-900/10 blur-[60px]"
          style={{
            top: `${Math.random() * 80}%`,
            left: `${Math.random() * 100}%`,
          }}
        />
      ))}

      {/* Cityscape Silhouette */}
      <div className="absolute bottom-0 w-full h-1/2 flex items-end opacity-40">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={`building-${i}`}
            className="flex-1 bg-slate-900 border-t border-slate-800 mx-[2px]"
            style={{ height: `${30 + Math.random() * 60}%` }}
            initial={{ y: 200 }}
            animate={{ y: 0 }}
            transition={{ delay: i * 0.1, duration: 1 }}
          >
            <div className="grid grid-cols-2 gap-1 p-2 opacity-10">
              {[...Array(8)].map((_, j) => (
                <div key={j} className="h-2 bg-yellow-200" />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Wind-blown Dust Motes */}
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={`dust-${i}`}
          className="absolute w-[2px] h-[2px] bg-cyan-200/50 rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, 200, 400],
            y: [0, -50, 0, 50, 0],
            opacity: [0, 0.6, 0]
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear"
          }}
        />
      ))}

      {/* Light Streaks (Traffic/Fast Wind) */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`streak-${i}`}
          className="absolute h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent"
          style={{ 
            top: `${20 + Math.random() * 70}%`,
            width: '300px',
            left: '-300px'
          }}
          animate={{
            x: window.innerWidth + 600
          }}
          transition={{
            duration: 1.5 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 8,
            ease: "circOut"
          }}
        />
      ))}

      <motion.div 
        className="absolute inset-0 flex items-center justify-center z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <div className="text-center">
          <motion.h2 
            className="text-cyan-100 text-6xl font-cinzel mb-4 drop-shadow-2xl"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 8, repeat: Infinity }}
          >
            The Pulse
          </motion.h2>
          <p className="text-cyan-400 text-xl tracking-widest uppercase font-light">Concrete Canyons</p>
        </div>
      </motion.div>
    </div>
  );
};

export default SceneCity;
