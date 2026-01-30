
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { STORY_SEGMENTS } from '../constants';
import { SceneType, UserRecordings } from '../types';

interface VoiceStudioProps {
  onSave: (recordings: UserRecordings) => void;
  initialRecordings: UserRecordings;
  onClose: () => void;
}

const VoiceStudio: React.FC<VoiceStudioProps> = ({ onSave, initialRecordings, onClose }) => {
  const [recordings, setRecordings] = useState<UserRecordings>(initialRecordings);
  const [activeSegmentIndex, setActiveSegmentIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [previewPlaying, setPreviewPlaying] = useState(false);
  const [saving, setSaving] = useState(false);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const currentSourceRef = useRef<AudioBufferSourceNode | null>(null);

  const activeSegment = STORY_SEGMENTS[activeSegmentIndex];

  useEffect(() => {
    audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    return () => {
      audioContextRef.current?.close();
    };
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const arrayBuffer = await blob.arrayBuffer();
        const audioBuffer = await audioContextRef.current!.decodeAudioData(arrayBuffer);
        
        setRecordings(prev => ({
          ...prev,
          [activeSegment.id]: audioBuffer
        }));
        
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Failed to start recording:", err);
      alert("Please ensure microphone access is granted.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const playPreview = () => {
    const buffer = recordings[activeSegment.id];
    if (!buffer || !audioContextRef.current) return;

    if (currentSourceRef.current) {
      try { currentSourceRef.current.stop(); } catch (e) {}
    }

    const source = audioContextRef.current.createBufferSource();
    source.buffer = buffer;
    source.connect(audioContextRef.current.destination);
    source.onended = () => setPreviewPlaying(false);
    
    setPreviewPlaying(true);
    source.start();
    currentSourceRef.current = source;
  };

  const handleFinish = async () => {
    setSaving(true);
    onSave(recordings);
    setSaving(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] bg-slate-950/90 backdrop-blur-3xl flex items-center justify-center p-4 md:p-12"
    >
      <div className="bg-slate-900 border border-cyan-500/20 w-full max-w-6xl rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row h-full max-h-[90vh]">
        {/* Sidebar */}
        <div className="w-full md:w-80 bg-black/40 p-8 flex flex-col gap-6 border-r border-white/5">
          <div className="space-y-1">
            <h3 className="text-white text-xl font-mono-tech font-bold uppercase tracking-tighter">System_Config</h3>
            <p className="text-cyan-500 text-[9px] font-bold uppercase tracking-widest opacity-60">Admin Voice Calibration</p>
          </div>
          
          <div className="flex flex-col gap-2 flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {STORY_SEGMENTS.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setActiveSegmentIndex(idx)}
                className={`p-5 rounded-2xl text-left transition-all flex items-center justify-between border ${
                  activeSegmentIndex === idx 
                  ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/40 shadow-lg' 
                  : 'text-slate-500 border-transparent hover:bg-white/5'
                }`}
              >
                <div className="flex flex-col">
                  <span className="text-[8px] opacity-40 font-mono-tech font-bold uppercase">Segment_{idx + 1}</span>
                  <span className="font-mono-tech text-sm truncate w-32">{s.title}</span>
                </div>
                {recordings[s.id] && <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />}
              </button>
            ))}
          </div>

          <div className="space-y-3">
             <button onClick={handleFinish} disabled={saving} className="w-full py-5 bg-cyan-600 text-white font-mono-tech font-bold rounded-2xl hover:bg-cyan-500 transition-all uppercase tracking-widest text-[10px] shadow-xl">
              {saving ? "SAVING..." : "DEPLOY_PROFILE"}
            </button>
            <button onClick={onClose} className="w-full py-4 bg-slate-800 text-slate-400 font-mono-tech font-bold rounded-2xl hover:bg-slate-700 transition-all uppercase tracking-widest text-[10px]">
              Exit_Config
            </button>
          </div>
        </div>

        {/* Recording Core */}
        <div className="flex-1 p-8 md:p-20 flex flex-col justify-center items-center text-center space-y-12 bg-gradient-to-br from-slate-900 to-slate-950">
          <motion.div key={activeSegment.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-2xl space-y-8">
            <div className="inline-block px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[9px] font-bold uppercase tracking-[0.3em] rounded-full">
              {isRecording ? "Rec_Active" : "Script_Wait"}
            </div>
            <p className="text-4xl font-light text-white italic leading-snug tracking-tighter">
              "{activeSegment.text}"
            </p>
          </motion.div>

          <div className="flex items-center gap-12">
            {!isRecording ? (
              <button onClick={startRecording} className="w-32 h-32 rounded-full bg-red-600 flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_40px_rgba(220,38,38,0.3)] group relative">
                <div className="w-8 h-8 rounded-full bg-white group-hover:scale-90 transition-transform" />
                <div className="absolute inset-[-10px] rounded-full border border-red-600/20 animate-ping" />
              </button>
            ) : (
              <button onClick={stopRecording} className="w-32 h-32 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-transform shadow-2xl group">
                <div className="w-8 h-8 bg-red-600 rounded-sm group-hover:scale-90 transition-transform" />
              </button>
            )}

            {recordings[activeSegment.id] && !isRecording && (
              <button onClick={playPreview} className={`w-24 h-24 rounded-full border border-cyan-500/20 flex items-center justify-center hover:border-cyan-500 transition-all ${previewPlaying ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-cyan-500'}`}>
                {previewPlaying ? <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg> : <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>}
              </button>
            )}
          </div>

          <div className="font-mono-tech space-y-1">
             <p className="text-slate-400 text-sm uppercase tracking-widest">{isRecording ? "Streaming_Buffer..." : recordings[activeSegment.id] ? "Recording_Saved" : "Press_Record_To_Start"}</p>
             <p className="text-slate-600 text-[8px] uppercase tracking-[0.4em]">Only admin can perform this calibration</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default VoiceStudio;
