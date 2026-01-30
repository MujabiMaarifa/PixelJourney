
import React from 'react';
import { motion } from 'framer-motion';

const CODE_SNIPPETS = [
  "void render() {",
  "  glBegin(GL_TRIANGLES);",
  "  glVertex3f(0.0f, 1.0f, 0.0f);",
  "  glVertex3f(-1.0f, -1.0f, 0.0f);",
  "  glVertex3f(1.0f, -1.0f, 0.0f);",
  "  glEnd();",
  "}",
  "glMatrixMode(GL_PROJECTION);",
  "glLoadIdentity();",
  "gluPerspective(45.0f, ratio, 0.1f, 100.0f);",
  "void BresenhamLine(int x0, int y0, int x1, int y1) {",
  "  int dx = abs(x1-x0), sx = x0<x1 ? 1 : -1;",
  "  int dy = abs(y1-y0), sy = y0<y1 ? 1 : -1;",
  "  int err = (dx>dy ? dx : -dy)/2, e2;",
  "  for(;;){",
  "    setPixel(x0,y0);",
  "    if (x0==x1 && y0==y1) break;",
  "    e2 = err;",
  "    if (e2 >-dx) { err -= dy; x0 += sx; }",
  "    if (e2 < dy) { err += dx; y0 += sy; }",
  "  }",
  "}",
  "glEnable(GL_DEPTH_TEST);",
  "glShadeModel(GL_SMOOTH);",
  "glClearColor(0.0f, 0.0f, 0.0f, 0.5f);",
  "glutInitDisplayMode(GLUT_DOUBLE | GLUT_RGB);",
];

const SceneIntro: React.FC = () => {
  return (
    <div className="absolute inset-0 bg-slate-950 overflow-hidden perspective-1000">
      {/* 3D Deep Grid */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div 
          className="w-[200%] h-[200%] origin-center"
          style={{ 
            rotateX: '75deg',
            backgroundImage: `
              linear-gradient(to right, rgba(34,211,238,0.1) 1px, transparent 1px), 
              linear-gradient(to bottom, rgba(34,211,238,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px'
          }}
          animate={{ backgroundPositionY: ['0px', '80px'] }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Scrolling Technical Code Fragments - Enhanced visibility and reduced speed */}
      <div className="absolute inset-0 flex flex-wrap content-start opacity-40 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, col) => (
          <motion.div 
            key={col}
            className="flex flex-col gap-4 font-mono-tech text-[10px] text-cyan-500 whitespace-nowrap p-4"
            initial={{ y: -1000 }}
            animate={{ y: 0 }}
            transition={{ 
              duration: 80 + (col * 15), // Significantly slower (was 30 + col * 5)
              repeat: Infinity, 
              ease: "linear",
              delay: -col * 20
            }}
          >
            {CODE_SNIPPETS.concat(CODE_SNIPPETS).map((line, i) => (
              <div key={i} className="opacity-60">{line}</div> // Increased to 0.6 visibility as requested
            ))}
          </motion.div>
        ))}
      </div>

      {/* Floating Light Particles */}
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={`part-${i}`}
          className="absolute w-1 h-1 bg-cyan-400/30 rounded-full blur-[1px]"
          initial={{ 
            x: Math.random() * 100 + '%', 
            y: Math.random() * 100 + '%',
            opacity: 0,
            scale: Math.random() * 1.5
          }}
          animate={{ 
            y: [null, '-20vh'],
            opacity: [0, 0.6, 0]
          }}
          transition={{ 
            duration: 10 + Math.random() * 15, 
            repeat: Infinity, 
            ease: "linear",
            delay: Math.random() * 10
          }}
        />
      ))}

      {/* Centered Decorative Geometry */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div 
          className="w-[600px] h-[600px] border border-cyan-500/5 rounded-full"
          animate={{ rotate: 360, scale: [1, 1.05, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute w-[400px] h-[400px] border border-cyan-500/10 rounded-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Technical Data Bits */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`data-${i}`}
          className="absolute font-mono-tech text-[8px] text-cyan-400/20 uppercase tracking-widest"
          style={{ top: `${20 + i * 15}%`, left: i % 2 === 0 ? '5%' : '85%' }}
          animate={{ opacity: [0.1, 0.4, 0.1] }}
          transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
        >
          {`SYS_LINK_${i}: STABLE\nLATENCY: ${Math.floor(Math.random() * 20)}ms\nSTREAM: 0x${Math.random().toString(16).slice(2,6)}`}
        </motion.div>
      ))}

      {/* Radial Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(2,6,23,0.8)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950" />
    </div>
  );
};

export default SceneIntro;
