"use client";

import React from "react";

const SanctuaryRhythm = () => {
  // Precision locking
  const containerMax = "1440px";
  const sidePadding = "clamp(40px, 6vw, 100px)";

  return (
    <section className="w-full bg-[#000000] text-white overflow-hidden">
      <div 
        className="mx-auto relative flex flex-col md:flex-row justify-between items-start"
        style={{ 
          maxWidth: containerMax, 
          paddingLeft: sidePadding, 
          paddingRight: sidePadding,
          paddingTop: "clamp(80px, 10vw, 100px)",
          paddingBottom: "clamp(80px, 10vw, 70px)"
        }}
      >
        
        {/* TOP-LEFT: SECONDARY TEXT */}
        <div className="w-full md:w-[480px] mb-12 md:mb-0">
          <p 
            className="leading-relaxed text-white font-regular"
            style={{ fontSize: "14px" }}
          >
            Training, recovery, and rest are part of the <br /> system – not scheduled around convenience.
          </p>
        </div>

        {/* RIGHT SIDE: HEADING, ICON, AND BULLETS */}
        <div className="flex flex-col items-end text-left w-full md:w-auto">
          
          <div className="flex items-start gap-8 mb-12">
            {/* LARGE HEADING - UPDATED */}
            <h2 
              className="font-black uppercase leading-[1.1] tracking-tight"
              style={{ fontSize: "24px" }}
            >
              Training
            </h2>

            {/* SVG ICON (Vertical Line + Down Arrow) */}
            <div className="pt-2 flex-shrink-0 pr-45">
              <svg width="23" height="60" viewBox="0 0 23 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path opacity="0.4" d="M19.3536 59.8536C19.1583 60.0488 18.8417 60.0488 18.6464 59.8536L15.4645 56.6716C15.2692 56.4763 15.2692 56.1597 15.4645 55.9645C15.6597 55.7692 15.9763 55.7692 16.1716 55.9645L19 58.7929L21.8284 55.9645C22.0237 55.7692 22.3403 55.7692 22.5355 55.9645C22.7308 56.1597 22.7308 56.4763 22.5355 56.6716L19.3536 59.8536ZM19 0.5L19 0L19.5 -2.18557e-08L19.5 0.5L19 0.5ZM19 59.5L18.5 59.5L18.5 0.5L19 0.5L19.5 0.5L19.5 59.5L19 59.5ZM19 0.5L19 1L-6.49773e-07 1L-6.71629e-07 0.500001L-6.93485e-07 8.30518e-07L19 0L19 0.5Z" fill="white"/>
              </svg>
            </div>
          </div>

          {/* BULLET POINTS - UPDATED */}
          <div className="flex flex-col gap-5 items-start">
            {[
              "Open air fully equipt functional fitness gym",
              "Full Body strength training area",
              "Conditioning equipment and training tools",
              "2 x Full size Muay Thai Rings"
            ].map((text, idx) => (
              <div key={idx} className="flex items-center gap-4 group">
                <div className="w-1 h-1 bg-white rounded-full opacity-100" />

                <span 
                  className="font-regular text-white"
                  style={{ fontSize: "16px" }}
                >
                  {text}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default SanctuaryRhythm;