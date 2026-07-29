"use client";

import React from "react";
import { images } from "@/app/images";

const DesktopVisualTwo = () => {
  return (
    <section className="relative w-full min-h-[140vh] bg-black flex items-center justify-center">
      
      <div className="relative w-full max-w-[1400px] grid grid-cols-12 gap-8 px-10">
        
        {/* FRAME 01 (Top → overlaps INTO center) */}
        <div className="col-span-4 flex flex-col gap-6 -translate-y-80 relative z-30">
          <div className="aspect-[4/5] w-full overflow-hidden border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
            <img 
              src={images.dFoundersStoryVisualTwo} 
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
          <p className="text-white font-bold uppercase tracking-tighter leading-tight text-[22px]">
            Because I lived the before.
          </p>
        </div>

        {/* FRAME 02 (pulled UP slightly so overlap happens) */}
        <div className="col-span-4 flex flex-col gap-6 -translate-y-10 relative z-20">
          <div className="aspect-[4/5] w-full overflow-hidden border border-white/10 shadow-2xl">
            <img 
              src={images.dFoundersStoryVisualFour} 
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
          <p className="text-white font-bold uppercase tracking-tighter leading-tight text-[22px]">
            And I’m living the after.
          </p>
        </div>

        {/* FRAME 03 */}
        <div className="col-span-4 flex flex-col gap-6 translate-y-60 relative z-10">
          <div className="aspect-[4/5] w-full overflow-hidden border border-white/10">
            <img 
              src={images.dFoundersStoryVisualThree} 
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
          <p className="text-white font-bold uppercase tracking-tighter leading-tight max-w-[500px] text-[22px]">
            And I know what’s possible when you give yourself the right environment to evolve.
          </p>
        </div>

      </div>
    </section>
  );
};

export default DesktopVisualTwo;