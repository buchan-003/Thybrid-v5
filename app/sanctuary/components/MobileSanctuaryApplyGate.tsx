"use client";

import React from "react";
import { images } from "@/app/images";

const MobileSanctuaryApplyGate = () => {
  const titleSize = "24px";
  const bodySize = "14px";
  const ctaSize = "14px";

  return (
    <section className="relative w-full h-screen overflow-hidden bg-white selection:bg-black/10 ">
      
      {/* 1. BACKGROUND LAYER */}
      <div className="absolute inset-0 z-0">
        <img 
          src={images.dSanctuaryImageFour} 
          alt="Thybrid Sanctuary Building"
          className="w-full h-full object-cover"
          style={{ objectPosition: "65% center" }}
        />
<div className="absolute -bottom-10 left-0 w-full h-[70%] z-20 pointer-events-none 
  bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,1)_100%)]" />
      </div>

      {/* 2. TOP LEFT BLOCK (Sky Area - Black Text) */}
      <div 
        className="absolute z-20 text-left"
        style={{ 
          // Using % instead of vh/vw keeps it locked to the image content
          top: "5%", 
          left: "4%",
          width: "350px" // Fixed width prevents text reflow on zoom
        }}
      >
        <h2 
          className="text-black font-black uppercase mb-2 leading-none tracking-tight"
          style={{ fontSize: titleSize }}
        >
         Food
        </h2>
        <p 
          className="text-black font-regular leading-relaxed"
          style={{ fontSize: "14px" }}
        >
          <p>Build your own meal options</p>
          <p>Local Thai Inspired Dishes</p>
          <p>Snack Bar</p>
          <p className="font-bold">Full Drinks menu offering at our <br/> onsite coffee shop <br/> - Round One</p>
        </p>
      </div>

      {/* 3. MIDDLE RIGHT BLOCK (Building Area - White Text) */}
      <div 
        className="absolute z-20 text-left"
        style={{ 
          top: "35%", 
          left: "35%", // Fixed percentage anchor
          width: "240px" 
        }}
      >
        <h3 
          className="text-white font-black uppercase mb-2"
          style={{ fontSize: "24px" }}
        >
          Extra’s
        </h3>
        <div 
          className="text-white font-regular space-y-3"
          style={{ fontSize: "14px" }}
        >
          <p>ingPong table • Playstation Large comfy seating zones, Roof Top View Point, Free of charge bicycles, Motorbike rental service, Laundry service</p>
        </div>
      </div>

      {/* THE EXPERIENCE: Centered and Locked */}
      <div 
        className="absolute z-20 text-left"
        style={{ 
          // Using % instead of vh/vw keeps it locked to the image content
          top: "60%", 
          left: "4%",
          width: "350px" // Fixed width prevents text reflow on zoom

        }}
      >
      {/* Visual Depth Glow / Dark Ellipse for Legibility */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[320px] bg-black/90 blur-[80px] rounded-[100%] -z-10" />
        <h2 className="text-white font-black uppercase mb-4 text-[24px] tracking-tight text-left">
          The Experience
        </h2>
        
        <div className="text-white text-[14px] leading-relaxed space-y-4 max-w-[720px] text-left">
          <p>
            It removes the noise of everyday life and allows you to focus on what matters. <br /> 
            Training. Recovery. Clear thinking.
          </p>
          
          <p>
            People arrive at THYBRID for different reasons. But many leave saying the same thing. <br />
            They rebuilt discipline. regained clarity. pushed themselves physically. connected with <br />
            remarkable people.
          </p>
          
          <p className="font-bold text-white uppercase tracking-[0.1em] pt-2">
            Not just a trip. A level-up chapter of life.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MobileSanctuaryApplyGate;