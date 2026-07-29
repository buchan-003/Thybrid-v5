"use client";
import React, { useState, useRef, useEffect } from "react";
import { Play, Volume2, VolumeX } from "lucide-react";

const SingleReview = ({ 
  videoUrl, text1, text2, text3, text4, isCaseStudy 
}: { 
  videoUrl: string; text1: string; text2: string; text3: string; text4: string; isCaseStudy: boolean;
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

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
    <div className="relative w-full h-screen md:h-[846px] bg-black overflow-hidden transition-opacity duration-500">
      
      {/* --- VIDEO BACKGROUND: LOCKED --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video
          ref={videoRef}
          src={videoUrl}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${isPlaying ? 'opacity-100' : 'opacity-50 md:opacity-60'}`}
          loop
          muted={isMuted}
          playsInline
        />
        {/* Instagram-style Dark Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10 block md:hidden" />
      </div>

      {/* --- DESKTOP UI (UNCHANGED CSS) --- */}
      <div className="hidden md:block absolute top-[120px] left-[40px] w-[1034px] text-white text-[16px] font-medium leading-[130%] tracking-tight z-10">
        At THYBRID, we push the limits of human performance. Through innovative training, cutting-edge 
        tech, and category-leading supplements, we empower people to unlock their full potential and 
        raise the standard for what’s possible.
      </div>
      <div className="hidden md:block absolute top-[230px] left-[40px] w-[1300px] h-0 border-t border-[#F2F2F2] -rotate-[0.09deg] z-10" />

      {/* --- MOBILE UI: LOCKED AT BOTTOM --- */}
      {/* --- MOBILE UI: FIXED POSITIONING --- */}
<div className="absolute inset-0 z-30 flex md:hidden flex-col justify-end p-8 pb-22 pointer-events-none">
          <p className="text-white text-[20px] font-bold leading-tight">{text1}</p>
          {isCaseStudy && <p className="text-white text-[14px] leading-relaxed mt-4">{text2}</p>}
          <div className="pt-4">
            <p className="text-white text-[14px] font-bold">{text3}</p>
          </div>
      </div>

      {/* --- DESKTOP CONTENT BLOCKS (UNCHANGED CSS) --- */}
      <div className="hidden md:block pointer-events-none">
          <div className="absolute top-[260px] left-[480px] w-[338px] text-white text-[16px] font-medium leading-[130%] z-10">{text1}</div>
          <div className="absolute top-[340px] left-[650px] w-[1px] h-[130px] bg-white opacity-40 z-10" />
          <div className="absolute top-[500px] left-[650px] space-y-4 z-10 text-white text-[16px]">
            {!isCaseStudy ? (
                <div className="space-y-4">
                    <p>The space</p>
                    <p>The rhythm</p>
                    <p>The intention</p>
                </div>
            ) : text2}
          </div>
          <div className="absolute top-[630px] left-[780px] w-[338px] text-white text-[16px] z-10">{text3}</div>
          <div className="absolute top-[740px] left-[1000px] w-[338px] text-white text-[16px] z-10">{text4}</div>
      </div>

      {/* --- CENTRAL PLAY TRIGGER --- */}
      {!isPlaying && (
        <div 
          onClick={() => setIsPlaying(true)}
          className="absolute inset-0 z-40 flex items-center justify-center cursor-pointer group/liquid"
        >
          <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover/liquid:scale-110 transition-transform duration-500">
             <Play size={24} fill="white" className="text-white" />
          </div>
        </div>
      )}

      {/* --- MUTE TOGGLE --- */}
      <button 
        onClick={() => setIsMuted(!isMuted)} 
        className="absolute bottom-10 right-6 md:bottom-20 md:right-auto md:left-[40px] z-50 p-4 bg-black/40 backdrop-blur-xl rounded-full border border-white/10 text-white hover:bg-white hover:text-black transition-all"
      >
        {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
    </div>
  );
};

export default function MobileReviewTestimonial() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const slideData = [
    { 
        url: "/assets/SnapInsta-to_AQM0LyED9sCNilVmJlhB0B9nMqPLrweS8ctTRWYWYK5XVZg8pvD-f52bad3d8d7d7eef.mp4",
        text1: "Listening to our clients reflect on their time at Thybrid is a reminder of how deeply environment matters.",
        text2: "The space, the rhythm, the intention.", 
        text3: "It’s where new habits form and real transformation begins, and those changes travel with them when they leave.",
        text4: "Impact stays with them beyond their time here.",
        isCaseStudy: false
    },
    {
        url: "/assets/SnapInsta-to_AQP-2CN5EUJPZTi8YOJ0j4xHZR0i3j_NfqPPrPexZHBCywJJZrs-caa81efb97cbe359.mp4",
        text1: "Connor came to Thybrid for a short visit. Nearly a month later, he’s here to stay.",
        text2: "Stepping back from work gave him the space to slow down and train hard.",
        text3: "Clarity and growth.",
        text4: "An environment designed to bring clarity.",
        isCaseStudy: true
    }
  ];

  if (!slideData || slideData.length === 0) return null;

  return (
    <section className="bg-black w-full min-h-screen">
      <div className="relative w-full h-screen md:w-[1384px] md:h-[846px] md:mx-auto md:mt-10 border-white/5 md:border overflow-hidden">
        
        {/* --- TOP STORY BARS --- */}
        <div className="absolute top-6 inset-x-8 h-[2px] flex gap-4 z-50 md:hidden">
            {slideData.map((_, i) => (
                <div key={i} className={`h-full flex-1 transition-all duration-500 rounded-full ${i === currentIndex ? 'bg-white' : 'bg-white/20'}`} />
            ))}
        </div>

        {/* --- TAP ZONES --- */}
        <div className="absolute inset-y-0 left-0 w-1/4 z-40 md:hidden" onClick={() => currentIndex > 0 && setCurrentIndex(currentIndex - 1)} />
        <div className="absolute inset-y-0 right-0 w-1/4 z-40 md:hidden" onClick={() => currentIndex < slideData.length - 1 && setCurrentIndex(currentIndex + 1)} />

        {/* --- DESKTOP NAV --- */}
        <div className="hidden md:flex absolute top-[140px] right-[40px] gap-4 z-[100]">
          <button 
            onClick={() => setCurrentIndex(0)}
            className={`w-[82px] h-[56px] rounded-[120px] border flex items-center justify-center transition-all ${currentIndex === 0 ? 'bg-white text-black' : 'text-white border-white/20'}`}
          >←</button>
          <button 
            onClick={() => setCurrentIndex(1)}
            className={`w-[82px] h-[56px] rounded-[120px] border flex items-center justify-center transition-all ${currentIndex === 1 ? 'bg-white text-black' : 'text-white border-white/20'}`}
          >→</button>
        </div>

        <SingleReview 
          key={currentIndex}
          videoUrl={slideData[currentIndex]?.url} 
          text1={slideData[currentIndex]?.text1}
          text2={slideData[currentIndex]?.text2}
          text3={slideData[currentIndex]?.text3}
          text4={slideData[currentIndex]?.text4}
          isCaseStudy={slideData[currentIndex]?.isCaseStudy}
        />
      </div>
    </section>
  );
}