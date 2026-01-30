
import React from 'react';
import { motion } from 'framer-motion';
import { VoiceProfile } from '../types';

interface AdminDashboardProps {
  profiles: VoiceProfile[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onNew: () => void;
  onClose: () => void;
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  profiles, activeId, onSelect, onDelete, onNew, onClose, onLogout 
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[160] bg-slate-950/95 backdrop-blur-2xl flex items-center justify-center p-6"
    >
      <motion.div 
        initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }}
        className="bg-slate-900 border border-white/5 w-full max-w-4xl rounded-[3rem] overflow-hidden shadow-2xl flex flex-col h-[80vh]"
      >
        <div className="p-10 border-b border-white/5 flex justify-between items-center bg-black/20">
          <div>
            <h2 className="text-3xl font-mono-tech font-black text-white tracking-tighter">ADMIN_DASHBOARD</h2>
            <p className="text-cyan-500 text-[10px] font-bold uppercase tracking-[0.4em]">System_Profile_Manager</p>
          </div>
          <div className="flex gap-4">
            <button onClick={onLogout} className="px-6 py-3 bg-red-950/20 border border-red-500/30 text-red-500 text-[10px] font-mono-tech uppercase tracking-widest rounded-xl hover:bg-red-500 hover:text-white transition-all">De-Authorize</button>
            <button onClick={onClose} className="w-12 h-12 flex items-center justify-center bg-slate-800 text-white rounded-xl hover:bg-slate-700 transition-colors">✕</button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-10 space-y-8 custom-scrollbar">
          <div className="flex justify-between items-end">
             <h3 className="text-slate-400 text-xs font-mono-tech uppercase tracking-[0.3em]">Deployment_Library</h3>
             <div className="flex gap-4">
               <button onClick={onNew} className="px-8 py-4 bg-cyan-600 text-white text-[10px] font-mono-tech uppercase tracking-[0.2em] rounded-xl hover:bg-cyan-500 transition-all shadow-lg font-black">
                 Create_Manual_Calibration
               </button>
             </div>
          </div>

          <div className="grid gap-4">
            {profiles.length === 0 ? (
              <div className="py-20 text-center border-2 border-dashed border-white/5 rounded-3xl">
                <p className="text-slate-600 font-mono-tech text-sm uppercase tracking-widest italic">No_Profiles_Stored_In_Database</p>
              </div>
            ) : (
              profiles.sort((a,b) => b.timestamp - a.timestamp).map((p) => (
                <div key={p.id} className={`p-8 rounded-[2rem] border flex items-center justify-between transition-all ${p.id === activeId ? 'bg-cyan-500/10 border-cyan-500/40 shadow-xl' : 'bg-slate-800/50 border-white/5 hover:border-white/10'}`}>
                  <div className="flex items-center gap-8">
                    <div className={`w-4 h-4 rounded-full ${p.id === activeId ? 'bg-cyan-400 animate-pulse shadow-[0_0_15px_#22d3ee]' : 'bg-slate-700'}`} />
                    <div>
                      <div className="text-white font-mono-tech font-bold uppercase text-lg tracking-tight">{p.name}</div>
                      <div className="text-slate-500 text-[9px] font-mono-tech uppercase tracking-widest mt-1">Deployed: {new Date(p.timestamp).toLocaleString()}</div>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    {p.id !== activeId && (
                      <button onClick={() => onSelect(p.id)} className="px-6 py-3 bg-cyan-600/10 border border-cyan-600/30 text-cyan-400 text-[10px] font-mono-tech uppercase tracking-widest rounded-xl hover:bg-cyan-600 hover:text-white transition-all">Set_Active</button>
                    )}
                    <button onClick={() => onDelete(p.id)} className="px-6 py-3 bg-red-600/10 border border-red-600/30 text-red-500 text-[10px] font-mono-tech uppercase tracking-widest rounded-xl hover:bg-red-600 hover:text-white transition-all">Purge</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="p-8 bg-black/40 border-t border-white/5 text-center">
          <p className="text-[9px] font-mono-tech text-slate-600 uppercase tracking-[0.5em]">
            Authorized_Access_Only // Bitstream_Deployment_Module
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AdminDashboard;
