"use client";

import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    role: "Founder",
    quote: "I’ve stayed in a lot of ‘retreats’. <span class='highlight'>None of them changed how I actually operate day to day. Thybrid did.</span> The training sharpened me, the environment stripped away noise, and the structure gave me clarity I didn’t know I’d lost.",
    author: "Founder & CEO, UK SaaS Company",
  },
  {
    role: "Entrepreneur",
    quote: "Thybrid isn’t a holiday. <span class='highlight'>It’s a reset.</span> You train hard, work deeply, and recover properly — all in one of the most beautiful, focused environments I’ve ever been in.",
    author: "Private Investor & Entrepreneur",
  },
  {
    role: "Operator",
    quote: "No distractions, no city chaos, no ego. <span class='highlight'>Just strong routines, focused people, and space to think clearly again.</span> I was more productive than I ever expected.",
    author: "Operations Director, Remote Company",
  },
  {
    role: "Creative",
    quote: "Thybrid attracts a certain type of person — disciplined, driven, but grounded. <span class='highlight'>You feel held to a higher standard</span> by the energy of the place.",
    author: "Creative Director & Agency Founder",
  },
  {
    role: "Leader",
    quote: "This place doesn’t try to impress you — and that’s exactly why it does. <span class='highlight'>If you want to perform better as a human, Thybrid delivers.</span>",
    author: "Senior Leader, Global Business",
  }
];

export default function TestimonialSection() {
  return (
    <section id="testimonials" className="bg-black py-14 md:py-28 overflow-hidden">
{
    //       <div className="container mx-auto px-6 mb-16">
    //     <h2 className="text-red-600 font-bold tracking-[0.6em] uppercase text-[10px] mb-4">// THE COLLECTIVE</h2>
    //     <h3 className="text-4xl md:text-7xl font-black uppercase tracking-tighter text-white">
    //       PEERS, NOT <span className="text-transparent italic outline-text" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.4)' }}>PATRONS.</span>
    //     </h3>
    //   </div>
}

      {/* UNIFIED MARQUEE ENGINE (Desktop & Mobile) */}
      <div className="flex overflow-hidden">
        <motion.div 
          initial={{ x: 0 }}
          animate={{ x: "-50%" }}
          transition={{ 
            duration: 70, // Slow mode for Desktop
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="flex gap-4 md:gap-8 px-4"
        >
          {/* Tripled for infinite loop stability */}
          {[...testimonials, ...testimonials, ...testimonials].map((t, i) => (
            <div 
              key={i} 
              className="w-[320px] md:w-[550px] shrink-0 bg-zinc-900/40 border border-white/5 p-10 md:p-16 flex flex-col justify-between min-h-[400px] md:min-h-[500px]"
            >
              <div className="space-y-8 md:space-y-12">
                <span className="text-red-600 font-bold tracking-[0.3em] uppercase text-[9px] md:text-[10px]">
                  {t.role}
                </span>
                
                <p 
                  className="text-zinc-400 text-lg md:text-2xl font-light leading-relaxed italic testimonial-text"
                  dangerouslySetInnerHTML={{ __html: `"${t.quote}"` }}
                />
              </div>

              {/* Bottom Role Pinned via flex-col justify-between and mt-auto */}
              <div className="mt-auto pt-8 border-t border-white/10">
                <p className="text-zinc-200 text-[9px] md:text-[10px] uppercase tracking-widest font-black">
                  — {t.author}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <style jsx global>{`
        /* Editorial Highlighting - Unified for Mobile & Desktop */
        .testimonial-text .highlight {
          color: #ef4444; /* Stark Red */
          background-color: rgba(239, 68, 68, 0.15); /* Subtle brand glow */
          padding: 2px 4px;
          border-radius: 2px;
          font-style: normal;
          font-weight: 700;
        }

        /* Outline Text Style for Subheading */
        .outline-text {
          color: transparent;
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </section>
  );
}