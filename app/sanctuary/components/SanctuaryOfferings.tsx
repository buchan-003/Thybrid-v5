"use client";

import React from "react";
import { images } from "@/app/images";

const FooterTwo = () => {
  return (
    <footer className="w-full bg-black pt-10 pb-5 flex flex-col items-center selection:bg-white/20">
      {/* 3. LOGO SECTION */}
      <div className="flex flex-col items-center">
        <img 
          src={images.logoMark}
          alt="Thybrid Logo" 
          className="w-48 h-auto mb-4" 
        />
        <p className="text-white text-[12px] font-medium tracking-wide">
          ©2026 Thybrid
        </p>
      </div>
    </footer>
  );
};

export default FooterTwo;