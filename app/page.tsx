"use client";
import { Helmet } from "react-helmet-async";
import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import NavbarApply from "@/app/apply/components/NavbarApply";
import { images } from "@/app/images";

const ThybridHero = () => {
  const sections = [
    {
      id: "rewire",
      text: "REWIRE",
      path: "/rewire",
      video: "/assets/416828c7-144a-455e-983c-5a4cb38e3f00-c19859b5faa2e23e.mp4",
    },
    {
      id: "standard",
      text: "THE DAILY RHYTHM",
      path: "/the-daily-rhythm",
      video: "/assets/c1326b6c-14ad-40b7-af08-62cc8cf9becf-285dbe1c6e74c1df.mp4",
    },
    {
      id: "sanctuary",
      text: "INSIDE THE SANCTUARY",
      path: "/sanctuary",
      video: "/assets/ae73a884-4768-4352-bd35-2a912921c1b6-c90ef6d2f81d66b5.mp4",
    },
    {
      id: "founders",
      text: "FOUNDERS STORY",
      path: "/founders-story",
      video: "/assets/7080d340-14a5-4332-b0d1-4f119f765b87-72ac4dcd52ff6c17.mp4",
    },
        {
      id: "testimonial",
      text: "TESTIMONIAL",
      path: "/testimonial",
      video: "/assets/Had-20you-20ever-20heard-20of-20Thybrid-20Being-20new-20to-20the-c6d6bcb60a9ffd17.mp4",
    },
  ];

  const [activeId, setActiveId] = useState("rewire");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            setActiveId(entry.target.id);
            setHoveredIndex(null);
          }
        });
      },
      { threshold: [0, 0.5, 1.0] }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e: React.MouseEvent, id: string, path: string) => {
    if (activeId !== id) {
      e.preventDefault();
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const InteractiveLink = ({ item, index }: { item: any; index: number }) => {
    const isActive = activeId === item.id;
    const isHovered = hoveredIndex === index;
    const showIndicator = isActive || isHovered;

    return (
      <a
        href={item.path}
        onClick={(e) => handleLinkClick(e, item.id, item.path)}
        onMouseEnter={() => isHome && setHoveredIndex(index)}
        onMouseLeave={() => isHome && setHoveredIndex(null)}
        onTouchStart={() => isHome && setHoveredIndex(index)}
        className="relative flex items-center justify-center cursor-pointer no-underline -mt-2 group outline-none"
      >
        <span
          className={`text-[7vw] md:text-[30px] font-black uppercase tracking-tighter transition-colors duration-300 ${
            showIndicator ? "text-white" : "text-white/50"
          }`}
        >
          {item.text}
        </span>
      </a>
    );
  };

  return (
    
    <>
    {/* 🎯 SEO & iOS SAFE-AREA FIXES */}
            <Helmet htmlAttributes={{ lang: 'en' }}>
                <title>Thybrid Training Centre | The 28-Day Identity Reset</title>
                <meta name="description" content="A selective 28-day identity reset for founders to interrupt destructive patterns, contain the noise, and rebuild clarity. Not a retreat—a high-intensity environment engineered to restore discipline and internal stability." />
                
                {/* Favicon / Browser Tab Icon */}
                <link rel="icon" href={images.title} />
                <link rel="apple-touch-icon" href={images.title} />

                {/* Ensure content extends into iOS safe areas */}
                <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
                
                {/* Open Graph for Social Sharing */}
                <meta property="og:title" content="Thybrid Training Centre" />
                <meta property="og:description" content="A structured, neuroscience-aligned 28-day arc designed to rebuild the identity that has eroded under pressure." />
                <meta property="og:type" content="website" />
            </Helmet>
      {/* 1. FIXED NAVBAR (Outside of any other containers) */}
      <div className="fixed top-0 left-0 w-full z-[100] pointer-events-none">
        <div className="pointer-events-auto w-full">
          <NavbarApply />
        </div>
      </div>

      {/* 2. FIXED MENU LINKS (Centered at the bottom) */}
      <div className="fixed bottom-10 lg:bottom-12 left-0 right-0 z-[90] flex flex-col items-center pointer-events-none">
        <div className="w-full max-w-4xl px-6 flex flex-col items-center text-center pointer-events-auto">
          <div className="flex flex-col items-center mb-8">
          {/* The Black Ellipse / Backdrop */}
  <div 
    className="absolute inset-0 bg-black/40 blur-[70px] rounded-[100%] scale-110 pointer-events-none" 
    style={{ zIndex: -1 }} 
  />
            {sections.map((item, index) => (
              <InteractiveLink key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 pointer-events-auto">
          <a href="/apply" className="group text-white text-[13px] font-black uppercase tracking-[0.15em] no-underline">
            <span className="border-b border-white pb-1">Apply to stay at Thybrid</span>
            <span className="ml-1 inline-block transition-transform duration-300 group-hover:-rotate-45">→</span>
          </a>
            <span className="text-white text-[12px] font-regular tracking-wider">
              *Applications are reviewed. This is not for everyone
            </span>
        </div>
      </div>

      {/* 3. SCROLLING CONTAINER (Occupies full viewport) */}
      <main className="snap-y snap-mandatory h-[100dvh] w-full overflow-y-scroll overflow-x-hidden scroll-smooth bg-black">
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="relative h-[100dvh] w-full snap-start snap-always bg-black flex items-center justify-center overflow-hidden"
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
            >
              <source src={section.video} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70" />
          </section>
        ))}
      </main>
    </>
  );
};

export default function Page() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap" rel="stylesheet" />
      <style dangerouslySetInnerHTML={{
          __html: `
            * { font-family: 'Geist', sans-serif !important; box-sizing: border-box; }
            html, body { 
                background-color: #000000; 
                height: 100%; 
                overflow: hidden; /* Lock the body to prevent double scrollbars */
            }
            main::-webkit-scrollbar { display: none; }
            main { -ms-overflow-style: none; scrollbar-width: none; -webkit-overflow-scrolling: touch; }
          `,
        }}
      />
      <ThybridHero />
    </>
  );
}