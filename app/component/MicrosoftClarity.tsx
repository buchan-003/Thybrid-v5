"use client";

import { useEffect } from "react";

const CLARITY_PROJECT_ID = "xk91kzdcfg";
const CLARITY_SCRIPT_ID = "microsoft-clarity";

type ClarityCommand = (...args: unknown[]) => void;
type ClarityQueue = ClarityCommand & { q?: unknown[][] };

declare global {
  interface Window {
    clarity?: ClarityQueue;
  }
}

export default function MicrosoftClarity() {
  useEffect(() => {
    if (document.getElementById(CLARITY_SCRIPT_ID)) return;

    const loadClarity = () => {
      if (document.getElementById(CLARITY_SCRIPT_ID)) return;

      if (!window.clarity) {
        const clarity: ClarityQueue = (...args: unknown[]) => {
          clarity.q = clarity.q || [];
          clarity.q.push(args);
        };
        window.clarity = clarity;
      }

      const script = document.createElement("script");
      script.id = CLARITY_SCRIPT_ID;
      script.async = true;
      script.src = `https://www.clarity.ms/tag/${CLARITY_PROJECT_ID}`;
      document.head.appendChild(script);
    };

    // Load analytics only after hydration so controlled inputs remain
    // responsive on desktop and mobile while Clarity still tracks every route.
    const requestIdleCallback = window.requestIdleCallback;
    let idleId: number | undefined;
    let timeoutId: number | undefined;

    if (requestIdleCallback) {
      idleId = requestIdleCallback(loadClarity, { timeout: 3000 });
    } else {
      timeoutId = window.setTimeout(loadClarity, 1500);
    }

    return () => {
      if (idleId !== undefined && window.cancelIdleCallback) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  return null;
}
