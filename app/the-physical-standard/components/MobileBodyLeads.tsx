"use client";

import React from "react";
import { images } from "@/app/images";

const MobileRhythmSection = () => {
  return (
    <section className="w-full bg-black flex flex-col selection:bg-white/20">
    
            {/* 2. MIDDLE SECTION – HERO IMAGE */}
      <div className="relative w-full h-[400px] px-5">
        <img 
          src={images.dSliderImageThree}
          alt="Thybrid Morning Rhythm"
          className="w-full h-full object-cover"
          style={{ objectPosition: "60% center" }}
        />

      </div>
       
             {/* 3. BOTTOM SECTION – RHYTHMIC TEXT BLOCKS */}
      <div className="bg-black pt-12 pb-12 px-5">
        <div className="max-w-[300px]">
          <p 
            className="font-['Geist'] text-white"
            style={{ 
              fontSize: 'clamp(16px, 5.5vw, 16px)', 
              lineHeight: '160%',
              letterSpacing: '-0.01em'
            }}
          >
            <span className="block mb-0">
              <span className="text-white">
                The Physical Standard sets the tone. <br />
                The rest of the day follows.
              </span>
            </span>
          </p>
        </div>
      </div>

     {/* 2. MIDDLE SECTION – HERO IMAGE */}
      <div className="relative w-full h-[400px] px-5">
        <img 
          src={images.dSliderImageTwo}
          alt="Thybrid Morning Rhythm"
          className="w-full h-full object-cover"
          style={{ objectPosition: "70% center" }}
        />

      </div>

                   {/* 3. BOTTOM SECTION – RHYTHMIC TEXT BLOCKS */}
{/* 3. BOTTOM SECTION – RHYTHMIC TEXT BLOCKS */}
      <div className="bg-black pt-12 pb-8 px-5">
        <div className="max-w-[340px]">
          <p 
            className="font-['Geist'] text-white"
            style={{ 
              fontSize: 'clamp(16px, 5.5vw, 16px)', 
              lineHeight: '160%',
              letterSpacing: '-0.01em'
            }}
          >
            <span className="block mb-0 font-black uppercase text-[18px] tracking-tight">
              The Physical Standard
            </span>
            <span className="block mt-2">
              The Physical Standard is not a class.<br />
              It’s not optional.
            </span>
          </p>
        </div>
      </div>

      <div className="bg-black pb-12 px-5">
        <div className="max-w-[340px]">
          <p 
            className="font-['Geist'] text-white"
            style={{ 
              fontSize: 'clamp(16px, 5.5vw, 16px)', 
              lineHeight: '160%',
              letterSpacing: '-0.01em'
            }}
          >
            <span className="block mb-0">
              It’s the anchor point of the day.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default MobileRhythmSection;