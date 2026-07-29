"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

type SocialIconProps = {
  size?: number;
  className?: string;
  strokeWidth?: number;
};

// Brand icons are not exported by this lucide-react version, so keep them local.
const IconInstagram = ({
  size = 18,
  className,
  strokeWidth = 1.5,
}: SocialIconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
  </svg>
);

const IconYoutube = ({
  size = 18,
  className,
  strokeWidth = 1.5,
}: SocialIconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="3" y="6" width="18" height="12" rx="3" />
    <path d="M10 9.75L15 12L10 14.25Z" fill="currentColor" stroke="none" />
  </svg>
);

const IconX = ({ size = 18, className, strokeWidth = 1.5 }: SocialIconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    strokeWidth={strokeWidth}
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231h.001Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-black pt-32 pb-12 border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-6">

        {/* Main Brand Focal Point */}
        <div className="flex flex-col items-center mb-32">

          {/* VIDEO LOGO */}
          <div className="relative group w-full flex justify-center">
            <div
              className="relative h-24 md:h-32 w-full max-w-9xl overflow-hidden transition-transform duration-700 group-hover:scale-105"
              style={{
                WebkitMaskImage:
                  "url(/assets/group-1171274871.png)",
                WebkitMaskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                WebkitMaskSize: "contain",
                WebkitMaskMode: "luminance",

                maskImage:
                  "url(/assets/group-1171274871.png)",
                maskRepeat: "no-repeat",
                maskPosition: "center",
                maskSize: "contain",
                maskMode: "luminance",
              } as React.CSSProperties & Record<string, string>}
            >
              {/* Video inside logo */}
              <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover
                           brightness-95 contrast-150 saturate-110"
              >
                <source
                  src="/assets/floating-orange-3bfe8d794d7df974.mp4"
                  type="video/mp4"
                />
              </video>

              {/* Subtle depth layer */}
              <div className="absolute inset-0 bg-black/30 mix-blend-multiply pointer-events-none" />
              <div className="absolute inset-0 bg-red-600/10 mix-blend-overlay pointer-events-none" />
            </div>

            {/* Glow */}
            <div className="absolute inset-0 -z-10 bg-red-600/15 blur-[90px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          </div>

          {/* Brand Manifesto */}
<p className="mt-12 text-white/80 text-[9px] md:text-[11px] uppercase tracking-[0.1em] font-medium text-center max-w-sm leading-loose">
  Recalibrating top-performers <br />
  through a pro-excellence <br />
  training system.
</p>

        </div>

        {/* Directory */}
        <div className="flex flex-col md:flex-row justify-between items-center py-10 border-y border-white/5 gap-8">

          <nav className="flex gap-10 md:gap-16">
            {[ "Training", "F.A.Q.", "Apply"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-white/80 text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] hover:text-red-600 transition-colors flex items-center gap-1 group"
              >
                {link}
                <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-all" />
              </a>
            ))}
          </nav>

          <div className="flex gap-10">
            {[
              { icon: <IconInstagram size={18} strokeWidth={1.5} />, link: "https://instagram.com/thybrid" },
              { icon: <IconYoutube size={18} strokeWidth={1.5} />, link: "https://youtube.com/thybrid" },
              { icon: <IconX size={18} strokeWidth={1.5} />, link: "https://twitter.com/thybrid" },
            ].map((social, i) => (
              <a
                key={i}
                href={social.link}
                className="text-zinc-500 hover:text-red-600 transition-all duration-500"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Footer Meta */}
        <div className="mt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
          <p className="text-white/80 text-[10px] uppercase">
            © 2026 THYBRID
          </p>
            <div className="h-[1px] w-6 bg-zinc-900" />
            <span className="text-white/80 text-[10px] uppercase">
              Pro-Excellence
            </span>
          </div>

          <div className="flex gap-8">
            <a className="text-white/80 text-[10px] uppercase hover:text-zinc-500 transition-colors">
              Privacy
            </a>
            <a className="text-white/80 text-[10px] uppercase hover:text-zinc-500 transition-colors">
              Terms
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

