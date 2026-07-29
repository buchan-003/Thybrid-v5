"use client";

import React from "react";

const MobileSanctuaryRhythm = () => {
  // Mobile-optimized typography locks
  const introSize = "13px";
  const headingSize = "32px";
  const listSize = "16px";

  return (
    <section className="w-full bg-[#000000] pt-8 px-6 flex flex-col items-start selection:bg-white/20">
      <div className="w-full max-w-[340px]">

        {/* 2. MAIN HEADING */}
        <h2 
          className="text-white font-black uppercase leading-[1.1] mb-8 tracking-tighter"
          style={{ fontSize: "24px" }}
        >
          Training
        </h2>

        {/* 3. BULLET LIST */}
        <ul 
          className="text-white/90 font-medium space-y-5 pl-2 tracking-tight"
          style={{ fontSize: "16px" }}
        >
          <li className="flex items-start gap-3">
            <span className="text-white">•</span>
            <span>Open air fully equipt functional fitness gym</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-white">•</span>
            <span>Full Body strength training area</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-white">•</span>
            <span>Conditioning equipment and training tools</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-white">•</span>
            <span>2 x Full size Muay Thai Rings</span>
          </li>
        </ul>

      </div>
    </section>
  );
};

export default MobileSanctuaryRhythm;