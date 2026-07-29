"use client";

import React from "react";
import { motion } from "framer-motion";
import RewireManifesto from "./RewireManifesto";
import RewireVisual from "./RewireVisual";
import TrainingOutcomes from "./TrainingOutcomes";
import BodyLeadsSection from "./BodyLeadsSection";
import StandardFooter from "@/app/the-physical-standard/components/Applyfooter";
import RewireDefinition from "./RewireDefinition";
import RewireManifestotwo from "./RewireManifestotwo";
import Rewirefooter from "./Rewirefooter";
import WhoThisIsFor from "./WhoThisIsFor";
import ThybridNumbers from "./ThybridNumbers";
import ApplySection from "./ApplySection";
import Footer from "./Footer";
import VideoSection from "./VideoSection";

import Navbar from "@/app/rewire/components/Navbar";
import { images } from "@/app/images";
import { Helmet } from "react-helmet-async";

// Sharp Premium Easing
const sharpTransition = { duration: 0.9, ease: [0.16, 1, 0.3, 1] };

/**
 * ✅ NEWEST FONT SETUP
 * Using the provided ImageKit woff2 links
 */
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

const DesktopRewire = () => {
  return (
    <main className="bg-black font-['Geist']">
      <Helmet htmlAttributes={{ lang: "en" }}>
        <title>REWIRE | Thybrid Training Centre</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="icon" href={images.title} />
      </Helmet>

      {/* Injecting Newest Fonts */}
      <FontStyles />

      <Navbar />

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="w-full min-h-[calc(100vh-100px)] flex flex-col justify-center px-8 md:px-16 lg:px-24 py-20 bg-[#f4f1ea] text-white selection:bg-white rounded-b-[40px]"
      >
        <div className="max-w-[1400px] w-full">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...sharpTransition, delay: 0.2 }}
          >
            <p className="text-black text-[13px] md:text-[12px] tracking-[0.2em] uppercase font-normal mb-6 md:mb-20">
              REWIRE
            </p>
          </motion.div>

          {/* Main Headline (Updated to EditorialNew) */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...sharpTransition, delay: 0.4 }}
            className="editorial-heading text-[48px] md:text-[72px] leading-[1.0] tracking-[-0.04em] mb-10 max-w-[1200px] text-black"
            style={{ 
            letterSpacing: "-0.05em", // More aggressive tightening
            }}
          >
            You don't rise to your  <br />
            goals.{" "}
            <span style={{ fontStyle: "italic", color: "#E2462C" }}>
              You sink to your
            </span>{" "}
            <br />
            <span style={{ fontStyle: "italic", color: "#E2462C" }}>
              environment.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...sharpTransition, delay: 0.5 }}
            className="text-[18px] text-black max-w-[700px] font-extralight leading-snug mb-16"
          >
            A live-in training and work environment in rural Thailand for founders, entrepreneurs and high performers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...sharpTransition, delay: 0.6 }}
            className="flex flex-col items-start gap-6"
          >
            <a
              href="/apply"
              className="group inline-flex items-center gap-3 bg-black text-white px-8 py-4 rounded-full text-[16px] font-bold tracking-wide hover:bg-black transition-all duration-300"
            >
              Apply
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
            <p className="text-[12px] md:text-[12px] text-black tracking-[0.15em] font-extralight">
              By application. Reviewed personally within 24 hours.
            </p>
          </motion.div>
        </div>
        {/* PRESS BAR - CHECK FONT HERE */}
      </motion.section>
      <VideoSection />
      <RewireManifesto />
      <RewireVisual />
      <TrainingOutcomes />
      <BodyLeadsSection />
      <RewireDefinition />
      <RewireManifestotwo />
      <WhoThisIsFor />
      <ThybridNumbers />
      <ApplySection />
      <Footer />
    </main>
  );
};

export default DesktopRewire;