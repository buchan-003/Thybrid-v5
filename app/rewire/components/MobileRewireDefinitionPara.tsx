"use client";

import React from "react";
import { motion as m } from "framer-motion";

const MobileRewireDefinitionPara = () => {
  // Pure opacity transition for mobile stability
  const revealTransition = {
    duration: 1.2,
    ease: [0.22, 1, 0.36, 1],
  };

  return (
    <section className="relative w-full h-auto min-h-[100px] overflow-hidden bg-black flex flex-col items-center justify-start pt-10 text-center selection:bg-white/20">
      
      {/* Content Overlay */}
      <div className="relative z-10 w-full flex flex-col items-center">
        
        {/* Header - Updated Text */}
        <m.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={revealTransition}
          className="font-black uppercase text-white text-[24px] tracking-tight leading-none mt-5"
        >
          The Network That Happens Naturally
        </m.h2>
      </div>

    </section>
  );
};

export default MobileRewireDefinitionPara;