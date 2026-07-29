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

const StandardImageSlider = () => {
  return (
    <section className="relative w-full bg-[#f4f1ea] pb-15 px-8 md:px-16 lg:px-24 selection:bg-black/10 overflow-hidden">
      <FontStyles />
      
      <div className="max-w-[1400px] mx-auto">
        {/* TOP SECTION: THE ARC HEADLINE */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={revealTransition}
          className="mb-32"
        >
          <p className="text-[#1a1a1a] font-bold text-[11px] tracking-[0.3em] uppercase mb-12">
            The Arc
          </p>
          <h2 className="f-editorial text-[48px] md:text-[72px] text-[#1a1a1a] leading-[1.0] tracking-[-0.04em]">
            It will break you. <span className="f-editorial-italic">Then it rebuilds you.</span>
          </h2>
        </m.div>

        {/* THREE COLUMN GRID: THE WEEKS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12 lg:gap-24 items-start">
          
          {/* WEEK ONE */}
          <m.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...revealTransition, delay: 0.1 }}
          >
            <div className="border-t border-black/20 pt-8 mb-8">
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#1a1a1a] font-bold">Week One</p>
            </div>
            <p className="f-editorial text-[20px] md:text-[22px] text-[#333333] leading-[1.4] font-light">
              The first two days are harder than expected, and never for the reason you expect. 
              It isn't the training. It's the silence. By day four sleep changes. By day seven 
              the rhythm becomes a place you live.
            </p>
          </m.div>

          {/* WEEK TWO */}
          <m.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...revealTransition, delay: 0.2 }}
          >
            <div className="border-t border-black/20 pt-8 mb-8">
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#1a1a1a] font-bold">Week Two</p>
            </div>
            <p className="f-editorial text-[20px] md:text-[22px] text-[#333333] leading-[1.4] font-light">
              The body catches up. Numbers move. Resting heart rate drops. The morning run 
              stops feeling like a test. Most guests who came for a week extend here. They 
              can feel something genuinely shifting.
            </p>
          </m.div>

          {/* WEEK FOUR */}
          <m.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...revealTransition, delay: 0.3 }}
          >
            <div className="border-t border-black/20 pt-8 mb-8">
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#1a1a1a] font-bold">Week Four</p>
            </div>
            <p className="f-editorial text-[20px] md:text-[22px] text-[#333333] leading-[1.4] font-light">
              The operator who leaves is not the one who arrived. The work hasn't changed. 
              The company hasn't changed. The problem waiting at home hasn't changed. 
              The person carrying all of it has. That is the entire point.
            </p>
          </m.div>

        </div>
      </div>
    </section>
  );
};

export default StandardImageSlider;