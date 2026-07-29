"use client";
import React, { useState, useRef, useEffect } from "react";
import { Play, Volume2, VolumeX } from "lucide-react";

const SingleReview = ({ 
  videoUrl, 
  text1, 
  text2, 
  text3, 
  text4,
  isCaseStudy 
}: { 
  videoUrl: string; 
  text1: string; 
  text2: string; 
  text3: string;
  text4: string;
  isCaseStudy: boolean;
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Sync Video state with isPlaying state
  // Updated for iOS and Chrome Mobile compatibility
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      // 1. Force load() to clear "missing" state and handshake with iOS
      video.load(); 
      
      // 2. Play with promise handling to catch browser blocks
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.error("Playback failed:", error);
          setIsPlaying(false);
        });
      }
    } else {
      video.pause();
    }
  }, [isPlaying, videoUrl]); // Added videoUrl to trigger reload on slide change
  

  return (
    <div className="relative w-full h-[846px] bg-black overflow-hidden transition-opacity duration-500">
      
      {/* --- TOP MANIFESTO (RECTANGLE 3463426) --- */}
      <div className="absolute top-[120px] left-[40px] w-[1034px] text-white text-[16px] font-medium leading-[130%] tracking-tight z-10">
        At THYBRID, we push the limits of human performance. Through innovative training, cutting-edge 
        tech, and category-leading supplements, we empower people to unlock their full potential and 
        raise the standard for what’s possible. Grounded in innovation, driven by community, and 
        fuelled by progress, we inspire a life without limits—where challenges drive growth, and 
        greatness is the standard.
      </div>

      {/* --- DIVIDER: LINE 158 --- */}
      <div className="absolute top-[230px] left-[40px] w-[1300px] h-0 border-t border-[#F2F2F2] -rotate-[0.09deg] z-10" />

      {/* --- VIDEO PANEL --- */}
      <div className="absolute top-[260px] left-[40px] w-[394px] h-[579px] bg-zinc-900 rounded-sm overflow-hidden group z-20">
        <video
  ref={videoRef}
  src={videoUrl}
  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${isPlaying ? 'opacity-100' : 'opacity-60'}`}
  loop
  muted={isMuted}
  playsInline
  preload="auto"
  webkit-playsinline="true"
/>

        {/* --- LIQUID INITIAL PLAY BUTTON --- */}
        {!isPlaying && (
          <div 
            onClick={() => setIsPlaying(true)}
            className="absolute inset-0 z-30 flex items-center justify-center cursor-pointer group/liquid"
          >
            <div className="absolute inset-0 bg-white/5 scale-0 group-hover/liquid:scale-100 transition-transform duration-700 rounded-full blur-3xl opacity-0 group-hover/liquid:opacity-30" />
            
            <div className="relative flex flex-col items-center gap-4 transition-transform duration-500 group-hover/liquid:scale-110">
              <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-md bg-white/5 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent translate-y-20 group-hover/liquid:translate-y-0 transition-transform duration-1000" />
                  <Play size={24} fill="white" className="relative z-10" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-white opacity-60 group-hover/liquid:opacity-100 transition-opacity">Watch</span>
            </div>
          </div>
        )}

        {/* --- DISCRETE CONTROLS (Visible on Hover when playing) --- */}
        {isPlaying && (
          <div className="absolute bottom-6 left-6 right-6 z-40 flex justify-between items-center transition-all duration-500 opacity-0 group-hover:opacity-100">
            <button onClick={() => setIsPlaying(false)} className="text-white flex items-center gap-2">
              <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                <div className="w-2 h-2 bg-white" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest">Pause</span>
            </button>

            <button onClick={() => setIsMuted(!isMuted)} className="text-white flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest">
                {isMuted ? "Unmute" : "Mute"}
              </span>
              <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
              </div>
            </button>
          </div>
        )}
      </div>

      {/* --- CONTENT BLOCK 1 --- */}
      <div className="absolute top-[260px] left-[480px] w-[338px] text-white text-[16px] font-medium leading-[130%] z-10">
        {text1}
      </div>

      {/* --- ARCHITECTURAL GUIDE --- */}
      <div className="absolute top-[340px] left-[650px] w-[1px] h-[130px] bg-white opacity-40 z-10" />
      <div className="absolute top-[470px] left-[650px] w-[10px] h-[10px] border-b border-r border-white opacity-40 rotate-45 -translate-x-[4.5px] z-10" />

      {/* --- LIST / MIDDLE CONTENT --- */}
      <div className="absolute top-[500px] left-[650px] space-y-4 z-10">
        {!isCaseStudy ? (
            <div className="space-y-4">
                <div className="text-white text-[16px] font-medium leading-[130%] w-[321px]">The space</div>
                <div className="text-white text-[16px] font-medium leading-[130%] w-[85px]">The rhythm</div>
                <div className="text-white text-[16px] font-medium leading-[130%] w-[98px]">The intention</div>
            </div>
        ) : (
            <div className="text-white text-[16px] font-medium leading-[130%] w-[338px]">
                {text2}
            </div>
        )}
      </div>

      {/* --- CONTENT BLOCK 2 --- */}
      <div className="absolute top-[630px] left-[780px] w-[338px] text-white text-[16px] font-medium leading-[130%] z-10">
        {text3}
      </div>

      {/* --- CONTENT BLOCK 3 --- */}
      <div className="absolute top-[740px] left-[1000px] w-[338px] text-white text-[16px] font-medium leading-[130%] z-10">
        {text4}
      </div>
    </div>
  );
};

export default function ReviewTestimonial() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const slideData = [
    { 
        url: "/assets/SnapInsta-to_AQM0LyED9sCNilVmJlhB0B9nMqPLrweS8ctTRWYWYK5XVZg8pvD-f52bad3d8d7d7eef.mp4",
        text1: "Listening to our clients reflect on their time at Thybrid is a reminder of how deeply environment matters.",
        text2: "", 
        text3: "It’s where new habits form and real transformation begins, and those changes travel with them when they leave.",
        text4: "Where habits are rebuilt, transformation takes root — and the impact stays with them beyond their time here.",
        isCaseStudy: false
    },
    {
        url: "/assets/SnapInsta-to_AQP-2CN5EUJPZTi8YOJ0j4xHZR0i3j_NfqPPrPexZHBCywJJZrs-caa81efb97cbe359.mp4",
        text1: "Connor came to Thybrid for a short visit. Nearly a month later, he’s here to stay.",
        text2: "Taking time away from the chaos back home and stepping back from work has given him the space to slow down, train hard, and start getting clear on what he actually wants next.",
        text3: "The Thybrid environment gives people the tools, the clarity, and the right conversations to start figuring things out.",
        text4: "It’s an environment designed to bring clarity, encourage growth, and open up the right conversations at the right time.",
        isCaseStudy: true
    }
  ];

  const currentSlide = slideData[currentIndex];

  return (
    <section className="bg-black w-full min-h-screen flex items-center justify-center p-10">
      <div className="relative w-[1384px] h-[846px] bg-black border border-white/5">
        
        {/* NAVIGATION: TOP RIGHT */}
        <div className="absolute top-[140px] right-[40px] flex gap-4 z-[100]">
          <button 
            onClick={() => setCurrentIndex(0)}
            className={`w-[82px] h-[56px] rounded-[120px] border flex items-center justify-center transition-all ${currentIndex === 0 ? 'bg-white text-black border-white' : 'bg-black text-white border-white/20'}`}
          >
            ←
          </button>
          <button 
            onClick={() => setCurrentIndex(1)}
            className={`w-[82px] h-[56px] rounded-[120px] border flex items-center justify-center transition-all ${currentIndex === 1 ? 'bg-white text-black border-white' : 'bg-black text-white border-white/20'}`}
          >
            →
          </button>
        </div>

        {/* Dynamic Rendering */}
        <SingleReview 
          key={currentIndex} // forces re-mount to reset video tag
          videoUrl={currentSlide.url} 
          text1={currentSlide.text1}
          text2={currentSlide.text2}
          text3={currentSlide.text3}
          text4={currentSlide.text4}
          isCaseStudy={currentSlide.isCaseStudy}
        />
      </div>
    </section>
  );
}