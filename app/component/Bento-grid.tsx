"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Dumbbell, 
  Salad, 
  HeartPulse, 
  Users,
  Flame,
  ArrowRight,
  BrainCircuit
} from 'lucide-react';

// A reusable card component for the grid items
const BentoCard = ({ children, className = "" }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 50 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } }
    }}
    className={`
      relative bg-zinc-900/80 border border-white/10 rounded-2xl p-6
      overflow-hidden
      hover:border-red-500/50 transition-colors duration-300
      flex flex-col
      ${className}
    `}
  >
    {children}
  </motion.div>
);

const BentoGridMethod = () => {
  return (
    <section id="ecosystem" className="bg-gradient-to-b from-black via-zinc-900 to-black text-white py-20 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-3xl mx-auto text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold uppercase">The Thybrid Ecosystem</h2>
          <p className="mt-4 text-gray-400">This is more than a gym. It's a fully integrated system designed for your peak physical and mental evolution.</p>
        </motion.div>

        {/* --- GRID CONTAINER FIXED --- */}
        {/* Removed fixed height (h-[...]) to allow natural flow on mobile */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }} // Adjusted amount for better trigger on mobile
          transition={{ staggerChildren: 0.1 }}
        >
          {/* Main Card: Elite Training */}
          {/* Added min-h-[400px] for mobile and md:min-h-0 to reset for desktop */}
          <BentoCard className="min-h-[400px] md:min-h-0 md:col-span-2 md:row-span-2 justify-end !p-0">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-110"
              style={{ backgroundImage: `url(/assets/testimonial-ross.jpg)` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
            <div className="relative p-6 z-10">
              <Dumbbell size={32} className="text-red-500 mb-2" />
              <h3 className="text-2xl font-bold uppercase">Elite Training</h3>
              <p className="text-gray-300 max-w-sm">Forge unparalleled strength with programming that builds warriors, not just athletes.</p>
            </div>
          </BentoCard>

          {/* Deep Focus */}
<BentoCard className="relative min-h-[250px] justify-between overflow-hidden">
  {/* Background image */}
  <div
    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-110 z-0"
    style={{
      backgroundImage:
        "url(/assets/testimonial-amy.jpg)",
    }}
  />

  {/* Vignette overlay */}
  <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_30%,rgba(0,0,0,0.85)_100%)]" />

  {/* Top gradient (optional depth) */}
  <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

  {/* Content */}
  <div className="relative z-30">
    <BrainCircuit size={28} className="text-red-500 mb-2" />
    <h3 className="text-xl font-bold uppercase">Deep Focus</h3>
  </div>

  <p className="relative z-30 text-gray-400">
    A dedicated environment to eliminate distractions and unlock profound mental clarity.
  </p>
</BentoCard>


          {/* Advanced Recovery */}
          <BentoCard className="min-h-[250px] justify-between">
            <HeartPulse size={28} className="text-red-500 mb-2" />
            <h3 className="text-xl font-bold uppercase">Advanced Recovery</h3>
            <p className="text-gray-400">Ice baths, sauna, and restorative protocols to rebuild and come back stronger.</p>
          </BentoCard>

          {/* Community Card */}
          <BentoCard className="min-h-[250px] justify-center items-center text-center">
             <Users size={32} className="text-red-500 mb-2" />
             <h3 className="text-xl font-bold uppercase">Forge Alliances</h3>
             <p className="text-sm text-gray-400">Connect with a network of high-caliber individuals.</p>
          </BentoCard>

          {/* Nutrition Card */}
          <BentoCard className="min-h-[250px] justify-center items-center text-center">
            <Salad size={32} className="text-red-500 mb-2" />
            <h3 className="text-xl font-bold uppercase">Peak Nutrition</h3>
            <p className="text-sm text-gray-400">Fuel your performance with expert-guided nutrition.</p>
          </BentoCard>

          {/* Apply Now Card */}
<BentoCard className="relative min-h-[250px] group cursor-pointer overflow-hidden !p-0 hover:!border-white/50">
  {/* Background image */}
  <div
    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-105 z-0"
    style={{
      backgroundImage:
        "url(/assets/testimonial-liam.jpg)",
    }}
  />

  {/* Red vignette */}
  <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_30%,rgba(0,0,0,0.85)_100%)]" />


  {/* Red overlay for brand consistency */}
  <div className="absolute inset-0 z-20 bg-red-600/30" />

  {/* Content */}
  <a
    href="#apply"
    className="relative z-30 w-full h-full text-white p-6 flex flex-col justify-between items-start"
  >
    <div>
      <Flame size={28} className="mb-2 opacity-80" />
      <h3 className="text-xl font-bold uppercase">Ready to Transform?</h3>
    </div>

    <div className="flex items-center gap-2 font-semibold opacity-80 group-hover:opacity-100 transition-opacity">
      <p>Apply Now</p>
      <motion.div
        animate={{ x: [0, 5, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <ArrowRight size={20} />
      </motion.div>
    </div>
  </a>
</BentoCard>


        </motion.div>
      </div>
    </section>
  );
};

export default BentoGridMethod;