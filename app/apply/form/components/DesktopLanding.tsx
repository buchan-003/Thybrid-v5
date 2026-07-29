"use client";

import React, { useState } from "react";
import NavbarApply from "@/app/apply/components/NavbarApply";
import { motion as m } from "framer-motion";
import { createApplication } from "@/app/server";
import { grantThankYouAccess } from "@/app/apply/thank-you-access"; 
import { images } from "@/app/images";
import { Helmet } from "react-helmet-async";
import { trackMetaLead } from "@/app/component/MetaPixel";

const transition = { duration: 0.9, ease: [0.16, 1, 0.3, 1] };
const scrollProps = {
  initial: { opacity: 0, y: 15 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition
};

const DesktopLanding = () => {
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
      default: return true;
    }
  };

  const handleNext = async () => {
    if (!isStepValid()) return;

    // --- HARD STOP LOGIC ---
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
    setStep((prev) => prev + 1);
  };

  const renderRadio = (option: string, current: string, key: string) => (
    <div key={option} onClick={() => setFormData({...formData, [key]: option})} className="flex items-center gap-[10px] py-1 cursor-pointer group h-[16px]">
      <div className={`w-3 h-3 rounded-full border border-white flex items-center justify-center transition-all ${current === option ? 'bg-white' : 'bg-transparent'}`}>
        {current === option && <div className="w-1.5 h-1.5 rounded-full" />}
      </div>
      <span className={`text-[14px] transition-colors ${current === option ? 'text-white' : 'text-white/60'}`}>{option}</span>
    </div>
  );

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center">
            <Helmet htmlAttributes={{ lang: 'en' }}>
                <title>APPLY | Thybrid Training Centre</title>
                <meta name="description" content="A selective 28-day identity reset for founders to interrupt destructive patterns, contain the noise, and rebuild clarity. Not a retreat—a high-intensity environment engineered to restore discipline and internal stability." />
                
                {/* Favicon / Browser Tab Icon */}
                <link rel="icon" href={images.title} />
                <link rel="apple-touch-icon" href={images.title} />

                {/* Ensure content extends into iOS safe areas */}
                <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
                
                {/* Open Graph for Social Sharing */}
                <meta property="og:title" content="Thybrid Training Centre" />
                <meta property="og:description" content="A structured, neuroscience-aligned 28-day arc designed to rebuild the identity that has eroded under pressure." />
                <meta property="og:type" content="website" />
            </Helmet>
      <NavbarApply />

      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute opacity-60" style={{ width: "2210px", height: "547px", left: "50%", top: "-20%", transform: "translateX(-50%)", background: "#7A7A7A", filter: "blur(180px)", borderRadius: "50%" }} />
        <img src={images.dFormHero} alt="Background" className="absolute w-full h-full object-cover top-[-100px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black" />
      </div>

      <div className="absolute z-20 w-[600px] left-1/2 translate-x-[-300px] top-[18%]">
        {!endScreen && step <= 16 && (
          <div className="flex flex-col gap-8">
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

            {/* Step Content */}
            {step === 1 && (
  <div className="grid grid-cols-2 gap-8 w-full">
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
            // Specifically target the WhatsApp key to strip non-numbers
            if (f.k === "q1_phone") {
              val = val.replace(/[^0-9]/g, '');
            }
            setFormData({ ...formData, [f.k]: val });
          }} 
          // Suggests a number pad for mobile users on desktop layout
          inputMode={f.k === "q1_phone" ? "numeric" : "text"}
          className="w-full h-[44px] px-4 text-white bg-black/20 border border-[#7F7F7F] rounded-[4px] outline-none focus:border-white transition-all"
        />
      </div>
    ))}
  </div>
)}

            {step === 2 && <div className="flex flex-col gap-1">{["Building a business", "Senior leadership", "Investor", "High-performance sport", "Creative path", "Transition phase"].map(o=>renderRadio(o, formData.q2_energy, "q2_energy"))}</div>}

            {(step === 3 || step === 8 || step === 9 || step === 15 || step === 16) && (
              <textarea 
                value={(formData as any)[step===3?'q3_why':step===8?'q8_injuries':step===9?'q9_avoiding':step===15?'q15_standard_text':'q16_accept']}
                onChange={e=>setFormData({...formData,[step===3?'q3_why':step===8?'q8_injuries':step===9?'q9_avoiding':step===15?'q15_standard_text':'q16_accept']:e.target.value})}
                className="w-full h-[120px] p-4 text-white bg-black/20 border border-[#7F7F7F] rounded-[4px] outline-none focus:border-white resize-none"
                placeholder="Type your answer..."
              />
            )}

            {step === 4 && (
              <div className="flex flex-col gap-1">
                {["My body is below my standard", "My days lack structure", "I’m mentally “on” too much", "I want hard training", "I want space to work", "I want discipline enforced"].map(opt => (
                  <div key={opt} onClick={() => {
                    const cur = formData.q4_truth;
                    setFormData({...formData, q4_truth: cur.includes(opt) ? cur.filter(i=>i!==opt) : cur.length<3 ? [...cur, opt] : cur});
                  }} className="flex items-center gap-3 py-1 cursor-pointer">
                    <div className={`w-3 h-3 border border-white flex items-center justify-center ${formData.q4_truth.includes(opt)?'bg-white':''}`}>
                      {formData.q4_truth.includes(opt) && <span className="text-black text-[10px]">✓</span>}
                    </div>
                    <span className="text-[14px] text-white">{opt}</span>
                  </div>
                ))}
              </div>
            )}

            {step === 5 && <div className="flex flex-col gap-1">{["4–6 sessions per week", "2–3 sessions per week", "Inconsistent", "Not currently training"].map(o=>renderRadio(o, formData.q5_consistency, "q5_consistency"))}</div>}
            {step === 6 && <div className="flex flex-col gap-1">{["Yes — I expect that", "Yes — I’m ready", "No"].map(o=>renderRadio(o, formData.q6_standard, "q6_standard"))}</div>}
            {step === 7 && <div className="flex flex-col gap-1">{["Active drug addiction", "Active alcohol dependency", "Gambling addiction", "None of the above"].map(o=>renderRadio(o, formData.q7_stability, "q7_stability"))}</div>}
            {step === 10 && <div className="flex flex-col gap-1">{["Yes", "No"].map(o=>renderRadio(o, formData.q10_stepaway, "q10_stepaway"))}</div>}
            {step === 11 && <div className="flex flex-col gap-1">{["7 Days", "14 Days", "21 Days", "Custom"].map(o=>renderRadio(o, formData.q11_duration, "q11_duration"))}</div>}
            {step === 12 && <div className="flex flex-col gap-1">{["Within 30 days", "1–3 months", "3–6 months", "Just exploring"].map(o=>renderRadio(o, formData.q12_timing, "q12_timing"))}</div>}
            {step === 13 && <div className="flex flex-col gap-1">{["I am financially prepared", "Need more details", "This is not within my means"].map(o=>renderRadio(o, formData.q13_investment, "q13_investment"))}</div>}
            {step === 14 && <div className="flex flex-col gap-1">{["Instagram", "Twitter / X", "LinkedIn", "Referral", "Other"].map(o=>renderRadio(o, formData.q14_source, "q14_source"))}</div>}

            <div className="w-full flex justify-end">
              <button onClick={handleNext} disabled={!isStepValid() || loading} className="flex items-center gap-3 text-white font-black uppercase text-[14px] disabled:opacity-20 transition-opacity">
                <span className="pb-1 border-b border-white">{loading ? "PROCESSING..." : (step === 16 ? "SUBMIT" : "CONTINUE")}</span>
                <span className="text-[20px] mb-1">→</span>
              </button>
            </div>
          </div>
        )}

        {endScreen && (
          <div className="flex flex-col gap-6 text-center items-center">
            <h1 className="text-white font-black text-[34px] uppercase tracking-tight">Application cannot continue.</h1>
            <button onClick={() => window.location.href = "/"} className="text-white font-black border-b border-white pb-1 mt-4 uppercase">Exit</button>
          </div>
        )}

        {step === 17 && (
          <div className="flex flex-col gap-6 text-center items-center">
            <h1 className="text-white font-black text-[34px] uppercase tracking-tight">Application received.</h1>
            <p className="text-white max-w-[600px]">We will review your application and be in touch shortly.</p>
          </div>
        )}
      </div>

      <div className="absolute z-20 w-full flex flex-col items-center bottom-[2%] left-1/2 translate-x-[-50%]">
        <m.div {...scrollProps} className="flex items-center gap-4">
          {/* FACEBOOK */}
        {/* FACEBOOK */}
        <a href="https://www.facebook.com/profile.php?id=61557451782196" target="_blank" className="hover:opacity-80 transition-opacity" aria-label="Facebook">
          <svg width="36" height="38" viewBox="0 0 36 38" fill="none" xmlns="http://www.w3.org/2000/svg">
            <mask id="path-1-inside-1_165_145" fill="white">
              <path d="M0 5C0 2.23858 2.23858 0 5 0H31C33.7614 0 36 2.23858 36 5V33C36 35.7614 33.7614 38 31 38H5C2.23858 38 0 35.7614 0 33V5Z"/>
            </mask>
            <path d="M0 5C0 2.23858 2.23858 0 5 0H31C33.7614 0 36 2.23858 36 5V33C36 35.7614 33.7614 38 31 38H5C2.23858 38 0 35.7614 0 33V5Z" fill="url(#paint0_fb)" fill-opacity="0.2"/>
            <path d="M0 5C0 1.96243 2.46243 -0.5 5.5 -0.5H30.5C33.5376 -0.5 36 1.96243 36 5C36 2.51472 33.7614 0.5 31 0.5H5C2.23858 0.5 0 2.51472 0 5ZM0 5M36 38H0H36M36 38M0 38V0V38M0 38M36 0V38V0" fill="white" mask="url(#path-1-inside-1_165_145)"/>
            <path d="M24.5 10.1113C24.5 9.89311 24.487 9.75383 24.4658 9.66309C24.4559 9.62087 24.4464 9.5974 24.4404 9.58594C24.4376 9.5804 24.4354 9.57726 24.4346 9.57617L24.4336 9.5752C24.4335 9.5751 24.4323 9.57397 24.4297 9.57227C24.427 9.57048 24.4216 9.56739 24.4131 9.56348C24.3955 9.55541 24.3648 9.54459 24.3145 9.53418C24.2084 9.51227 24.0526 9.50001 23.8184 9.5H20.4541C17.4374 9.5002 15.0459 11.7923 15.0459 14.5557V17.333C15.0459 17.609 14.8218 17.8328 14.5459 17.833H12.1816C11.9474 17.833 11.7916 17.8453 11.6855 17.8672C11.6353 17.8776 11.6045 17.8884 11.5869 17.8965C11.5785 17.9004 11.573 17.9035 11.5703 17.9053C11.5677 17.907 11.5665 17.9081 11.5664 17.9082C11.5663 17.9083 11.5661 17.9093 11.5654 17.9102C11.5645 17.9114 11.5622 17.9139 11.5596 17.9189C11.5536 17.9304 11.5441 17.9545 11.5342 17.9971C11.513 18.0878 11.5 18.2264 11.5 18.4443V20.1113C11.5 20.3293 11.513 20.4679 11.5342 20.5586C11.5441 20.6012 11.5536 20.6253 11.5596 20.6367C11.5622 20.6418 11.5646 20.6443 11.5654 20.6455C11.5662 20.6465 11.5663 20.6474 11.5664 20.6475C11.5665 20.6476 11.568 20.6479 11.5703 20.6494C11.573 20.6512 11.5784 20.6543 11.5869 20.6582C11.6045 20.6663 11.635 20.678 11.6855 20.6885C11.7917 20.7104 11.9474 20.7227 12.1816 20.7227H14.5459C14.8218 20.7229 15.0459 20.9467 15.0459 21.2227V27.8887C15.0459 28.1069 15.0579 28.2462 15.0791 28.3369C15.089 28.3793 15.0995 28.4026 15.1055 28.4141C15.1083 28.4195 15.1105 28.4227 15.1113 28.4238L15.1123 28.4248C15.1125 28.425 15.1137 28.4261 15.1162 28.4277C15.1189 28.4295 15.1238 28.4328 15.1318 28.4365C15.1495 28.4446 15.1808 28.4554 15.2314 28.4658C15.3376 28.4877 15.4933 28.5 15.7275 28.5H18.0908C18.3252 28.5 18.4808 28.4877 18.5869 28.4658C18.6372 28.4554 18.6679 28.4446 18.6855 28.4365C18.6939 28.4327 18.6994 28.4295 18.7021 28.4277C18.7048 28.426 18.7059 28.4249 18.7061 28.4248L18.707 28.4238C18.7078 28.4227 18.71 28.4196 18.7129 28.4141C18.7188 28.4026 18.7284 28.3792 18.7383 28.3369C18.7595 28.2462 18.7725 28.1069 18.7725 27.8887V21.2227C18.7725 20.9466 18.9964 20.7228 19.2725 20.7227H21.9268C22.2975 20.7227 22.3829 20.6802 22.4072 20.6631C22.4236 20.6514 22.4847 20.6011 22.585 20.2715L23.0908 18.6045C23.1748 18.3281 23.2127 18.1432 23.2188 18.0195C23.2213 17.9668 23.216 17.9374 23.2129 17.9229C23.1963 17.9138 23.1593 17.897 23.0869 17.8809C22.9483 17.85 22.7408 17.833 22.4336 17.833H19.2725C18.9964 17.8329 18.7725 17.6091 18.7725 17.333V14.5557C18.7725 13.6374 19.5549 12.9445 20.4541 12.9443H23.8184C24.0526 12.9443 24.2084 12.9321 24.3145 12.9102C24.3648 12.8997 24.3955 12.8889 24.4131 12.8809C24.4216 12.8769 24.427 12.8739 24.4297 12.8721C24.4322 12.8704 24.4335 12.8692 24.4336 12.8691L24.4346 12.8682C24.4354 12.8671 24.4376 12.8639 24.4404 12.8584C24.4464 12.8469 24.4559 12.8234 24.4658 12.7812C24.487 12.6905 24.5 12.5512 24.5 12.333V10.1113ZM25.5 12.333C25.5 12.7749 25.4664 13.2702 25.1182 13.5977C24.9418 13.7635 24.7277 13.846 24.5166 13.8896C24.3095 13.9324 24.0728 13.9443 23.8184 13.9443H20.4541C20.0483 13.9445 19.7725 14.2469 19.7725 14.5557V16.833H22.4336C22.7611 16.833 23.0568 16.85 23.3047 16.9053C23.5523 16.9605 23.8142 17.0674 23.999 17.2979C24.188 17.5334 24.2292 17.8138 24.2168 18.0684C24.2047 18.3179 24.1383 18.5978 24.0479 18.8955L23.541 20.5615C23.4376 20.9018 23.3008 21.2548 22.9854 21.4785C22.6776 21.6966 22.2961 21.7227 21.9268 21.7227H19.7725V27.8887C19.7725 28.3305 19.7389 28.8259 19.3906 29.1533C19.2142 29.3191 19.0002 29.4017 18.7891 29.4453C18.582 29.4881 18.3453 29.5 18.0908 29.5H15.7275C15.4731 29.5 15.2364 29.488 15.0293 29.4453C14.8182 29.4017 14.6032 29.3192 14.4268 29.1533C14.0788 28.8259 14.0459 28.3304 14.0459 27.8887V21.7227H12.1816C11.9272 21.7227 11.6905 21.7107 11.4834 21.668C11.2724 21.6244 11.0582 21.5417 10.8818 21.376C10.5336 21.0486 10.5 20.5531 10.5 20.1113V18.4443C10.5 18.0025 10.5336 17.5071 10.8818 17.1797C11.0582 17.0139 11.2723 16.9313 11.4834 16.8877C11.6905 16.8449 11.9272 16.833 12.1816 16.833H14.0459V14.5557C14.0459 11.1828 16.9441 8.5002 20.4541 8.5H23.8184C24.0728 8.5 24.3095 8.51192 24.5166 8.55469C24.7277 8.5983 24.9418 8.68083 25.1182 8.84668C25.4664 9.17412 25.5 9.66946 25.5 10.1113V12.333Z" fill="white"/>
            <defs>
              <linearGradient id="paint0_fb" x1="18" y1="0" x2="18" y2="38" gradientUnits="userSpaceOnUse">
                <stop stop-color="#7F7F7F" stop-opacity="0.2"/>
                <stop offset="1" stop-color="#E5E5E5"/>
              </linearGradient>
            </defs>
          </svg>
        </a>

        {/* INSTAGRAM */}
        <a href="https://www.instagram.com/thybridtraining/" target="_blank"  className="hover:opacity-80 transition-opacity" aria-label="Instagram">
          <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
            <mask id="path-insta" fill="white">
              <path d="M0 5C0 2.23858 2.23858 0 5 0H33C35.7614 0 38 2.23858 38 5V33C38 35.7614 35.7614 38 33 38H5C2.23858 38 0 35.7614 0 33V5Z"/>
            </mask>
            <path d="M0 5C0 2.23858 2.23858 0 5 0H33C35.7614 0 38 2.23858 38 5V33C38 35.7614 35.7614 38 33 38H5C2.23858 38 0 35.7614 0 33V5Z" fill="url(#paint0_insta)" fill-opacity="0.2"/>
            <path d="M0 5C0 1.96243 2.46243 -0.5 5.5 -0.5H32.5C35.5376 -0.5 38 1.96243 38 5C38 2.51472 35.7614 0.5 33 0.5H5C2.23858 0.5 0 2.51472 0 5ZM0 5M38 38H0H38M38 38M0 38V0V38M0 38M38 0V38V0" fill="white" mask="url(#path-insta)"/>
            <path d="M28 19C28 16.7467 27.9985 15.1069 27.8301 13.8545C27.6636 12.6165 27.3421 11.8323 26.7549 11.2451C26.1676 10.6579 25.3834 10.3364 24.1455 10.1699C22.8931 10.0015 21.2533 10 19 10C16.7467 10 15.1069 10.0015 13.8545 10.1699C12.6165 10.3364 11.8323 10.6579 11.2451 11.2451C10.6579 11.8323 10.3364 12.6165 10.1699 13.8545C10.0015 15.1069 10 16.7467 10 19C10 21.2533 10.0015 22.8931 10.1699 24.1455C10.3364 25.3834 10.6579 26.1676 11.2451 26.7549C11.8323 27.3421 12.6165 27.6636 13.8545 27.8301C15.1069 27.9985 16.7467 28 19 28C21.2533 28 22.8931 27.9985 24.1455 27.8301C25.3835 27.6636 26.1676 27.3421 26.7549 26.7549C27.3421 26.1676 27.6636 25.3835 27.8301 24.1455C27.9985 22.8931 28 21.2533 28 19ZM29 19C29 21.2249 29.0007 22.9438 28.8213 24.2783C28.6399 25.6273 28.2659 26.6579 27.4619 27.4619C26.6579 28.2659 25.6273 28.6399 24.2783 28.8213C22.9438 29.0007 21.2249 29 19 29C16.7751 29 15.0562 29.0007 13.7217 28.8213C12.3727 28.6399 11.3421 28.2659 10.5381 27.4619C9.7341 26.6579 9.36007 25.6273 9.17871 24.2783C8.99932 22.9438 9 21.2249 9 19C9 16.7751 8.99932 15.0562 9.17871 13.7217C9.36007 12.3727 9.73408 11.3421 10.5381 10.5381C11.3421 9.73408 12.3727 9.36007 13.7217 9.17871C15.0562 8.99932 16.7751 9 19 9C21.2249 9 22.9438 8.99932 24.2783 9.17871C25.6273 9.36007 26.6579 9.7341 27.4619 10.5381C28.2659 11.3421 28.6399 12.3727 28.8213 13.7217C29.0007 15.0562 29 16.7751 29 19Z" fill="white"/>
            <path d="M23 19C23 16.7909 21.2092 15 19 15C16.7909 15 15 16.7909 15 19C15 21.2092 16.7909 23 19 23C21.2092 23 23 21.2092 23 19ZM24 19C24 21.7614 21.7614 24 19 24C16.2386 24 14 21.7614 14 19C14 16.2386 16.2386 14 19 14C21.7614 14 24 16.2386 24 19Z" fill="white"/>
            <path d="M24.5088 12.75C24.923 12.75 25.2588 13.0858 25.2588 13.5C25.2588 13.9142 24.923 14.25 24.5088 14.25H24.5C24.0858 14.25 23.75 13.9142 23.75 13.5C23.75 13.0858 24.0858 12.75 24.5 12.75H24.5088Z" fill="white"/>
            <defs>
              <linearGradient id="paint0_insta" x1="19" y1="0" x2="19" y2="38" gradientUnits="userSpaceOnUse">
                <stop stop-color="#7F7F7F" stop-opacity="0.2"/>
                <stop offset="1" stop-color="#E5E5E5"/>
              </linearGradient>
            </defs>
          </svg>
        </a>

        {/* LINKEDIN */}
        <a href="https://www.linkedin.com/company/thybrid-training-centre" target="_blank" className="hover:opacity-80 transition-opacity" aria-label="LinkedIn">
          <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
            <mask id="path-li" fill="white">
              <path d="M0 5C0 2.23858 2.23858 0 5 0H33C35.7614 0 38 2.23858 38 5V33C38 35.7614 35.7614 38 33 38H5C2.23858 38 0 35.7614 0 33V5Z"/>
            </mask>
            <path d="M0 5C0 2.23858 2.23858 0 5 0H33C35.7614 0 38 2.23858 38 5V33C38 35.7614 35.7614 38 33 38H5C2.23858 38 0 35.7614 0 33V5Z" fill="url(#paint0_li)" fill-opacity="0.2"/>
            <path d="M0 5C0 1.96243 2.46243 -0.5 5.5 -0.5H32.5C35.5376 -0.5 38 1.96243 38 5C38 2.51472 35.7614 0.5 33 0.5H5C2.23858 0.5 0 2.51472 0 5ZM0 5M38 38H0H38M38 38M0 38V0V38M0 38M38 0V38V0" fill="white" mask="url(#path-li)"/>
            <path d="M13 18.5C13 18.0147 12.9988 17.7009 12.9678 17.4697C12.9386 17.2529 12.8916 17.1846 12.8535 17.1465C12.8155 17.1084 12.7471 17.0614 12.5303 17.0322C12.2991 17.0012 11.9853 17 11.5 17H11C10.5147 17 10.2009 17.0012 9.96973 17.0322C9.75287 17.0614 9.68456 17.1084 9.64649 17.1465C9.60842 17.1846 9.56138 17.2529 9.53223 17.4697C9.50118 17.7009 9.5 18.0147 9.5 18.5V27C9.5 27.4853 9.50118 27.7991 9.53223 28.0303C9.56139 28.2471 9.60842 28.3155 9.64649 28.3535C9.68456 28.3916 9.75287 28.4386 9.96973 28.4678C10.2009 28.4988 10.5147 28.5 11 28.5H11.5C11.9853 28.5 12.2991 28.4678 12.5303 28.4678C12.7471 28.4386 12.8154 28.3916 12.8535 28.3535C12.8916 28.3155 12.9386 28.2471 12.9678 28.0303C12.9988 27.7991 13 27.4853 13 27V18.5ZM14 27C14 27.4573 14.0011 27.8507 13.959 28.1641C13.9149 28.4918 13.8153 28.8058 13.5605 29.0605C13.3058 29.3153 12.9918 29.4149 12.6641 29.459C12.3507 29.5011 11.9573 29.5 11.5 29.5H11C10.5427 29.5 10.1493 29.5011 9.83594 29.459C9.50824 29.4149 9.19425 29.3153 8.93946 29.0605C8.68467 28.8058 8.5851 28.4918 8.54102 28.1641C8.49889 27.8507 8.5 27.4573 8.5 27V18.5C8.5 18.0427 8.49889 17.6493 8.54102 17.3359C8.5851 17.0082 8.68468 16.6942 8.93946 16.4395C9.19425 16.1847 9.50824 16.0851 9.83594 16.041C10.1493 15.9989 10.5427 16 11 16H11.5C11.9573 16 12.3507 15.9989 12.6641 16.041C12.9918 16.0851 13.3058 16.1847 13.5605 16.4395C13.8153 16.6942 13.9149 17.0082 13.959 17.3359C14.0011 17.6493 14 18.0427 14 18.5V27Z" fill="white"/>
            <path d="M13 11.25C13 10.2835 12.2165 9.5 11.25 9.5C10.2835 9.5 9.5 10.2835 9.5 11.25C9.5 12.2165 10.2835 13 11.25 13C12.2165 13 13 12.2165 13 11.25ZM14 11.25C14 12.7688 12.7688 14 11.25 14C9.73122 14 8.5 12.7688 8.5 11.25C8.5 9.73122 9.73122 8.5 11.25 8.5C12.7688 8.5 14 9.73122 14 11.25Z" fill="white"/>
            <path d="M24 26.5V22C24 21.4189 23.5635 21 23.0879 21C22.4832 21 22.1241 21.2443 21.8877 21.6367C21.6289 22.0664 21.5 22.7097 21.5 23.5V27C21.5 27.4573 21.5011 27.8507 21.459 28.1641C21.4149 28.4918 21.3153 28.8058 21.0605 29.0605C20.8058 29.3153 20.4918 29.4149 20.1641 29.459C19.8507 29.5011 19.4573 29.5 19 29.5H18.5C18.0427 29.5 17.6493 29.5011 17.3359 29.459C17.0082 29.4149 16.6942 29.3153 16.4395 29.0605C16.1847 28.8058 16.0851 28.4918 16.041 28.1641C15.9989 27.8507 16 27.4573 16 27V18.5C16 18.0427 15.9989 17.6493 16.041 17.3359C16.0851 17.0082 16.1847 16.6942 16.4395 16.4395C16.6942 16.1847 17.0082 16.0851 17.3359 16.041C17.6493 15.9989 18.0427 16 18.5 16H19.3262C19.6317 16 19.8946 15.9999 20.1094 16.0195C20.3312 16.0399 20.5514 16.0843 20.7578 16.2051C20.9798 16.335 21.1649 16.52 21.2949 16.7422C21.3499 16.8362 21.3876 16.9338 21.416 17.0322C22.2115 16.3878 23.209 16 24.2969 16C26.8735 16 29.4999 18.2013 29.5 21L29.499 26.501C29.4989 26.9579 29.4992 27.3509 29.457 27.6641C29.4129 27.9918 29.3134 28.3058 29.0586 28.5605C28.8038 28.8153 28.4898 28.9149 28.1621 28.959C27.8489 29.0011 27.4559 29 26.999 29H26.5C26.0427 29 25.6493 29.0011 25.3359 28.959C25.0082 28.9149 24.6942 28.8154 24.4395 28.5605C24.1847 28.3057 24.0851 27.9918 24.041 27.6641C23.9989 27.3507 24 26.9573 24 26.5ZM17 27C17 27.4853 17.0012 27.7991 17.0322 28.0303C17.0614 28.2471 17.1084 28.3155 17.1465 28.3535C17.1846 28.3916 17.2529 28.4386 17.4697 28.4678C17.7009 28.4988 18.0147 28.5 18.5 28.5H19C19.4853 28.5 19.7991 28.4988 20.0303 28.4678C20.2471 28.4386 20.3155 28.3916 20.3535 28.3535C20.3916 28.3155 20.4386 28.2471 20.4678 28.0303C20.4988 27.7991 20.5 27.4853 20.5 27V23.5C20.5 22.6337 20.6353 21.7772 21.0303 21.1211C21.4478 20.4278 22.1329 20 23.0879 20C24.1718 20 25 20.9244 25 22V26.5C25 26.9852 25.0012 27.2991 25.0322 27.5303C25.0614 27.747 25.1084 27.8154 25.1465 27.8535L25.1826 27.8838C25.228 27.9144 25.3073 27.9459 25.4697 27.9678C25.701 27.9988 26.0147 28 26.5 28H26.999C27.4843 28 27.7981 27.9988 28.0293 27.9678C28.2457 27.9387 28.3135 27.8915 28.3516 27.8535C28.3896 27.8155 28.4376 27.7478 28.4668 27.5313C28.4979 27.3001 28.4989 26.9861 28.499 26.501L28.5 21C28.4999 18.8286 26.3993 17 24.2969 17C23.1347 17 22.0889 17.5691 21.3984 18.4766C21.2686 18.6473 21.0441 18.7158 20.8408 18.6475C20.6375 18.5789 20.5 18.3884 20.5 18.1738C20.5 17.8496 20.4999 17.6401 20.4854 17.4814C20.4784 17.4059 20.4686 17.3545 20.459 17.3184L20.4316 17.2471C20.3884 17.1733 20.3268 17.1117 20.2529 17.0684C20.2255 17.0523 20.1702 17.0285 20.0186 17.0147C19.8599 17.0001 19.6504 17 19.3262 17H18.5C18.0147 17 17.7009 17.0012 17.4697 17.0322C17.2529 17.0614 17.1846 17.1084 17.1465 17.1465C17.1084 17.1846 17.0614 17.2529 17.0322 17.4697C17.0012 17.7009 17 18.0147 17 18.5V27Z" fill="white"/>
            <defs>
              <linearGradient id="paint0_li" x1="19" y1="0" x2="19" y2="38" gradientUnits="userSpaceOnUse">
                <stop stop-color="#7F7F7F" stop-opacity="0.2"/>
                <stop offset="1" stop-color="#E5E5E5"/>
              </linearGradient>
            </defs>
          </svg>
        </a>
        </m.div>
        <div className="flex flex-col items-center mt-20">
          <img src={images.logoMark} alt="Logo" className="w-48 h-auto mb-3" />
          <p className="text-white text-[12px] font-medium uppercase tracking-wide">©2026 Thybrid</p>
        </div>
      </div>
    </section>
  );
};

export default DesktopLanding;