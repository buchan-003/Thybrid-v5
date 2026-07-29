"use client";

import React from "react";
import { motion } from "framer-motion";

import MobileRewireManifesto from "./M-RewireManifesto";
import MobileRewireVisual from "./MobileRewireVisual";
import MobileTrainingOutcomes from "./MobileTrainingOutcomes";
import MobileBodyLeadsSection from "./MobileBodyLeadsSection";
import Navbar from "@/app/rewire/components/NavbarMobile";
import MobileRewireDefinition from "./MobileRewireDefinition";
import MobileRewireManifestoTwo from "./MobileRewireManifestoTwo";
import MobileWhoThisIsFor from "./MobileWhoThisIsFor";
import MobileThybridNumbers from "./MobileThybridNumbers";
import MobileApplySection from "./MobileApplySection";
import Footer from "./Footer";
import MobileVideoSection from "./MobileVideoSection";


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
          font-style: normal !important;
          -webkit-font-smoothing: antialiased;
        }
      `,
    }}
  />
);

const MobileRewire = () => {
  return (
    <main className="bg-white font-['Geist']">
      <FontStyles />

      <section className="relative w-full overflow-hidden bg-[#f4f1ea] text-black px-6 pt-34 pb-22 rounded-b-[40px]">
        <Navbar />

        <div className="relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...sharpTransition, delay: 0.2 }}
          >
            <p className="text-black text-[11px] tracking-[0.3em] uppercase font-normal mb-7 ">
              REWIRE
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...sharpTransition, delay: 0.4 }}
            className="f-editorial text-[38px] text-black leading-[1.05] tracking-[-0.04em] mb-7"
          >
            You don't rise to your
            goals. <br />
            <span className="f-editorial-italic text-[#E2462C]">
              You sink to your 
            </span>{" "}
            <br />
            <span className="f-editorial-italic text-[#E2462C]">
              environment.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...sharpTransition, delay: 0.5 }}
            className="text-[16px] text-black max-w-[320px] font-extralight leading-relaxed mb-9"
          >
            A live-in training and work environment in rural Thailand for founders, entrepreneurs and high performers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...sharpTransition, delay: 0.6 }}
            className="flex flex-col items-start gap-4"
          >
            <a
              href="/apply"
              className="w-full bg-black text-white py-4 rounded-full text-[15px] font-bold tracking-wide flex items-center justify-center gap-3"
            >
              Apply Now
              <span>→</span>
            </a>

            <p className="text-[10px] text-black tracking-[0.15em] font-extralight uppercase">
              By application. Reviewed personally within 24 hours.
            </p>
          </motion.div>
        </div>

      </section>
      <MobileVideoSection />
      <MobileRewireManifesto />
      <MobileRewireVisual />
      <MobileTrainingOutcomes />
      <MobileBodyLeadsSection />
      <MobileRewireDefinition />
      <MobileRewireManifestoTwo />
      <MobileWhoThisIsFor />
      <MobileThybridNumbers />
      <MobileApplySection />
      <Footer />
    </main>
  );
};

export default MobileRewire;
