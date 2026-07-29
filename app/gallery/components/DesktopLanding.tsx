"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion as m } from "framer-motion";
import Footer from "@/app/rewire/components/Footer";
import Navbar from "@/app/rewire/components/Navbar";
import GallerySlider from "@/app/gallery/components/GallerySlider";
import GallerySliderTwo from "@/app/gallery/components/GallerySliderTwo";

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
      `,
    }}
  />
);

const GALLERY_IMAGES = [
  {
    name: "The Sanctuary",
    category: "Sanctuary",
    src: "/assets/Thybrid-20-e6a2e08effc132b4.jpg",
    position: "center 78%",
  },
  {
    name: "Strength Equiptment",
    category: "Training",
    src: "/assets/Strength-20Equiptment-20-54e9db4f89b1698d.jpg",
    position: "center",
  },
  {
    name: "Combat And Boxing",
    category: "Training",
    src: "/assets/Post-20Combat-20-cf36bedc8052d9b1.jpg",
    position: "center",
  },
  {
    name: "The Kitchen",
    category: "Food",
    src: "/assets/Guest-20Meal-20-a61421709783f5de.jpg",
    position: "center",
  },
  {
    name: "20m Pool",
    category: "Recovery",
    src: "/assets/Swimming-20Pool-20-d4405a1d66dcd06d.jpg",
    position: "center",
  },
  {
    name: "Functional Fitness Area",
    category: "Training",
    src: "/assets/Functional-20Fitness-20Area-20-8a5a45507eb8ca01.jpg",
    position: "center",
  },
  {
    name: "Reading Book",
    category: "Work",
    src: "/assets/Reading-20Nook-20-8daa4233567f5f64.jpg",
    position: "center",
  },
  {
    name: "Yoga",
    category: "Training",
    src: "/assets/Yoga-20-f1cf17afe149294a.jpg",
    position: "center",
  },
  {
    name: "Co-working",
    category: "Work",
    src: "/assets/Co-Working-20Space-20-2-5ac176d3f10564e2.jpg",
    position: "center",
  },
  {
    name: "Co-working",
    category: "Work",
    src: "/assets/Co-Working-20Space-20No-2-ea9a36a080e87854.jpg",
    position: "center",
  },
  {
    name: "The Kitchen",
    category: "Food",
    src: "/assets/Onsite-20Menu-20-5c637e4c1fcfebab.jpg",
    position: "center",
  },
  {
    name: "Thybrid Merch",
    category: "Training",
    src: "/assets/Thybrid-20Merch-89ff390b1eeb9cba.jpg",
    position: "center",
  },
] as const;

type GalleryImage = (typeof GALLERY_IMAGES)[number];

const imageKit = (src: string, width = 1500) => {
  const joiner = src.includes("?") ? "&" : "?";
  return `${src}${joiner}tr=w-${width},q-84,f-auto`;
};

const aspectPattern = [
  "aspect-[16/10]",
  "aspect-[4/5]",
  "aspect-[1/1]",
  "aspect-[5/4]",
  "aspect-[3/4]",
  "aspect-[16/11]",
  "aspect-[4/3]",
  "aspect-[2/3]",
] as const;

const getAspectClass = (index: number) => {
  return aspectPattern[index % aspectPattern.length];
};

const GalleryPlate = ({
  image,
  index,
  onOpen,
}: {
  image: GalleryImage;
  index: number;
  onOpen: () => void;
}) => {
  const [loaded, setLoaded] = useState(false);
  const eager = index < 6;

  return (
    <m.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="mb-4 break-inside-avoid"
    >
      <button
        type="button"
        onClick={onOpen}
        className="group block w-full text-left"
      >
        <div className="bg-[#e8dfd1] p-2">
          <div
            className={`relative overflow-hidden bg-[#d6ccbd] ${getAspectClass(
              index,
            )}`}
          >
            <div
              className={`absolute inset-0 bg-[linear-gradient(115deg,#d6ccbd,#efe7da,#d6ccbd)] transition-opacity duration-700 ${
                loaded ? "opacity-0" : "opacity-100"
              }`}
            />

            <img
              src={imageKit(image.src, index < 4 ? 1900 : 1250)}
              alt={image.name}
              loading={eager ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={index < 4 ? "high" : "auto"}
              onLoad={() => setLoaded(true)}
              className={`h-full w-full object-cover transition duration-700 group-hover:scale-[1.025] ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
              style={{ objectPosition: image.position }}
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/0 opacity-60 transition group-hover:opacity-90" />
          </div>

          <div className="border-b border-black/10 bg-[#f3ede3] px-1 pb-3 pt-3">
            <p className="f-editorial text-[25px] leading-none tracking-[-0.035em] text-[#181410]">
              {image.name}
            </p>
            <p className="mt-2 text-[8px] uppercase tracking-[0.24em] text-black/42">
              {image.category} · {String(index + 1).padStart(2, "0")}
            </p>
          </div>
        </div>
      </button>
    </m.article>
  );
};

