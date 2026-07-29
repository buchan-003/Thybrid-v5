"use client";

import React from "react";
import { images } from "@/app/images";

const SanctuaryRooms = () => {
  // Controlled height to keep it intentional and not full-screen
  const sectionHeight = "clamp(200px, 45vw, 220px)";
  const headingSize = "clamp(32px, 4vw, 56px)";
  const paragraphSize = "clamp(14px, 1.2vw, 18px)";

  return (
    <section 
      className="relative w-full overflow-hidden flex items-center justify-center bg-black"
      style={{ height: sectionHeight }}
    >
      {/* 1. BACKGROUND IMAGE LAYER */}
      <div className="absolute inset-0 z-0">
        <img 
          src={images.dSanctuaryImageOne} 
          alt="Thybrid Rooms"
          className="w-full h-full object-cover"
        />
        {/* Subtle overlay for text legibility */}

      </div>

      {/* 2. CONTENT LAYER (No pt/pb/px - purely centered) */}
      {/* 2. CONTENT LAYER (No pt/pb/px - purely centered) */}
      <div className="relative z-10 text-center flex flex-col items-center pt-10 pb-5 px-6">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[200px] bg-black/60 blur-[60px] rounded-[100%] -z-10" />
        <h2 
          className="font-black tracking-tight leading-none text-white mb-4 uppercase"
          style={{ fontSize: "24px" }}
        >
          A Place Designed for Performance
        </h2>
        
        <div 
          className="tracking-[0.05em] text-white leading-relaxed max-w-[600px]"
          style={{ fontSize: "14px" }}
        >
          <p className="mb-2">
            THYBRID sits inside Sam Roi Yot National Park on Thailand’s southern coast.
          </p>
          <p >
            Mountains rise behind the sanctuary. The ocean sits minutes away. <br />
            The environment is quiet, raw and powerful.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SanctuaryRooms;