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
      font-family: 'EditorialNew';
      src: url('/assets/PPEditorialNew-UltralightItalic-BF644b214ff1e9b-0283fcc4a9d0e5fb.woff2') format('woff2');
      font-weight: 400;
      font-style: italic;
      font-display: swap;
    }

    .editorial-heading,
    .editorial-heading * {
      font-family: 'EditorialNew', serif !important;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
  `}} />
);

const FourPartAlignment = () => {
  // 🎯 The specific accent color from the Thybrid Brochure contrast
  const accentColor = "#E2462C"; 

  return (
    /* 🎯 Added rounded-t-[32px] for the top-only curve and removed all bottom rounding */
    <div className="relative w-full bg-[#f4f1ea] pt-15 px-8 md:px-16 lg:px-24 flex items-center selection:bg-black/10 rounded-t-[32px] overflow-hidden">
      <FontStyles />
      
      <div className="max-w-[1400px] w-full mx-auto">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={revealTransition}
        >
          {/* TOP LABEL */}
          <p className="text-[#8E8A84] text-[12px] md:text-[13px] tracking-[0.2em] uppercase font-semibold mb-12">
            THE FOUR-PART ALIGNMENT
          </p>

          {/* MAIN HEADLINE */}
          <h2 
            className="editorial-heading text-[50px] md:text-[72px] mb-12 text-[#1a1a1a] leading-[1.0]"
            style={{ letterSpacing: "-0.05em" }}
          >
            Most operators run two of these. <br />
            {/* 🎯 Accent color applied to the rare 'four' alignment [cite: 3] */}
            <span style={{ fontStyle: "italic", color: accentColor }}>
              Few run all four.
            </span>
          </h2>

          {/* BODY COPY */}
{/* BODY COPY */}
<div className="max-w-[750px]">
  <div className="text-[18px] text-[#333333] leading-[1.5] space-y-6 font-light">
    <p>
      There are four parts to the whole person, and they're meant to align. What we see more than ever are specialists, people who are brilliant in one area and running on empty in the others. You might arrive as one of them, and leave more whole than you thought you would.
    </p>
  </div>
</div>

{/* Wider Border */}
<div className="border-b border-black/40 mt-6 w-full"></div>
        </m.div>
      </div>
    </div>
  );
};

export default FourPartAlignment;