"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { images } from "@/app/images";

const StandardLeadsSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Smooth Parallax: Image moves slightly within its frame
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section 
      ref={containerRef}
      className="relative w-full h-[90vh] bg-black overflow-hidden flex items-center justify-center border-y border-white/5"
    >
      {/* 1. BACKGROUND IMAGE WITH PARALLAX */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          style={{ y }}
          src={images.dFoundersStoryVisual}
          alt="Thybrid Training Facility"
          className="w-full h-[120%] object-cover opacity-60 grayscale brightness-75"
        />
        {/* REFINED GRADIENTS: Creating a 'vignette' focus */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* 2. THE EDITORIAL BOX */}
      <div className="relative z-10 w-full max-w-[1200px] px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          {/* Subtle Decorative Line */}
          <div className="h-[1px] w-12 bg-white/20 mb-10" />

          <h2 
            className="font-black text-center uppercase text-white tracking-tighter"
            style={{ 
              fontSize: "24px",
              lineHeight: '1.2', 
            }}
          >
              The body leads. <br />
              The mind follows. <br />
              Everything else aligns.
          </h2>


        </motion.div>
      </div>
    </section>
  );
};

export default StandardLeadsSection;