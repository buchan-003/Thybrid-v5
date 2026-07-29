"use client";

import React from "react";
import { motion } from "framer-motion";
import PhysicalStandardCategories from "./PhysicalStandardCategories";
import StandardPhilosophy from "./StandardPhilosophy";
import StandardOutcomes from "./StandardOutcomes";
import StandardVisualAction from "./StandardVisualAction";
import StandardImageSlider from "./StandardImageSlider";
import StandardLeadsSection from "./StandardLeadsSection";
import WhatItActually from "./WhatItActually";
import WhatYouLeave from "./WhatYouLeave";
import ApplySection from "./ApplySection";
import Footer from "@/app/rewire/components/Footer";
import Navbar from "@/app/rewire/components/Navbar";
import { images } from "@/app/images";
import { Helmet } from "react-helmet-async";

const sharpTransition = { duration: 0.9, ease: [0.16, 1, 0.3, 1] };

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
          -webkit-font-smoothing: antialiased;
        }
      `,
    }}
  />
);

const DesktopStandard = () => {
  return (
    <main className="bg-[#f4f1ea] font-['Geist'] text-black">
      <Helmet htmlAttributes={{ lang: "en" }}>
        <title>THE DAILY RHYTHM | Thybrid Training Centre</title>
        <meta
          name="description"
          content="A structured, neuroscience-aligned 28-day arc designed to rebuild identity."
        />
        <link rel="icon" href={images.title} />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
      </Helmet>

      <FontStyles />
      <Navbar />

      {/* SECTION 1: HERO */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-[#f4f1ea] px-8 py-20 text-black selection:bg-black/10 md:px-16 lg:px-24"
      >
        <div className="relative z-10 w-full max-w-[1400px]">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...sharpTransition, delay: 0.2 }}
          >
            <p className="mb-8 text-[12px] font-normal uppercase tracking-[0.3em] text-black/48 md:text-[13px]">
              THE DAILY RHYTHM
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...sharpTransition, delay: 0.4 }}
            className="f-editorial mb-10 max-w-[1100px] text-[48px] leading-[1.0] tracking-[-0.04em] text-[#17130f] md:text-[76px]"
          >
            Train before you work. Move
            <br />
            before you think. <br />
            <span className="f-editorial-italic" style={{ color: "#E2462C" }}>
              Set the standard before <br />
              the world gets access to you.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...sharpTransition, delay: 0.5 }}
            className="mb-16 max-w-[600px] text-[18px] font-light leading-relaxed text-black/72"
          >
            Every block in the schedule exists for a structural reason.{" "}
            <br className="hidden md:block" />
            Here is what each one does, and why it works.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...sharpTransition, delay: 0.6 }}
            className="flex flex-col items-start gap-6"
          >
            <a
              href="/apply"
              className="group inline-flex items-center gap-3 rounded-full bg-[#17130f] px-10 py-4 text-[16px] font-bold tracking-wide text-[#f4f1ea] transition-all duration-300 hover:bg-black"
            >
              Apply
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-black/48 md:text-[12px]">
              By application. Reviewed personally within 24 hours.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* SCROLLABLE CONTENT */}
      <div className="bg-[#f4f1ea] text-black">
        <PhysicalStandardCategories />
        <StandardPhilosophy />
        <StandardOutcomes />
        <StandardVisualAction />
        <StandardImageSlider />
        <StandardLeadsSection />
        <WhatItActually />
        <WhatYouLeave />
        <ApplySection />
      </div>

      <Footer />
    </main>
  );
};

export default DesktopStandard;
