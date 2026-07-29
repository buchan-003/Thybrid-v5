"use client";

import React from "react";
import { images } from "@/app/images";

const Navbar = () => {
  const mainLinks = [
    { id: "rewire", text: "Rewire", path: "/rewire" },
    { id: "rhythm", text: "The Daily Rhythm", path: "/the-daily-rhythm" },
    { id: "sanctuary", text: "Inside The Sanctuary", path: "/sanctuary" },
    { id: "founder", text: "Founders Story", path: "/founders-story" },
    { id: "gallery", text: "Gallery", path: "/gallery" },
    { id: "testimonial", text: "Testimonial", path: "/testimonial" },

  ];

  return (
    <nav className="w-full flex items-center justify-between px-8 py-6 bg-black z-[100] relative font-['Geist']">
      
      {/* 1. LOGO (Left) */}
      <div className="flex-shrink-0">
        <a href="/" aria-label="Go to Homepage">
          <img
            src={images.logoMark}
            className="w-32 h-auto"
            alt="Thybrid"
          />
        </a>
      </div>

      {/* 2. HORIZONTAL LINKS (Center-Right) */}
      <div className="hidden md:flex items-center ml-auto gap-10">
        {mainLinks.map((link) => (
          <a
            key={link.id}
            href={link.path}
            className="text-[15px] font-medium text-[#E5E5E5] hover:text-white transition-colors duration-300"
          >
            {link.text}
          </a>
        ))}
      </div>

      {/* 3. CTA BUTTON (Far Right) */}
      <div className="hidden md:flex flex-shrink-0 ml-8">
        <a
          href="/apply"
          className="group flex items-center gap-2 bg-white text-black px-7 py-3 rounded-full text-[15px] font-bold tracking-wide hover:bg-[#E5E5E5] transition-all duration-300"
        >
          Apply
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>

      {/* MOBILE MENU FALLBACK */}
      <div className="md:hidden flex items-center">
        <button className="text-white p-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
      
    </nav>
  );
};

export default Navbar;