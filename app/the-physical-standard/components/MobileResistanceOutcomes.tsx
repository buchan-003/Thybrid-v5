"use client";

import React from "react";

const MobileResistanceOutcomes = () => {
  return (
    <div className="w-full bg-black px-5 pt-8 pb-20 selection:bg-white/20">
      <div className="max-w-[360px] flex flex-col gap-10">
        
        {/* 1. Headline - Updated to new text */}
        <div className="w-full">
          <h2 
            className="font-black text-[32px] md:text-[36px] uppercase text-white tracking-[-0.02em]"
            style={{ 
              lineHeight: '112.99999999999999%', 
            }}
          >
            Why The Rhythm <br /> Works
          </h2>
        </div>

        {/* 2. Outcomes List - Updated to three paragraphs with bullet points */}
        <div className="w-full pl-2">
          <ul className="font-normal text-[16px] leading-[1.6] text-white space-y-8 list-none">
            <li className="flex items-start gap-4">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-white flex-shrink-0" />
              <span>Consistency changes people faster than intensity.</span>
            </li>
            <li className="flex items-start gap-4">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-white flex-shrink-0" />
              <span className="">
                Despite the structured rhythm, there is time throughout the day for reflection and focused work.
              </span>
            </li>
            <li className="flex items-start gap-4">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-white flex-shrink-0" />
              <span className="">
                Many guests continue running companies while staying at THYBRID.
              </span>
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
};

export default MobileResistanceOutcomes;