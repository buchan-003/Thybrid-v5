"use client";

import React from "react";

const MobileSanctuaryAGpara = () => {
  // Mobile-locked typography
  const headingSize = "28px";
  const ctaSize = "14px";
  const subtextSize = "10px";

  return (
    <section className="w-full bg-[#000000] flex flex-col items-center justify-center text-center selection:bg-white/20 pt-10 pb-10">
          {/* Footer CTA Section */}
          <div className="flex flex-col items-center gap-4">
            <a href="/apply" className="text-white text-[13px] font-black uppercase tracking-[0.15em] no-underline">
              <span className="border-b border-white pb-1">Apply to stay at Thybrid</span>
              <span className="ml-2">→</span>
            </a>
            <span className="text-white text-[12px] font-regular tracking-wider text-center px-4">
              This is not a sales call. It’s an alignment check.
            </span>
          </div>

    </section>
  );
};

export default MobileSanctuaryAGpara;