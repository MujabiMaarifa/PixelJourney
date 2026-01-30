
import React from 'react';
import { motion } from 'framer-motion';

const SceneForest: React.FC = () => {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-green-950 to-emerald-900 overflow-hidden">
      {/* Background Particles (Fireflies) */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={`firefly-${i}`}
          className="absolute w-1 h-1 bg-yellow-200 rounded-full blur-[2px] z-10"
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: Math.random() * window.innerHeight,
            opacity: 0 
          }}
          animate={{
            y: [null, Math.random() * -100 + 'px'],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            delay: Math.random() * 5
          }}
        />
      ))}

      {/* Rustling/Falling Leaves */}
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={`leaf-${i}`}
          className="absolute w-6 h-8 bg-emerald-500/40 rounded-full z-20 cursor-pointer touch-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: `-40px`,
            filter: 'blur(1px)',
            borderRadius: '100% 0 100% 0', // Leaf shape
          }}
          initial={{ rotate: 0 }}
          animate={{
            y: [null, window.innerHeight + 100],
            x: [0, Math.sin(i) * 120, Math.sin(i) * -120, 0],
            rotate: [0, 360 * (i % 2 === 0 ? 1 : -1)],
          }}
          whileHover={{ 
            scale: 1.4, 
            rotate: [0, 25, -25, 25, -25, 0],
            backgroundColor: 'rgba(110, 231, 183, 0.6)',
            transition: { duration: 0.3, repeat: Infinity }
          }}
          whileTap={{ scale: 1.6 }}
          transition={{
            y: { duration: 12 + Math.random() * 18, repeat: Infinity, ease: "linear", delay: Math.random() * 10 },
            x: { duration: 6 + Math.random() * 6, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 5 + Math.random() * 7, repeat: Infinity, ease: "linear" }
          }}
        >
          {/* Leaf Vein Detail */}
          <div className="w-full h-[1px] bg-emerald-200/20 absolute top-1/2 left-0 rotate-45" />
        </motion.div>
      ))}

      {/* Swaying Trees (Abstract) */}
      <div className="absolute bottom-0 w-full flex justify-around items-end">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`tree-${i}`}
            className="w-48 h-[75vh] bg-green-950/40 rounded-t-full origin-bottom"
            style={{ filter: 'blur(35px)' }}
            animate={{
              rotate: [-1.5, 1.5, -1.5],
              scaleY: [1, 1.03, 1],
              x: [0, 15, 0]
            }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <motion.div 
        className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <div className="text-center">
          <motion.h2 
            className="text-emerald-200 text-6xl font-cinzel mb-4 drop-shadow-lg"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            The Whisper
          </motion.h2>
          <p className="text-emerald-400 text-xl tracking-widest uppercase font-light">Ancient Woods</p>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.4, 0] }}
            transition={{ duration: 4, repeat: Infinity, delay: 2 }}
            className="text-emerald-500/60 text-xs mt-8 tracking-widest uppercase font-bold"
          >
            Touch the leaves to wake the forest
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
};

export default SceneForest;
