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

const MobileApplySection = () => {
  return (
    <section className="relative w-full bg-[#0a0a0a] py-32 px-7 flex flex-col items-center justify-center text-center overflow-hidden selection:bg-white/10">
      <FontStyles />
      
      {/* Subtle brand glow - centered for focus */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(226,70,44,0.06)_0%,_transparent_75%)] pointer-events-none" />

      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={revealTransition}
        className="relative z-10 w-full max-w-[400px]"
      >
        <h2 className="f-editorial-light text-[38px] md:text-[44px] text-[#F3F0E8] leading-[1.1] mb-12 tracking-tight">
          We don't sell this. <br />
          <span className="f-editorial-accent italic">We protect it.</span>
        </h2>

        <m.a
          href="/apply"
          whileTap={{ scale: 0.97 }}
          className="bg-[#F3F0E8] text-[#0a0a0a] w-full py-5 rounded-full flex items-center justify-center gap-3 mb-10 transition-colors active:bg-white shadow-xl shadow-black/20"
        >
          <span className="font-bold text-[14px] uppercase tracking-[0.2em]">Apply Now</span>
          <svg 
            width="18" 
            height="14" 
            viewBox="0 0 18 14" 
            fill="none" 
          >
            <path d="M1 7H17M17 7L11 1M17 7L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </m.a>

        <div className="space-y-2">
          <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-white">
            By application only.
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-white">
            Reviewed personally within 24 hours.
          </p>
        </div>
      </m.div>
    </section>
  );
};

export default MobileApplySection;