"use client";
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Play, Pause, Volume2, VolumeX, Maximize, 
  Activity
} from "lucide-react";

export default function Testimonial() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [showControls, setShowControls] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // --- REFINED PLAY/PAUSE LOGIC ---
  const togglePlay = async (e?: React.MouseEvent) => {
    // We only stop propagation if the click is on an actual control button 
    // to prevent double-toggling.
    if (e) e.stopPropagation();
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
      videoRef.current.muted = true;
      setIsMuted(true);
      await videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
    }
  };

  const toggleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation(); // Don't pause when clicking fullscreen
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <section className="relative bg-black py-24 md:py-32 overflow-hidden border-t border-zinc-900">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* --- VIDEO PLAYER CONTAINER (CLICKABLE BODY) --- */}
          <div 
            ref={containerRef}
            onClick={() => togglePlay()} // CLICKING THE BODY TOGGLES PLAY/PAUSE
            className="lg:col-span-8 relative group bg-zinc-950 overflow-hidden select-none border border-white/10 rounded-lg shadow-2xl cursor-pointer"
            onMouseEnter={() => setShowControls(true)}
            onMouseLeave={() => setShowControls(false)}
          >
            <video
              ref={videoRef}
              preload="auto"
              onPlaying={() => setIsLoading(false)}
              onCanPlay={() => setIsLoading(false)}
              onLoadedMetadata={() => setDuration(videoRef.current?.duration || 0)}
              onTimeUpdate={handleTimeUpdate}
              playsInline
              muted={isMuted}
              className={`w-full aspect-video object-cover transition-all duration-700 ${
                isPlaying ? 'grayscale-0 opacity-100' : 'grayscale opacity-40'
              }`}
            >
              <source src="/assets/1774038839900-publer-com-44170c2d218fae25.mp4" type="video/mp4" />
            </video>

            {/* Spinner */}
            <AnimatePresence>
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 z-10 pointer-events-none">
                  <Activity className="text-white animate-pulse" size={32} />
                </div>
              )}
            </AnimatePresence>

            {/* --- CONTROLS HUD --- */}
            <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 transition-opacity duration-500 ${showControls || !isPlaying ? "opacity-100" : "opacity-0"}`}>
              
              {/* Liquid Center Button (UI only, click passes through to container) */}
              <AnimatePresence mode="wait">
                {!isPlaying && (
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 1.2, opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  >
                    <div className="w-24 h-24 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20 shadow-2xl">
                      <Play fill="white" size={32} className="ml-1 text-white" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Interaction Layer (Specific Controls) */}
              <div className="space-y-5" onClick={(e) => e.stopPropagation()}>
                {/* Seek Bar */}
                <div className="relative h-1.5 w-full bg-white/20 rounded-full overflow-hidden cursor-pointer group/seek">
                   <div 
                    className="absolute h-full bg-white" 
                    style={{ width: `${progress}%` }} 
                   />
                   <input 
                    type="range" min="0" max="100" value={progress} 
                    onChange={(e) => {
                        const seekTo = (Number(e.target.value) / 100) * duration;
                        if (videoRef.current) videoRef.current.currentTime = seekTo;
                    }}
                    className="absolute inset-0 w-full opacity-0 cursor-pointer z-30"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-8">
                    <button onClick={(e) => togglePlay(e)} className="text-white w-6 h-6 flex items-center justify-center">
                        <AnimatePresence mode="wait">
                            {isPlaying ? (
                                <motion.div key="pause" initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -15, opacity: 0 }} transition={{ duration: 0.2 }}><Pause size={22} fill="white"/></motion.div>
                            ) : (
                                <motion.div key="play" initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -15, opacity: 0 }} transition={{ duration: 0.2 }}><Play size={22} fill="white"/></motion.div>
                            )}
                        </AnimatePresence>
                    </button>
                    
                    <div className="flex items-center gap-3">
                      <button onClick={() => setIsMuted(!isMuted)} className="text-white">
                        {isMuted || volume === 0 ? <VolumeX size={18}/> : <Volume2 size={18}/>}
                      </button>
                      <div className="relative flex items-center w-24">
                        <input 
                            type="range" min="0" max="1" step="0.01" 
                            value={isMuted ? 0 : volume} 
                            onChange={(e) => {
                                const val = Number(e.target.value);
                                setVolume(val);
                                if(videoRef.current) videoRef.current.volume = val;
                                setIsMuted(val === 0);
                            }}
                            style={{
                                background: `linear-gradient(to right, white ${(isMuted ? 0 : volume) * 100}%, rgba(255,255,255,0.2) ${(isMuted ? 0 : volume) * 100}%)`
                            }}
                            className="w-full h-1.5 rounded-full appearance-none cursor-pointer outline-none transition-all
                                [&::-webkit-slider-thumb]:appearance-none 
                                [&::-webkit-slider-thumb]:w-4 
                                [&::-webkit-slider-thumb]:h-4 
                                [&::-webkit-slider-thumb]:rounded-full 
                                [&::-webkit-slider-thumb]:bg-white"
                        />
                      </div>
                    </div>

                    <span className="text-[12px] font-mono text-white/80 tabular-nums">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                  </div>

                  <button onClick={(e) => toggleFullscreen(e)} className="text-white hover:opacity-70 transition-opacity">
                    <Maximize size={20}/>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* --- EDITORIAL TEXT (No Changes) --- */}
          <div className="lg:col-span-4 text-white">
            <div className="max-w-md">
              <h2 className="text-[24px] font-medium leading-tight mb-8">6 weeks at Thybrid.</h2>
              <div className="space-y-6 text-[14px] leading-relaxed font-light">
                <p>Not escaping work, but integrating training into it. Leon kept working as he always does, but followed the systems and tools we put in place to build a solid routine, using fitness as the anchor to structure his days.</p>
                <div className="py-4 space-y-2 border-l border-white/20 pl-6">
                  <p className="text-[14px] font-medium">Training became non-negotiable.</p>
                  <p className="text-[14px] font-medium">Routine replaced chaos.</p>
                  <p className="text-[14px] font-medium">Consistency replaced motivation.</p>
                </div>
                <p>Instead of stepping away from life, he learned how to train inside it creating habits he can sustain long after leaving.</p>
                <div className="pt-6">
                  <p className="text-[14px] font-bold">This isn’t just about a reset.</p>
                  <p className="text-[14px] font-bold">It’s about building systems that last.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}