'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';

export default function MobileVideoSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Ref to track if the user is actively dragging the slider
  const isScrubbing = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);

  // --- ACTIVITY & IDLE LOGIC ---
  const handleActivity = useCallback(() => {
    setShowControls(true);
    
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }

    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 1000); 
    }
  }, [isPlaying]);

  useEffect(() => {
    handleActivity();
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, [isPlaying, handleActivity]);

  // --- INTERSECTION OBSERVER FOR AUTOPLAY ---
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (videoRef.current) {
            videoRef.current.play().then(() => {
              setIsPlaying(true);
            }).catch((err) => {
              console.warn("Autoplay with sound blocked. Falling back to muted.", err);
              if (videoRef.current) {
                videoRef.current.muted = true;
                setIsMuted(true);
                videoRef.current.play();
                setIsPlaying(true);
              }
            });
          }
        } else {
          if (videoRef.current && !document.fullscreenElement) {
            videoRef.current.pause();
            setIsPlaying(false);
          }
        }
      },
      { threshold: 0.6 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // --- VIDEO META & PROGRESS SYNC ---
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateProgress = () => {
      // ONLY update the visual progress if the user isn't holding the slider
      if (!isScrubbing.current && video.duration) {
        setProgress((video.currentTime / video.duration) * 100);
      }
    };

    const handleLoadedMetadata = () => {
      setDuration(video.duration);
    };

    video.addEventListener('timeupdate', updateProgress);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);

    return () => {
      video.removeEventListener('timeupdate', updateProgress);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, []);

  // --- FULLSCREEN SYNC ---
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // --- CONTROLS ---
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = Number(e.target.value);
    setProgress(newProgress); // Update UI instantly
    
    if (videoRef.current && duration) {
      const seekTo = (newProgress / 100) * duration;
      videoRef.current.currentTime = seekTo; // Tell video to catch up
    }
  };

  const toggleFullscreen = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      try {
        await containerRef.current.requestFullscreen();
      } catch (err) {
        const video = videoRef.current as any;
        if (video && video.webkitEnterFullscreen) {
          video.webkitEnterFullscreen();
        }
      }
    } else {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      }
    }
  };

  const handleContainerClick = () => {
    if (!showControls) {
      handleActivity();
    } else {
      togglePlay();
    }
  };

  return (
    <section 
      ref={containerRef} 
      className="relative w-full aspect-video md:h-screen bg-black flex items-center justify-center overflow-hidden cursor-pointer"
      onMouseMove={handleActivity}
      onTouchStart={handleActivity}
      onClick={handleContainerClick}
    >
      <video
        ref={videoRef}
        src="/assets/fastvidl-2026-07-09-4abef4d8a7b4b549.mp4"
        className="w-full h-full object-cover"
        playsInline
        loop
      />

      <div 
        className={`absolute bottom-0 left-0 z-20 w-full px-4 py-6 md:px-6 md:py-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-500 ease-in-out ${
          showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={(e) => {
          e.stopPropagation(); 
          handleActivity();
        }}
        onMouseEnter={() => {
          if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
          setShowControls(true);
        }}
        onMouseLeave={handleActivity}
      >
        <div className="flex items-center gap-3 md:gap-4 text-white w-full max-w-5xl mx-auto">
          
          {/* Play/Pause Button */}
          <button 
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
            className="focus:outline-none hover:scale-110 transition-transform shrink-0 p-1 md:p-0"
          >
            {isPlaying ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            )}
          </button>

          {/* Scrubber */}
          <div className="flex-1 flex items-center relative group/slider h-6">
            <input
              type="range"
              min="0"
              max="100"
              step="0.1" // Added step for smooth scrubbing
              value={progress || 0}
              onChange={handleSeek}
              onPointerDown={() => { isScrubbing.current = true; }} // Pause timeupdate lock
              onPointerUp={() => { isScrubbing.current = false; }}  // Release lock
              className="w-full h-full bg-transparent appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full absolute inset-0 z-30"
            />
            <div className="absolute left-0 right-0 h-1 bg-white/20 rounded-full pointer-events-none top-1/2 -translate-y-1/2" />
            <div 
              className="absolute left-0 h-1 bg-white rounded-full pointer-events-none top-1/2 -translate-y-1/2"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Mute/Unmute Button */}
          <button 
            onClick={toggleMute}
            className="focus:outline-none hover:scale-110 transition-transform shrink-0 p-1 md:p-0"
          >
            {isMuted ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
            )}
          </button>

          {/* Fullscreen Button */}
          <button 
            onClick={toggleFullscreen}
            className="focus:outline-none hover:scale-110 transition-transform shrink-0 p-1 md:p-0"
          >
            {isFullscreen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/></svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>
            )}
          </button>

        </div>
      </div>
    </section>
  );
}