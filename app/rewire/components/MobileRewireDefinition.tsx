"use client";

import React from "react";
import { motion as m } from "framer-motion";

const revealTransition = {
  duration: 1.2,
  ease: [0.22, 1, 0.36, 1],
};

const FontStyles = () => (
  <style dangerouslySetInnerHTML={{ __html: `
    @font-face {
      font-family: 'EditorialLight';
      src: url('/assets/PPEditorialNew-Ultralight-BF644b21500d0c0-2576ed163ee0f048.woff2') format('woff2');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }
    
    @font-face {
      font-family: 'EditorialAccent';
      src: url('/assets/PPEditorialNew-UltraboldItalic-BF644b214faef01-dc287bce43cb3471.woff2') format('woff2');
      font-weight: normal;
      font-style: normal;
      font-display: swap;
    }

    .f-editorial-light {
      font-family: 'EditorialLight', serif !important;
      -webkit-font-smoothing: antialiased;
    }

    .f-editorial-accent {
      font-family: 'EditorialAccent', serif !important;
      -webkit-font-smoothing: antialiased;
    }
  `}} />
);

const targetAudience = [
  {
    title: "The Burned Out",
    accent: "Founder.",
    body: "You built something significant. Revenue is up, the team is hired, and on paper you're winning. Off paper, the body that built it has been treated like a tool that never needs maintenance. You haven't trained properly in two years, you sleep with the phone next to the bed, and you already know what's coming if it doesn't change.",
    quote: "When does it end? You built the business. Now rebuild yourself."
  },
  {
    title: "The High Performer",
    accent: "Who Trains.",
    body: "You already train, hard, every day. It's identity, not a hobby. So the problem isn't motivation. It's that the gym you're in, the people around you and the standard in the room don't match what you're trying to become. You need a place that meets you, and people as serious as you are.",
    quote: "Most gyms are for fitness. This one is for high performers. There's a difference."
  },
  {
    title: "The Entrepreneur in",
    accent: "Transition.",
    body: "You sold the business, or you're between ventures. You have time, you have money, but you don't have direction. The body got neglected through the building years, and the identity that came with the company is gone. You want to use this window for something real, not a holiday and not a course, but a reset that gives you back the operator who's about to build the next thing.",
    quote: "Between chapters is the most dangerous time for a founder. Here's what I do with mine."
  },
  {
    title: "The Executive",
    accent: "Who Lost the Edge.",
    body: "You're senior and you're paid well, and from the outside nothing's wrong. From the inside, you remember being sharper. The decisions feel slower, the body is softer than it was, and the fog has been there long enough that you're starting to wonder if it's permanent. It isn't. But it won't fix itself, and you don't have the time to fix it at home.",
    quote: "You used to be the sharpest person in the room. When did that stop?"
  }
];

const MobileTargetAudience = () => {
  const accentColor = "#E2462C"; // Updated to match the Thybrid Brochure Red

  return (
    <section className="relative w-full bg-[#ece6d8] py-24 px-7 selection:bg-black/10 overflow-hidden">
      <FontStyles />
      
      <div className="max-w-[450px] mx-auto">
        {/* SECTION HEADER */}
        <m.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={revealTransition}
          className="mb-20"
        >
          <p className="text-[11px] tracking-[0.3em] uppercase font-semibold text-[#8b4331] mb-6">IS THIS YOU?</p>
          <h2 className="f-editorial-light text-[40px] text-[#1a1a1a] leading-[1.0] tracking-[-0.04em]">
            Four people we built this for. <br />
            <span className="f-editorial-accent italic" style={{ color: '#1a1a1a' }}>
              One of them is reading this.
            </span>
          </h2>
        </m.div>

        {/* AUDIENCE CARDS */}
        <div className="space-y-16">
          {targetAudience.map((person, idx) => (
            <m.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ ...revealTransition, delay: idx * 0.1 }}
              className="pt-10 border-t border-black/10 flex flex-col gap-6"
            >
              <h3 className="f-editorial-light text-[26px] leading-[1.1] text-[#1a1a1a]">
                {person.title} <br />
                <span className="f-editorial-accent italic" style={{ color: accentColor }}>
                  {person.accent}
                </span>
              </h3>

              <div className="space-y-6">
                <p className="text-[16px] text-[#333333] leading-[1.6] font-light">
                  {person.body}
                </p>
                <div className="pl-4 border-l-2 border-[#8b4331]/30">
                   <p className="f-editorial-accent italic text-[15px] text-[#1a1a1a] leading-relaxed">
                    "{person.quote}"
                   </p>
                </div>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MobileTargetAudience;