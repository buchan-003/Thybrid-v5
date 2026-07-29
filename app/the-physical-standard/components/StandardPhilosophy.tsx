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

const StandardPhilosophy = () => {
  return (
    <section className="relative w-full bg-[#f4f1ea] py-32 px-8 md:px-16 lg:px-24 rounded-t-[32px] overflow-hidden selection:bg-black/10">
      <FontStyles />
      
      <div className="max-w-[1400px] mx-auto text-center">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={revealTransition}
        >
          {/* TOP LABEL */}
          <p className="text-[#8E8A84] text-[12px] md:text-[13px] tracking-[0.2em] uppercase font-semibold mb-12">
            THE STANDARD
          </p>

          {/* MAIN PHILOSOPHY HEADLINE */}
          <h2 
            className="f-editorial text-[42px] md:text-[68px] text-[#1a1a1a] leading-[1.05] tracking-[-0.04em] mb-12 max-w-[1200px] mx-auto"
          >
            The Physical Standard is not a number to hit. <br className="hidden md:block" />
            <span className="f-editorial-italic">
                It is you, showing up for yourself.
            </span>
          </h2>

          {/* BODY CONTENT */}
          <div className="max-w-[800px] mx-auto">
            <div className="text-[17px] md:text-[19px] text-[#333333] leading-[1.6] space-y-8 font-light">
              <p>
                Every guest is measured on arrival. Strength, conditioning, basic capacity. <br/>
                Re-measured weekly. The number moves, or it doesn't. If it doesn't, <br/> the rest 
                of the system isn't working, and we adjust. <br/> There is no fitness test to pass to be admitted. <br/> The Standard is not why 
                you came. It's the proof that you went.
              </p>
            </div>
          </div>

          {/* DECORATIVE HAIRLINE DIVIDER */}
          <div className="border-b border-black/10 mt-20 w-full max-w-[100px] mx-auto"></div>
        </m.div>
      </div>
    </section>
  );
};

export default StandardPhilosophy;