const DesktopLanding = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const heroImage = GALLERY_IMAGES[0];

  useEffect(() => {
    document.title = "Gallery | Thybrid Training Centre";
    document.documentElement.lang = "en";

    const preconnect = document.createElement("link");
    preconnect.rel = "preconnect";
    preconnect.href = "https://ik.imagekit.io";
    document.head.appendChild(preconnect);

    const description =
      document.head.querySelector('meta[name="description"]') ||
      document.createElement("meta");

    description.setAttribute("name", "description");
    description.setAttribute(
      "content",
      "A premium editorial gallery of Thybrid Training Centre, the sanctuary, training spaces, recovery facilities, rooms, food, and community.",
    );

    if (!description.parentElement) document.head.appendChild(description);

    GALLERY_IMAGES.slice(0, 6).forEach((image) => {
      const preload = new Image();
      preload.src = imageKit(image.src, 1700);
    });

    return () => {
      preconnect.remove();
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#f3ede3] text-[#181410] font-['Geist'] selection:bg-[#181410] selection:text-[#f3ede3]">
      <FontStyles />
      <Navbar />

      <section className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#f3ede3] lg:flex-row">
        <div className="relative z-10 flex w-full flex-col justify-center px-6 py-20 lg:w-1/2 lg:px-16 xl:px-24">
          <p className="text-[10px] uppercase tracking-[0.42em] text-[#120f0c]/60">
            Thybrid Gallery
          </p>

          <h1 className="f-editorial mt-7 text-[56px] leading-[0.9] tracking-[-0.065em] text-[#120f0c] md:text-[84px] lg:text-[90px] xl:text-[108px]">
            An editorial view of{" "}
            <span className="f-editorial-italic block lg:inline">
              the sanctuary.
            </span>
          </h1>

          <div className="mt-10 flex flex-col gap-8">
            <p className="max-w-[480px] text-[16px] leading-[1.8] text-[#120f0c]/80 md:text-[18px]">
              A quiet visual record of the rooms, training floor, recovery
              spaces, food, work, and environment behind the Thybrid standard.
            </p>

            <a
              href="#gallery"
              className="inline-flex w-fit rounded-full border border-[#120f0c]/20 bg-[#120f0c] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f3ede3] transition hover:bg-[#120f0c]/90"
            >
              View Gallery
            </a>
          </div>
        </div>

        <div className="relative h-[60vh] w-full lg:h-screen lg:w-1/2">
          <div
            className="absolute inset-0 h-full w-full lg:-left-[20%] lg:w-[120%]"
            style={{
              backgroundImage: `url(${imageKit(heroImage.src, 2200)})`,
              backgroundSize: "cover",
              backgroundPosition: heroImage.position,
              clipPath: "url(#s-split)",
              WebkitClipPath: "url(#s-split)",
            }}
          />
        </div>

        <svg width="0" height="0" className="absolute">
          <defs>
            <clipPath id="s-split" clipPathUnits="objectBoundingBox">
              <path
                d="M 0.2,0
                   C 0.5,0.2, 0,0.5, 0.3,0.8
                   C 0.4,0.9, 0.2,1, 0.2,1
                   L 1,1
                   L 1,0
                   Z"
              />
            </clipPath>
          </defs>
        </svg>
      </section>

      <section className="border-b border-black/10 px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1180px] gap-10 md:grid-cols-[0.7fr_1fr] md:items-start">
          <div>
            <p className="text-[10px] uppercase tracking-[0.36em] text-black/46">
              Visual Record
            </p>
            <p className="f-editorial mt-5 text-[54px] leading-[0.98] tracking-[-0.055em] md:text-[72px]">
              Not a resort.{" "}
              <span className="f-editorial-italic">A system.</span>
            </p>
          </div>

          <div className="space-y-6 text-[17px] leading-[1.9] text-black/70">
            <p>
              The gallery is arranged like a compact editorial wall: spaces,
              textures, details, and the rhythm of a place built for operators
              who need fewer distractions and a higher standard.
            </p>
            <p>
              Images sit close together so the page feels collected, full, and
              alive, while every frame still keeps its name visible underneath.
            </p>
          </div>
        </div>
      </section>

      <section id="gallery" className="px-4 py-12 md:px-6 md:py-16">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-8 flex items-end justify-between gap-8 border-b border-black/10 px-2 pb-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.34em] text-black/46">
                Image Index
              </p>
              <h2 className="f-editorial mt-3 text-[56px] leading-none tracking-[-0.055em] md:text-[78px]">
                Gallery
              </h2>
            </div>

            <p className="hidden max-w-[260px] text-right text-[10px] uppercase leading-[1.8] tracking-[0.22em] text-black/42 md:block">
              {GALLERY_IMAGES.length} images from the Thybrid environment
            </p>
          </div>

          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 2xl:columns-4">
            {GALLERY_IMAGES.map((image, index) => (
              <GalleryPlate
                key={`${image.name}-${image.src}`}
                image={image}
                index={index}
                onOpen={() => setSelectedImage(image)}
              />
            ))}
          </div>
        </div>
      </section>
   <GallerySlider />
   <GallerySliderTwo />

<section className="bg-[#e8dfd1] px-6 py-20 text-center text-black md:px-10 md:py-24">
  <div className="mx-auto max-w-[920px]">
    <p className="text-[10px] uppercase tracking-[0.34em] text-black/50">
      By Application Only
    </p>

    <h2 className="f-editorial mx-auto mt-6 max-w-[760px] text-[52px] leading-[1] tracking-[-0.055em] md:text-[74px]">
      The environment is{" "}
      <span className="f-editorial-italic">the filter.</span>
    </h2>

    <p className="mx-auto mt-7 max-w-[560px] text-[15px] leading-[1.8] text-black/70">
      Thybrid is built for a small number of people at a time. The room,
      the rhythm, and the standard are protected on purpose.
    </p>

    <a
      href="/apply"
      className="mt-10 inline-flex rounded-full bg-black px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e8dfd1] transition hover:bg-black/90"
    >
      Apply Now →
    </a>
  </div>
</section>

      <Footer />

      <AnimatePresence>
        {selectedImage && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] flex items-center justify-center bg-[#12100d]/92 px-4 py-6 backdrop-blur-md"
            onClick={() => setSelectedImage(null)}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute right-5 top-5 z-10 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md"
            >
              Close
            </button>

            <m.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[1180px]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="overflow-hidden bg-black">
                <img
                  src={imageKit(selectedImage.src, 2200)}
                  alt={selectedImage.name}
                  className="max-h-[78vh] w-full object-contain"
                  loading="eager"
                  decoding="async"
                />
              </div>

              <div className="mt-5 flex flex-col justify-between gap-3 text-[#f3ede3] md:flex-row md:items-end">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.34em] text-white/46">
                    {selectedImage.category}
                  </p>
                  <p className="f-editorial mt-2 text-[44px] leading-none tracking-[-0.04em]">
                    {selectedImage.name}
                  </p>
                </div>

                <p className="text-[10px] uppercase tracking-[0.24em] text-white/44">
                  Thybrid Training Centre
                </p>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default DesktopLanding;
