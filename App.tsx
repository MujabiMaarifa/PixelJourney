
import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { SceneType, AudioState, UserRecordings, VoiceProfile } from './types';
import { STORY_SEGMENTS } from './constants';
import { stopAmbient, playAmbient } from './services/ambientAudioService';
import { getAllProfilesFromDB, saveProfileToDB, deleteProfileFromDB } from './services/databaseService';
import { playSuccessBeep, playPulseSound } from './services/sfxService';
import SceneIntro from './components/SceneIntro';
import ScenePoints from './components/ScenePoints';
import SceneRasterGrid from './components/SceneRasterGrid';
import SceneWaveform from './components/SceneWaveform';
import ScenePrimitive from './components/ScenePrimitive';
import SceneLineLoop from './components/SceneLineLoop';
import ScenePolygon from './components/ScenePolygon';
import SceneCircle from './components/SceneCircle';
import SceneSummary from './components/SceneSummary';
import VoiceStudio from './components/VoiceStudio';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';

const App: React.FC = () => {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(-1);
  const [isInitializing, setIsInitializing] = useState(true);
  const [audioState, setAudioState] = useState<AudioState>({
    loading: false,
    playing: false,
    error: null
  });
  const [storyStarted, setStoryStarted] = useState(false);
  const [playbackTime, setPlaybackTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isAbsorptionMode, setIsAbsorptionMode] = useState(false);
  
  // Administrative state
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [systemProfiles, setSystemProfiles] = useState<VoiceProfile[]>([]);
  const [activeProfileId, setActiveProfileId] = useState<string | null>(null);
  const [isStudioOpen, setIsStudioOpen] = useState(false);
  const [isAdminDashOpen, setIsAdminDashOpen] = useState(false);

  const audioContextRef = useRef<AudioContext | null>(null);
  const currentSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const playbackTimerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const [currentAudioDuration, setCurrentAudioDuration] = useState(8); 

  const initAudio = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({
        sampleRate: 24000
      });
    } else if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }
    return audioContextRef.current;
  }, []);

  const refreshProfiles = useCallback(async () => {
    const ctx = initAudio();
    const profiles = await getAllProfilesFromDB(ctx);
    setSystemProfiles(profiles);
    if (profiles.length > 0 && !activeProfileId) {
       const latest = profiles.sort((a,b) => b.timestamp - a.timestamp)[0];
       setActiveProfileId(latest.id);
    }
  }, [initAudio, activeProfileId]);

  useEffect(() => {
    refreshProfiles().finally(() => {
      setTimeout(() => setIsInitializing(false), 800);
    });
  }, [refreshProfiles]);

  const handleSaveProfile = useCallback(async (recordings: UserRecordings) => {
    const newProfile: VoiceProfile = {
      id: Date.now().toString(),
      name: `CALIBRATION_${new Date().toLocaleTimeString()}`,
      recordings,
      timestamp: Date.now()
    };
    await saveProfileToDB(newProfile);
    await refreshProfiles();
    setActiveProfileId(newProfile.id);
    setIsStudioOpen(false);
    playSuccessBeep();
  }, [refreshProfiles]);

  const handleDeleteProfile = useCallback(async (id: string) => {
    await deleteProfileFromDB(id);
    if (activeProfileId === id) setActiveProfileId(null);
    await refreshProfiles();
  }, [activeProfileId, refreshProfiles]);

  const currentRecordings = useMemo(() => {
    const profile = systemProfiles.find(p => p.id === activeProfileId);
    return profile ? profile.recordings : {};
  }, [systemProfiles, activeProfileId]);

  const stopAudio = useCallback(() => {
    if (currentSourceRef.current) {
      try {
        currentSourceRef.current.onended = null;
        currentSourceRef.current.stop();
      } catch (e) {}
      currentSourceRef.current = null;
    }
    if (playbackTimerRef.current) {
      clearInterval(playbackTimerRef.current);
      playbackTimerRef.current = null;
    }
  }, []);

  const handleSegmentComplete = useCallback((index: number) => {
    stopAudio();
    setAudioState(prev => ({ ...prev, playing: false }));
    setIsAbsorptionMode(true);
    
    setTimeout(() => {
      setCurrentSceneIndex(prev => {
        if (prev === index) {
          setIsAbsorptionMode(false);
          return index < STORY_SEGMENTS.length - 1 ? index + 1 : 99;
        }
        return prev;
      });
    }, 5000);
  }, [stopAudio]);

  const playAudioAtOffset = useCallback((index: number, offset: number) => {
    const ctx = initAudio();
    const buffer = currentRecordings[STORY_SEGMENTS[index].id];
    stopAudio();
    setIsAbsorptionMode(false);

    if (buffer) {
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.onended = () => { if (currentSourceRef.current === source && !isPaused) handleSegmentComplete(index); };
      startTimeRef.current = ctx.currentTime - offset;
      source.start(0, offset);
      currentSourceRef.current = source;
      setAudioState({ loading: false, playing: true, error: null });
      setIsPaused(false);
      playbackTimerRef.current = window.setInterval(() => {
        const elapsed = ctx.currentTime - startTimeRef.current;
        if (elapsed >= buffer.duration) {
          setPlaybackTime(buffer.duration);
          clearInterval(playbackTimerRef.current!);
        } else setPlaybackTime(elapsed);
      }, 30);
    } else {
      startTimeRef.current = ctx.currentTime - offset;
      setAudioState({ loading: false, playing: true, error: null });
      setIsPaused(false);
      playbackTimerRef.current = window.setInterval(() => {
        const elapsed = ctx.currentTime - startTimeRef.current;
        if (elapsed >= 8) {
          setPlaybackTime(8);
          clearInterval(playbackTimerRef.current!);
          handleSegmentComplete(index);
        } else setPlaybackTime(elapsed);
      }, 30);
    }
  }, [initAudio, currentRecordings, stopAudio, handleSegmentComplete, isPaused]);

  const seekTo = (newTime: number) => {
    const clampedTime = Math.max(0, Math.min(newTime, currentAudioDuration));
    setPlaybackTime(clampedTime);
    if (audioState.playing && !isPaused) playAudioAtOffset(currentSceneIndex, clampedTime);
  };

  const togglePause = () => {
    if (isPaused) playAudioAtOffset(currentSceneIndex, playbackTime);
    else {
      stopAudio();
      setIsPaused(true);
      setAudioState(prev => ({ ...prev, playing: false }));
    }
  };

  useEffect(() => {
    if (currentSceneIndex >= 0 && currentSceneIndex < STORY_SEGMENTS.length && storyStarted) {
      const sceneType = STORY_SEGMENTS[currentSceneIndex].id;
      const ctx = initAudio();
      playAmbient(sceneType, ctx);
      
      const buffer = currentRecordings[sceneType];
      setCurrentAudioDuration(buffer ? buffer.duration : 8);
      setPlaybackTime(0);
      playAudioAtOffset(currentSceneIndex, 0);
    } else if (currentSceneIndex === -1) {
      stopAmbient(1.0);
    }
    
    if (currentSceneIndex === 99) {
      stopAmbient(2.0);
      playSuccessBeep();
      stopAudio();
    }
    return () => stopAudio();
  }, [currentSceneIndex, storyStarted, currentRecordings, playAudioAtOffset, stopAudio, initAudio]);

  const renderSceneContent = (id: SceneType) => {
    const commonProps = { duration: currentAudioDuration, currentTime: playbackTime };
    switch (id) {
      case SceneType.POINTS: return <ScenePoints {...commonProps} />;
      case SceneType.LOOP: return <SceneLineLoop {...commonProps} />;
      case SceneType.POLYGON: return <ScenePolygon {...commonProps} />;
      case SceneType.BRESENHAM_CIRCLE: return <SceneCircle {...commonProps} />;
      case SceneType.SUMMARY: return <SceneSummary />;
      case SceneType.LINES:
      case SceneType.STRIP: return <ScenePrimitive type={id} {...commonProps} />;
      case SceneType.DDA: return <SceneRasterGrid type="DDA" {...commonProps} />;
      case SceneType.BRESENHAM_LINE: return <SceneRasterGrid type="BRESENHAM" {...commonProps} />;
      case SceneType.WAVEFORM: return <SceneWaveform {...commonProps} />;
      default: return null;
    }
  };

  const transitionVariants: Variants = {
    initial: { opacity: 0, filter: 'blur(40px)', scale: 1.15, rotateY: 10 },
    animate: { opacity: 1, filter: 'blur(0px)', scale: 1, rotateY: 0, transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] } },
    exit: { opacity: 0, filter: 'blur(40px)', scale: 0.85, rotateY: -10, transition: { duration: 1, ease: "easeInOut" } }
  };

  const hudVariants: Variants = {
    hidden: { opacity: 0, y: 50, filter: 'blur(10px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: "easeOut" } }
  };

  if (isInitializing) {
    return (
      <div className="w-full h-screen bg-slate-950 flex items-center justify-center font-mono-tech">
        <motion.div animate={{ opacity: [0.2, 0.6, 0.2], scale: [0.98, 1, 0.98] }} transition={{ duration: 1.5, repeat: Infinity }} className="text-cyan-500 text-xs uppercase tracking-[1em]">
          Verifying_Terminal_Integrity...
        </motion.div>
      </div>
    );
  }

  const isJourneyReady = !!activeProfileId;

  return (
    <div className="relative w-full h-screen bg-slate-950 overflow-hidden select-none perspective-1000">
      <AnimatePresence mode="wait">
        {currentSceneIndex === -1 ? (
          <motion.div key="intro" className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950" variants={transitionVariants} initial="initial" animate="animate" exit="exit">
            <SceneIntro />
            <div className="relative z-10 text-center space-y-16">
              <div className="space-y-4">
                 <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="text-cyan-500 font-mono-tech text-[10px] uppercase tracking-[1.5em]">
                    {isJourneyReady ? "System_Calibrated_Online" : "System_Calibration_Pending"}
                 </motion.div>
                 <motion.h1 
                  className="text-[12rem] font-mono-tech font-black text-white tracking-tighter leading-[0.8]"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 10, repeat: Infinity }}
                 >
                  PIXEL<br/><span className="text-cyan-400">JOURNEY</span>
                 </motion.h1>
              </div>

              <div className="flex flex-col items-center gap-6">
                <motion.button 
                  whileHover={isJourneyReady ? { scale: 1.05, boxShadow: '0 0 60px rgba(6,182,212,0.4)' } : {}}
                  whileTap={isJourneyReady ? { scale: 0.95 } : {}}
                  onClick={() => { if(isJourneyReady) { initAudio(); setStoryStarted(true); setCurrentSceneIndex(0); } }} 
                  disabled={!isJourneyReady}
                  className={`px-20 py-8 font-mono-tech rounded-full transition-all uppercase tracking-[0.4em] font-black ${
                    isJourneyReady 
                    ? "bg-cyan-600 text-white shadow-[0_0_40px_rgba(6,182,212,0.2)]" 
                    : "bg-slate-800 text-slate-500 cursor-not-allowed opacity-50 grayscale"
                  }`}
                >
                  {isJourneyReady ? "Initialize Journey" : "Narrative_Offline"}
                </motion.button>
                
                {!isJourneyReady && (
                   <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[10px] text-red-400 font-mono-tech uppercase tracking-widest animate-pulse">
                      Admin calibration required to activate render core
                   </motion.p>
                )}
              </div>
            </div>
            
            <div className="absolute bottom-16 left-16 right-16 flex justify-between items-end z-50">
               <div className="space-y-2">
                  <div className="text-[9px] font-mono-tech text-slate-600 uppercase tracking-widest">
                    Master_Deployment: {isJourneyReady ? systemProfiles.find(p => p.id === activeProfileId)?.name : 'N/A'}
                  </div>
                  <div className="text-[9px] font-mono-tech text-cyan-500/40 uppercase tracking-widest">Protocol: educational_rasterization_v1.0</div>
               </div>
               <div className="flex gap-8 items-center">
                 {!isAdmin ? (
                   <button onClick={() => setShowLogin(true)} className="opacity-20 hover:opacity-100 transition-opacity font-mono-tech text-[10px] text-slate-500 uppercase tracking-widest border-b border-transparent hover:border-slate-400 pb-1">Admin_Login</button>
                 ) : (
                   <button onClick={() => setIsAdminDashOpen(true)} className="px-10 py-4 bg-cyan-950/30 border border-cyan-500/20 text-cyan-400 font-mono-tech text-[10px] uppercase tracking-widest rounded-2xl hover:bg-cyan-500 hover:text-white transition-all shadow-xl">Admin_Control_Center</button>
                 )}
               </div>
            </div>
          </motion.div>
        ) : currentSceneIndex === 99 ? (
          <motion.div key="outro" className="flex flex-col items-center justify-center h-full bg-slate-950 absolute inset-0 z-50 font-mono-tech" variants={transitionVariants} initial="initial" animate="animate" exit="exit">
            <SceneIntro />
            <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-md" />
            <div className="relative z-10 text-center space-y-12">
              <h2 className="text-9xl font-black text-white tracking-tighter uppercase leading-none">RENDER<br/><span className="text-cyan-500">COMPLETE</span></h2>
              <button onClick={() => { setCurrentSceneIndex(-1); setStoryStarted(false); }} className="px-16 py-6 bg-slate-900 border border-slate-700 text-slate-300 rounded-full hover:bg-cyan-600 hover:text-white hover:border-cyan-500 transition-all uppercase tracking-widest font-bold">Restart_Simulation</button>
            </div>
          </motion.div>
        ) : (
          <motion.div key={STORY_SEGMENTS[currentSceneIndex]?.id} variants={transitionVariants} initial="initial" animate="animate" exit="exit" className="absolute inset-0">
            {renderSceneContent(STORY_SEGMENTS[currentSceneIndex]?.id)}
            
            <div className="absolute bottom-0 left-0 w-full p-16 z-40 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent">
              <div className="max-w-7xl mx-auto space-y-12">
                
                <AnimatePresence>
                  {!isAbsorptionMode && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }} 
                      animate={{ opacity: 1, y: 0 }} 
                      exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                      className="text-center min-h-[160px] flex items-center justify-center px-20"
                    >
                      <p className="text-5xl text-white font-light italic tracking-tight leading-tight max-w-5xl">
                        {STORY_SEGMENTS[currentSceneIndex]?.text.split(' ').map((word, i) => {
                          const words = STORY_SEGMENTS[currentSceneIndex].text.split(' ');
                          const totalWords = words.length;
                          const wordTime = (i / totalWords) * currentAudioDuration;
                          const isHighlighted = playbackTime >= wordTime;
                          return (
                            <motion.span 
                              key={i} 
                              animate={{ 
                                opacity: isHighlighted ? 1 : 0.15, 
                                color: isHighlighted ? '#22d3ee' : '#ffffff',
                                scale: isHighlighted ? 1.05 : 1,
                                filter: isHighlighted ? 'blur(0px)' : 'blur(2px)'
                              }} 
                              className="mr-3 inline-block transition-all duration-300 origin-center"
                            >
                              {word}
                            </motion.span>
                          );
                        })}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {!isAbsorptionMode && (
                    <motion.div 
                      variants={hudVariants}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      className="bg-slate-900/40 backdrop-blur-3xl border border-white/5 p-8 rounded-[3rem] flex flex-col gap-6 shadow-2xl relative overflow-hidden"
                    >
                      <div className="flex justify-between items-center text-[9px] font-mono-tech uppercase tracking-[0.4em]">
                        <div className="flex items-center gap-4">
                            <span className="text-slate-500">Primitive:</span>
                            <span className="text-cyan-400 font-bold">{STORY_SEGMENTS[currentSceneIndex]?.id}</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-slate-500">Mode:</span>
                            <span className="text-cyan-400">BITSTREAM_SYNC</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-10">
                        <button 
                          onClick={togglePause} 
                          className={`w-16 h-16 flex items-center justify-center rounded-full transition-all group ${isPaused ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-cyan-500 hover:bg-cyan-500/20'}`}
                        >
                          {isPaused ? <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg> : <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>}
                        </button>
                        
                        <div className="flex-1 relative group py-4">
                          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                            <motion.div 
                              className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 relative" 
                              style={{ width: `${(playbackTime / currentAudioDuration) * 100}%` }}
                            >
                              <div className="absolute top-0 right-0 h-full w-4 bg-white/20 blur-sm" />
                            </motion.div>
                          </div>
                          <input 
                            type="range" min="0" max={currentAudioDuration} step="0.01" 
                            value={playbackTime} 
                            onChange={(e) => seekTo(parseFloat(e.target.value))} 
                            className="absolute inset-0 w-full opacity-0 cursor-pointer z-10" 
                          />
                        </div>
                        
                        <div className="font-mono-tech text-xs text-cyan-500/80 w-32 tabular-nums text-right font-bold">
                          {playbackTime.toFixed(2)}s / {currentAudioDuration.toFixed(2)}s
                        </div>
                      </div>
                      
                      <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none">
                        <div className="text-[12rem] font-mono-tech font-black text-white italic tracking-tighter leading-none select-none">
                          {STORY_SEGMENTS[currentSceneIndex]?.title.split('_').join(' ')}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {isAbsorptionMode && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }} 
                      animate={{ opacity: 1, scale: 1 }} 
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex justify-center"
                    >
                      <div className="px-8 py-3 bg-cyan-500/10 backdrop-blur-2xl rounded-full border border-cyan-500/20 text-[10px] font-mono-tech text-cyan-400 uppercase tracking-[0.5em] animate-pulse">
                        Absorption_Viewing_Active // Core_Render_Sustained
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showLogin && (
          <AdminLogin 
            onLogin={(s) => { setIsAdmin(s); setShowLogin(false); if(s) setIsAdminDashOpen(true); }} 
            onClose={() => setShowLogin(false)} 
          />
        )}
        {isAdminDashOpen && (
          <AdminDashboard 
            profiles={systemProfiles} 
            activeId={activeProfileId} 
            onSelect={(id) => { setActiveProfileId(id); playPulseSound(); }} 
            onDelete={handleDeleteProfile} 
            onNew={() => { setIsStudioOpen(true); setIsAdminDashOpen(false); }} 
            onClose={() => setIsAdminDashOpen(false)} 
            onLogout={() => { setIsAdmin(false); setIsAdminDashOpen(false); }}
          />
        )}
        {isStudioOpen && (
          <VoiceStudio 
            onClose={() => { setIsStudioOpen(false); if(isAdmin) setIsAdminDashOpen(true); }} 
            initialRecordings={currentRecordings} 
            onSave={handleSaveProfile} 
          />
        )}
      </AnimatePresence>
      
      <div className="absolute inset-0 pointer-events-none border-[2rem] border-slate-950 z-[200]" />
    </div>
  );
};

export default App;
