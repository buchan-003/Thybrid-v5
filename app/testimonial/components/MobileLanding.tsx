"use client";

import React, { useEffect, useState } from "react";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import Footer from "@/app/rewire/components/Footer";
import NavbarMobile from "@/app/rewire/components/NavbarMobile";
import MobileVideoSection from "./MobileVideoSection";

type VideoOrientation = "portrait" | "landscape";

type Testimonial = {
  index: string;
  label: string;
  name: string;
  role: string;
  headline: string;
  body: string;
  tags: string[];
  videoSrc: string;
  posterSrc: string;
  captionSrc: string;
  orientation: VideoOrientation;
};

const TESTIMONIALS: Testimonial[] = [
  {
    index: "01",
    label: "The Builder",
    name: "Idin Goli",
    role: "AI Entrepreneur",
    headline: "Building the company, building the operator",
    body: "Running an AI venture means the work never fully switches off. Idin came to install structure around the chaos: training, deep work and recovery in one environment, so the momentum he built here travels home with him.",
    tags: ["Still Shipping", "Recalibrated"],
    orientation: "portrait",
    videoSrc:
      "/assets/AI-20Developer-20and-20Entrepreneur-20The-20first-20time-20he-20-cc9605dbae2dd215.mp4",
    posterSrc:
      "/assets/AI-20Developer-20and-20Entrepreneur-20The-20first-20time-20he-20-cc9605dbae2dd215.mp4",
    captionSrc: "/captions/testimonials/idin-goli.vtt",
  },
  {
    index: "02",
    label: "Leader in Transition",
    name: "Louis Martini",
    role: "Leader in Transition",
    headline: "Leading through the in-between",
    body: "A transition is the moment the standard usually slips. Louis used Thybrid to hold the line, building a daily rhythm and a clear head while moving between chapters, so the next one starts from a higher base.",
    tags: ["In Transition", "Recalibrated"],
    orientation: "landscape",
    videoSrc:
      "/assets/Most-20people-20arrive-20at-20Thybrid-20expecting-20to-20leave-2-1b962c0c5e14e876.mp4",
    posterSrc:
      "/assets/Most-20people-20arrive-20at-20Thybrid-20expecting-20to-20leave-2-1b962c0c5e14e876.mp4",
    captionSrc: "/captions/testimonials/louis-martini.vtt",
  },
  {
    index: "03",
    label: "Building New",
    name: "Connor Willis",
    role: "Ex-FIFO turned Online Coach",
    headline: "From the rigs to running his own thing",
    body: "Connor arrived as a FIFO worker and left building an online coaching business, the pivot happening during his time at Thybrid. The environment gave him the structure to train hard and lay the foundations of a new career at the same time.",
    tags: ["Building New", "Recalibrated"],
    orientation: "portrait",
    videoSrc:
      "/assets/Had-20you-20ever-20heard-20of-20Thybrid-20Being-20new-20to-20the-c6d6bcb60a9ffd17.mp4",
    posterSrc:
      "/assets/Had-20you-20ever-20heard-20of-20Thybrid-20Being-20new-20to-20the-c6d6bcb60a9ffd17.mp4",
    captionSrc: "/captions/testimonials/connor-willis.vtt",
  },
  {
    index: "04",
    label: "Founder Mode",
    name: "David Storer",
    role: "Founder",
    headline: "Cutting the noise down to signal",
    body: "David came in carrying the overstimulation that comes with building. Thybrid stripped the inputs back: fewer distractions, deeper focus, real recovery, and handed him a clearer operating system to run the business on.",
    tags: ["Founder Mode", "Recalibrated"],
    orientation: "landscape",
    videoSrc:
      "/assets/David-20came-20to-20us-20with-20his-20nervous-20system-20red-lin-e5df2885b2a7db46.mp4",
    posterSrc:
      "/assets/David-20came-20to-20us-20with-20his-20nervous-20system-20red-lin-e5df2885b2a7db46.mp4",
    captionSrc: "/captions/testimonials/david-storer.vtt",
  },
  {
    index: "05",
    label: "Still Working",
    name: "Jose & Maria",
    role: "Digital Nomad Couple",
    headline: "Working remote without falling apart",
    body: "Location independence sounds like freedom until the routine erodes. Jose and Maria reset at Thybrid while keeping their work running, proving the standard doesn't depend on a fixed address, only on the environment you choose.",
    tags: ["Still Working", "Recalibrated"],
    orientation: "portrait",
    videoSrc:
      "/assets/Jose-CC-81-20and-20Maria-20came-20to-20Thybrid-20together-They-2-a2157fcf612c9093.mp4",
    posterSrc:
      "/assets/Jose-CC-81-20and-20Maria-20came-20to-20Thybrid-20together-They-2-a2157fcf612c9093.mp4",
    captionSrc: "/captions/testimonials/jose-and-maria.vtt",
  },
];

