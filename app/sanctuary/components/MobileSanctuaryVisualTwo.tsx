"use client";

import React, { useState, useRef } from "react";
import { images as x } from "@/app/images";

const MobileSanctuaryVisualTwo = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isScrollingRef = useRef(false);

const images = [
  x.dV2SanctuarySliderImageOne,
  x.dV2SanctuarySliderImageTwo,
  x.dV2SanctuarySliderImageThree,
  x.dV2SanctuarySliderImageFour,
  x.dV2SanctuarySliderImageFive,
  x.dV2SanctuarySliderImageSix,
  x.mSanctuarySliderImageFive,
  x.dV2SanctuarySliderImageEight,
  x.dV2SanctuarySliderImageNine,
  x.dV2SanctuarySliderImageTen,

];

  const buttonPosition = {
    bottom: "clamp(50px, 6vh, 30px)",
    right: "10%"
  };

  const scrollToIndex = (index: number) => {
    if (scrollRef.current && !isScrollingRef.current) {
      isScrollingRef.current = true;
      // Use offsetWidth to get the exact visible width of the container
      const width = scrollRef.current.offsetWidth;
      
      scrollRef.current.scrollTo({ 
        left: index * width, 
        behavior: "smooth" 
      });

      setTimeout(() => {
        isScrollingRef.current = false;
        setCurrentIndex(index);
      }, 500); 
    }
  };

  const next = () => currentIndex < images.length - 1 && scrollToIndex(currentIndex + 1);
  const prev = () => currentIndex > 0 && scrollToIndex(currentIndex - 1);

  const handleScroll = () => {
    if (scrollRef.current && !isScrollingRef.current) {
      const width = scrollRef.current.offsetWidth;
      const newIndex = Math.round(scrollRef.current.scrollLeft / width);
      if (newIndex !== currentIndex) setCurrentIndex(newIndex);
    }
  };

  return (
    <section className="bg-black relative selection:bg-white/20 overflow-hidden pt-15">
      {/* 2. MIDDLE SECTION – LOCKED SLIDER */}
      <div className="relative w-full h-[700px]">
        <div 
          ref={scrollRef} 
          onScroll={handleScroll}
          // 'flex-nowrap' is critical to prevent landscape items from wrapping or expanding
          className="w-full h-full flex flex-row flex-nowrap overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {images.map((src, idx) => (
            /* CRITICAL FIX: 
               Locked width (w-full) and flex-shrink-0 prevents 
               the slide from expanding beyond the 100% viewport width 
            */
            <div 
              key={idx} 
              className="w-full h-full flex-shrink-0 snap-center overflow-hidden"
              style={{ minWidth: '100%' }} 
            >
<img 
  src={src} 
  alt={`Thybrid Rhythm ${idx + 1}`}
  className="w-full h-full object-cover pointer-events-none"
  style={{
  objectPosition:
    idx === 1
      ? "85% center"
      : idx === 2
      ? "0% center"
      : idx === 4
      ? "50% center"
      : idx === 7
      ? "55% center"
      : idx === 0
      ? "65% center"
      : idx === 5
      ? "20% center"
      : idx === 8
      ? "45% center"
      : "50% center"
}}
/>
            </div>
          ))}
        </div>
         {/* 🔥 GLOBAL BOTTOM GRADIENT (FIGMA MATCH) */}
