"use client";

import React from "react";
import { images } from "@/app/images";

const SanctuaryTargetAudience = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-black selection:bg-white/20">
      
      {/* 1. BACKGROUND IMAGE LAYER */}
      <div className="absolute inset-0 z-0">
        <img 
          src={images.dSanctuaryImageThree}
          alt="Muted coastal boat landscape"
          className="w-full h-full object-cover"
        />
      </div>

      {/* 2. TOP CENTER HEADING (Centered Anchor) */}
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 z-20 text-center w-full px-6">
        <h2 
          className="text-white font-black uppercase "
          style={{ fontSize: "24px" }}
        >
          Who this is for
        </h2>
      </div>

      {/* 3. LEFT COLUMN (Fixed width & Percentage anchor) */}
      <div 
        className="absolute z-20 flex flex-col gap-6"
        style={{ 
          width: "360px",
          // Anchors it to the left quadrant proportionally
          left: "20%", 
          top: "30%" 
        }}
      >
        <h3 className="text-white font-black uppercase leading-tight" style={{ fontSize: "24px" }}>
          This is for people who:
        </h3>
        <ul className="text-white/90 space-y-4 font-regular tracking-tight" style={{ fontSize: "16px" }}>
          <li>• Respect discipline</li>
          <li>• Value standards over comfort</li>
          <li>• Want fewer inputs, not more</li>
          <li>• Are willing to show up daily</li>
        </ul>
      </div>

      {/* 4. RIGHT COLUMN (Fixed width & Percentage anchor) */}
      <div 
        className="absolute z-20 flex flex-col gap-6"
        style={{ 
          width: "360px",
          // Anchors it to the right quadrant proportionally
          left: "59%", 
          top: "30%" 
        }}
      >
        <h3 className="text-[#7F7F7F]/80 font-black uppercase leading-tight" style={{ fontSize: "24px" }}>
          If you’re looking for:
        </h3>
        <ul className="text-[#7F7F7F]/70 space-y-4 font-medium tracking-tight" style={{ fontSize: "16px" }}>
          <li>• A holiday</li>
          <li>• Entertainment</li>
          <li>• Comfort without effort</li>
        </ul>
        <p className="text-[#7F7F7F]/80 font-black uppercase mt-2" style={{ fontSize: "24px" }}>
          This won’t suit you
        </p>
      </div>

      {/* 5. BOTTOM CENTER STATEMENT (Centered Anchor) */}
      <div className="absolute bottom-[18%] left-1/2 -translate-x-1/2 z-20 text-center w-full px-6">
        <h4 
          className="text-white font-black uppercase tracking-tight"
          style={{ fontSize: "24px" }}
        >
          And that’s intentional.
        </h4>
      </div>

    </section>
  );
};

export default SanctuaryTargetAudience;