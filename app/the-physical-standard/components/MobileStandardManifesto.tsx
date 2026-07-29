"use client";

import React from "react";
import { images } from "@/app/images";

const MobileStandardManifesto = () => {
  return (
    <section className="relative w-full h-[300px] overflow-hidden flex flex-col items-center justify-center">
      
      {/* 1. BACKGROUND IMAGE LAYER */}
      <div className="absolute inset-0 z-0">
        <img 
          src={images.dStandardImageOne}
          alt="Training Background"
          className="w-full h-full object-cover " 
          style={{ objectPosition: "80% center" }}
        />
      </div>

      {/* 2. HEADER BLOCK (Fixed Width per CSS) */}
      <div 
        className="relative z-10"
        style={{ 
          width: '372px', 
          height: '58px'
        }}
      >
        <h2 
          className="font-['Geist'] font-[800] text-[24px] text-white text-center"
          style={{ 
            lineHeight: '110%',
            letterSpacing: '-0.02em'
          }}
        >
          Running.<br /> Combat.<br />
          Strength and conditioning.
        </h2>
      </div>

    </section>
  );
};

export default MobileStandardManifesto;