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

const StandardVisualAction = () => {
  return (
    <section className="relative w-full bg-[#f4f1ea] py-32 px-8 md:px-16 lg:px-24 selection:bg-black/10 overflow-hidden">
      <FontStyles />
      
      <div className="max-w-[1400px] mx-auto">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={revealTransition}
          className="max-w-[700px] mx-auto text-[#1a1a1a] text-[18px] md:text-[20px] leading-[1.65]"
        >
          {/* TOP LABEL */}
          <p className="text-[#1a1a1a] font-mono text-[11px] tracking-[0.3em] uppercase mb-16">
            Why Repetition Rewires
          </p>

          <div className="mb-5 relative">
            {/* 🎯 DROP CAP 'I' */}
            <span 
              className="f-editorial float-left text-[95px] md:text-[115px] leading-[0.65] mr-4 md:mr-6 text-[#1a1a1a] mt-2"
            >
              I
            </span>
            
            {/* 🎯 THE HEADLINE HOOK */}
            <p className="f-editorial text-[24px] md:text-[28px] tracking-tight leading-[1.1] mb-12 text-[#1a1a1a]">
              dentity is the byproduct <br className="md:hidden" />
              <span className="f-editorial-italic">
                of <br/> repeated structure.
              </span>
            </p>
          </div>

          <div className="space-y-10 clear-both text-[#1a1a1a] font-light">
            <p>
              {"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}{"\u00A0"}A week of this is a programme. Two weeks is a habit. Four weeks 
              is identity. The reason most fitness experiences don't hold is they don't 
              last long enough for the rhythm to install. And they don't give you a 
              portable system to take home.
            </p>

            <p>
              Thybrid does both. The rhythm is identical for everyone in the room. 
              Same time, same training, same food, same recovery, same sleep 
              window. And it repeats every day. By week two the body stops 
              needing the bell. By week four the rhythm follows you home.
            </p>
          </div>

          {/* Hairline Divider */}
          <div className="border-b border-black/10 mt-20 w-24"></div>
        </m.div>
      </div>
    </section>
  );
};

export default StandardVisualAction;