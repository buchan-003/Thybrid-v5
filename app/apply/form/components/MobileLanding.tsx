"use client";

import React, { useState } from "react";
import NavbarApply from "@/app/apply/components/NavbarApply";
import ApplyFooter from "@/app/apply/components/DesktopFooter";
import { motion as m, AnimatePresence } from "framer-motion";
import { createApplication } from "@/app/server";
import { grantThankYouAccess } from "@/app/apply/thank-you-access"; 
import { images } from "@/app/images";
import { trackMetaLead } from "@/app/component/MetaPixel";

const MobileLanding = () => {
  const [step, setStep] = useState(1);
  const [endScreen, setEndScreen] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    q1_name: "", q1_email: "", q1_phone: "", q1_country: "",
    q2_energy: "", 
    q3_why: "", 
    q4_truth: [] as string[],
    q5_consistency: "", 
    q6_standard: "",    
    q7_stability: "", 
    q8_injuries: "",    
    q9_avoiding: "", 
    q10_stepaway: "",
    q11_duration: "", 
    q12_timing: "", 
    q13_investment: "",
    q14_source: "", 
    q15_standard_text: "", 
    q16_accept: ""
  });

  const isStepValid = () => {
    switch (step) {
      case 1: return !!(formData.q1_name && formData.q1_email && formData.q1_phone && formData.q1_country);
      case 2: return !!formData.q2_energy;
      case 3: return formData.q3_why.trim().length > 0;
      case 4: return formData.q4_truth.length > 0;
      case 5: return !!formData.q5_consistency;
      case 6: return !!formData.q6_standard;
      case 7: return !!formData.q7_stability;
      case 8: return formData.q8_injuries.trim().length > 0;
      case 9: return formData.q9_avoiding.trim().length > 0;
      case 10: return !!formData.q10_stepaway;
      case 11: return !!formData.q11_duration;
      case 12: return !!formData.q12_timing;
      case 13: return !!formData.q13_investment;
      case 14: return !!formData.q14_source;
      case 15: return formData.q15_standard_text.trim().length > 0;
      case 16: return formData.q16_accept.trim().length > 0;
      default: return false;
    }
  };

  const handleNext = async () => {
    if (!isStepValid()) return;

    if (step === 5 && formData.q5_consistency === "Not currently training") return setEndScreen("A");
    if (step === 6 && formData.q6_standard === "No") return setEndScreen("B");
    if (step === 7 && formData.q7_stability !== "None of the above") return setEndScreen("C");
    if (step === 13 && formData.q13_investment === "This is not within my means") return setEndScreen("D");

    if (step === 16) {
      setLoading(true);
      try {
        await createApplication({
          fullName: formData.q1_name,
          email: formData.q1_email,
          whatsapp: formData.q1_phone,
          countryOfResidence: formData.q1_country,
          energyType: formData.q2_energy,
          drivingReason: formData.q3_why,
          interestedElements: formData.q4_truth,
          trainingExperience: formData.q5_consistency,
          preparedForEnvironment: formData.q6_standard,
          rebuildOrUnlock: formData.q7_stability,
          anythingElse: formData.q8_injuries, 
          whatAvoiding: formData.q9_avoiding,
          canStepAway: formData.q10_stepaway,
          duration: formData.q11_duration,
          whenJoining: formData.q12_timing,
          financialStanding: formData.q13_investment,
          howDidYouHear: formData.q14_source,
          currentStandard: formData.q15_standard_text,
          whyYouBelong: formData.q16_accept,
          occupation: "Not Specified",
          howToFeel: "Not Specified",
          highPerformanceMeaning: "Not Specified",
          openToSchedule: "Yes",
          openToVideoCall: "Yes"
        });
        trackMetaLead("General Application");
        grantThankYouAccess();
        window.location.assign("/apply/thank-you");
      } catch (err) {
        console.error(err);
        alert("Submission failed.");
      } finally {
        setLoading(false);
      }
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    setStep((prev) => prev + 1);
  };

  const renderRadio = (option: string, current: string, key: string) => (
    <div key={option} onClick={() => setFormData({...formData, [key]: option})} className="flex flex-row items-center gap-[10px] py-3 cursor-pointer border-b border-white/5 last:border-0">
      <div className={`w-4 h-4 rounded-full border border-white flex items-center justify-center transition-all flex-shrink-0 ${current === option ? 'bg-white' : 'bg-transparent'}`}>
        {current === option && <div className="w-1.5 h-1.5 rounded-full" />}
      </div>
      <span className={`text-[14px] leading-snug ${current === option ? 'text-white font-bold' : 'text-white/60'}`}>{option}</span>
    </div>
  );

  return (
    <main className="bg-black min-h-screen"> 
      <div className="fixed inset-0 z-0 pointer-events-none transform-gpu">
        <div className="absolute opacity-40 w-[200vw] h-[300px] left-1/2 top-[-50px] -translate-x-1/2 bg-[#7A7A7A] blur-[100px] rounded-full" />
        <img src={images.dFormHero} alt="Background" className="w-full h-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black" />
      </div>

      <section className="relative z-20 w-full min-h-screen flex flex-col pb-10">
        <div className="absolute top-0 left-0 w-full z-50">
          <NavbarApply />
        </div>

        <div className="relative z-20 w-full px-6 pt-32 flex-grow">
          <AnimatePresence mode="wait">
            {!endScreen && step <= 16 && (
              <m.div 
                key={step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-8"
              >
                <div className="flex flex-col gap-2">
                  <span className="text-white font-medium text-[16px]">{step.toString().padStart(2, '0')}/16</span>
                  <h1 className="text-white font-black text-[24px] tracking-tight leading-[1.1]">
                    {step === 1 && "Let's start with the basics."}
                    {step === 2 && "Where is most of your energy going right now?"}
                    {step === 3 && "Why Thybrid — and why now?"}
                    {step === 4 && "Which of the following feel true for you right now?"}
                    {step === 5 && "How often are you training right now?"}
                    {step === 6 && "Daily physical training is non-negotiable. Can you hold that?"}
                    {step === 7 && "Are you currently dealing with any of the following?"}
                    {step === 8 && "Tell us more about any physical injuries or limitations."}
                    {step === 9 && "What have you been avoiding?"}
                    {step === 10 && "Can you step away from work/family for the duration?"}
                    {step === 11 && "How long are you thinking of staying?"}
                    {step === 12 && "When are you realistically looking to come?"}
                    {step === 13 && "Thybrid is a premium investment. Where do you stand?"}
                    {step === 14 && "How did you hear about us?"}
                    {step === 15 && "What is the standard you currently hold for yourself?"}
                    {step === 16 && "Why should we accept your application?"}
                  </h1>
                </div>

                <div className="flex flex-col gap-6">
                  {step === 1 && (
  <div className="flex flex-col gap-6">
    {[
      { label: "Full name*", k: "q1_name" },
      { label: "Email*", k: "q1_email" },
      { label: "WhatsApp*", k: "q1_phone" },
      { label: "Country*", k: "q1_country" }
    ].map((f) => (
      <div key={f.k} className="flex flex-col gap-4">
        <label className="text-white font-medium text-[12px] uppercase">
          {f.label}
        </label>
        <input 
          type="text" 
          value={(formData as any)[f.k]} 
          onChange={(e) => {
            let val = e.target.value;
            // Only allow numbers for the WhatsApp field
            if (f.k === "q1_phone") {
              val = val.replace(/[^0-9]/g, '');
            }
            setFormData({ ...formData, [f.k]: val });
          }} 
          className="w-full h-[48px] px-4 text-white bg-black/20 border border-[#7F7F7F] rounded-[4px] outline-none focus:border-white transition-all"
          style={{ border: "0.5px solid white" }}
          // Hint to mobile browsers to show the number pad
          inputMode={f.k === "q1_phone" ? "numeric" : "text"}
        />
      </div>
    ))}
  </div>
)}

                  {step === 2 && <div className="flex flex-col">{["Building a business", "Senior leadership", "Investor", "High-performance sport", "Creative path", "Transition phase"].map(o=>renderRadio(o, formData.q2_energy, "q2_energy"))}</div>}

                  {(step === 3 || step === 8 || step === 9 || step === 15 || step === 16) && (
                    <textarea 
                      value={(formData as any)[step===3?'q3_why':step===8?'q8_injuries':step===9?'q9_avoiding':step===15?'q15_standard_text':'q16_accept']}
                      onChange={e=>setFormData({...formData,[step===3?'q3_why':step===8?'q8_injuries':step===9?'q9_avoiding':step===15?'q15_standard_text':'q16_accept']:e.target.value})}
                      className="w-full h-[160px] p-4 text-white bg-black/20 border border-[#7F7F7F] rounded-[4px] outline-none focus:border-white resize-none"
                      placeholder="Type your answer..."
                    />
                  )}

                  {step === 4 && (
                    <div className="flex flex-col">
                      {["My body is below my standard", "My days lack structure", "I’m mentally “on” too much", "I want hard training", "I want space to work", "I want discipline enforced"].map(opt => (
                        <div key={opt} onClick={() => {
                          const cur = formData.q4_truth;
                          setFormData({...formData, q4_truth: cur.includes(opt) ? cur.filter(i=>i!==opt) : cur.length<3 ? [...cur, opt] : cur});
                        }} className="flex flex-row items-center gap-[10px] py-3 border-b border-white/5 cursor-pointer">
                          <div className={`w-4 h-4 border border-white flex items-center justify-center ${formData.q4_truth.includes(opt)?'bg-white':''}`}>
                            {formData.q4_truth.includes(opt) && <span className="text-black text-[10px]">✓</span>}
                          </div>
                          <span className="text-[14px] text-white">{opt}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {step === 5 && <div className="flex flex-col">{["4–6 sessions per week", "2–3 sessions per week", "Inconsistent", "Not currently training"].map(o=>renderRadio(o, formData.q5_consistency, "q5_consistency"))}</div>}
                  {step === 6 && <div className="flex flex-col">{["Yes — I expect that", "Yes — I’m ready", "No"].map(o=>renderRadio(o, formData.q6_standard, "q6_standard"))}</div>}
                  {step === 7 && <div className="flex flex-col">{["Active drug addiction", "Active alcohol dependency", "Gambling addiction", "None of the above"].map(o=>renderRadio(o, formData.q7_stability, "q7_stability"))}</div>}
                  {step === 10 && <div className="flex flex-col">{["Yes", "No"].map(o=>renderRadio(o, formData.q10_stepaway, "q10_stepaway"))}</div>}
                  {step === 11 && <div className="flex flex-col">{["7 Days", "14 Days", "21 Days", "Custom"].map(o=>renderRadio(o, formData.q11_duration, "q11_duration"))}</div>}
                  {step === 12 && <div className="flex flex-col">{["Within 30 days", "1–3 months", "3–6 months", "Just exploring"].map(o=>renderRadio(o, formData.q12_timing, "q12_timing"))}</div>}
                  {step === 13 && <div className="flex flex-col">{["I am financially prepared", "Need more details", "This is not within my means"].map(o=>renderRadio(o, formData.q13_investment, "q13_investment"))}</div>}
                  {step === 14 && <div className="flex flex-col">{["Instagram", "Twitter / X", "LinkedIn", "Referral", "Other"].map(o=>renderRadio(o, formData.q14_source, "q14_source"))}</div>}
                </div>

                <div className="w-full flex justify-end">
                  <button 
                    onClick={handleNext}
                    disabled={!isStepValid() || loading}
                    className="flex items-center gap-3 text-white font-black text-[14px] uppercase disabled:opacity-20 transition-opacity"
                  >
                    <span className="pb-1 border-b border-white">
                      {loading ? "Processing..." : (step === 16 ? "Submit" : "Continue")}
                    </span>
                    <span className="text-[20px] mb-1">→</span>
                  </button>
                </div>
              </m.div>
            )}
          </AnimatePresence>

          {endScreen && (
            <div className="flex flex-col gap-6 text-center py-10">
              <h1 className="text-white font-black text-[30px] uppercase leading-tight">Application cannot continue.</h1>
              <button onClick={() => window.location.href = "/"} className="text-white font-black border-b border-white pb-1 self-center text-[14px] mt-6 uppercase">Exit</button>
            </div>
          )}

        </div>

        <div className="mt-30">
          <ApplyFooter />
        </div>
      </section>
    </main>
  );
};

export default MobileLanding;