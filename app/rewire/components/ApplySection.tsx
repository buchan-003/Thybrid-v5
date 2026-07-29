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

const ApplySection = () => {
  return (
    <section className="relative w-full bg-[#11100c] py-40 px-8 flex flex-col items-center justify-center text-center overflow-hidden">
      <FontStyles />
      
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(226,70,44,0.03)_0%,_transparent_70%)] pointer-events-none" />

      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={revealTransition}
        className="relative z-10"
      >
        <h2 className="editorial-light text-[42px] md:text-[64px] text-[#F3F0E8] leading-tight mb-12 tracking-tight">
          We don't sell this. <span className="editorial-accent italic">We protect it.</span>
        </h2>

        <m.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="bg-[#F3F0E8] text-[#0a0a0a] px-10 py-5 rounded-full flex items-center gap-3 mx-auto mb-10 group transition-colors hover:bg-white"
        >
          <span className="font-medium text-[15px] tracking-wide">Apply</span>
          <svg 
            width="18" 
            height="14" 
            viewBox="0 0 18 14" 
            fill="none" 
            className="group-hover:translate-x-1 transition-transform"
          >
            <path d="M1 7H17M17 7L11 1M17 7L11 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </m.button>

        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#666666]">
          By application. Reviewed personally within 24 hours.
        </p>
      </m.div>
    </section>
  );
};

// 🎯 This line fixes the "symbol-not-found" error
export default ApplySection;