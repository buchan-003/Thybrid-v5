"use client";

import React from "react";
import MicrosoftClarity from "@/app/component/MicrosoftClarity";
import MetaPixel, { META_PIXEL_ID } from "@/app/component/MetaPixel";

export default function TrackedPage({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <MetaPixel />
      <MicrosoftClarity />
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}