<div className="absolute inset-0 z-20 pointer-events-none 
  bg-[linear-gradient(180deg,rgba(0,0,0,0)_90%,rgba(0,0,0,1)_98.59%)]" />
        {/* 3. BUTTONS */}
        <div 
          className="absolute z-30 flex gap-3"
          style={{ 
            bottom: buttonPosition.bottom, 
            right: buttonPosition.right 
          }}
        >
          <button
            onClick={prev}
            disabled={currentIndex === 0}
            className="flex items-center justify-center transition-all duration-300 bg-black shadow-[0px_4px_34px_0px_#00000066] w-[82px] h-[56px] rounded-[120px] border"
            style={{ 
              borderColor: '#FFFFFF',
              cursor: currentIndex === 0 ? 'default' : 'pointer',
              opacity: currentIndex === 0 ? 0.5 : 1
            }}
          >
            <svg width="16" height="14" viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6.3057 0.145976C6.6392 -0.0995241 7.1079 -0.0283257 7.3535 0.305174C7.5989 0.638674 7.5278 1.10748 7.1943 1.35308L7.1914 1.35597C7.1888 1.35787 7.184 1.36078 7.1787 1.36478C7.1679 1.37278 7.152 1.38518 7.1309 1.40088C7.0882 1.43268 7.0248 1.47978 6.9443 1.54058C6.783 1.66238 6.5511 1.83948 6.2734 2.05618C5.71728 2.49018 4.97789 3.08358 4.24121 3.72318C3.50076 4.36608 2.78013 5.04207 2.25 5.64208C2.13878 5.76798 2.0396 5.88818 1.95117 6.00048L14.75 6.00047C15.1641 6.00047 15.4998 6.33647 15.5 6.75047C15.5 7.16467 15.1642 7.50047 14.75 7.50047L1.95215 7.50048C2.0403 7.61258 2.13924 7.73258 2.25 7.85788C2.7801 8.45778 3.50097 9.13315 4.24121 9.77586C4.9779 10.4155 5.71729 11.0088 6.2734 11.4429C6.5511 11.6596 6.783 11.8366 6.9443 11.9585C7.0248 12.0193 7.0882 12.0663 7.1309 12.0981C7.1522 12.114 7.1689 12.1263 7.1797 12.1343C7.1848 12.1381 7.1889 12.1412 7.1914 12.1431L7.1943 12.145C7.5278 12.3906 7.599 12.8604 7.3535 13.1938C7.1079 13.5272 6.6391 13.5985 6.3057 13.353L6.3047 13.353L6.3037 13.352L6.2998 13.3491C6.2967 13.3468 6.2918 13.3435 6.2861 13.3393C6.2743 13.3306 6.2567 13.3179 6.2344 13.3013C6.1892 13.2676 6.1234 13.2177 6.04 13.1548C5.8734 13.0289 5.63609 12.8475 5.35156 12.6255C4.7828 12.1816 4.02088 11.5712 3.25781 10.9087C2.49858 10.2495 1.71966 9.52406 1.125 8.85107C0.82843 8.51548 0.56185 8.17428 0.36523 7.84818C0.18113 7.54268 4.94455e-05 7.15578 -5.90064e-07 6.74948C1.93744e-05 6.34328 0.181129 5.95638 0.365229 5.65088C0.561839 5.32478 0.828419 4.98368 1.125 4.64798C1.71965 3.97498 2.49858 3.24957 3.25781 2.59037C4.02071 1.92797 4.78186 1.31738 5.35059 0.873576C5.63523 0.651375 5.8733 0.470175 6.04 0.344275C6.1234 0.281275 6.1892 0.231375 6.2344 0.197775C6.2567 0.181176 6.2743 0.168476 6.2861 0.159676C6.2918 0.155476 6.2967 0.152275 6.2998 0.149874L6.3037 0.146975L6.3047 0.145976L6.3057 0.145976Z" fill="white"/>
            </svg>
          </button>

          {/* RIGHT BUTTON */}
          <button
            onClick={next}
            disabled={currentIndex === images.length - 1}
            className="flex items-center justify-center transition-all duration-300 bg-black shadow-[0px_4px_34px_0px_#00000066] w-[82px] h-[56px] rounded-[120px] border"
            style={{ 
              borderColor: '#FFFFFF',
              cursor: currentIndex === images.length - 1 ? 'default' : 'pointer',
              opacity: currentIndex === images.length - 1 ? 0.5 : 1
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13.4443 5.39695C13.1108 5.15145 12.6421 5.22265 12.3965 5.55615C12.1511 5.88965 12.2222 6.35845 12.5557 6.60405L12.5586 6.60695C12.5612 6.60885 12.566 6.61175 12.5713 6.61575C12.5821 6.62375 12.598 6.63615 12.6191 6.65185C12.6618 6.68365 12.7252 6.73075 12.8057 6.79155C12.967 6.91335 13.1989 7.09045 13.4766 7.30715C14.0327 7.74115 14.7721 8.33455 15.5088 8.97415C16.2492 9.61705 16.9699 10.2931 17.5 10.8931C17.6112 11.019 17.7104 11.1392 17.7988 11.2515L5 11.2515C4.5859 11.2515 4.2502 11.5875 4.25 12.0015C4.25 12.4157 4.5858 12.7515 5 12.7515L17.7979 12.7515C17.7097 12.8636 17.6108 12.9836 17.5 13.1089C16.9699 13.7088 16.249 14.3841 15.5088 15.0268C14.7721 15.6665 14.0327 16.2598 13.4766 16.6938C13.1989 16.9105 12.967 17.0876 12.8057 17.2095C12.7252 17.2703 12.6618 17.3173 12.6191 17.3491C12.5978 17.365 12.5811 17.3773 12.5703 17.3852C12.5652 17.3891 12.5611 17.3922 12.5586 17.394L12.5557 17.396C12.2222 17.6416 12.151 18.1113 12.3965 18.4448C12.6421 18.7782 13.1109 18.8494 13.4443 18.604L13.4453 18.604L13.4463 18.603L13.4502 18.6001C13.4533 18.5978 13.4582 18.5945 13.4639 18.5903C13.4757 18.5815 13.4933 18.5689 13.5156 18.5522C13.5608 18.5186 13.6266 18.4687 13.71 18.4058C13.8766 18.2799 14.1139 18.0985 14.3984 17.8765C14.9672 17.4326 15.7291 16.8222 16.4922 16.1597C17.2514 15.5005 18.0303 14.775 18.625 14.102C18.9216 13.7665 19.1882 13.4253 19.3848 13.0992C19.5689 12.7937 19.75 12.4068 19.75 12.0005C19.75 11.5943 19.5689 11.2074 19.3848 10.9019C19.1882 10.5758 18.9216 10.5758 18.625 9.89895C18.0304 9.22595 17.2514 8.50055 16.4922 7.84135C15.7293 7.17895 14.9681 6.56835 14.3994 6.12455C14.1148 5.90235 13.8767 5.72115 13.71 5.59525C13.6266 5.53225 13.5608 5.48235 13.5156 5.44875C13.4933 5.43215 13.4757 5.41945 13.4639 5.41065C13.4582 5.40645 13.4533 5.40325 13.4502 5.40085L13.4463 5.39795L13.4453 5.39695L13.4443 5.39695Z" fill="white"/>
            </svg>
          </button>
        </div>
      </div>

      {/* 4. BOTTOM SECTION */}
{/* 4. BOTTOM SECTION */}
      <div className="w-full h-auto">
        {/* 1. TOP INTRO TEXT - UPDATED WITH RECOVERY AMENITIES */}
        <div 
          className="text-white text-center font-medium leading-relaxed mb-10 px-6 tracking-wide flex flex-col"
          style={{ fontSize: "14px" }}
        >
              {/* 1. MAIN HEADING */}
      <h2 
        className="text-white font-black uppercase px-6"
        style={{ fontSize: "24px" }}
      >
        Recovery
      </h2>
          <p>Sauna</p>
          <p>Ice bath</p>
          <p>20-metre swimming pool</p>
          <p>Weekly hosted yoga session guided by our local Yogi</p>
        </div>
      </div>
    </section>
  );
};

export default MobileSanctuaryVisualTwo;