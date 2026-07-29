"use client";

import React from "react";

const SanctuaryPhilosophy = () => {
  // Precision clamping for editorial layout
  const sidePadding = "clamp(40px, 8vw, 120px)";
  const sectionHeight = "clamp(200px, 35vw, 220px)";
  const headingSize = "clamp(32px, 4.5vw, 68px)";
  const paragraphSize = "clamp(15px, 1.2vw, 19px)";

  return (
    <section 
      className="w-full bg-[#000000] text-white flex flex-col justify-center"
      style={{ height: sectionHeight, paddingLeft: sidePadding, paddingRight: sidePadding }}
    >
      <div className="max-w-[1440px] mx-auto w-full">
        {/* PARAGRAPH: Clean, high-readability, anchored left */}
          <div className="flex flex-col items-center gap-4">
            <a href="#apply" className="group text-white text-[14px] font-black uppercase tracking-[0.15em] no-underline">
              <span className="border-b border-white pb-1">Apply to stay at Thybrid</span>
              <span className="ml-1 inline-block transition-transform duration-300 group-hover:-rotate-45">→</span>
            </a>
            <span className="text-white text-[10px] font-medium uppercase tracking-wider">
              *Applications are reviewed. This is not for everyone
            </span>
          </div>

      </div>
    </section>
  );
};

export default SanctuaryPhilosophy;