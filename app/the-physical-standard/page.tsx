"use client";

import React, { useState, useEffect } from "react";
import DesktopStandard from "./components/DesktopStandard";
import MobileStandard from "./components/MobileStandard"; // 1. Import the new component

export default function StandardPage() {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (isMobile === null) return <div className="bg-black min-h-screen" />;

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap" rel="stylesheet" />

      <style dangerouslySetInnerHTML={{ __html: `
        * {
          font-family: 'Geist', sans-serif !important;
        }
      `}} />

      {/* 2. Replace the placeholder with MobileStandard */}
      {isMobile ? (
        <MobileStandard />
      ) : (
        <DesktopStandard />
      )}
    </>
  );
}