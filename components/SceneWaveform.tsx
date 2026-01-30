
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface SceneWaveformProps {
  duration: number;
}

const SceneWaveform: React.FC<SceneWaveformProps> = ({ duration }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let offset = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 2;
      ctx.beginPath();

      const centerY = canvas.height / 2;
      for (let x = 0; x < canvas.width; x++) {
        const angle = (x / canvas.width) * Math.PI * 4 + offset;
        // Modulate amplitude slightly based on a fake concept of "duration energy"
        const y = centerY + Math.sin(angle) * 100 * Math.sin(offset * 0.3);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Add "GL_LINE_STRIP" vertices
      ctx.fillStyle = '#06b6d4';
      for (let x = 0; x < canvas.width; x += 40) {
        const angle = (x / canvas.width) * Math.PI * 4 + offset;
        const y = centerY + Math.sin(angle) * 100 * Math.sin(offset * 0.3);
        ctx.fillRect(x - 2, y - 2, 4, 4);
      }

      offset += 0.05;
      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center overflow-hidden">
      <div className="relative w-full max-w-5xl h-96 border-y border-cyan-500/20 bg-cyan-950/5 shadow-[0_0_50px_rgba(34,211,238,0.1)]">
        <canvas 
          ref={canvasRef} 
          width={1000} 
          height={400} 
          className="w-full h-full opacity-80"
        />
        
        {/* Overlay Labels */}
        <div className="absolute top-4 left-4 font-mono-tech text-[10px] text-cyan-500 space-y-1">
          <div>OSCILLOSCOPE_CHANNEL_A</div>
          <div>FUNC: SIN(x * offset)</div>
          <div>BUFFER_LEN: {duration.toFixed(2)}s</div>
          <div className="flex gap-1">
             {[...Array(5)].map((_, i) => (
               <motion.div 
                 key={i}
                 className="w-1 bg-cyan-500"
                 animate={{ height: [4, 12, 4] }}
                 transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
               />
             ))}
          </div>
        </div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-12 text-center"
      >
        <h2 className="text-4xl font-mono-tech font-bold text-white tracking-tighter">SIGNAL VISUALIZATION</h2>
        <p className="text-cyan-500 font-mono-tech text-sm uppercase tracking-[0.4em] mt-2">Real-time Primitive Rendering // FINAL_STAGE</p>
      </motion.div>
    </div>
  );
};

export default SceneWaveform;
