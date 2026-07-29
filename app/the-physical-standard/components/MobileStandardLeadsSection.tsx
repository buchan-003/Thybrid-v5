"use client";

import React from "react";
import { images } from "@/app/images";

const MobileStandardLeadsSection = () => {
  return (
    <div className="relative w-full h-[770px] bg-black overflow-hidden selection:bg-white/20 ">
      
      {/* 1. Background Image Section */}
      <div className="absolute inset-0 z-0">
        <img 
          src={images.dStandardImageFour} 
          alt="Thybrid Training Facility"
          className="w-full h-full object-cover"
          style={{ objectPosition: "50% center" }}
        />
        {/* REFINED BLACK GRADIENT: Stronger pull to solid black at the bottom */}
        <div className="absolute top-190 left-0 right-0 bottom-0 bg-gradient-to-b from-transparent via-black/20 to-black/90" />
      </div>

      {/* 2. Headline: THE BODY LEADS. THE MIND FOLLOWS. EVERYTHING ELSE ALIGNS. */}
      <div 
        className="absolute left-1/2 -translate-x-1/2"
        style={{ 
          width: '400px', 
          height: '81px',
          top: '80%' // Slightly adjusted to sit perfectly within the gradient depth
        }}
      >
        <h2 
          className="font-black text-[24px] text-center text-white"
          style={{ 
            lineHeight: '113%', 
            letterSpacing: '-0.01em' 
          }}
        >
          Phones go down.<br />
          Sleep comes early. <br />
          Then the rhythm begins again the next morning.
        </h2>
      </div>

    </div>
  );
};

export default MobileStandardLeadsSection;