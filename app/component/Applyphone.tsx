"use client";

import React from "react";
import {
  useMotionTemplate,
  motion,
} from "framer-motion";
import { Wifi, BatteryFull, UploadCloud } from 'lucide-react';

// --- DEMO COMPONENT FOR STEP 1 ---
const DemoApplyFormStep1 = () => (
  <div className="px-2 text-zinc-800 text-left">
    <img src="/assets/THYBRID-Wordmark-Logo-02-Picsart-Background-Remover-5a5aef24bc38062e.png" alt="Thybrid Logo" className="h-26 w-auto mx-auto mb-2"/>
    <div className="text-center mb-4">
      <h3 className="text-xl font-bold tracking-tight bg-gradient-to-r from-red-500 via-red-400 to-zinc-500 bg-clip-text text-transparent">
        Apply Now
      </h3>
      <p className="mt-1 text-xs text-zinc-500 leading-tight">
        We review applications personally and only admit guests who align with the environment we’re creating.
      </p>
    </div>
    <div className="mb-3">
        <div className="w-full bg-zinc-200 rounded-full h-1.5"><div className="bg-red-500 h-1.5 rounded-full" style={{width: '33%'}}></div></div>
        <p className="text-right text-xs text-zinc-400 mt-1">Step 1 of 3</p>
    </div>
    <style>{`.demo-input:disabled { -webkit-text-fill-color: #18181b; color: #18181b; opacity: 1; user-select: text; }`}</style>
    <div className="space-y-3">
      <div>
        <label className="block text-xs font-medium text-zinc-500 mb-1">Name <span className="text-red-500">*</span></label>
        <input type="text" value="John Doe" disabled className="demo-input w-full px-3 py-1.5 text-sm bg-zinc-100 border border-zinc-200 rounded-md"/>
      </div>
      <div>
        <label className="block text-xs font-medium text-zinc-500 mb-1">Email <span className="text-red-500">*</span></label>
        <input type="email" value="john.doe@example.com" disabled className="demo-input w-full px-3 py-1.5 text-sm bg-zinc-100 border border-zinc-200 rounded-md"/>
      </div>
       <div>
        <label className="block text-xs font-medium text-zinc-500 mb-1">Instagram or LinkedIn</label>
        <input type="text" value="@johndoe" disabled className="demo-input w-full px-3 py-1.5 text-sm bg-zinc-100 border border-zinc-200 rounded-md"/>
      </div>
      <div className="pt-2 flex justify-end">
        <button disabled className="bg-red-600 text-white font-bold py-2 px-6 rounded-lg text-sm opacity-80">Next</button>
      </div>
    </div>
  </div>
);

// --- DEMO COMPONENT FOR STEP 2 ---
const DemoApplyFormStep2 = () => (
    <div className="px-2 text-zinc-800 text-left">
        <img src="/assets/THYBRID-Wordmark-Logo-02-Picsart-Background-Remover-5a5aef24bc38062e.png" alt="Thybrid Logo" className="h-26 w-auto mx-auto mb-4"/>
        <div className="mb-3">
            <div className="flex justify-between items-center mb-1"><p className="text-xs font-medium text-zinc-500">Step 2 of 3</p><p className="text-xs font-medium text-red-500">67%</p></div>
            <div className="w-full bg-zinc-200 rounded-full h-1.5"><div className="bg-red-500 h-1.5 rounded-full" style={{width: '67%'}}></div></div>
        </div>
        <style>{`.demo-textarea:disabled { -webkit-text-fill-color: #18181b; color: #18181b; opacity: 1; user-select: text; }`}</style>
        <div className="space-y-4 pt-4">
            <div>
                <label className="block text-xs font-medium text-zinc-500 mb-1">What’s driving your need for a reset? <span className="text-red-500">*</span></label>
                <textarea rows="4" disabled className="demo-textarea w-full p-2 text-sm bg-zinc-100 border border-zinc-200 rounded-md resize-none"></textarea>
            </div>
            <div>
                <label className="block text-xs font-medium text-zinc-500 mb-1">What are you working on right now? <span className="text-red-500">*</span></label>
                <textarea rows="4" disabled className="demo-textarea w-full p-2 text-sm bg-zinc-100 border border-zinc-200 rounded-md resize-none"></textarea>
            </div>
            <div className="pt-2 flex justify-between">
                <button disabled className="bg-zinc-300 text-zinc-600 font-bold py-2 px-6 rounded-lg text-sm opacity-80">Back</button>
                <button disabled className="bg-red-600 text-white font-bold py-2 px-6 rounded-lg text-sm opacity-80">Next</button>
            </div>
        </div>
    </div>
);

