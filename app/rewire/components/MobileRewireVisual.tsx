"use client";

import React from "react";
import { motion as m } from "framer-motion";
import { images } from "@/app/images";

const textTransition = {
  duration: 1.2,
  ease: [0.22, 1, 0.36, 1],
};

const sharpTransition = { duration: 0.9, ease: [0.16, 1, 0.3, 1] };

const RHYTHM_IMAGES = {
  bell: {
    name: "Morning bell",
    src: "/assets/Dawn-a859c0a080b03419.jpg",
    position: "center",
  },
  run: {
    name: "Sunrise run",
    src: "/assets/WhatsApp-20Image-202026-07-01-20at-2009-15-39-beaa5eecf2dd0ad9.jpg",
    position: "center",
  },
  standard: {
    name: "The Physical Standard",
    src: "/assets/WhatsApp-20Image-202026-07-01-20at-2009-15-53-a66335b37cea33f1.jpg",
    position: "center",
  },
  combat: {
    name: "Muay Thai training",
    src: "/assets/WhatsApp-20Image-202026-07-01-20at-2009-15-45-2ca1c0ff8cc7ec51.jpg",
    position: "center",
  },
  kitchen: {
    name: "Round One Cafe",
    src: images.dV2SanctuarySliderImageTwo,
    position: "center",
  },
  deepWork: {
    name: "Co-working space",
    src: images.dV2SanctuarySliderImageFive,
    position: "center",
  },
  recovery: {
    name: "Recovery pool",
    src: images.dSanctuarySliderImageTen,
    position: "center",
  },
  evening: {
    name: "Sunset gym views",
    src: "images.dSanctuarySliderImageNine",
    position: "center",
  },
  dawn: {
    name: "Sanctuary at dawn",
    src: "/assets/Dawn-a859c0a080b03419.jpg",
    position: "center",
  },
  roundOne: {
    name: "Round One Coffee",
    src: "/assets/Anthony-20Test-20-e480aeecc98251cc.jpg",
    position: "center",
  },
};

type RhythmImageData = {
  name: string;
  src: string;
  position?: string;
};

const RhythmImage = ({
  image,
  fallbackText,
  className,
}: {
  image: RhythmImageData;
  fallbackText: string;
  className?: string;
}) => (
  <img
    src={image.src}
    alt={image.name || fallbackText}
    className={`h-full w-full object-cover ${className || ""}`}
    style={{ objectPosition: image.position || "center" }}
  />
);

const FontStyles = () => (
  <style
    dangerouslySetInnerHTML={{
      __html: `
    @font-face {
      font-family: 'EditorialNew';
      src: url('/assets/PPEditorialNew-Regular-BF644b214ff145f-adb99f6b473e2801.woff2') format('woff2');
      font-weight: 800;
      font-style: normal;
      font-display: swap;
    }

    @font-face {
      font-family: 'EditorialNew';
      src: url('/assets/PPEditorialNew-Italic-BF644b214fb0c0a-283492eaf4edcb88.woff2') format('woff2');
      font-weight: 800;
      font-style: italic;
      font-display: swap;
    }

    .editorial-heading,
    .editorial-heading * {
      font-family: 'EditorialNew', serif !important;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
  `,
    }}
  />
);

const RewireVisual = () => {
  const accentColor = "#E2462C";

  return (
    <div className="relative w-full bg-[#11100c] py-20 md:py-32 px-6 md:px-16 lg:px-24 flex items-center selection:bg-white/20 antialiased font-['Geist'] overflow-hidden">
      <FontStyles />

      {/* 🎯 Combines stacking layout on mobile (flex-col) and side-by-side row on desktop (lg:flex-row) */}
      <div className="max-w-[1400px] w-full mx-auto flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-20">
        
        {/* Left/Top Content Column */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={textTransition}
          className="w-full lg:w-[45%] flex-shrink-0"
        >
          <p className="text-[#8E8A84] text-[12px] md:text-[13px] tracking-[0.2em] uppercase font-semibold mb-8 md:mb-12">
            THE TRADE
          </p>

          <h2
            className="editorial-heading text-[42px] sm:text-[50px] md:text-[64px] xl:text-[68px] mb-8 md:mb-12 text-[#f3f0e8]"
            style={{
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
            }}
          >
            It will break you. <span style={{ fontStyle: "italic" }}>Then it</span>{" "}
            <br />
            <span style={{ fontStyle: "italic", color: accentColor }}>
              rebuilds you.
            </span>
          </h2>

          <div className="text-[16px] md:text-[17px] xl:text-[18px] text-[#C4C4C4] leading-[1.6] space-y-6 md:space-y-8">
            <p>
              The first few days are a shock, but the shock comes with a realisation:
              this should have been the priority all along. Something this good for us
              is so often the first thing we neglect. We know it gives us more energy,
              more capacity, more to work with, and yet we make excuses to save it for
              later, or we rank it at the bottom of the list.
            </p>
            <p>
              Day one lands hard. Day two you're working through the soreness. But
              after a few days it starts to feel normal, and then it flips. You get to
              the point where you can't imagine not waking with the sun, where working
              before you've trained leaves you feeling like something's off.
            </p>
            <p>
              That's the trade, and we tell you upfront because we want you here for
              the right reason.
            </p>
          </div>
        </m.div>
        
        {/* Right/Bottom Canvas Image Grid Column */}
        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ ...sharpTransition, delay: 0.2 }}
          className="w-full lg:w-[50%] grid grid-cols-2 gap-3 md:gap-4 relative"
        >
          {/* Main Top Canvas Image */}
          <div className="group relative col-span-2 h-[220px] sm:h-[28px] md:h-[320px] overflow-hidden rounded-sm bg-[#d8d0c6] shadow-xl shadow-black/10">
            <RhythmImage
              image={RHYTHM_IMAGES.run}
              fallbackText="SUNRISE RUN"
              className="transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>

          {/* Left Canvas Image */}
          <div className="group relative h-[160px] sm:h-[200px] md:h-[230px] overflow-hidden rounded-sm bg-[#d8d0c6] shadow-xl shadow-black/10">
            <RhythmImage
              image={RHYTHM_IMAGES.combat}
              fallbackText="MUAY THAI"
              className="transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>

          {/* Right Canvas Image */}
          <div className="group relative h-[160px] sm:h-[200px] md:h-[230px] overflow-hidden rounded-sm bg-[#d8d0c6] shadow-xl shadow-black/10">
            <RhythmImage
              image={RHYTHM_IMAGES.standard}
              fallbackText="GYM FLOOR"
              className="transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
        </m.div>

      </div>
    </div>
  );
};

export default RewireVisual;