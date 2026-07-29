"use client";

import React from "react";
import { images } from "@/app/images";

const MobileStandardBodyLeads = () => {
  return (
    <div className="relative w-full h-[800px] bg-black overflow-hidden selection:bg-white/20">
      
      {/* 1. Background Image Section */}
      <div className="absolute inset-0 z-0">
        <img 
          src={images.mStandardImageThree}
          alt="Thybrid Training Facility"
          className="w-full h-full object-cover"
        />
        {/* REFINED BLACK GRADIENT: Stronger pull to solid black at the bottom */}
        <div className="absolute top-190 left-0 right-0 bottom-0 bg-gradient-to-b from-transparent via-black/20 to-black/90" />
      </div>

      {/* 2. Headline: THE BODY LEADS. THE MIND FOLLOWS. EVERYTHING ELSE ALIGNS. */}
      <div 
        className="absolute left-1/2 -translate-x-1/2"
        style={{ 
          width: '320px', 
          height: '81px',
          top: '90%' // Slightly adjusted to sit perfectly within the gradient depth
        }}
      >
        <h2 
          className="font-[800] text-[24px] text-center uppercase text-white"
          style={{ 
            lineHeight: '113%', 
            letterSpacing: '-0.01em' 
          }}
        >
           This is the<br />
          rewire in action.
        </h2>
      </div>

    </div>
  );
};

export default MobileStandardBodyLeads;