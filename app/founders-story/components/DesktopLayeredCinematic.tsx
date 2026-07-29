"use client";

import React from "react";
import { motion as m } from "framer-motion";
import { images } from "@/app/images";

/**
 * THYBRID PREMIUM MOTION CONFIG
 * Sharp, high-end transitions that respect the existing layout.
 */
const transition = { duration: 1.1, ease: [0.16, 1, 0.3, 1] };

const DesktopLayeredCinematic = () => {
  return (
    <section className="relative w-full h-auto pb-5 overflow-hidden flex items-center justify-center">
      
      {/* 1. BACKGROUND LAYER (Full Bleed) */}
      <m.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "linear" }}
        className="absolute left-0 right-0 top-1/2 -translate-y-1/2 z-0"
      >
        <img 
          src={images.dFoundersStoryBgThybridLogo}
          alt="Cinematic Background"
          className="w-full h-auto object-cover object-center"
        />
      </m.div>

      {/* 2. FOREGROUND LAYER (Fixed 707px) */}
      <m.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ ...transition, delay: 0.2 }}
        className="relative z-10 shadow-2xl mr-18"
      >
        <img 
          src={images.dFoundersStoryCinematic} 
          alt="Runner Focus"
          className="h-auto block"
          style={{ 
            width: "707px",
            maxWidth: "90vw" 
          }}
        />
      </m.div>

    </section>
  );
};

export default DesktopLayeredCinematic;