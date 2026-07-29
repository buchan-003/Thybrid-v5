"use client";

import React from "react";
import { motion as m } from "framer-motion";

const MobileSchedule = () => {
  const revealTransition = {
    duration: 1.2,
    ease: [0.22, 1, 0.36, 1],
  };

  return (
    <section className="relative w-full bg-black py-10 px-6 selection:bg-white/20 flex flex-col gap-12">
      
      {/* 1. DAILY RHYTHM SECTION */}
      <m.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={revealTransition}
        className="flex flex-col w-full"
      >
        <h3 className="text-white font-black uppercase tracking-wider mb-8 text-[24px]">
          Daily Rhythm
        </h3>
        
        {/* MORNING BLOCK */}
        <div className="mb-10">
          <h4 className="text-white font-bold uppercase mb-4 flex items-center gap-3 text-[16px]">
            <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
            Morning Block (Mon–Fri)
          </h4>
          
          <div className="flex gap-4 ml-0.5">
            <svg width="2" height="90" viewBox="0 0 1 65" fill="none" xmlns="http://www.w3.org/2000/svg" className="mt-1">
              <path opacity="0.5" d="M1 58.3673L2.86102e-06 65L5.99628e-07 13.2653L0.999997 0L1 58.3673Z" fill="white"/>
            </svg>
            
            <p className="text-white leading-[1.8] uppercase font-medium text-[14px]">
              6:15 AM – Bell<br />
              6:30 AM – Run<br />
              7:00–8:30 AM – Combat<br />
              9:00 AM – Physical Standard
            </p>
          </div>
        </div>

        {/* AFTERNOON BLOCK */}
        <div className="mb-4">
          <h4 className="text-white font-bold uppercase mb-4 flex items-center gap-3 text-[16px]">
            <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
            Afternoon / Evening Block
          </h4>
          <div className="flex gap-4 ml-0.5">
            <svg width="2" height="70" viewBox="0 0 1 65" fill="none" xmlns="http://www.w3.org/2000/svg" className="mt-1">
              <path opacity="0.5" d="M1 58.3673L2.86102e-06 65L5.99628e-07 13.2653L0.999997 0L1 58.3673Z" fill="white"/>
            </svg>
            <p className="text-white leading-[1.8] uppercase font-medium text-[14px]">
              3:45 PM – Bell<br />
              4:00 PM – Run<br />
              4:30–6:00 PM – Muay Thai
            </p>
          </div>
        </div>
      </m.div>

      {/* 2. WEEKLY ADDITIONS SECTION */}
      <m.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ ...revealTransition, delay: 0.2 }}
        className="flex flex-col w-full"
      >
        <h3 className="text-white font-black uppercase tracking-wider mb-8 text-[24px]">
          Weekly Additions
        </h3>
        
        {/* WEDNESDAY */}
        <div className="mb-8">
          <h4 className="text-white font-bold uppercase mb-4 flex items-center gap-3 text-[16px]">
            <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
            Wednesday
          </h4>
          <div className="flex gap-4 ml-0.5">
            <svg width="2" height="22" viewBox="0 0 1 65" fill="none" xmlns="http://www.w3.org/2000/svg" className="mt-1">
              <path opacity="0.5" d="M1 58.3673L2.86102e-06 65L5.99628e-07 13.2653L0.999997 0L1 58.3673Z" fill="white"/>
            </svg>
            <p className="text-white uppercase font-medium text-[14px]">3:00 PM – Yoga (Free)</p>
          </div>
        </div>

        {/* SATURDAY */}
        <div className="mb-8">
          <h4 className="text-white font-bold uppercase mb-4 flex items-center gap-3 text-[16px]">
            <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
            Saturday
          </h4>
          <div className="flex gap-4 ml-0.5">
            <svg width="2" height="45" viewBox="0 0 1 65" fill="none" xmlns="http://www.w3.org/2000/svg" className="mt-1">
              <path opacity="0.5" d="M1 58.3673L2.86102e-06 65L5.99628e-07 13.2653L0.999997 0L1 58.3673Z" fill="white"/>
            </svg>
            <p className="text-white uppercase font-medium text-[14px] leading-[1.8]">
              8:00–9:00 AM – Physical Standard<br />
              9:00–10:30 AM – Combat
            </p>
          </div>
        </div>

        {/* SUNDAY */}
        <div>
          <h4 className="text-white font-bold uppercase mb-4 flex items-center gap-3 text-[16px]">
            <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
            Sunday
          </h4>
          <div className="flex gap-4 ml-0.5">
            <svg width="2" height="22" viewBox="0 0 1 65" fill="none" xmlns="http://www.w3.org/2000/svg" className="mt-1">
              <path opacity="0.5" d="M1 58.3673L2.86102e-06 65L5.99628e-07 13.2653L0.999997 0L1 58.3673Z" fill="white"/>
            </svg>
            <p className="text-white uppercase font-medium text-[14px]">
              Open Gym + Recovery Only (No Classes)
            </p>
          </div>
        </div>
      </m.div>

    </section>
  );
};

export default MobileSchedule;