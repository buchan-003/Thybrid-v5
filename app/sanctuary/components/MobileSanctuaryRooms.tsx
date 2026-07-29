"use client";

import React from "react";
import { images } from "@/app/images";

const MobileSanctuaryRooms = () => {
  // Mobile-specific height to ensure it doesn't feel squashed
  const mobileHeight = "250px";

  return (
    <section 
      className="relative w-full overflow-hidden flex items-center justify-center bg-black"
      style={{ height: mobileHeight }}
    >
      {/* 1. BACKGROUND IMAGE LAYER */}
      <div className="absolute inset-0 z-0">
        <img 
          src={images.dSanctuaryImageOne} 
          alt="Thybrid Rooms Mobile"
          className="w-full h-full object-cover"

        />
      </div>

{/* 2. CONTENT LAYER (Centered for Mobile) */}
      <div className="relative z-10 text-center flex flex-col items-center px-6 pt-10 pb-10">
        
        {/* Dark Ellipse Glow for Mobile Legibility */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[180px] bg-black/70 blur-[50px] rounded-[100%] -z-10" />

        <h2 
          className="font-black tracking-tight leading-none text-white mb-4 uppercase"
          style={{ fontSize: "24px" }}
        >
          A Place Designed for Performance
        </h2>
        
        <div 
          className="font-regular tracking-tight text-white/95 leading-relaxed max-w-[320px]"
          style={{ fontSize: "14px" }}
        >
          <p className="mb-2">
            THYBRID sits inside Sam Roi Yot National Park on Thailand’s southern coast.
          </p>
          <p className="">
            Mountains rise behind the sanctuary. <br /> The ocean sits minutes away. <br />
            The environment is quiet, raw and powerful.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MobileSanctuaryRooms;