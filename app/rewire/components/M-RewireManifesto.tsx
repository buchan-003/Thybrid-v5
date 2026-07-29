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

    .y-drop-cap {
      font-family: 'EditorialNew', serif !important;
      font-weight: 400 !important;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
  `}} />
);

const MobileRewireManifesto = () => {
  // Matching the specific accent color from Desktop
  const accentColor = "#E2462C"; 

  return (
    <section className="relative w-full bg-black py-24 px-7 selection:bg-white/20 overflow-hidden">
      <FontStyles />
      
      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={revealTransition}
        className="w-full max-w-[450px] mx-auto text-[#D4D4D4] text-[17px] leading-[1.7]"
        style={{ fontFamily: "'Ogg', serif" }} 
      >
        <p className="mb-8">
          <span 
            className="y-drop-cap float-left text-[72px] leading-[0.7] mr-3 mt-1 text-white"
          >
            T
          </span>
<span style={{ color: accentColor }}>he environment does the work</span>,
  and it starts with the body. We push people to their physical limit,
  whatever that limit is, because we've found
  <span style={{ color: accentColor }}> mental clarity comes through physical pursuit</span>,
  and that people have their biggest breakthroughs in exactly these conditions.
  It starts the moment you wake. The day begins on a bell instead of a device,
  so you move your body before you've checked in on the world, and you move
  before you start overthinking.
        </p>
        <p className="mb-8">
  The other part of it is{" "}
  <span style={{ color: accentColor }}>connection</span>. Guests end up talking
  to people they'd never normally talk to, and having{" "}
  <span style={{ color: accentColor }}>
    some of the most honest conversations
  </span>{" "}
  they've had in years. They let things go, they share, they learn.
        </p>

        <m.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-white"
        >
          And the place itself is quiet enough that you can hear your own thoughts again. That's when the clearest decisions get made, for life, work, business, or whatever your presence is needed for.
        </m.p>
      </m.div>
    </section>
  );
};

export default MobileRewireManifesto;