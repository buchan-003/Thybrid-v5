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

const takeaways = [
  {
    title: "Your ",
    accent: "numbers.",
    body: "Strength, conditioning, sleep, resting heart rate. Tracked. Yours."
  },
  {
    title: "Your ",
    accent: "rhythm.",
    body: "A schedule you can re-install at home without a coach."
  },
  {
    title: "Your ",
    accent: "standard.",
    body: "Discipline as default, not as effort."
  },
  {
    title: "Your ",
    accent: "peer group.",
    body: "A small number of operators who lived the same days you did."
  }
];

const WhatYouLeave = () => {
  return (
    <section className="relative w-full bg-[#f4f1ea] py-32 px-8 md:px-16 lg:px-24 selection:bg-black/10 overflow-hidden">
      <FontStyles />
      
      <div className="max-w-[1400px] mx-auto">
        {/* SECTION LABEL */}
        <m.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={revealTransition}
          className="mb-24"
        >
          <p className="text-[#1a1a1a] font-semibold text-[11px] tracking-[0.3em] uppercase mb-12">
            What you leave with
          </p>
        </m.div>

        {/* TAKEAWAY GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 lg:gap-x-32 gap-y-20">
          {takeaways.map((item, idx) => (
            <m.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...revealTransition, delay: idx * 0.1 }}
              className="border-t border-black/10 pt-10"
            >
              <h3 className="f-editorial font-[600] text-[32px] md:text-[42px] text-[#1a1a1a] leading-tight mb-6 tracking-tight">
                {item.title}
                <span className="f-editorial-italic">{item.accent}</span>
              </h3>
              <p className="text-[17px] font-[450] md:text-[19px] text-[#333333] leading-relaxed font-light">
                {item.body}
              </p>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatYouLeave;