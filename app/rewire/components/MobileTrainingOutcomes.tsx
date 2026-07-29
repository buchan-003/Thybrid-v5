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
      -webkit-font-smoothing: antialiased;
    }
  `}} />
);

const MobileFourPartAlignment = () => {
  const accentColor = "#E2462C"; 

  return (
    <div className="relative w-full bg-[#f4f1ea] py-24 px-7 selection:bg-black/10 rounded-t-[32px] overflow-hidden">
      <FontStyles />
      
      <div className="w-full max-w-[450px] mx-auto">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={revealTransition}
        >
          {/* TOP LABEL */}
          <p className="text-[#8E8A84] text-[11px] tracking-[0.3em] uppercase font-semibold mb-10">
            THE FOUR-PART ALIGNMENT
          </p>

          {/* MAIN HEADLINE */}
          <h2 
            className="f-editorial text-[42px] leading-[1.05] tracking-[-0.04em] mb-10 text-[#1a1a1a]"
          >
            Most operators run <br />
            two of these. <br />
            <span className="f-editorial-italic" style={{ color: accentColor }}>
              Few run all four.
            </span>
          </h2>

          {/* BODY COPY */}
          <div className="space-y-6">
            <p className="text-[17px] text-[#333333] leading-[1.6] font-light">
              There are four parts to the whole person, and they're meant to align. What we see more than ever are specialists, people who are brilliant in one area and running on empty in the others. You might arrive as one of them, and leave more whole than you thought you would.
            </p>
          </div>

          {/* Decorative Divider */}
          <div className="border-b border-black/20 mt-12 w-full"></div>
        </m.div>
      </div>
    </div>
  );
};

export default MobileFourPartAlignment;