"use client";

import React, { useState, useEffect } from "react";
import DesktopLanding from "./components/DesktopLanding";
import MobileLanding from "./components/MobileLanding";

export default function FoundersStoryPage() {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent flash of unstyled content during hydration
  if (isMobile === null) return <div className="bg-black min-h-screen" />;

  return (
    <>
      {/* GOOGLE FONTS LOADING */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap" rel="stylesheet" />

      {/* GLOBAL FONT REPLACEMENT */}
      <style dangerouslySetInnerHTML={{ __html: `
        * {
          font-family: 'Geist', sans-serif !important;
        }
      `}} />

      <main className="w-full min-h-screen bg-black">
        {isMobile ? <MobileLanding /> : <DesktopLanding />}
      </main>
    </>
  );
}