"use client";

import { useEffect } from "react";

export const META_PIXEL_ID = "1502738237632934";
const META_PIXEL_SCRIPT_ID = "meta-pixel";

type MetaPixelCommand = (...args: unknown[]) => void;
type MetaPixelQueue = MetaPixelCommand & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[][];
  push?: (...args: unknown[]) => void;
  loaded?: boolean;
  version?: string;
};

declare global {
  interface Window {
    fbq?: MetaPixelQueue;
    _fbq?: MetaPixelQueue;
  }
}

function ensureMetaPixel() {
  if (window.fbq) return window.fbq;

  const fbq: MetaPixelQueue = (...args: unknown[]) => {
    if (fbq.callMethod) {
      fbq.callMethod(...args);
      return;
    }

    fbq.queue = fbq.queue || [];
    fbq.queue.push(args);
  };

  window.fbq = fbq;
  window._fbq = fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];

  return fbq;
}

export function trackMetaLead(contentName: string) {
  if (typeof window === "undefined") return;

  const fbq = ensureMetaPixel();
  fbq("track", "Lead", { content_name: contentName });
}

export default function MetaPixel() {
  useEffect(() => {
    const fbq = ensureMetaPixel();

    if (!document.getElementById(META_PIXEL_SCRIPT_ID)) {
      const script = document.createElement("script");
      script.id = META_PIXEL_SCRIPT_ID;
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.appendChild(script);
    }

    fbq("init", META_PIXEL_ID);
    fbq("track", "PageView");
  }, []);

  return null;
}
