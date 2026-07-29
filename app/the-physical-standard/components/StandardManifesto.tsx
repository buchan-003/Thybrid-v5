"use client";

import React from "react";

const StandardManifesto = () => {
  return (
    <div className="relative w-full h-[370px] bg-black overflow-hidden m-0 p-0 selection:bg-white/20">
      
      {/* Container to handle the horizontal centering logic from Figma */}
      <div className="relative max-w-[1440px] mx-auto h-full">
        
        {/* NEW HEADER & PARAGRAPH BLOCK */}
        <div 
          className="absolute left-1/2 -translate-x-1/2 text-center"
          style={{ top: '90px', width: '100%', maxWidth: '800px' }}
        >
          <h2 className="font-['Geist'] font-black text-[clamp(32px,4vw,25px)] uppercase text-white leading-none mb-2">
            THE RHYTHM
          </h2>
          <p className="font-['Geist'] font-normal text-[clamp(16px,1.2vw,16px)] text-white max-w-[600px] mx-auto leading-relaxed">
            Thybrid is built around a non-negotiable rhythm.
          </p>
        </div>

        {/* Left Text Block with Dual-Tone Color Treatment */}
        <div 
          className="absolute left-1/2"
          style={{ 
            width: '201px', 
            height: '63px',
            marginLeft: '-384px', // calc(50% - 201px/2 - 283.5px)
            top: '240px' // Adjusted top to accommodate the new header above
          }}
        >
          <p 
            className="font-['Geist'] font-[500] text-[16px] text-white"
            style={{ lineHeight: '130%' }}
          >
            <span>You wake</span> <span style={{ color: '#7F7F7F' }}>to the bell.</span><br />
            <span>You move</span> <span style={{ color: '#7F7F7F' }}>before you think.</span><br />
            <span>You train</span> <span style={{ color: '#7F7F7F' }}>before you work.</span>
          </p>
        </div>

        {/* Right Text Block: Solid White */}
        <div 
          className="absolute left-1/2"
          style={{ 
            width: '277px', 
            height: '42px',
            marginLeft: '107px', // calc(50% - 277px/2 + 245.5px)
            top: '261px', // Adjusted top +21px delta from left block
          }}
        >
          <p 
            className="font-['Geist'] font-[500] text-[16px] text-right text-white"
            style={{ lineHeight: '130%' }}
          >
            The Physical Standard sets the tone. The rest of the day follows.
          </p>
        </div>

      </div>
    </div>
  );
};

export default StandardManifesto;