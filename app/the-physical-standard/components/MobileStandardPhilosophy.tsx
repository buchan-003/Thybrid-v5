"use client";

import React from "react";
import { images } from "@/app/images";


const MobileStandardPhilosophy = () => {
  return (
    <div className="relative w-full h-[900px] bg-black overflow-hidden m-0 p-0 selection:bg-white/20">
      
      {/* 1. Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src={images.dStandardImageTwo} 
          alt="Thybrid Training Purpose"
          className="w-full h-full object-cover object-center"
          loading="eager"
          style={{ objectPosition: "47% center" }}
        />
      </div>

      {/* 2. Philosophy Text Elements - Vertically Stacked for Mobile */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        
        {/* Top Text Block */}
        <div className="mt-52">
          <p 
            className="font-['Geist'] font-[800] text-white text-center tracking-tight"
            style={{ 
              fontSize: 'clamp(20px, 6vw, 24px)',
              lineHeight: '130%' 
            }}
          >
            Done daily.<br />
            Done properly.
          </p>
        </div>

        {/* Visual Divider (Optional, helps separate the two distinct thoughts) */}
        <div className="w-8 h-[1px] bg-white/20 mb-12" />

        {/* Bottom Text Block */}
        <div>
          <p 
            className="font-['Geist'] font-[800] text-white text-center tracking-tight"
            style={{ 
              fontSize: 'clamp(20px, 6vw, 24px)',
              lineHeight: '120%' 
            }}
          >
            Not to look fit.<br />
            To become capable.
          </p>
        </div>

      </div>
    </div>
  );
};

export default MobileStandardPhilosophy;