const HERO_IMAGE =
  "/assets/Thybrid-20-3c3f7b1121e9774b.jpg";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.04 },
  },
};

const FontStyles = () => (
  <style
    dangerouslySetInnerHTML={{
      __html: `
        @font-face {
          font-family: 'EditorialNew';
          src: url('/assets/PPEditorialNew-Ultralight-BF644b21500d0c0-2576ed163ee0f048.woff2') format('woff2');
          font-weight: 400;
          font-style: normal;
          font-display: swap;
        }

        @font-face {
          font-family: 'EditorialNewItalic';
          src: url('/assets/PPEditorialNew-UltralightItalic-BF644b214ff1e9b-0283fcc4a9d0e5fb.woff2') format('woff2');
          font-weight: 400;
          font-style: normal;
          font-display: swap;
        }

        html {
          scroll-behavior: smooth;
          background: #f4f1ea;
        }

        body {
          margin: 0;
          overflow-x: hidden;
          background: #f4f1ea;
          font-family: Geist, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .f-editorial {
          font-family: 'EditorialNew', serif !important;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .f-editorial-italic {
          font-family: 'EditorialNewItalic', serif !important;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .f-label {
          font-family: Geist, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
          -webkit-font-smoothing: antialiased;
        }

        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }

          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `,
    }}
  />
);

const imageKit = (src: string, width = 1200) => {
  const joiner = src.includes("?") ? "&" : "?";
  return `${src}${joiner}tr=w-${width},q-84,f-auto`;
};

const isVideoAsset = (src: string) => /\.(mp4|mov|webm)(\?|$)/i.test(src);

const PlayIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <path d="M8 5.5v13l10-6.5-10-6.5Z" fill="currentColor" />
  </svg>
);

