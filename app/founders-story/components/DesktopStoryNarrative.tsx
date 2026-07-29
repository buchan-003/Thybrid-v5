"use client";

import React from "react";
import { motion as m } from "framer-motion";

/**
 * THYBRID PREMIUM MOTION CONFIG
 */
const transition = { duration: 0.9, ease: [0.16, 1, 0.3, 1] };

const scrollProps = {
  initial: { opacity: 0, y: 15 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition
};

const DesktopStoryNarrative = () => {
  return (
    <section className="w-full bg-black pt-20 pb-10 selection:bg-white/0">
      <div className="max-w-[850px] mx-auto px-6 border-l border-white/40 ml-20">
        
        {/* BODY TEXT SECTION */}
        <m.div 
          {...scrollProps}
          transition={{ ...transition, delay: 0.1 }}
          className="space-y-4 mb-10"
        >
          <p className="text-white/80 leading-relaxed" style={{ fontSize: "14px" }}>
            For over a decade, I lived in cycles of addiction, self-destruction, and rebuilding. 
            I’d push forward, crash hard, rebuild again, repeating that pattern for nearly 12 years. 
            From the outside, things looked ambitious. On the inside, I was burning out physically, 
            mentally, and emotionally.
          </p>
          
          <p className="text-white/80 leading-relaxed" style={{ fontSize: "14px" }}>
            In 2017, I came to Sam Roi Yot thinking I was just here to train Muay Thai.
          </p>

          <p className="text-white/80 leading-relaxed" style={{ fontSize: "14px" }}>
            What I actually found was something far more powerful:
          </p>
        </m.div>

        {/* HEADING SECTION */}
        <m.div 
          {...scrollProps}
          transition={{ ...transition, delay: 0.3 }}
          className="mb-10"
        >
          <h2
            className="text-white font-bold uppercase tracking-tighter leading-none"
            style={{ fontSize: "24px" }}
          >
            silence, nature, structure, <br />
            community and perspective.
          </h2>
        </m.div>

        {/* CLOSING SECTION */}
        <m.div
          {...scrollProps}
          transition={{ ...transition, delay: 0.4 }}
        >
          <p className="text-white/80 leading-relaxed" style={{ fontSize: "14px" }}>
            It wasn’t just training. It was space to think.
            Temples, conversations with people wiser than me, distance from 
            noise, and an environment that forced me to slow down and reset. 
            It became the first place where I could actually hear myself again.
          </p>
        </m.div>

      </div>
    </section>
  );
};

export default DesktopStoryNarrative;