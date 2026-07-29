"use client";

import React from "react";
import { images } from "@/app/images";

const MobileVisualTwo = () => {
  return (
    <section className="relative w-full bg-black py-5 selection:bg-white/20">
      
      {/* 1. COLUMN CONTAINER */}
      <div className="flex flex-col gap-10 px-6 max-w-[500px] mx-auto">
        
        {/* FRAME 01 */}
        <div className="flex flex-col gap-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-white/10 shadow-2xl">
            <img 
              src={images.dFoundersStoryVisualTwo} 
              className="w-full h-full object-cover"
              alt="The Before"
            />
          </div>
          <p className="text-white font-bold uppercase tracking-tighter leading-tight" style={{ fontSize: "24px" }}>
            Because I lived the before.
          </p>
        </div>

        {/* FRAME 02 */}
        <div className="flex flex-col gap-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-white/10 shadow-2xl">
            <img 
              src={images.dFoundersStoryVisualFour} 
              className="w-full h-full object-cover"
              alt="The After"
            />
          </div>
          <p className="text-white font-bold uppercase tracking-tighter leading-tight" style={{ fontSize: "24px" }}>
            And I’m living the after.
          </p>
        </div>

        {/* FRAME 03 */}
        <div className="flex flex-col gap-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-white/10 shadow-2xl">
            <img 
              src={images.dFoundersStoryVisualThree} 
              className="w-full h-full object-cover"
              alt="The Possibility"
            />
          </div>
          <p className="text-white font-bold uppercase tracking-tighter leading-tight" style={{ fontSize: "24px" }}>
            And I know what’s possible <br /> when you give yourself <br /> the right  environment to evolve.
          </p>
        </div>

      </div>
    </section>
  );
};

export default MobileVisualTwo;