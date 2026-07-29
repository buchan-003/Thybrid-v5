"use client";

import React from "react";
import { motion as m } from "framer-motion";

/**
 * THYBRID MOBILE PREMIUM MOTION CONFIG
 */
const transition = { duration: 0.9, ease: [0.16, 1, 0.3, 1] };

const scrollProps = {
  initial: { opacity: 0, y: 15 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition
};

const MobileStoryNarrativeTwo = () => {
  return (
    <section className="w-full bg-black pb-5 selection:bg-white/20">
      
      {/* Vertical Anchor Line (Adjusted for mobile) */}
      <div className="mx-6 pl-3 border-l border-white/40">
        
        {/* 1. INITIAL STORY BLOCK */}
        <m.div {...scrollProps} className="space-y-6 mb-12">
          <p className="text-white/80 leading-relaxed" style={{ fontSize: "14px" }}>
            That visit didn’t “fix” everything overnight. I went back to life, slipped into old habits, made mistakes. But every 
            time I returned 2019, 2021, then again in 2024. I came back stronger, clearer, more focused.
          </p>

          <h2 className="text-white font-bold uppercase tracking-tighter leading-none" style={{ fontSize: "24px" }}>
            Each visit levelled me up.
          </h2>
            
          <p className="text-white/80 leading-relaxed" style={{ fontSize: "14px" }}>
            At one point during therapy, I was asked to visualise my “happy place.” <br />
            Without hesitation, it was always here. <br />
            Always this environment.
          </p>
        </m.div>
        
        {/* 2. RESPONSIBILITY SECTION */}
        <m.div {...scrollProps} className="space-y-6 mb-12">
          <p className="text-white/80 leading-relaxed" style={{ fontSize: "14px" }}>
            This sanctuary has existed since 2010. It’s helped hundreds of people athletes, entrepreneurs, fighters, 
            professionals, reset their trajectory. And for me, it became the foundation that allowed me to finally step out 
            of addiction, build businesses, create impact, and live with clarity.
          </p>

          <p className="text-white/80 leading-relaxed" style={{ fontSize: "14px" }}>
            In 2024, I made the decision to take it over.
          </p>

          <p className="text-white/80 leading-relaxed" style={{ fontSize: "14px" }}>
            Not because it was a business opportunity <br />
            because it was a responsibility.
          </p>

          <p className="text-white/80 leading-relaxed" style={{ fontSize: "14px" }}>
            I know what this place can do when it’s done properly.
          </p>
        </m.div>

        {/* 3. THYBRID DEFINITION */}
        <m.div {...scrollProps} className="mb-12">
          <h2
            className="text-white font-bold uppercase tracking-tighter leading-tight"
            style={{ fontSize: "24px" }}
          >
            Thybrid isn’t a fitness camp. <br />
            It’s not a holiday. <br />
            And it’s definitely not motivation theatre.
          </h2>
        </m.div>

        {/* 4. REWIRE LIST */}
        <m.div {...scrollProps} className="mb-12">
          <p className="text-white/80 leading-relaxed mb-4" style={{ fontSize: "14px" }}>
            It’s an environment designed to rewire how you operate:
          </p>
          <ul className="space-y-2 text-white/80" style={{ fontSize: "14px" }}>
            <li className="flex gap-4"><span className="text-white/30">—</span> Physically through structured training</li>
            <li className="flex gap-4"><span className="text-white/30">—</span> Mentally through space, routine, and challenge</li>
            <li className="flex gap-4"><span className="text-white/30">—</span> Professionally through clarity and connection</li>
            <li className="flex gap-4"><span className="text-white/30">—</span> Socially through being around people moving forward, not standing still</li>
          </ul>
        </m.div>

        {/* 5. GROWTH PHILOSOPHY */}
        <m.div {...scrollProps} className="space-y-6 mb-12">
          <p className="text-white/80 leading-relaxed" style={{ fontSize: "14px" }}>
            Growth doesn’t happen staying comfortable. <br />
            It happens when you change your environment, your standards, and the people around you.
          </p>

          <p className="text-white/80 leading-relaxed" style={{ fontSize: "14px" }}>
            Most people stay in the same lane their whole life. <br />
            Same routines. Same conversations. Same ceilings.
          </p>

          <p className="text-white/80 leading-relaxed" style={{ fontSize: "14px" }}>
            That’s safe but it keeps you average.
          </p>

          <p className="text-white/80 leading-relaxed" style={{ fontSize: "14px" }}>
            Sometimes you need to step off that track completely. <br />
            Find a new environment. Build a new standard. <br />
            And accelerate past the version of you that thought this was impossible.
          </p>

          <p className="text-white/80 leading-relaxed" style={{ fontSize: "14px" }}>
            That’s why Thybrid exists.    
          </p>
        </m.div>
      </div>
    </section>
  );
};

export default MobileStoryNarrativeTwo;