function initials(name: string) {
  return name
    .replace("&", " ")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function StoryProgress({ activeIndex }: { activeIndex: number }) {
  return (
    <div className="grid grid-cols-5 gap-1" aria-hidden="true">
      {TESTIMONIALS.map((story, index) => (
        <span key={story.index} className="h-[3px] overflow-hidden bg-white/22">
          <span
            className={`block h-full ${
              index < activeIndex
                ? "w-full bg-white/70"
                : index === activeIndex
                  ? "w-4/5 bg-white"
                  : "w-0 bg-white"
            }`}
          />
        </span>
      ))}
    </div>
  );
}

function PosterMedia({
  item,
  priority,
}: {
  item: Testimonial;
  priority?: boolean;
}) {
  if (isVideoAsset(item.posterSrc)) {
    return (
      <video
        src={item.posterSrc}
        muted
        playsInline
        preload="metadata"
        tabIndex={-1}
        aria-hidden="true"
        className="h-full w-full object-cover opacity-90 transition duration-300 group-active:scale-[1.01] group-active:opacity-100"
      />
    );
  }

  return (
    <img
      src={item.posterSrc}
      alt={`${item.name} testimonial poster`}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className="h-full w-full object-cover opacity-90 transition duration-300 group-active:scale-[1.01] group-active:opacity-100"
    />
  );
}

function StoryVideoCard({
  item,
  activeIndex,
  priority = false,
}: {
  item: Testimonial;
  activeIndex: number;
  priority?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const isLandscape = item.orientation === "landscape";
  const posterIsVideo = isVideoAsset(item.posterSrc);

  return (
    <motion.article
      variants={fadeUp}
      whileTap={
        shouldReduceMotion
          ? undefined
          : { scale: 0.992, transition: { duration: 0.16, ease: "easeOut" } }
      }
      className={`relative mx-auto w-full overflow-hidden rounded-[24px] border border-black/10 bg-[#17130f] p-2 shadow-[0_24px_70px_rgba(23,19,15,0.2)] ${
        isLandscape ? "max-w-full" : "max-w-[340px]"
      }`}
    >
      <div
        className={`relative overflow-hidden rounded-[18px] bg-black ${
          isLandscape ? "aspect-video" : "aspect-[9/16]"
        }`}
      >
        {loaded ? (
          <video
            src={item.videoSrc}
            poster={posterIsVideo ? undefined : item.posterSrc}
            controls
            autoPlay
            playsInline
            muted
            preload="metadata"
            className="h-full w-full object-cover"
            aria-label={`${item.name} testimonial video`}
          >
            <track
              kind="captions"
              src={item.captionSrc}
              srcLang="en"
              label="English"
              default
            />
          </video>
        ) : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="group relative block h-full w-full cursor-pointer overflow-hidden text-left outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            aria-label={`Play ${item.name} testimonial video`}
          >
            <PosterMedia item={item} priority={priority} />

            <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/12 to-black/58" />

            <div className="absolute left-3 right-3 top-3 z-10">
              <StoryProgress activeIndex={activeIndex} />
            </div>

            <div className="absolute left-4 right-4 top-8 z-10 flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/28 bg-black/45 backdrop-blur-md">
                  <span className="f-label text-[10px] font-semibold uppercase tracking-[0.08em] text-white">
                    {initials(item.name)}
                  </span>
                </div>

                <div className="min-w-0">
                  <p className="f-label truncate text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                    {item.name}
                  </p>
                  <p className="mt-1 truncate text-[11px] text-white/58">
                    {item.role}
                  </p>
                </div>
              </div>

              <p className="f-label shrink-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70">
                {item.index}
              </p>
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/34 bg-black/38 text-white backdrop-blur-md transition duration-200 group-active:bg-white group-active:text-black">
                <PlayIcon className="h-6 w-6 translate-x-0.5" />
              </div>
            </div>
          </button>
        )}
      </div>
    </motion.article>
  );
}

const MobileLanding = () => {
  useEffect(() => {
    document.title = "The Proof | Thybrid";
    document.documentElement.lang = "en";

    const upsertMeta = (
      selector: string,
      attrs: Record<string, string>,
      appendToHead = true,
    ) => {
      let tag = document.head.querySelector(selector) as
        | HTMLMetaElement
        | HTMLLinkElement
        | null;

      if (!tag && appendToHead) {
        const tagName = selector.startsWith("link") ? "link" : "meta";
        tag = document.createElement(tagName) as
          | HTMLMetaElement
          | HTMLLinkElement;
        document.head.appendChild(tag);
      }

      if (!tag) return;

      for (const [key, value] of Object.entries(attrs)) {
        tag.setAttribute(key, value);
      }
    };

    upsertMeta('meta[name="description"]', {
      name: "description",
      content:
        "Client stories from founders, operators, and builders who recalibrated at Thybrid.",
    });

    upsertMeta('meta[name="viewport"]', {
      name: "viewport",
      content: "width=device-width, initial-scale=1, viewport-fit=cover",
    });
  }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f4f1ea] font-['Geist'] text-[#17130f] selection:bg-black selection:text-[#f4efe7]">
      <FontStyles />
      <NavbarMobile />

      <motion.section
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="relative flex min-h-[88svh] w-full flex-col justify-end overflow-hidden border-b border-white/10 bg-black"
      >
        <div className="absolute inset-0">
          <img
            src={imageKit(HERO_IMAGE, 1500)}
            alt="Thybrid training floor"
            className="h-full w-full object-cover opacity-100"
            style={{ objectPosition: "center 78%" }}
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.28)_0%,rgba(0,0,0,0.5)_42%,rgba(0,0,0,0.92)_100%),linear-gradient(90deg,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0.2)_46%,rgba(0,0,0,0.56)_100%)]" />
        </div>

        <div className="relative z-10 px-5 pb-12 pt-28">
          <motion.h1
            variants={fadeUp}
            className="f-editorial max-w-[360px] text-[82px] leading-[0.88] tracking-[-0.055em] text-[#f5f0e8]"
          >
            The <span className="f-editorial-italic">Proof</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-[360px] text-[17px] font-semibold leading-[1.75] text-white/82"
          >
            Founders, operators and builders don't stop when they come to
            Thybrid. They keep working, keep shipping, keep moving, and
            recalibrate the body and mind running it all. These are their words.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 grid grid-cols-3 border-y border-white/18 bg-black/5 backdrop-blur-[1px]"
          >
            {[
              ["Stories", "5"],
              ["Access", "Application"],
              ["Standard", "One"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="border-r border-white/14 px-3 py-4 last:border-r-0"
              >
                <p className="f-label text-[8px] uppercase tracking-[0.22em] text-white/44">
                  {label}
                </p>
                <p className="mt-2 text-[12px] font-semibold text-white">
                  {value}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.section>
      <MobileVideoSection />

      {TESTIMONIALS.map((item, index) => {
        const sectionBackground = index % 2 === 0 ? "bg-[#f4f1ea]" : "bg-[#ece4d8]";

        return (
          <motion.section
            key={item.name}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className={`border-b border-black/10 ${sectionBackground}`}
          >
            <div className="mx-auto max-w-[520px] px-5 py-16">
              <StoryVideoCard
                item={item}
                activeIndex={index}
                priority={index === 0}
              />

              <motion.div variants={fadeUp} className="mt-10">


                <h2 className="f-editorial mt-5 text-[50px] leading-[0.98] tracking-[-0.05em] text-[#17130f]">
                  {item.headline}
                </h2>

                <div className="mt-8 border-y border-black/10 py-6">
                  <p className="f-editorial text-[34px] leading-none text-[#17130f]">
                    {item.name}
                  </p>

                  <p className="mt-3 text-[15px] leading-relaxed text-black/52">
                    {item.role}
                  </p>
                </div>

                <p className="mt-8 text-[17px] leading-[1.85] text-[#4f463f]">
                  {item.body}
                </p>
              </motion.div>
            </div>
          </motion.section>
        );
      })}

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={stagger}
        className="border-b border-white/10 bg-[#17130f] text-[#f3ede3]"
      >
        <div className="mx-auto max-w-[520px] px-5 py-16">
          <div className="border-y border-white/10 py-12">
            <motion.h2
              variants={fadeUp}
              className="f-editorial mt-6 text-[58px] leading-[0.96] tracking-[-0.05em] text-[#f3ede3]"
            >
              Your story is the{" "}
              <span className="f-editorial-italic">next one.</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-7 text-[17px] leading-[1.75] text-[#f3ede3]/68"
            >
              Thybrid is application only. If you're building something and
              ready to recalibrate the person behind it, start here.
            </motion.p>

            <motion.a
              variants={fadeUp}
              href="/apply/form"
              className="mt-9 inline-flex min-h-12 w-fit items-center rounded-full bg-[#f3ede3] px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#17130f] transition active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f3ede3] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Apply Now
            </motion.a>
          </div>
        </div>
      </motion.section>

      <Footer />
    </main>
  );
};

export default MobileLanding;