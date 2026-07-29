"use client";

import React, { useState } from "react";
import { motion as m, AnimatePresence } from "framer-motion";
import { images } from "@/app/images";

const FontStyles = () => (
  <style dangerouslySetInnerHTML={{ __html: `
    @font-face {
      font-family: 'EditorialLight';
      src: url('/assets/PPEditorialNew-Ultralight-BF644b21500d0c0-2576ed163ee0f048.woff2') format('woff2');
      font-weight: 200;
      font-style: normal;
      font-display: swap;
    }
    .f-editorial { font-family: 'EditorialLight', serif !important; }
  `}} />
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const mainLinks = [
    { id: "rewire", text: "Rewire", path: "/rewire" },
    { id: "rhythm", text: "The Daily Rhythm", path: "/the-daily-rhythm" },
    { id: "sanctuary", text: "Inside The Sanctuary", path: "/sanctuary" },
    { id: "founder", text: "Founders Story", path: "/founders-story" },
    { id: "gallery", text: "Gallery", path: "/gallery" },
    { id: "testimonial", text: "Testimonial", path: "/testimonial" },
  ];

  return (
    <>
      <FontStyles />
      {/* 🧭 TOP BAR */}
      <nav className="fixed top-0 left-0 w-full bg-black flex items-center justify-between px-6 py-5 z-[300]">
        <div className="flex-shrink-0">
          <a href="/" className="block">
            <img
              src={images.logoMark}
              className="w-25 h-auto"
              alt="Thybrid"
            />
          </a>
        </div>

        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="relative h-8 w-8 flex flex-col justify-center items-end gap-1.5"
        >
          <m.span 
            animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 4 : 0, width: isOpen ? 28 : 28 }}
            className="h-[1px] bg-white block transition-all duration-500 origin-center"
          />
          <m.span 
            animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -4 : 0, width: isOpen ? 28 : 16 }}
            className="h-[1px] bg-white block transition-all duration-500 origin-center"
          />
        </button>
      </nav>

      {/* 📂 OVERLAY - Optimized for no-scroll single screen */}
      <AnimatePresence>
        {isOpen && (
          <m.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 bg-[#080808] z-[250] flex flex-col pt-24 pb-8 px-6 justify-between"
          >
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_50%_-20%,_#E2462C33,_transparent_70%)]" />

            {/* NAV LINKS - Reduced sizes & spacing */}
            <div className="flex flex-col w-full">
              {mainLinks.map((link, i) => (
                <m.div
                  key={link.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                  className="border-b border-white/15 last:border-0"
                >
                  <a 
                    href={link.path}
                    className="text-[20px] text-[#F3F0E8] uppercase py-2 block tracking-tight transition-all"
                  >
                    {link.text}
                  </a>
                </m.div>
              ))}
            </div>

            {/* ACTION SECTION - Condensed vertically */}
            <div className="space-y-6">
              {/* 🎯 IMAGE ABOVE CTA */}
              <m.div
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="w-full aspect-[17/9] overflow-hidden rounded-sm border border-white/5"
              >
                <img 
                  src="/assets/imageFooter-62574551b3bd48af.jpg" 
                  alt="The Sanctuary" 
                  className="w-full h-full object-cover"
                />
              </m.div>

              <m.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <a 
                  href="/apply"
                  className="w-full bg-[#F3F0E8] text-black py-4 rounded-full flex items-center justify-between px-8 text-[11px] uppercase tracking-[0.25em] font-bold"
                >
                  Apply Now
                  <span className="text-sm">→</span>
                </a>
              </m.div>

              {/* FOOTER - Minimal footprint */}
              <div className="flex flex-col gap-4 border-t border-white/5 pt-6">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <p className="text-white font-mono text-[10px] uppercase tracking-widest">Enquiries</p>
                    <a 
                      href="mailto:retreats@thybridtraining.com" 
                      className="text-[#F3F0E8] text-[14px] font-mono tracking-tight"
                    >
                      retreats@thybridtraining.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;