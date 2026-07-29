"use client";

import React from "react";
import { motion as m } from "framer-motion";

const revealTransition = {
  duration: 1.2,
  ease: [0.22, 1, 0.36, 1],
};

const FontStyles = () => (
  <style dangerouslySetInnerHTML={{ __html: `
    @font-face {
      font-family: 'EditorialLight';
      src: url('/assets/PPEditorialNew-Ultralight-BF644b21500d0c0-2576ed163ee0f048.woff2') format('woff2');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }
    
    @font-face {
      font-family: 'EditorialAccent';
      src: url('/assets/PPEditorialNew-UltraboldItalic-BF644b214faef01-dc287bce43cb3471.woff2') format('woff2');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }

    .editorial-light {
      font-family: 'EditorialLight', serif !important;
      -webkit-font-smoothing: antialiased;
    }

    .editorial-accent {
      font-family: 'EditorialAccent', serif !important;
      -webkit-font-smoothing: antialiased;
    }
  `}} />
);

const BuiltHere = () => {
  const accentColor = "#8b4331"; // Using the deeper earth tone for luxury contrast on black

  return (
    <section className="relative w-full bg-[#080808] py-32 px-8 md:px-16 lg:px-24 selection:bg-white/10">
      <FontStyles />
      
      <div className="max-w-[1400px] mx-auto">
        {/* TOP LABEL */}
        <m.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={revealTransition}
        >
          <p className="text-[#666666] text-[12px] tracking-[0.3em] uppercase font-semibold mb-12">
            WHAT GETS BUILT HERE
          </p>
        </m.div>

        {/* MAIN HEADLINE */}
        <m.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...revealTransition, delay: 0.1 }}
          className="editorial-light text-[42px] md:text-[68px] text-[#F3F0E8] leading-[1.1] tracking-[-0.04em] mb-16 max-w-[1100px]"
        >
          The training is what gets you in the room. <br />
          <span className="editorial-accent italic text-[#F3F0E8]">
            The room is what makes the training stick.
          </span>
        </m.h2>

        {/* CONTENT GRID */}
        <div className="max-w-[850px] space-y-10">
          <m.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...revealTransition, delay: 0.2 }}
            className="space-y-6 text-[18px] md:text-[20px] text-[#CCCCCC] leading-[1.6] font-light"
          >
            <p>Reaction Bank launched from this floor.</p>
            <p>
  <a 
    href="https://wodii.ai" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <img 
      src="/assets/Wodii_logo-a5f80cf9fa5bbee1.png"
      alt="Wodii"
      className="inline-block h-[16px] mx-1 align-middle"
    />
  </a>
  was tested and launched from inside Thybrid.
</p>
            <p>
              AI founders worked on each other's companies. Marketing operators met clothing brands 
              across the breakfast table. Small business owners learned scale from operators 
              ten years ahead of them.
            </p>
            <p>
              30% of applications come from existing guests. Founders bring their co-founders. 
              Operators bring the people they run their companies with. Some guests structure 
              their year around it. Others book again the moment they leave.
            </p>
          </m.div>

          {/* DIVIDER & ACCENT FOOTER */}
          <m.div 
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="w-full h-[1px] bg-white/10 origin-left"
          />

          <m.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...revealTransition, delay: 0.6 }}
            className="editorial-accent italic text-[20px] md:text-[24px]"
            style={{ color: accentColor }}
          >
            Real things happen here. With names attached.
          </m.p>
        </div>
      </div>
    </section>
  );
};

export default BuiltHere;