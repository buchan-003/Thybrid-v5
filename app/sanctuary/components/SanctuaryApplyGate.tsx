"use client";

import React from "react";
import { images } from "@/app/images";

const SanctuaryApplyGate = () => {
  // Use percentages for positions to "glue" them to the background composition
  // Use fixed pixels for widths to prevent text breaking/shattering on zoom
  const ctaSize = "clamp(12px, 1vw, 14px)";

  return (
    <section className="relative w-full h-screen overflow-hidden bg-white selection:bg-black/10 font-sans">
      
      {/* 1. FULL-BLEED BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <img 
          src={images.dSanctuaryImageFour} 
          alt="Thybrid Sanctuary Building"
          className="w-full h-full object-cover"
        />
        {/* Deep bottom gradient for CTA contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 z-10" />
      </div>

      {/* 2. TOP-LEFT BLOCK (Sky Area - Dark Text) */}
      <div 
        className="absolute z-20 text-left"
        style={{ 
          top: "10%", // Percentage stays locked to the sky area
          left: "5%", // Margin scales with width but stays left
          width: "420px" // Fixed width stops text from wrapping on zoom
        }}
      >
<h2 
          className="text-black font-black uppercase mb-4 leading-none"
          style={{ fontSize: "24px" }}
        >
          Food
        </h2>
        <div 
          className="text-black font-regular tracking-tight leading-relaxed space-y-1"
          style={{ fontSize: "14px" }}
        >
          <p>Build your own meal options</p>
          <p>Local Thai Inspired Dishes</p>
          <p>Snack Bar</p>
          <p className="font-bold">Full Drinks menu offering at our onsite coffee shop - Round One</p>
        </div>
      </div>

      {/* 3. MID-RIGHT BLOCK (Building Area - White Text) */}
      <div 
        className="absolute z-20 text-left"
        style={{ 
          top: "32%", 
          left: "55%", // Anchor to the right-side building horizontally
          width: "350px" // Prevents the Gate text from breaking
        }}
      >
       <h3 
          className="text-white font-black uppercase mb-4 leading-none"
          style={{ fontSize: "24px" }}
        >
          Extra’s
        </h3>
        <div 
          className="text-white font-normal space-y-1"
          style={{ fontSize: "14px" }}
        >
          <p>PingPong table • Playstation Large comfy seating zones, Roof Top View Point, Free of charge bicycles, Motorbike rental service, Laundry service</p>
        </div>
      </div>

      {/* 4. FOOTER AREA: THE EXPERIENCE (Placed above social links) */}
            {/* 2. TOP-LEFT BLOCK (Sky Area - Dark Text) */}
{/* THE EXPERIENCE: Centered and Locked */}
      <div 
        className="absolute z-20 text-center flex flex-col items-center"
        style={{ 
          top: "65%", // Keeps vertical position locked to the building/environment area
          left: "50%",
          transform: "translateX(-50%)", // Perfect horizontal centering
          width: "100%",
          maxWidth: "800px",
          paddingLeft: "40px",
          paddingRight: "40px"
        }}
      >
      {/* Visual Depth Glow / Dark Ellipse for Legibility */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[320px] bg-black/60 blur-[80px] rounded-[100%] -z-10" />
        <h2 className="text-white font-black uppercase mb-4 text-[24px] tracking-tight">
          The Experience
        </h2>
        
        <div className="text-white text-[14px] leading-relaxed space-y-4 max-w-[720px]">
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

export default SanctuaryApplyGate;