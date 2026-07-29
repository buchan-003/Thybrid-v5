import React from 'react';

const GALLERY_IMAGES = [
  { name: "The Sanctuary", category: "Sanctuary", src: "/assets/Thybrid-20-e6a2e08effc132b4.jpg", position: "center 78%" },
  { name: "Strength Equiptment", category: "Training", src: "/assets/Strength-20Equiptment-20-54e9db4f89b1698d.jpg", position: "center" },
  { name: "Combat And Boxing", category: "Training", src: "/assets/Post-20Combat-20-cf36bedc8052d9b1.jpg", position: "center" },
  { name: "The Kitchen", category: "Food", src: "/assets/Guest-20Meal-20-a61421709783f5de.jpg", position: "center" },
  { name: "20m Pool", category: "Recovery", src: "/assets/Swimming-20Pool-20-d4405a1d66dcd06d.jpg", position: "center" },
  { name: "Functional Fitness Area", category: "Training", src: "/assets/Functional-20Fitness-20Area-20-8a5a45507eb8ca01.jpg", position: "center" },
  { name: "Reading Book", category: "Work", src: "/assets/Reading-20Nook-20-8daa4233567f5f64.jpg", position: "center" },
  { name: "Yoga", category: "Training", src: "/assets/Yoga-20-f1cf17afe149294a.jpg", position: "center" },
  { name: "Co-working", category: "Work", src: "/assets/Co-Working-20Space-20-2-5ac176d3f10564e2.jpg", position: "center" },
  { name: "Co-working", category: "Work", src: "/assets/Co-Working-20Space-20No-2-ea9a36a080e87854.jpg", position: "center" },
  { name: "The Kitchen", category: "Food", src: "/assets/Onsite-20Menu-20-5c637e4c1fcfebab.jpg", position: "center" },
  { name: "Thybrid Merch", category: "Training", src: "/assets/Thybrid-20Merch-89ff390b1eeb9cba.jpg", position: "center" },
] as const;

// A tightly controlled sequence of aspect ratios and widths
const sequence = [
  "col-span-12 aspect-video md:aspect-[2.5/1]",         // 0: Sanctuary (Full width, cinematic)
  "col-span-12 md:col-span-6 aspect-[4/5]",             // 1: Strength (Half width, tall)
  "col-span-12 md:col-span-6 aspect-[4/5]",             // 2: Combat (Half width, tall)
  "col-span-12 md:col-span-4 aspect-[3/4]",             // 3: Kitchen (One third width, portrait)
  "col-span-12 md:col-span-8 aspect-[16/10]",           // 4: Pool (Two thirds width, landscape)
  "col-span-12 md:col-span-8 md:col-start-3 aspect-video", // 5: Functional (Centered, heavily inset)
  "col-span-12 md:col-span-7 aspect-[4/3]",             // 6: Reading (Asymmetric left)
  "col-span-12 md:col-span-5 aspect-[3/4] md:mt-16",    // 7: Yoga (Asymmetric right, slight stagger down)
  "col-span-12 md:col-span-4 aspect-square",            // 8: Co-working 1 (Grid of 3)
  "col-span-12 md:col-span-4 aspect-square",            // 9: Co-working 2 (Grid of 3)
  "col-span-12 md:col-span-4 aspect-square",            // 10: Menu (Grid of 3)
  "col-span-12 aspect-video md:aspect-[2.5/1]",         // 11: Merch (Full width closing)
];

export default function LuxuryGallery() {
  return (
    <section className="bg-[#020202] text-white py-24 md:py-40 px-4 md:px-8 lg:px-12 antialiased">
      
      {/* Restrained Header */}
      <div className="max-w-[1600px] mx-auto mb-20 md:mb-32 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/10 pb-8">
        <div>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight leading-none mb-2">
            The Environment
          </h2>
          <p className="text-white/40 font-light text-sm md:text-base max-w-md">
            A visual documentation of the facilities, training areas, and recovery spaces.
          </p>
        </div>
        <div className="mt-8 md:mt-0 text-[10px] tracking-[0.2em] uppercase text-white/40 flex items-center gap-4">
          <span>Vol. 01</span>
          <div className="w-8 h-px bg-white/20"></div>
          <span>Curated Index</span>
        </div>
      </div>

      {/* Structured Editorial Grid */}
      <div className="max-w-[1600px] mx-auto grid grid-cols-12 gap-y-16 md:gap-y-32 gap-x-4 md:gap-x-8">
        {GALLERY_IMAGES.map((img, index) => (
          <div 
            key={img.name}
            className={`group flex flex-col ${sequence[index]}`}
          >
            {/* Image Wrapper */}
            <div className="relative w-full h-full overflow-hidden bg-[#0A0A0A]">
              <img
                src={img.src}
                alt={img.name}
                loading="lazy"
                style={{ objectPosition: img.position }}
                className="w-full h-full object-cover transition-transform duration-[2s] ease-[cubic-bezier(0.2,1,0.2,1)] group-hover:scale-105 will-change-transform"
              />
              {/* Optional subtle overlay to ensure pure blacks in shadows */}
              <div className="absolute inset-0 bg-black/10 pointer-events-none group-hover:bg-transparent transition-colors duration-1000"></div>
            </div>
            
            {/* Metadata Footer - Moved outside the image for a cleaner, gallery-wall look */}
            <div className="mt-4 md:mt-6 flex justify-between items-start">
              <div className="flex flex-col gap-1">
                <span className="text-xs md:text-sm font-medium tracking-wide text-white/90">
                  {img.name}
                </span>
                <span className="text-[10px] uppercase tracking-[0.15em] text-white/40">
                  {img.category}
                </span>
              </div>
              <span className="text-[10px] font-mono text-white/30">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}