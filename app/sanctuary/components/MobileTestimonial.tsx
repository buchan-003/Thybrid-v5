"use client";
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Activity } from "lucide-react";

export default function MobileFixedTestimonial() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [showControls, setShowControls] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // --- REFINED PLAYBACK LOGIC ---
  const togglePlay = async (e?: React.MouseEvent | React.TouchEvent) => {
    if (e) {
      e.preventDefault(); // Prevents "ghost clicks" on mobile
      e.stopPropagation();
    }
    
    if (!videoRef.current) return;

    try {
      if (videoRef.current.paused) {
        await videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    } catch (err) {
      // Recovery for mobile autoplay restrictions
      videoRef.current.muted = true;
      setIsMuted(true);
      await videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleBodyClick = (e: React.MouseEvent) => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile) {
      // On mobile, first click reveals controls if hidden
      setShowControls(!showControls);
    } else {
      togglePlay(e);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
    }
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <section className="relative bg-black py-16 md:py-32 overflow-hidden border-t border-zinc-900">
      <div className="max-w-[1400px] mx-auto px-6 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">
          
          <div 
            onClick={handleBodyClick}
            className="lg:col-span-8 relative group bg-black overflow-hidden select-none border border-white/10 rounded-lg shadow-2xl aspect-video cursor-pointer"
          >
            <video
              ref={videoRef}
              preload="auto"
              onWaiting={() => setIsLoading(true)}
              onPlaying={() => setIsLoading(false)}
              onCanPlay={() => setIsLoading(false)}
              onLoadedMetadata={() => setDuration(videoRef.current?.duration || 0)}
              onTimeUpdate={handleTimeUpdate}
              playsInline
              muted={isMuted}
              className={`w-full h-full object-cover transition-all duration-700 ${
                isPlaying ? 'grayscale-0 opacity-100' : 'grayscale opacity-40'
              }`}
            >
              <source src="/assets/1774038839900-publer-com-44170c2d218fae25.mp4" type="video/mp4" />
            </video>

            {/* Spinner Overlay */}
            <AnimatePresence>
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 z-10 pointer-events-none">
                  <Activity className="text-white animate-pulse" size={32} />
                </div>
              )}
            </AnimatePresence>

            {/* --- CONTROLS HUD --- */}
            <div className={`absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-transparent flex flex-col justify-end p-4 md:p-6 transition-opacity duration-300 z-20 ${showControls || !isPlaying ? "opacity-100" : "opacity-0"}`}>
              
              {/* CENTER PLAY BUTTON: High Z-index and explicit click handler */}
              {!isPlaying && !isLoading && (
                <div className="absolute inset-0 flex items-center justify-center z-30">
                  <motion.button 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    onClick={(e) => togglePlay(e)}
                    className="w-16 h-16 md:w-20 md:h-20 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20 active:scale-90 transition-transform"
                  >
                    <Play fill="white" size={28} className="ml-1 text-white" />
                  </motion.button>
                </div>
              )}

              {/* Bottom Controls Area */}
              <div className="space-y-4 md:space-y-5 relative z-40" onClick={(e) => e.stopPropagation()}>
                {/* Seek Bar */}
                <div className="relative h-1 w-full bg-white/20 rounded-full overflow-hidden">
                   <div className="absolute h-full bg-white transition-all duration-100" style={{ width: `${progress}%` }} />
                   <input 
                    type="range" min="0" max="100" value={progress} 
                    onChange={(e) => {
                        const seekTo = (Number(e.target.value) / 100) * duration;
                        if (videoRef.current) videoRef.current.currentTime = seekTo;
                    }}
                    className="absolute inset-0 w-full opacity-0 cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <button onClick={(e) => togglePlay(e)} className="text-white w-6 h-6 flex items-center justify-center">
                        <AnimatePresence mode="wait">
                          {isPlaying ? (
                            <motion.div key="pause" initial={{ y: 5, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -5, opacity: 0 }} transition={{ duration: 0.15 }}><Pause size={20} fill="white"/></motion.div>
                          ) : (
                            <motion.div key="play" initial={{ y: 5, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -5, opacity: 0 }} transition={{ duration: 0.15 }}><Play size={20} fill="white"/></motion.div>
                          )}
                        </AnimatePresence>
                    </button>
                    
                    {/* Audio Meter with dynamic white fill */}
                    <div className="hidden md:flex items-center gap-3">
                      <button onClick={() => setIsMuted(!isMuted)} className="text-white">
                        {isMuted || volume === 0 ? <VolumeX size={18}/> : <Volume2 size={18}/>}
                      </button>
                      <input 
                          type="range" min="0" max="1" step="0.01" value={isMuted ? 0 : volume} 
                          onChange={(e) => {
                              const val = Number(e.target.value);
                              setVolume(val);
                              if(videoRef.current) videoRef.current.volume = val;
                              setIsMuted(val === 0);
                          }}
                          style={{ background: `linear-gradient(to right, white ${(isMuted ? 0 : volume) * 100}%, rgba(255,255,255,0.2) ${(isMuted ? 0 : volume) * 100}%)` }}
                          className="w-24 h-1 rounded-full appearance-none cursor-pointer"
                      />
                    </div>

                    <span className="text-[12px] font-mono text-white/80 tabular-nums">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* --- TEXT SECTION (Untouched) --- */}
          <div className="lg:col-span-4 text-white">
            <div className="max-w-md">
              <h2 className="text-[24px] font-medium mb-8 leading-tight">6 weeks at Thybrid.</h2>
              <div className="space-y-6 text-[14px] font-light leading-relaxed">
                <p>Not escaping work, but integrating training into it. Leon kept working as he always does, but followed the systems and tools we put in place.</p>
                <div className="py-4 border-l border-white/20 pl-6 space-y-2 font-medium">
                  <p>Training became non-negotiable.</p>
                  <p>Routine replaced chaos.</p>
                  <p>Consistency replaced motivation.</p>
                </div>
                <p>Instead of stepping away from life, he learned how to train inside it creating habits he can sustain long after leaving.</p>
                <div className="pt-6 font-bold">
                  <p>This isn’t just about a reset.</p>
                  <p>It’s about building systems that last.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}