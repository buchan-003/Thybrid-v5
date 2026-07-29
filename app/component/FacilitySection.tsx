"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { ArrowRight } from "lucide-react";

// --- Data for the Facility Showcase ---
const facilityData = [
  {
    name: "Hybrid Training",
    description: "Functional strength and conditioning fused with endurance — the ground for complete athletes.",
    imageUrl: "/assets/Screenshot-202026-01-21-20at-203-37-20-E2-80-AFAM-2a91f612af1dd5d5.png",
  },
  {
    name: "Muay Thai / Boxing",
    description: "Discipline through combat — sharpness, precision, humility in movement.",
    imageUrl: "/assets/Screenshot-202026-01-21-20at-203-35-16-E2-80-AFAM-85bbc2d52441faf5.png",
  },
  {
    name: "Yoga & Breathwork",
    description: "Stillness between storms. Expand lungs, reset the nervous system, return to presence.",
    imageUrl: "/assets/DSC00327-f92d58f02040651b.jpg",
  },
  {
    name: "Sauna",
    description: "Heat for clarity.",
    imageUrl: "/assets/THYBRIDmarch-1027-f9fe6c0b14f3092f.jpg",
  },
  {
    name: "Ice Bath",
    description: "Cold for resolve.",
    imageUrl: "/assets/Screenshot-202026-01-21-20at-203-30-39-E2-80-AFAM-33ef41bc7e9453ff.png",
  },
    {
    name: "Minimalist Stay",
    description: "Rest stripped of distraction, rich with possibility.",
    imageUrl: "/assets/Screenshot-202026-01-21-20at-203-28-31-E2-80-AFAM-c9402b0fe93bdc2b.png",
  },
];

// --- Main Facility Showcase Component ---
export default function FacilitySection() {
  const sliderRef = useRef(null);
  const [dragConstraint, setDragConstraint] = useState(0);
  // NEW: Animation controls to manually reset the slider's position
  const controls = useAnimation();

  // Effect to calculate the drag constraints and reset position on resize
  useEffect(() => {
    const calculateConstraints = () => {
      if (sliderRef.current) {
        const constraint = sliderRef.current.scrollWidth - sliderRef.current.offsetWidth;
        setDragConstraint(constraint);
      }
    };

    calculateConstraints();
    
    let timeoutId;
    const handleResize = () => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            calculateConstraints();
            // FIX: Smoothly animate the slider back to the start on resize
            controls.start({ x: 0, transition: { duration: 0.5, ease: "easeOut" } });
        }, 200);
    };
    
    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, [controls]);

  return (
    <section className="bg-black overflow-hidden">
      <div className="max-w-5xl mx-auto text-center pt-20 md:pt-32 px-6">
        <h2 className="max-w-5xl text-5xl text-white md:text-6xl font-bold tracking-tight uppercase">
          The Environment is Everything
        </h2>
        <p className="mt-4 text-gray-400">
          A purpose-built sanctuary designed for focus, intensity, and recovery. Explore the space where you'll be rebuilt.
        </p>
      </div>

      {/* This outer div is the viewport for the draggable container */}
      <div className="w-full mt-16">
        <motion.div
          ref={sliderRef}
          className="flex cursor-grab active:cursor-grabbing p-4"
          drag="x"
          // UPDATED: Added animate controls
          animate={controls}
          dragConstraints={{ right: 0, left: -dragConstraint }}
          dragTransition={{ bounceDamping: 18, bounceStiffness: 150 }}
        >
          {/* Added a spacer div for better alignment */}
          <div className="flex-shrink-0 w-[calc((100vw-90vw)/2)] md:w-[calc((100vw-80vw)/2)]" />
          {facilityData.map((area) => (
            <div key={area.name} className="w-[90vw] md:w-[80vw] lg:w-[60vw] h-[70vh] flex-shrink-0 relative flex items-end rounded-2xl overflow-hidden border-2 border-zinc-800/50 mx-4">
              <div className="absolute inset-0 z-0">
                <img
                  src={area.imageUrl}
                  alt={area.name}
                  className="w-full h-full object-cover pointer-events-none opacity-80 md:opacity-90 sm:opacity-90"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
              
              <div className="relative z-20 container mx-auto p-8 md:p-12 text-white">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ root: sliderRef, once: true, amount: 0.5 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <h3 className="text-3xl md:text-5xl font-bold">{area.name}</h3>
                  <p className="mt-3 max-w-lg text-gray-300">{area.description}</p>
                </motion.div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
