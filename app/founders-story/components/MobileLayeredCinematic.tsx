"use client";

import React from "react";
import { motion as m } from "framer-motion";
import { images } from "@/app/images";

/**
 * THYBRID MOBILE MOTION CONFIG
 * Pure opacity reveal for zero layout shift and anchored stability.
 */
const transition = { duration: 1.2, ease: [0.16, 1, 0.3, 1] };

const MobileLayeredCinematic = () => {
  return (
    <section className="relative w-full bg-black pb-10 flex items-center justify-center selection:bg-white/20">
      
      {/* 1. CINEMATIC IMAGE LAYER */}
      <m.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={transition}
        className="relative z-10 w-full px-6"
      >
        <img 
          src={images.dFoundersStoryCinematic} 
          alt="Thybrid Focus"
          className="w-full h-auto block shadow-2xl"
          style={{ 
            maxWidth: "100%" 
          }}
        />
      </m.div>

    </section>
  );
};

export default MobileLayeredCinematic;