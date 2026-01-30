
import React from 'react';
import { motion } from 'framer-motion';

const SceneOcean: React.FC = () => {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-sky-900 to-blue-950 overflow-hidden">
      {/* Wind Spray / Mist Particles */}
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={`spray-${i}`}
          className="absolute w-1 h-1 bg-white/20 rounded-full blur-[1px]"
          style={{ 
            top: `${60 + Math.random() * 30}%`,
            left: `${Math.random() * 100}%`
          }}
          animate={{
            x: [0, 150],
            y: [0, -30, -10],
            opacity: [0, 0.4, 0],
            scale: [1, 1.5, 0.5]
          }}
          transition={{
            duration: 2 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 4,
            ease: "easeOut"
          }}
        />
      ))}

      {/* Main Waves */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={`wave-${i}`}
          className="absolute bottom-[-10%] w-[250%] h-1/2 rounded-[45%] left-[-75%]"
          style={{
            background: `rgba(37, 99, 235, ${0.05 + i * 0.05})`,
            zIndex: 10 - i
          }}
          animate={{
            rotate: [0, 360],
            y: [20 * i, 40 * i, 20 * i]
          }}
          transition={{
            rotate: { duration: 20 + i * 10, repeat: Infinity, ease: "linear" },
            y: { duration: 5 + i, repeat: Infinity, ease: "easeInOut" }
          }}
        />
      ))}

      {/* Glistening Sunlight/Moonlight Ripples */}
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute w-3 h-[2px] bg-white/40 rounded-full blur-[1px]"
          style={{ 
            top: `${70 + Math.random() * 30}%`,
            left: `${Math.random() * 100}%`
          }}
          animate={{
            opacity: [0.1, 0.8, 0.1],
            scaleX: [0.5, 1.5, 0.5],
            x: [0, 5, 0]
          }}
          transition={{
            duration: 1 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 5
          }}
        />
      ))}

      <motion.div 
        className="absolute inset-0 flex items-center justify-center z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <div className="text-center">
          <motion.h2 
            className="text-blue-50 text-6xl font-cinzel mb-4 drop-shadow-2xl"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          >
            The Horizon
          </motion.h2>
          <p className="text-blue-300 text-xl tracking-widest uppercase font-light">Endless Blue</p>
        </div>
      </motion.div>
    </div>
  );
};

export default SceneOcean;
