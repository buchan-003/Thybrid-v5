"use client";

import React from "react";
import { images } from "@/app/images";

const SanctuaryEnvironment = () => {
  // Precision typography locking
  const mainHeading = "clamp(32px, 5vw, 72px)";
  const subText = "clamp(13px, 1.1vw, 16px)";
  const bottomHeading = "clamp(24px, 2.5vw, 40px)";
  const bottomPara = "clamp(14px, 1.2vw, 18px)";

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black selection:bg-white/20">
      
      {/* 1. CINEMATIC BACKGROUND LAYER */}
      <div className="absolute inset-0 z-0">
        <img 
          src={images.dSanctuaryImageTwo} 
          alt="Sam Roi Yot, Thailand Landscape"
          className="w-full h-full object-cover"
        />
        {/* Dual Gradient Overlay: Darker top and bottom for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70 z-10" />
      </div>

      {/* 2. CENTER-TOP SECTION (Primary Heading Block) */}
<div className="absolute inset-0 flex items-center justify-center z-20">
        <div className="text-center">
         {/* Visual Depth Glow for text legibility */}
         <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[180%] h-[160px] bg-black/60 blur-[60px] rounded-[100%] -z-10" />
         
         <h2 className="text-white font-black uppercase mb-3 text-[24px]">
          Work
         </h2>
         <div className="text-white text-[14px] leading-relaxed tracking-wide">
          <p>Two dedicated co-working environments</p>
          <p>Additional PC Screens</p>
          <p>Moveable large TV to cast / mirror / screen</p>
        </div>
       </div>
       </div>

      {/* 3. BOTTOM-CENTER SECTION (Secondary Statement Block) */}
      {/* 3. BOTTOM-CENTER SECTION (Stay Amenities Block) */}
      <div 
        className="absolute z-20 w-full left-1/2 -translate-x-1/2 text-center -mb-18"
        style={{ bottom: "clamp(60px, 10vh, 100px)" }}
      >
        <h3 
          className="text-white font-black uppercase mb-4"
          style={{ fontSize: "24px" }}
        >
          Stay
        </h3>
        <div 
          className="text-white font-regular max-w-[500px] mx-auto leading-relaxed"
          style={{ fontSize: "14px" }}
        >
          Private room, Air-Conditioning, Luxury Matress, Fridge / Freezer  Shampoo / Body Wash, 2 x Towels, Mini Speaker 
        </div>
      </div>

    </section>
  );
};

export default SanctuaryEnvironment;