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

    .f-editorial-light {
      font-family: 'EditorialLight', serif !important;
      -webkit-font-smoothing: antialiased;
    }

    .f-editorial-accent {
      font-family: 'EditorialAccent', serif !important;
      -webkit-font-smoothing: antialiased;
    }
  `}} />
);

const MobileBuiltHere = () => {
  const accentColor = "#8b4331"; // Luxury deeper earth tone

  return (
    <section className="relative w-full bg-[#080808] py-24 px-7 selection:bg-white/10 overflow-hidden">
      <FontStyles />
      
      <div className="max-w-[450px] mx-auto">
        {/* TOP LABEL */}
        <m.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={revealTransition}
          className="mb-10"
        >
          <p className="text-[#666666] text-[11px] tracking-[0.3em] uppercase font-semibold">
            WHAT GETS BUILT HERE
          </p>
        </m.div>

        {/* MAIN HEADLINE */}
        <m.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...revealTransition, delay: 0.1 }}
          className="f-editorial-light text-[32px] md:text-[38px] text-[#F3F0E8] leading-[1.1] tracking-[-0.04em] mb-12"
        >
          The training gets you in the room. <br />
          <span className="f-editorial-accent italic text-[#F3F0E8]">
            The room makes the training stick.
          </span>
        </m.h2>

        {/* CONTENT STACK */}
        <div className="space-y-8">
          <m.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...revealTransition, delay: 0.2 }}
            className="space-y-6 text-[16px] text-[#CCCCCC] leading-[1.7] font-light"
          >
            <p>Reaction Bank launched from this floor.</p>
            <p className="flex items-center gap-2">
              <img 
                src="/assets/Wodii_logo-a5f80cf9fa5bbee1.png"
                alt="Wodii"
                className="h-[14px] w-auto inline-block"
              />
              <span>was tested and launched inside Thybrid.</span>
            </p>
            <p>
              AI founders worked on each other's companies. Marketing operators met clothing brands 
              across the breakfast table.
            </p>
            <p>
              30% of applications come from existing guests. Founders bring their co-founders. 
              Operators bring the people they run their companies with.
            </p>
          </m.div>

          {/* DIVIDER & FOOTER */}
          <m.div 
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="w-full h-[1px] bg-white/10 origin-left mt-10"
          />

          <m.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...revealTransition, delay: 0.6 }}
            className="f-editorial-accent italic text-[20px]"
            style={{ color: accentColor }}
          >
            Real things happen here. <br />
            With names attached.
          </m.p>
        </div>
      </div>
    </section>
  );
};

export default MobileBuiltHere;