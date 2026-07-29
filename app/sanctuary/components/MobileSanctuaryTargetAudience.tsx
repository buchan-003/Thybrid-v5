"use client";

import React from "react";
import { images } from "@/app/images";

const MobileSanctuaryTargetAudience = () => {
  // Mobile-specific typography
  const headingSize = "24px";
  const listSize = "16px";
  const footerSize = "24px";

  return (
    <section className="relative w-full min-h-[500px] bg-black overflow-hidden flex flex-col selection:bg-white/20">
      
      {/* 1. FULL-BLEED BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <img 
          src={images.mSanctuaryImageThree}
          alt="Coastal Landscape Mobile"
          className="w-full h-full object-cover opacity-100"
        />
      </div>

      {/* 2. CONTENT CONTAINER */}
      <div className="relative z-20 flex flex-col px-6 pt-5 pb-16 h-full flex-grow">
        {/* LEFT COLUMN CONTENT (Stacked Top) */}
        <div className="flex flex-col gap-5 mb-16 max-w-[350px]">
          <h3 className="text-white font-black uppercase" style={{ fontSize: "24px" }}>
            This is for people who:
          </h3>
          <ul className="text-white/90 space-y-5 font-medium tracking-tight ml-2" style={{ fontSize: listSize }}>
            <li>• Respect discipline</li>
            <li>• Value standards over comfort</li>
            <li>• Want fewer inputs, not more</li>
            <li>• Are willing to show up daily</li>
          </ul>
        </div>

        {/* RIGHT COLUMN CONTENT (Stacked Bottom) */}
        <div className="flex flex-col gap-5 max-w-[300px]">
          <h3 className="text-[#7F7F7F]/80 font-black uppercase" style={{ fontSize: "24px" }}>
            If you’re looking for:
          </h3>
          <ul className="text-[#7F7F7F]/70 space-y-4 font-medium tracking-tight ml-2" style={{ fontSize: listSize }}>
            <li>• A holiday</li>
            <li>• Entertainment</li>
            <li>• Comfort without effort</li>
          </ul>
          <p className="text-[#7F7F7F]/80 font-black uppercase mt-2" style={{ fontSize: "24px" }}>
            This won’t suit you
          </p>
        </div>

        {/* BOTTOM STATEMENT */}
        <div className="mt-15">
          <h4 
            className="text-white font-black uppercase leading-tight tracking-tight"
            style={{ fontSize: "24px" }}
          >
            And that’s intentional.
          </h4>
        </div>

      </div>
    </section>
  );
};

export default MobileSanctuaryTargetAudience;