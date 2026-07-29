"use client";

import React from "react";
import { motion as m } from "framer-motion";

const revealTransition = {
  duration: 1.4,
  ease: [0.19, 1, 0.22, 1],
};

const FontStyles = () => (
  <style dangerouslySetInnerHTML={{ __html: `
    /* 1. Numbers: Lust Pro Didone */
    @font-face {
      font-family: 'LustNumbers';
      src: url('/assets/lustprodidone-no2-33305e8980e98d3d.woff2') format('woff2');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }

    /* 2. FORCED PRESS FONT: Ultralight Italic */
    /* Added a version param to force a fresh pull from the server */
    @font-face {
      font-family: 'PressUltraItalic';
      src: url('/assets/PPEditorialNew-UltralightItalic-BF644b214ff1e9b-0a2c7ace3b764f3e.woff2') format('woff2');
      font-weight: 100 !important;
      font-style: normal !important;
      font-display: block;
    }

    /* 3. Accent: Ultrabold Italic */
    @font-face {
      font-family: 'HeavyAccent';
      src: url('/assets/PPEditorialNew-UltraboldItalic-BF644b214faef01-dc287bce43cb3471.woff2') format('woff2');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }

    .f-numbers { font-family: 'LustNumbers', serif !important; }
    
    /* Applying the forced font to the press links */
    .f-press-forced { 
      font-family: 'PressUltraItalic', Times, serif !important; 
      font-weight: 100 !important;
      font-style: normal !important;
      text-transform: none;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .f-accent { font-family: 'HeavyAccent', serif !important; }
  `}} />
);

const GalleryMetrics = () => {
  return (
    <section className="relative w-full bg-[#f4f1ea] py-32 px-8 md:px-16 lg:px-24 selection:bg-white/10 overflow-hidden">
      <FontStyles />
      
      
      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* HEADER */}
        <m.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={revealTransition}
          className="mb-24 flex items-center gap-8 justify-center"
        >
          <div className="flex-grow h-[1px] bg-white/10 max-w-[100px]" />
          <p className="text-black text-[11px] tracking-[0.5em] uppercase font-bold whitespace-nowrap">
            THE NUMBERS
          </p>
          <div className="flex-grow h-[1px] bg-white/10 max-w-[100px]" />
        </m.div>

        {/* NUMBERS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-20 text-center items-start">
          <m.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={revealTransition}
          >
            <h3 className="f-numbers text-[72px] md:text-[88px] leading-none text-black mb-6">
              500
            </h3>
            <p className="f-accent text-[16px] md:text-[17px] text-black max-w-[220px] mx-auto">
              guests since opening, August 2024.
            </p>
          </m.div>

          <m.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...revealTransition, delay: 0.1 }}
          >
            <h4 className="f-numbers text-[72px] md:text-[88px] leading-none text-black mb-6">25+</h4>
            <p className="f-accent text-[16px] md:text-[17px] text-black">
              nationalities in the room.
            </p>
          </m.div>

          <m.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...revealTransition, delay: 0.2 }}
          >
            <h4 className="f-numbers text-[72px] md:text-[88px] leading-none text-black mb-6">72%</h4>
            <p className="f-accent text-[16px] md:text-[17px] text-black">
              return or extend their stay.
            </p>
          </m.div>
        </div>


        {/* FINAL STATEMENT */}
        <m.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={revealTransition}
          className="text-center"
        >
          <p className="f-accent text-[32px] md:text-[38px] leading-[1.1] text-black">
            Operating since August 2024. <br />
            <span className="text-black font-light not-italic text-[13px] tracking-[0.2em] uppercase block mt-10 opacity-50">
              Facility Operational Since 2010
            </span>
          </p>
        </m.div>
      </div>
    </section>
  );
};

export default GalleryMetrics;