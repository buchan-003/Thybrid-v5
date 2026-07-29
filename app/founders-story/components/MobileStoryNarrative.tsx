"use client";

import React from "react";
import { motion as m } from "framer-motion";

/**
 * THYBRID MOBILE PREMIUM MOTION CONFIG
 */
const transition = { duration: 0.9, ease: [0.16, 1, 0.3, 1] };

const scrollProps = {
  initial: { opacity: 0, y: 15 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition
};

const MobileStoryNarrative = () => {
  return (
    <section className="w-full bg-black pt-16 pb-10 selection:bg-white/20">
      
      {/* Container with a subtle left border for an architectural feel */}
      <div className="mx-6 pl-3 border-l border-white/40">

        {/* 1. INITIAL BODY BLOCK */}
        <m.div 
          {...scrollProps}
          transition={{ ...transition, delay: 0.1 }}
          className="space-y-6 mb-12"
        >
          <p className="text-white leading-relaxed" style={{ fontSize: "14px" }}>
            For over a decade, I lived in cycles of addiction, self-destruction, and rebuilding. 
            I’d push forward, crash hard, rebuild again, repeating that pattern for nearly 12 years. 
            From the outside, things looked ambitious. On the inside, I was burning out physically, 
            mentally, and emotionally.
          </p>
          
          <p className="text-white leading-relaxed" style={{ fontSize: "14px" }}>
            In 2017, I came to Sam Roi Yot thinking I was just here to train Muay Thai. 
            What I actually found was something far more powerful:
          </p>
        </m.div>

        {/* 2. MAIN HEADING - 24px per demanding design */}
        <m.div 
          {...scrollProps}
          transition={{ ...transition, delay: 0.2 }}
          className="mb-12"
        >
          <h2
            className="text-white font-bold uppercase tracking-tighter leading-tight"
            style={{ fontSize: "24px" }}
          >
            silence, nature, structure, <br />
            community and perspective.
          </h2>
        </m.div>

        {/* 3. CLOSING PARAGRAPH */}
        <m.div
          {...scrollProps}
          transition={{ ...transition, delay: 0.3 }}
        >
          <p className="text-white leading-relaxed" style={{ fontSize: "14px" }}>
            It wasn’t just training. It was space to think. Temples, conversations with 
            people wiser than me, distance from noise, and an environment that forced 
            me to slow down and reset. It became the first place where I could actually 
            hear myself again.
          </p>
        </m.div>

      </div>
    </section>
  );
};

export default MobileStoryNarrative;