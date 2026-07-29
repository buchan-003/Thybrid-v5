"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from 'lucide-react';

const faqData = [
  {
    question: "What is the minimum stay at Thybrid Training Centre?",
    answer: "Individuals booking with accommodation must book for at least 1 week. This allows guests to have a full experience and gain some benefit. However, we advise at least 4 weeks for a truly transformational experience."
  },
  {
    question: "What is the level of experience required to participate?",
    answer: "We cater for all levels. We have the ability to coach those from the ground up or take high-level athletes to the next stage of their development."
  },
  {
    question: "Do I need to bring my own training gear?",
    answer: "We advise guests to bring their own equipment (boxing gloves, hand wraps, shin guards, gum shield). However, we also have our own professional equipment for sale at our pro shop."
  },
  {
    question: "Can I take part in a fight?",
    answer: "Experienced fighters may be able to fight within a 4-week stay if our coaches believe they are ready. For new athletes, we advise a minimum of 3 months of training before any consideration for your health and safety."
  },
  {
    question: "Can I book a private session with the coaches?",
    answer: "Yes, all private sessions for Muay Thai or Strength and Conditioning can be booked at our main office for 800 THB per session."
  },
  {
    question: "Do you offer food?",
    answer: "Yes, we have a meal plan add-on for 280 THB per day. This provides 2 freshly cooked, nutritious, high-protein meals daily, available after the morning and evening training sessions."
  },
  {
    question: "Are rooms cleaned daily?",
    answer: "As a camp, not a hotel, we ask guests to maintain their own cleanliness. Our staff will clean rooms and change bedding once per week. Additional cleaning services are available at an extra cost."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="bg-black text-white py-24 md:py-40 border-t border-white/5">
      <div className="container mx-auto px-6">
        
        {/* Modern Minimalist Header */}
        <div className="mb-24 flex items-end gap-6">
          <h3 className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-none m-0">
            F.A.Q.
          </h3>
          <div className="h-[2px] flex-1 bg-red-600/30 mb-2 hidden md:block" />
        </div>

        {/* The Grid: Architectural Layout */}
        <div className="grid md:grid-cols-2 gap-x-2 gap-y-2">
          {faqData.map((faq, index) => (
            <div 
              key={index}
              className={`relative overflow-hidden transition-all duration-700 border border-white/5 ${
                openIndex === index ? 'bg-zinc-900' : 'bg-transparent hover:bg-white/[0.02]'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full py-12 px-8 text-left flex justify-between items-start gap-10 group"
              >
                <div className="flex gap-8 items-start">
                  <span className={`font-mono text-[11px] mt-1 transition-colors duration-500 ${
                    openIndex === index ? 'text-red-600' : 'text-zinc-600'
                  }`}>
                    {index < 9 ? `0${index + 1}` : index + 1}
                  </span>
                  <h4 className={`text-xl md:text-2xl font-bold uppercase tracking-tight leading-[1.1] transition-all duration-500 ${
                    openIndex === index ? 'text-white' : 'text-zinc-400 group-hover:text-white'
                  }`}>
                    {faq.question}
                  </h4>
                </div>
                
                <div className="relative w-6 h-6 shrink-0 mt-1">
                  <Plus className={`absolute inset-0 transition-transform duration-500 ${
                    openIndex === index ? 'rotate-45 opacity-0' : 'rotate-0 opacity-100'
                  } text-zinc-500 group-hover:text-red-600`} />
                  <X className={`absolute inset-0 transition-transform duration-500 ${
                    openIndex === index ? 'rotate-0 opacity-100' : '-rotate-45 opacity-0'
                  } text-red-600`} />
                </div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="pb-12 pl-24 pr-12">
                      <div className="h-[1px] w-12 bg-red-600/50 mb-6" />
                      <p className="text-zinc-400 leading-relaxed text-base font-light max-w-xl">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

          {/* Contact Card: Maintains Grid Flow */}
          <div className="relative overflow-hidden bg-red-600 p-12 flex flex-col justify-between group">
            <h4 className="text-black text-4xl font-black uppercase tracking-tighter leading-none relative z-10">
              STILL HAVE <br /> QUESTIONS?
            </h4>
            <div className="relative z-10 space-y-4 pt-12 md:pt-0">
               <p className="text-black font-bold uppercase tracking-widest text-[9px] mb-4">
                 Our team is ready to provide you with info.
               </p>
               <a href="#apply" className="flex items-center justify-between py-4 border-b border-black/20 group/link">
                 <span className="text-black font-black uppercase text-[10px] tracking-widest">Connect</span>
                 <Plus className="text-black group-hover/link:rotate-90 transition-transform" />
               </a>
            </div>
            {/* Background Branding */}
            <span className="absolute -bottom-6 -right-6 text-[12vw] font-black text-black/25 leading-none select-none">
              ASK
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}