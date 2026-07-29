"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowUpRight, Shield, Zap, Target } from 'lucide-react';

const VerticalKineticStack = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  // Animation values for the "Sliding" logic
  const yImage = useTransform(smoothProgress, [0, 1], ["0%", "-20%"]);
  const yCard = useTransform(smoothProgress, [0, 1], ["20%", "-50%"]);
  const opacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* BACKGROUND LAYER: The Environment */}
        <motion.div style={{ y: yImage, opacity }} className="absolute inset-0 z-0">
          <img 
            src="/assets/photo-1534438327276-14e5300c3a48-f3967318f1425adb.jpg" 
            className="w-full h-full object-cover grayscale brightness-[0.2]"
            alt="Training Environment"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        </motion.div>

        {/* CONTENT LAYER: The Floating Tech Card */}
        <motion.div 
          style={{ y: yCard, opacity }} 
          className="relative z-10 w-full max-w-4xl px-6"
        >
          <div className="bg-zinc-900/40 backdrop-blur-3xl border border-white/5 p-8 md:p-16 rounded-sm space-y-12">
            <div className="flex justify-between items-start border-b border-white/5 pb-8">
              <div>
                <span className="text-red-600 font-bold tracking-[0.5em] uppercase text-[9px] block mb-2">// SYSTEM STATUS: ACTIVE</span>
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none italic">
                  THYBRID <br />
                  <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>ELITE</span>
                </h2>
              </div>
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center">
                <Target className="text-red-600" size={20} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest leading-loose">
                  An integrated biological and cognitive reset environment. Designed for high-performers who require deep focus and elite physical recalibration.
                </p>
                <div className="flex items-center gap-4 text-red-600">
                  <Zap size={16} />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em]">Neural Protocol</span>
                </div>
              </div>
              
              <div className="flex flex-col justify-end items-start md:items-end">
                <motion.a 
                  href="/apply"
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-6 px-10 py-4 bg-red-600 text-white font-black uppercase tracking-[0.3em] text-[10px] hover:bg-red-700 transition-colors"
                >
                  Apply Now <ArrowUpRight size={16} />
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* HUD ELEMENTS: Persistent Technical Data */}
        <div className="absolute bottom-12 left-12 flex items-center gap-4 opacity-30">
           <Shield size={14} className="text-red-600" />
           <span className="text-[8px] font-mono tracking-[0.4em] uppercase text-white">Encrypted Session // 03.11</span>
        </div>
      </div>
    </section>
  );
};

export default VerticalKineticStack;