// --- DEMO COMPONENT FOR STEP 3 ---
const DemoApplyFormStep3 = () => (
    <div className="px-2 text-zinc-800 text-left">
        <img src="/assets/THYBRID-Wordmark-Logo-02-Picsart-Background-Remover-5a5aef24bc38062e.png" alt="Thybrid Logo" className="h-26 w-auto mx-auto mb-4"/>
        <div className="mb-3">
            <div className="flex justify-between items-center mb-1"><p className="text-xs font-medium text-zinc-500">Step 3 of 3</p><p className="text-xs font-medium text-red-500">100%</p></div>
            <div className="w-full bg-zinc-200 rounded-full h-1.5"><div className="bg-red-500 h-1.5 rounded-full" style={{width: '100%'}}></div></div>
        </div>
        <div className="space-y-4 pt-4">
            <div>
                <label className="block text-xs font-medium text-zinc-500 mb-1">Upload a short video or provide link <span className="text-red-500">*</span></label>
                <input type="text" placeholder="Loom, Google Drive, etc." disabled className="w-full p-2 text-sm bg-zinc-100 border border-zinc-200 rounded-md"/>
            </div>
            <div className="text-center text-xs text-zinc-400 font-semibold">OR</div>
            <div>
                <button disabled className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-zinc-300 rounded-lg text-zinc-500">
                    <UploadCloud size={16}/>
                    <span className="text-sm">Upload Video</span>
                </button>
            </div>
             <div className="pt-6 flex justify-between">
                <button disabled className="bg-zinc-300 text-zinc-600 font-bold py-2 px-6 rounded-lg text-sm opacity-80">Back</button>
                <button disabled className="bg-red-600 text-white font-bold py-2 px-6 rounded-lg text-sm opacity-80">Submit</button>
            </div>
        </div>
    </div>
);

// --- Reusable Smartphone Mockup Component ---
const SmartphoneMockup = ({ children, sizeClass, borderClass, islandClass }) => (
    <div className={`relative shrink-0 mx-4 ${sizeClass} ${borderClass} bg-zinc-900 shadow-2xl transition-all duration-500`}>
        <div className={`absolute left-1/2 top-6 z-20 ${islandClass} -translate-x-1/2 rounded-full bg-black flex justify-end items-center px-2`}>
            <div className="h-2 w-2 rounded-full bg-zinc-700"/>
        </div>
        <div className="relative h-full w-full overflow-hidden rounded-[36px] bg-white">
            <div className="absolute top-0 left-0 right-0 z-10 flex justify-between items-center px-7 pt-4 text-xs font-bold text-zinc-900">
                <span>9:41</span>
                <div className="flex items-center gap-2">
                    <Wifi size={14} />
                    <BatteryFull size={18} className="fill-current"/>
                </div>
            </div>
            {children}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 h-1 w-28 rounded-full bg-zinc-300 opacity-80"></div>
        </div>
    </div>
);

// --- Component for DESKTOP phone layout ---
const DesktopPhoneList = () => (
    <>
        <SmartphoneMockup sizeClass="h-[600px] w-[300px] rounded-[40px]" borderClass="border-2 border-zinc-800" islandClass="h-6 w-32">
            <div className="p-4 pt-8"><DemoApplyFormStep2 /></div>
        </SmartphoneMockup>
        <SmartphoneMockup sizeClass="h-[650px] w-[325px] rounded-[45px]" borderClass="border-4 border-zinc-700" islandClass="h-7 w-36">
            <div className="p-4 pt-10"><DemoApplyFormStep1 /></div>
        </SmartphoneMockup>
        <SmartphoneMockup sizeClass="h-[600px] w-[300px] rounded-[40px]" borderClass="border-2 border-zinc-800" islandClass="h-6 w-32">
            <div className="p-4 pt-8"><DemoApplyFormStep3 /></div>
        </SmartphoneMockup>
    </>
);

