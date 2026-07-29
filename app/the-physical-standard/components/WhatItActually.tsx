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
      font-family: 'EditorialNew';
      src: url('/assets/PPEditorialNew-Ultralight-BF644b21500d0c0-2576ed163ee0f048.woff2') format('woff2');
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }

    @font-face {
      font-family: 'EditorialNewItalic';
      src: url('/assets/PPEditorialNew-UltralightItalic-BF644b214ff1e9b-0283fcc4a9d0e5fb.woff2') format('woff2');
      font-weight: 400;
      font-style: normal;
      font-display: swap;
    }

    .f-editorial {
      font-family: 'EditorialNew', serif !important;
      -webkit-font-smoothing: antialiased;
    }

    .f-editorial-italic {
      font-family: 'EditorialNewItalic', serif !important;
      font-style: normal !important;
    }
  `}} />
);

const faqItems = [
  {
    q: '"Will I really get usable work done?"',
    a: "Yes. The coworking floor is the most inspirational room on-site. Fast stable Wi-Fi, US/UK power outlets, monitors, bookable meeting room. Most operators run their week sharper here than at home. Fewer interruptions, better-protected blocks."
  },
  {
    q: '"Is there more training time than work time?"',
    a: "The opposite. There is more downtime than physical training. The structure makes work blocks more productive, not shorter. You are not pausing your company. You are running it from a sharper version of you."
  },
  {
    q: '"What if my team needs me urgently?"',
    a: "You are reachable. The schedule is structured but not isolating. Emergencies do not have to wait. The work block protects deep focus; outside it, you are reachable for what genuinely cannot."
  },
  {
    q: '"I haven\'t trained in years. Will I be broken?"',
    a: "It will break you in a different way than you fear. By demanding more than you have asked of yourself in a while. But it rebuilds you. Coaches scale every session. There is a reason 72% of guests return or extend."
  },
  {
    q: '"I have an old injury. Can I train?"',
    a: "Yes. Disclose it on application. Coaches modify around what you are carrying. We have programmed around shoulders, knees, backs, hips, and most things in between."
  },
  {
    q: '"What if I get sick or hurt on-site?"',
    a: "We have on-site support and arrange medical care or transport when it is needed. You are not alone, and you are not far from anything you might require."
  }
];

const WhatItActually = () => {
  return (
    <section className="relative w-full bg-[#ece6d8] py-32 px-8 md:px-16 lg:px-24 selection:bg-black/10 overflow-hidden">
      <FontStyles />
      
      <div className="max-w-[1400px] mx-auto">
        {/* SECTION HEADER */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={revealTransition}
          className="mb-24"
        >
          <p className="text-[#1a1a1a] font-bold text-[11px] tracking-[0.3em] uppercase mb-12">
            What it actually looks like
          </p>
          <h2 className="f-editorial text-[42px] md:text-[68px] text-[#1a1a1a] leading-[1.1] tracking-[-0.04em] max-w-[1000px]">
            For operators worried about leaving the work, <span className="f-editorial-italic">or breaking the body.</span>
          </h2>
        </m.div>

        {/* FAQ GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 lg:gap-x-32 gap-y-16">
          {faqItems.map((item, idx) => (
            <m.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...revealTransition, delay: idx * 0.05 }}
              className="border-t border-black/10 pt-10 flex flex-col gap-6"
            >
              <h3 className="f-editorial-italic font-bold text-[22px] md:text-[26px] text-[#1a1a1a] leading-tight tracking-tight">
                {item.q}
              </h3>
              <p className="text-[16px] text-[#1a1a1a] leading-[1.6] font-normal">
                {item.a}
              </p>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatItActually;