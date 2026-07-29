"use client";

import React from "react";
import { images } from "@/app/images";

const MobileSanctuaryEnvironment = () => {
  // Mobile-optimized typography locking
  const topHeadingSize = "clamp(24px, 6vw, 28px)";
  const topSubtextSize = "clamp(12px, 3.5vw, 14px)";
  const bottomHeadingSize = "clamp(26px, 7vw, 32px)";
  const bottomParaSize = "clamp(13px, 3.5vw, 15px)";

  return (
    <section className="relative w-full  mt-5 h-screen overflow-hidden bg-black selection:bg-white/20">
      
      {/* 1. CINEMATIC BACKGROUND LAYER */}
      <div className="absolute inset-0 z-0 pb-30">
        <img 
          src={images.mSanctuaryImageTwo}
          alt="Sam Roi Yot, Thailand Landscape"
          className="w-full h-full object-cover"
        />
      </div>

      {/* 2. TOP CENTER TEXT BLOCK (Location) */}
{/* 2. TOP SECTION (Work Amenities) */}
      <div 
        className="absolute z-20 w-full left-0 px-6 text-center"
        style={{ top: "18%" }}
      >
        {/* Glow for text legibility */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[150px] bg-black/60 blur-[50px] rounded-full -z-10" />
        
        <h2 
          className="text-white font-black uppercase mb-2"
          style={{ fontSize: "24px" }}
        >
          Work
        </h2>
        <div 
          className="text-white font-regular space-y-1"
          style={{ fontSize: "14px" }}
        >
          <p>Two dedicated co-working environments</p>
          <p>Additional PC Screens</p>
          <p>Moveable large TV to cast / mirror / screen</p>
        </div>
      </div>

      {/* 3. BOTTOM SECTION (Stay Amenities) */}
      <div 
        className="absolute z-20 w-full left-0 px-0 text-center pb-5"
        style={{ bottom: "5%" }}
      >
        {/* Glow for text legibility */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[250px] bg-black/70 blur-[60px] rounded-full -z-10" />

        <h3 
          className="text-white font-black uppercase mb-2"
          style={{ fontSize: "24px" }}
        >
          Stay
        </h3>
        
        <div 
          className="text-white font-regular max-w-[380px] mx-auto space-y-1"
          style={{ fontSize: "14px" }}
        >
          <p>Private room, Air-Conditioning, Luxury Matress, Fridge / Freezer</p>
          <p>Shampoo / Body Wash, 2 x Towels, Mini Speaker</p>
        </div>
      </div>
   {/* Bottom Ellipse Fade */}
<div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[140%] h-[180px] z-10">
  <div className="w-full h-full bg-gradient-to-t from-black via-black/80 to-transparent rounded-[50%]" />
</div>
    </section>
  );
};

export default MobileSanctuaryEnvironment;