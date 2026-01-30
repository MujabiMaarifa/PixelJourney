
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface AdminLoginProps {
  onLogin: (success: boolean) => void;
  onClose: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin, onClose }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Default system password for prototype
    if (password === 'maarifa') {
      onLogin(true);
    } else {
      setError(true);
      setTimeout(() => setError(false), 1000);
      setPassword('');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-6"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="w-full max-w-md bg-slate-900 border border-cyan-500/30 p-10 rounded-3xl shadow-[0_0_100px_rgba(6,182,212,0.1)] relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500/20" />
        
        <div className="mb-8 space-y-2">
          <div className="flex items-center gap-2 text-cyan-500 font-mono-tech text-[10px] uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
            Secure Terminal Access
          </div>
          <h2 className="text-3xl font-mono-tech font-bold text-white tracking-tighter">ADMIN_AUTH</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-slate-500 font-mono-tech text-[10px] uppercase tracking-widest">Enter Access Code</label>
            <input 
              autoFocus
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full bg-slate-950 border ${error ? 'border-red-500' : 'border-slate-800'} p-4 rounded-xl text-cyan-400 font-mono-tech focus:outline-none focus:border-cyan-500 transition-all`}
              placeholder="••••••••"
            />
            {error && <p className="text-red-500 font-mono-tech text-[10px] uppercase">Access Denied: Invalid Hash</p>}
          </div>

          <div className="flex gap-4 pt-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 py-4 border border-slate-800 text-slate-500 font-mono-tech text-xs uppercase hover:bg-slate-800 transition-all rounded-xl"
            >
              Abort
            </button>
            <button 
              type="submit"
              className="flex-1 py-4 bg-cyan-600 text-white font-mono-tech text-xs uppercase hover:bg-cyan-500 transition-all rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.3)]"
            >
              Verify
            </button>
          </div>
        </form>

        <div className="mt-8 pt-8 border-t border-slate-800/50 flex justify-between items-center opacity-30 grayscale">
            <div className="text-[8px] font-mono-tech text-slate-500 uppercase">Ver: CCS-9.2</div>
            <div className="text-[8px] font-mono-tech text-slate-500 uppercase">ID: 0x882A_FF</div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AdminLogin;
