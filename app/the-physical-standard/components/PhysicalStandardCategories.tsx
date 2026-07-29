"use client";

import React from "react";
import { motion as m } from "framer-motion";

const revealTransition = {
  duration: 1.2,
  ease: [0.22, 1, 0.36, 1],
};

const MANIFESTO_IMAGES = {
  manifestoHero: {
    name: "Sanctuary at dawn",
    src: "/assets/Dawn-a859c0a080b03419.jpg",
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

        .f-editorial {
          font-family: 'EditorialNew', serif !important;
          -webkit-font-smoothing: antialiased;
        }
      `,
    }}
  />
);

function ManifestoImage({
  image,
  fallbackText,
}: {
  image: { name: string; src: string };
  fallbackText: string;
}) {
  if (!image.src) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#e4ded2]">
        <div className="absolute left-[-10%] top-[-20%] h-[140%] w-[70%] rounded-full bg-[#E2462C] opacity-40 blur-[60px]" />
        <div className="relative z-10 flex h-full w-full items-center justify-center border border-black/10">
          <div className="text-center">
            <span className="mb-4 block text-black/40">◇</span>
            <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-black/55">
              {fallbackText} — {image.name}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <img
      src={image.src}
      alt={image.name}
      className="h-full w-full object-cover"
      loading="eager"
    />
  );
}

const StandardManifesto = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#f4f1ea] px-8 py-32 text-black selection:bg-black/10 md:px-16 lg:px-24">
      <FontStyles />

      <div className="mx-auto max-w-[1400px]">
        {/* Image Header */}
        <m.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={revealTransition}
          className="relative mb-32 aspect-[21/9] w-full overflow-hidden rounded-sm bg-[#e4ded2]"
        >
          <ManifestoImage
            image={MANIFESTO_IMAGES.manifestoHero}
            fallbackText="SANCTUARY AT DAWN — ROAD, TRAINING FLOOR, POOL, SEA"
          />
        </m.div>

        {/* Manifesto Content */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={revealTransition}
          className="mx-auto max-w-[750px] text-[17px] leading-[1.7] text-black/78 md:text-[18px]"
          style={{ fontFamily: "'Ogg', serif" }}
        >
          <p className="mb-12 font-mono text-[11px] uppercase tracking-[0.3em] text-black">
            One Day
          </p>

          <div className="mb-10">
            <span className="f-editorial float-left mr-4 text-[75px] leading-[0.7] text-black md:mr-6 md:text-[90px]">
              O
            </span>
            <p>
              6:30. The road is cool and quiet. You run. Some run two kilometres,
              some run eight. By the end of the week you'll know which one you are.
            </p>
          </div>

          <p className="mb-10 clear-both">
            Back, water, training floor. Combat starts at seven. Striking, movement,
            conditioning. No music you didn't choose. No mirrors. The standard is the
            same for everyone in the room.
          </p>

          <p className="mb-10">
            Breakfast at half past eight. Food is decided for you. Performance-grade,
            real, the same rhythm for the whole floor. You eat with the people you
            trained with. The conversations at that table are why some guests extend.
          </p>

          <p className="mb-10">
            09:00 is Physical Standard. Strength and conditioning, logged, repeated
            weekly. The numbers move here. Week one becomes week two.
          </p>

          <p className="mb-10">
            From ten the day is yours. The coworking floor opens. Wi-Fi holds. Calls
            work. Most guests put in two to four hours of the sharpest deep work
            they've run in months. The window that fragments at home is intact, because
            the environment protects it.
          </p>

          <p className="mb-10">
            Lunch is light. Afternoon is combat again. Slower, more technical, the
            block where the technique sharpens. Then recovery. Sauna, ice, the 20-metre
            pool, massage on the days you need it. The sun drops behind the mountain by
            six.
          </p>

          <p className="mb-10">
            Round One Coffee is open through the day. It's where the deals happen.
            Where founders find the operators they didn't know they needed. Most of the
            lasting peer relationships at Thybrid start there, not on the training floor.
          </p>

          <m.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-black"
          >
            Evening is unstructured. Some read. Some swim. Some sit by the water and do
            nothing for the first time in years. Dinner at seven. Lights low. You sleep
            hard. 06:30 comes again.
          </m.p>
        </m.div>
      </div>
    </section>
  );
};

export default StandardManifesto;