// --- Component for MOBILE phone layout (all phones are the same size) ---
const MobilePhoneList = () => (
    <>
        <SmartphoneMockup sizeClass="h-[650px] w-[325px] rounded-[45px]" borderClass="border-4 border-zinc-700" islandClass="h-7 w-36">
            <div className="p-4 pt-10"><DemoApplyFormStep1 /></div>
        </SmartphoneMockup>
        <SmartphoneMockup sizeClass="h-[650px] w-[325px] rounded-[45px]" borderClass="border-4 border-zinc-700" islandClass="h-7 w-36">
            <div className="p-4 pt-10"><DemoApplyFormStep2 /></div>
        </SmartphoneMockup>
        <SmartphoneMockup sizeClass="h-[650px] w-[325px] rounded-[45px]" borderClass="border-4 border-zinc-700" islandClass="h-7 w-36">
            <div className="p-4 pt-10"><DemoApplyFormStep3 /></div>
        </SmartphoneMockup>
         <SmartphoneMockup sizeClass="h-[650px] w-[325px] rounded-[45px]" borderClass="border-4 border-zinc-700" islandClass="h-7 w-36">
            <div className="p-4 pt-10"><DemoApplyFormStep1 /></div>
        </SmartphoneMockup>
        <SmartphoneMockup sizeClass="h-[650px] w-[325px] rounded-[45px]" borderClass="border-4 border-zinc-700" islandClass="h-7 w-36">
            <div className="p-4 pt-10"><DemoApplyFormStep2 /></div>
        </SmartphoneMockup>
        <SmartphoneMockup sizeClass="h-[650px] w-[325px] rounded-[45px]" borderClass="border-4 border-zinc-700" islandClass="h-7 w-36">
            <div className="p-4 pt-10"><DemoApplyFormStep3 /></div>
        </SmartphoneMockup>
         <SmartphoneMockup sizeClass="h-[650px] w-[325px] rounded-[45px]" borderClass="border-4 border-zinc-700" islandClass="h-7 w-36">
            <div className="p-4 pt-10"><DemoApplyFormStep1 /></div>
        </SmartphoneMockup>
        <SmartphoneMockup sizeClass="h-[650px] w-[325px] rounded-[45px]" borderClass="border-4 border-zinc-700" islandClass="h-7 w-36">
            <div className="p-4 pt-10"><DemoApplyFormStep2 /></div>
        </SmartphoneMockup>
        <SmartphoneMockup sizeClass="h-[650px] w-[325px] rounded-[45px]" borderClass="border-4 border-zinc-700" islandClass="h-7 w-36">
            <div className="p-4 pt-10"><DemoApplyFormStep3 /></div>
        </SmartphoneMockup>
         <SmartphoneMockup sizeClass="h-[650px] w-[325px] rounded-[45px]" borderClass="border-4 border-zinc-700" islandClass="h-7 w-36">
            <div className="p-4 pt-10"><DemoApplyFormStep1 /></div>
        </SmartphoneMockup>
        <SmartphoneMockup sizeClass="h-[650px] w-[325px] rounded-[45px]" borderClass="border-4 border-zinc-700" islandClass="h-7 w-36">
            <div className="p-4 pt-10"><DemoApplyFormStep2 /></div>
        </SmartphoneMockup>
        <SmartphoneMockup sizeClass="h-[650px] w-[325px] rounded-[45px]" borderClass="border-4 border-zinc-700" islandClass="h-7 w-36">
            <div className="p-4 pt-10"><DemoApplyFormStep3 /></div>
        </SmartphoneMockup>
         <SmartphoneMockup sizeClass="h-[650px] w-[325px] rounded-[45px]" borderClass="border-4 border-zinc-700" islandClass="h-7 w-36">
            <div className="p-4 pt-10"><DemoApplyFormStep1 /></div>
        </SmartphoneMockup>
        <SmartphoneMockup sizeClass="h-[650px] w-[325px] rounded-[45px]" borderClass="border-4 border-zinc-700" islandClass="h-7 w-36">
            <div className="p-4 pt-10"><DemoApplyFormStep2 /></div>
        </SmartphoneMockup>
        <SmartphoneMockup sizeClass="h-[650px] w-[325px] rounded-[45px]" borderClass="border-4 border-zinc-700" islandClass="h-7 w-36">
            <div className="p-4 pt-10"><DemoApplyFormStep3 /></div>
        </SmartphoneMockup>
    </>
);

const AppPreviewHero = () => {
  const backgroundImage = useMotionTemplate`radial-gradient(125% 150% at 50% 0%, #000000 50%, #DC2626)`;

  return (
    <motion.section
      style={{ backgroundImage }}
      className="relative grid min-h-screen place-content-center overflow-hidden bg-black px-4 py-24 text-gray-200"
    >
      <div className="relative z-10 flex flex-col items-center">
        {/* --- HEADING FIXED FOR MOBILE & STYLED --- */}
        <h1 className="max-w-4xl bg-gradient-to-br from-white to-gray-400 bg-clip-text text-center text-2xl font-bold uppercase leading-tight text-transparent sm:text-4xl md:text-5xl mb-12 md:mb-16">
          Apply anytime, at any moment.
        </h1>
        
        {/* --- DESKTOP: Three-Phone Static Layout --- */}
        <div className="hidden lg:flex items-center justify-center gap-8">
            <DesktopPhoneList />
        </div>

        {/* --- MOBILE: Seamless Marquee Layout FIXED --- */}
        <div className="lg:hidden w-full overflow-x-hidden">
            <style>{`
                @keyframes scroll {
                    from { transform: translateX(0); }
                    to { transform: translateX(-50%); }
                }
            `}</style>
            <div className="flex w-max" style={{ animation: 'scroll 200s linear infinite' }}>
                <MobilePhoneList />
                <MobilePhoneList /> {/* Duplicated for seamless loop */}
            </div>
        </div>
        
      </div>
    </motion.section>
  );
};

export default AppPreviewHero;