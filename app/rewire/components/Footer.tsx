"use client";

import React from "react";
import { motion as m } from "framer-motion";

const FontStyles = () => (
  <style dangerouslySetInnerHTML={{ __html: `
    @font-face {
      font-family: 'EditorialLight';
      src: url('/assets/PPEditorialNew-Ultralight-BF644b21500d0c0-2576ed163ee0f048.woff2') format('woff2');
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }
    
    @font-face {
      font-family: 'EditorialAccent';
      src: url('/assets/PPEditorialNew-UltraboldItalic-BF644b214faef01-dc287bce43cb3471.woff2') format('woff2');
      font-weight: 400;
      font-style: italic;
      font-display: swap;
    }

    .editorial-light { font-family: 'EditorialLight', serif !important; }
    .editorial-accent { font-family: 'EditorialAccent', serif !important; }
    
    .name-geist {
      font-family: 'Geist', sans-serif !important;
      font-weight: 500;
    }
  `}} />
);

const Footer = () => {
  const labelStyle = "text-white font-mono text-[10px] tracking-[0.4em] uppercase mb-12 block";
  const linkStyle = "name-geist text-[#F3F0E8] text-[18px] block hover:opacity-50 transition-opacity duration-300";

  return (
    <footer className="relative w-full bg-[#11100c] pt-32 pb-20 px-8 md:px-16 lg:px-24">
      <FontStyles />
      
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
        
        {/* Brand Column */}
        <div className="md:col-span-5 lg:col-span-6">
  <a
    target="_blank"
    rel="noopener noreferrer"
  >
    <img
      src="/assets/logoMark-2948fc42e941ee59.png"
      alt="Wodii Logo"
      className="w-30 h-30 object-contain"
    />
  </a>
          <p className="editorial-accent italic text-[24px] md:text-[28px] text-[#F3F0E8] leading-tight max-w-[400px] mb-8">
            Environment beats willpower. Discipline is downstream of structure.
          </p>
          <p className="text-white font-mono text-[11px] tracking-[0.2em] uppercase">
            Sam Roi Yot · Thailand
          </p>
        </div>

        {/* Visit Links */}
        <div className="md:col-span-3 lg:col-span-3">
          <span className={labelStyle}>Visit</span>
          <div className="space-y-4">
            <a href="/rewire" className={linkStyle}>Rewire</a>
            <a href="/the-daily-rhythm" className={linkStyle}>The Daily Rhythm</a>
            <a href="/sanctuary" className={linkStyle}>The Sanctuary</a>
            <a href="/founders-story" className={linkStyle}>Founder Story</a>
            <a href="/gallery" className={linkStyle}>Gallery</a>
            <a href="/testimonial" className={linkStyle}>Testimonial</a>
          </div>
        </div>

        {/* Contact Links */}
        <div className="md:col-span-4 lg:col-span-3">
          <span className={labelStyle}>Contact</span>
          <div className="space-y-4">
            <a href="mailto:retreats@thybridtraining.com" className={linkStyle}>
              retreats@thybridtraining.com
            </a>
            <a href="https://www.facebook.com/profile.php?id=61557451782196" target="_blank" className={linkStyle}>Facebook</a>
            <a href="https://www.instagram.com/thybridtraining/" target="_blank" className={linkStyle}>Instagram</a>
            <a  href="https://www.linkedin.com/company/thybrid-training-centre" target="_blank" className={linkStyle}>LinkedIn</a>
          </div>
        </div>

      </div>

      {/* Bottom Legal / Branding Line */}
      <div className="max-w-[1400px] mx-auto mt-32 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-mono text-[11px] text-white tracking-[0.2em] uppercase">
          © 2026 Thybrid Sanctuary. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;