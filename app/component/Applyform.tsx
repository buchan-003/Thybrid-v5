"use client";

import React, { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, CheckCircle, AlertCircle, ArrowRight, X } from 'lucide-react';

/**
 * THYBRID APPLICATION SYSTEM
 * Features:
 * - Branching logic (Hard stops A, B, C, D)
 * - Lead Tagging (Priority, Warm, Nurture)
 * - Calendly Integration
 */

// --- Types & Constants ---
type LeadStatus = "Priority Lead" | "Warm Lead" | "Nurture" | "Qualified";

const FOCUS_OPTIONS = [
  "Building or leading a business",
  "Senior leadership / operator role",
  "Investor / advisor",
  "High-performance training or sport",
  "Independent / creative",
  "Reset / transition phase"
];

const TRUTH_STATEMENTS = [
  "My body is below my own standard",
  "My days lack structure",
  "I’m mentally “on” too much",
  "I want hard physical training",
  "I want space to think and work without distraction",
  "I want discipline enforced, not motivation"
];

// --- Sub-Components ---

const OptionCard = ({ label, selected, onClick, multi = false }: any) => (
  <motion.div
    whileHover={{ scale: 1.01 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={`p-4 rounded-lg border cursor-pointer transition-all flex items-center justify-between ${
      selected ? "bg-red-600/10 border-red-600 text-white" : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-600"
    }`}
  >
    <span className="text-sm font-medium">{label}</span>
    {selected && <Check size={16} className="text-red-500" />}
  </motion.div>
);

const EndScreen = ({ title, body, onExit }: any) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 space-y-6">
    <AlertCircle className="w-16 h-16 text-zinc-600 mx-auto" />
    <h2 className="text-3xl font-bold text-white">{title}</h2>
    <p className="text-zinc-400 max-w-md mx-auto leading-relaxed">{body}</p>
    <button onClick={onExit} className="px-8 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-md transition-colors">Exit</button>
  </motion.div>
);

// --- Main Form Engine ---

const ApplyNowSection = () => {
  const [view, setView] = useState<"intro" | "questions" | "endA" | "endB" | "endC" | "endD" | "success">("intro");
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<any>({
    fullName: "", email: "", whatsapp: "", country: "",
    focus: "", whyNow: "", truthStatements: [],
    consistency: "", physicalStandard: "", stability: "",
    limitations: "", timing: "", investment: "", finalSubstance: ""
  });

  // --- Logic Handlers ---
  
  const handleNext = () => {
    // Hard Stop Logic
    if (step === 5 && formData.consistency === "Not currently training") return setView("endA");
    if (step === 6 && formData.physicalStandard === "No") return setView("endB");
    if (step === 7 && formData.stability !== "None of the above") return setView("endC");
    if (step === 10 && formData.investment === "This is not within my means") return setView("endD");

    if (step === 11) {
      setView("success");
      console.log("Saving Data & Tagging:", processLeadData());
    } else {
      setStep(s => s + 1);
    }
  };

  const processLeadData = () => {
    let tag: LeadStatus = "Nurture";
    if (formData.timing === "Within the next 30 days") tag = "Priority Lead";
    if (formData.timing === "1–3 months") tag = "Warm Lead";
    
    return { ...formData, tag, timestamp: new Date().toISOString() };
  };

  const toggleTruth = (statement: string) => {
    setFormData((prev: any) => {
      const current = prev.truthStatements;
      if (current.includes(statement)) return { ...prev, truthStatements: current.filter((s: string) => s !== statement) };
      if (current.length < 3) return { ...prev, truthStatements: [...current, statement] };
      return prev;
    });
  };

  // --- Views ---

  if (view === "intro") return (
    <div className="max-w-2xl mx-auto py-20 px-6 bg-black">
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="space-y-8">
        <h1 className="text-5xl font-bold tracking-tighter text-white">Thybrid Application</h1>
        <div className="space-y-4 text-zinc-400 leading-relaxed text-lg">
          <p>Thybrid is a high-performance environment built around physical training, structure, and space to think.</p>
          <p>We combine hard training with deliberate downtime, focused work blocks, and recovery — so performance carries over into life and business.</p>
          <p>We review every application to protect the environment and the people inside it.</p>
          <p className="font-medium text-zinc-200 italic">Please answer honestly and concisely.</p>
        </div>
        <button 
          onClick={() => setView("questions")}
          className="group flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-sm font-bold uppercase tracking-widest transition-all"
        >
          Begin Application <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
    </div>
  );

  if (view.startsWith("end")) {
    const screens: any = {
      endA: { title: "Thanks for your honesty.", body: "Thybrid requires a baseline willingness to train daily. If you’re not currently training at all, this environment may feel overwhelming." },
      endB: { title: "Application cannot continue.", body: "Thybrid is built around daily physical commitment. Without that, the experience will not deliver its intended value." },
      endC: { title: "Application cannot continue.", body: "Thank you for your honesty. Thybrid is not equipped to support active addiction." },
      endD: { title: "Application cannot continue.", body: "Thanks for your interest. Thybrid may not be the right fit at this time." }
    };
    return <EndScreen {...screens[view]} onExit={() => setView("intro")} />;
  }

  if (view === "success") return (
    <div className="max-w-4xl mx-auto py-20 px-6 text-center">
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <CheckCircle className="w-16 h-16 text-red-600 mx-auto mb-6" />
        <h2 className="text-4xl font-bold text-white mb-4">Application received.</h2>
        <p className="text-zinc-400 mb-10 max-w-xl mx-auto">Based on your answers, you appear aligned with the Thybrid environment. The next step is a short call to confirm fit.</p>
        
        {/* Inline Calendly Simulation */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-1 aspect-video flex items-center justify-center mb-6">
          <p className="text-zinc-500 font-mono text-sm">[ Calendly Widget Embed ]</p>
        </div>
        
        <p className="text-xs text-zinc-600 uppercase tracking-widest">This isn’t a sales call. It’s a mutual check for alignment.</p>
      </motion.div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto py-20 px-6">
      <div className="mb-12">
        <div className="h-1 w-full bg-zinc-800 rounded-full">
          <motion.div className="h-full bg-red-600" animate={{ width: `${(step / 11) * 100}%` }} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ x: 10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -10, opacity: 0 }} className="space-y-8">
          
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">Basic Information</h3>
              <div className="grid grid-cols-1 gap-4">
                <input type="text" placeholder="Full Name" className="bg-zinc-900 border-zinc-800 text-white p-4 rounded-md focus:border-red-600 outline-none" onChange={e => setFormData({...formData, fullName: e.target.value})} />
                <input type="email" placeholder="Email" className="bg-zinc-900 border-zinc-800 text-white p-4 rounded-md focus:border-red-600 outline-none" onChange={e => setFormData({...formData, email: e.target.value})} />
                <input type="tel" placeholder="WhatsApp / Phone" className="bg-zinc-900 border-zinc-800 text-white p-4 rounded-md focus:border-red-600 outline-none" onChange={e => setFormData({...formData, whatsapp: e.target.value})} />
                <input type="text" placeholder="Country" className="bg-zinc-900 border-zinc-800 text-white p-4 rounded-md focus:border-red-600 outline-none" onChange={e => setFormData({...formData, country: e.target.value})} />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white">Which best describes your current focus?</h3>
              {FOCUS_OPTIONS.map(opt => <OptionCard key={opt} label={opt} selected={formData.focus === opt} onClick={() => setFormData({...formData, focus: opt})} />)}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white">Why Thybrid — and why now?</h3>
              <p className="text-zinc-500 text-sm italic">1–2 sentences maximum. Keep this practical. No need to impress us.</p>
              <textarea className="w-full bg-zinc-900 border-zinc-800 text-white p-4 rounded-md h-32 outline-none focus:border-red-600" onChange={e => setFormData({...formData, whyNow: e.target.value})} />
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white">Which of the following feel true for you right now?</h3>
              <p className="text-zinc-500 text-sm">Select up to 3.</p>
              {TRUTH_STATEMENTS.map(opt => <OptionCard key={opt} label={opt} selected={formData.truthStatements.includes(opt)} onClick={() => toggleTruth(opt)} />)}
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white">How would you describe your current training consistency?</h3>
              {["4–6 sessions per week", "2–3 sessions per week", "Inconsistent", "Not currently training"].map(opt => <OptionCard key={opt} label={opt} selected={formData.consistency === opt} onClick={() => setFormData({...formData, consistency: opt})} />)}
            </div>
          )}

          {step === 6 && (
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white">Are you willing to hold yourself to a high physical standard?</h3>
              <p className="text-zinc-400 text-sm">At Thybrid, physical training is a daily priority.</p>
              {["Yes — I expect that", "Yes — I’m ready to step it up", "No"].map(opt => <OptionCard key={opt} label={opt} selected={formData.physicalStandard === opt} onClick={() => setFormData({...formData, physicalStandard: opt})} />)}
            </div>
          )}

          {step === 7 && (
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white">Are you currently struggling with any of the following?</h3>
              {["Active drug addiction", "Active alcohol dependency", "Gambling addiction", "None of the above"].map(opt => <OptionCard key={opt} label={opt} selected={formData.stability === opt} onClick={() => setFormData({...formData, stability: opt})} />)}
            </div>
          )}

          {step === 9 && (
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white">When are you realistically looking to come?</h3>
              {["Within the next 30 days", "1–3 months", "3–6 months", "Just exploring"].map(opt => <OptionCard key={opt} label={opt} selected={formData.timing === opt} onClick={() => setFormData({...formData, timing: opt})} />)}
            </div>
          )}

          {step === 10 && (
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white">Investment Alignment</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">Thybrid is a premium environment that requires a meaningful financial commitment.</p>
              {["I am financially prepared for this", "I’d like to understand the investment in more detail", "This is not within my means"].map(opt => <OptionCard key={opt} label={opt} selected={formData.investment === opt} onClick={() => setFormData({...formData, investment: opt})} />)}
            </div>
          )}

          {step === 11 && (
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white">Why should we accept you into Thybrid?</h3>
              <p className="text-zinc-500 text-sm italic">No titles. No hype. Just substance.</p>
              <textarea className="w-full bg-zinc-900 border-zinc-800 text-white p-4 rounded-md h-32 outline-none focus:border-red-600" onChange={e => setFormData({...formData, finalSubstance: e.target.value})} />
            </div>
          )}

          <div className="flex justify-between pt-10">
            <button disabled={step === 1} onClick={() => setStep(s => s - 1)} className="text-zinc-600 font-bold hover:text-white transition-colors disabled:opacity-0">BACK</button>
            <button onClick={handleNext} className="bg-red-600 text-white px-10 py-3 rounded-sm font-bold tracking-widest hover:bg-red-700 transition-colors uppercase">
              {step === 11 ? "Submit" : "Next"}
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default ApplyNowSection;