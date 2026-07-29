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
      font-family: 'EditorialNew';
      src: url('/assets/PPEditorialNew-Ultralight-BF644b21500d0c0-2576ed163ee0f048.woff2') format('woff2');
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }

    @font-face {
      font-family: 'EditorialNewItalic';
      src: url('/assets/PPEditorialNew-UltralightItalic-BF644b214ff1e9b-0283fcc4a9d0e5fb.woff2') format('woff2');
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }

    .f-editorial {
      font-family: 'EditorialNew', serif !important;
      -webkit-font-smoothing: antialiased;
    }

    .f-editorial-italic {
      font-family: 'EditorialNewItalic', serif !important;
      font-style: normal !important;
    }
  `}} />
);

const ApplySection = () => {
  return (
    <section className="relative w-full bg-[#11100c] py-48 px-8 flex flex-col items-center justify-center text-center overflow-hidden selection:bg-white/10">
      <FontStyles />
      
      {/* Subtle brand glow - centered for focus */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(226,70,44,0.04)_0%,_transparent_70%)] pointer-events-none" />

      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={revealTransition}
        className="relative z-10"
      >
        <h2 className="f-editorial text-[42px] md:text-[60px] text-[#F3F0E8] leading-[1.1] mb-16 tracking-tight max-w-[1000px]">
          <span className="f-editorial-italic">The system is the product. </span> 
          Everything else <br className="hidden md:block" />  is delivery.
        </h2>

        <m.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="bg-[#F3F0E8] text-[#0a0a0a] px-12 py-5 rounded-full flex items-center gap-3 mx-auto mb-12 group transition-all duration-500 hover:bg-white shadow-xl shadow-black/40"
        >
          <span className="font-bold text-[15px] tracking-widest uppercase">Apply</span>
          <svg 
            width="18" 
            height="14" 
            viewBox="0 0 18 14" 
            fill="none" 
            className="group-hover:translate-x-1 transition-transform"
          >
            <path d="M1 7H17M17 7L11 1M17 7L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </m.button>

        <p className="font-mono text-[10px] md:text-[11px] tracking-[0.3em] text-[#666666]">
          One week minimum. By application.
        </p>
      </m.div>
    </section>
  );
};

export default ApplySection;