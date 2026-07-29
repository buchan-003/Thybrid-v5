"use client";

import React from "react";
import { motion as m } from "framer-motion";

const revealTransition = {
  duration: 1.2,
  ease: [0.22, 1, 0.36, 1],
};

const LEADS_IMAGES = {
  anthony: {
    name: "Anthony Hassan portrait",
    src: "/assets/Anthony-20Test-20-e480aeecc98251cc.jpg",
  },
};

const FontStyles = () => (
  <style
    dangerouslySetInnerHTML={{
      __html: `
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
      `,
    }}
  />
);

function LeadImage({
  image,
  fallbackText,
}: {
  image: { name: string; src: string };
  fallbackText: string;
}) {
  if (!image.src) {
    return (
      <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-sm bg-black">
        <div className="absolute left-[-15%] top-[-10%] h-[120%] w-[80%] rounded-full bg-[#E2462C] opacity-60 blur-[50px]" />
        <div className="relative z-10 px-12 text-center">
          <span className="mb-4 block text-white/40">◇</span>
          <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.4em] text-white/60">
            {fallbackText} — {image.name}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-square overflow-hidden rounded-sm bg-[#d8d0c6]">
      <img
        src={image.src}
        alt={image.name}
        className="h-full w-full object-cover"
        loading="lazy"
      />
    </div>
  );
}

const StandardLeadsSection = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#f4f1ea] px-8 py-32 selection:bg-black/10 md:px-16 lg:px-24">
      <FontStyles />

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-32">
        {/* Left Column: Image */}
        <m.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={revealTransition}
        >
          <LeadImage
            image={LEADS_IMAGES.anthony}
            fallbackText="ANTHONY HASSAN PORTRAIT — SQUARE CROP, DAYLIGHT"
          />
        </m.div>

        {/* Right Column: Testimonial Content */}
        <m.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={revealTransition}
          className="flex flex-col"
        >
          <p className="mb-12 font-mono text-[11px] font-bold uppercase tracking-[0.3em] text-[#8b4331]">
            Week Four, Two Months Later
          </p>

          <h2 className="f-editorial mb-12 text-[32px] leading-[1.15] tracking-[-0.03em] text-[#1a1a1a] md:text-[42px]">
            "I came for one month. Two months after I left, the habits are still{" "}
            <span className="f-editorial-italic">the way I live.</span> The standard
            travelled home with me."
          </h2>

          <div className="mb-10 h-[1px] w-full bg-black/10" />

          <div className="space-y-2">
            <h3 className="f-editorial text-[24px] font-bold text-[#1a1a1a]">
              Anthony Hassan
            </h3>
            <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-[#1a1a1a]">
              Founder
            </p>
            <p className="font-mono text-[12px] leading-relaxed text-[#333333]">
              — Down 20kg in the four weeks. Still down two months on.
            </p>
          </div>
        </m.div>
      </div>
    </section>
  );
};

export default StandardLeadsSection;
