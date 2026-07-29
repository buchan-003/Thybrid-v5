"use client";

import React from "react";
import { motion as m } from "framer-motion";

const revealTransition = {
  duration: 1.2,
  ease: [0.22, 1, 0.36, 1],
};

const FontStyles = () => (
  <style
    dangerouslySetInnerHTML={{
      __html: `
        @font-face {
          font-family: 'EditorialLight';
          src: url('/assets/PPEditorialNew-Ultralight-BF644b21500d0c0-2576ed163ee0f048.woff2') format('woff2');
          font-weight: normal;
          font-style: normal;
          font-display: swap;
        }
        
        @font-face {
          font-family: 'EditorialAccent';
          src: url('/assets/PPEditorialNew-UltraboldItalic-BF644b214faef01-dc287bce43cb3471.woff2') format('woff2');
          font-weight: normal;
          font-style: normal;
          font-display: swap;
        }

        .f-editorial-light {
          font-family: 'EditorialLight', serif !important;
          -webkit-font-smoothing: antialiased;
        }

        .f-editorial-accent {
          font-family: 'EditorialAccent', serif !important;
          -webkit-font-smoothing: antialiased;
        }
      `,
    }}
  />
);

const operators = [
  {
    name: "Francis Leex",
    role: "Founder of Thybrid.",
    body: [
      "I built Thybrid because it's the place that saved me. I first came to Sam Roi Yot at twenty-one, and it's still the only place I can properly level up. I don't know if it's the environment, the energy, or the people who come here, but there's something about this patch of land. It helped me build companies, beat addiction, and become a better person. I returned four times before taking it over in 2024, to save the land that saved me.",
    ],
    quote:
      "This place saved me. So I'm building it for the next person who needs it.",
    footer: "Same person. Same standard. Same week, every week.",
    image:
      "/assets/WhatsApp-20Image-202026-05-08-20at-2019-18-21-9b5533f08813b711.jpg",
    imageAlt: "Francis Lee portrait on site in daylight",
  },
  {
    name: "Idin Goli",
    role: "Founder of Reaction Rank, valued at $10M.",
    body: [
      "I came to Thybrid to find the focus to build Reaction Rank and to launch it. I needed to be inside an environment that didn't fight me. One where the body was working, the noise was off, and the room was full of people who took it as seriously as I did.",
    ],
    quote:
      "I came to Thybrid and found the peace to build my company. It's now valued at $10M.",
    footer:
      "The launch happened because the rhythm held. Same rhythm I still run by, months later.",
    image:
      "/assets/Idin-20Test-20-045917aae9e9a2bd.jpg",
    imageAlt: "Idin Goli portrait in daylight",
  },
  {
    name: "Gianpietro Iseppi",
    role: "Senior on the team opening a major hotel and casino in the UAE.",
    body: [
      "With the rigours of life, time has truly become a luxury. The 40s are the crush years. The needs of those around you increasing. Kids, wife, parents, work, financial responsibility, all right on top of you.",
      "I decided to break the cycle. I realised: I couldn't give my best if physically I didn't meet and test myself.",
      "Thybrid allowed me a space to do just that. Like-minded individuals. Rigorous but motivated training. A team mindset. Done without sacrificing quality of meals or accommodations.",
    ],
    quote:
      "I ended the week 4kg down, with new friends, a reinvigorated mentality, and new routines to support me in dominating my crush years.",
    footer:
      "My only regret was that one week was simply not enough. Addictive. This program isn't for everyone. That's what separates it.",
    image:
      "/assets/Gianpietro-9eb6ef749a093dd4.jpg",
    imageAlt: "Gianpietro Iseppi portrait on site",
  },
  {
    name: "Dhananjoy Biswas",
    role: "Founder of an AI startup. Came for a month.",
    body: [
      "Wedged between the most peaceful beach and a beautiful mountain range, with air quality I can't even get from my air purifier. Forget about training. Just living here lowered my resting heart rate and increased my HRV.",
      "For context: I'm the Founder of an AI startup, and someone who always complains about not having enough time.",
    ],
    quote:
      "After spending my days breathing Sam Roi Yot air, eating garden-fresh food, and training for hours every day, I didn't only not lose time. I did more work in a month than the three months before that combined.",
    footer:
      "The trainers become like brothers during my stay. The sauna and ice bath are the best I've used. I'm coming back very soon.",
    image:
      "/assets/DJ-20-fc8ec46e97f93b9f.jpg",
    imageAlt: "Dhananjoy Biswas portrait in daylight",
  },
];

const MobileBuildingAfter = () => {
  const accentColor = "#E2462C";

  return (
    <section className="relative w-full overflow-hidden bg-[#f2ede4] px-7 py-24 selection:bg-black/10">
      <FontStyles />

      <div className="mx-auto max-w-[450px]">
        {/* Header */}
        <m.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={revealTransition}
          className="mb-20"
        >
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8b4331]">
            What They're Building
          </p>

          <h2 className="f-editorial-light mb-6 text-[38px] leading-[1.05] tracking-[-0.04em] text-[#1a1a1a]">
            The reset isn't the point. <br />
            <span className="f-editorial-accent italic" style={{ color: "#1a1a1a" }}>
              What you build after is.
            </span>
          </h2>

          <p className="text-[16px] font-light leading-[1.6] text-[#333333]">
           Most testimonials tell you what changed in the room. We're more interested in what people build once they leave it. Below, in their own words, is what four of them are building, and where Thybrid came into it.
          </p>
        </m.div>

        {/* Operator Cards */}
        <div className="space-y-24">
          {operators.map((card, idx) => (
            <m.div
              key={card.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={revealTransition}
              className="flex flex-col gap-10"
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden bg-[#d8d0c6]">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className={`h-full w-full object-cover ${
                    idx === 3 ? "object-[90%_center]" : "object-[center_15%]"
                  }`}
                  loading={idx === 0 ? "eager" : "lazy"}
                />
              </div>

              {/* Content */}
              <div>
                <h3 className="f-editorial-light mb-2 text-[28px] leading-tight text-[#1a1a1a]">
                  {card.name}
                </h3>

                <p
                  className="f-editorial-accent mb-6 text-[15px] italic"
                  style={{ color: accentColor }}
                >
                  {card.role}
                </p>

                <div className="mb-6 border-l-2 border-[#8b4331]/30 pl-5">
                  <p className="f-editorial-accent text-[17px] italic leading-relaxed text-[#1a1a1a]">
                    "{card.quote}"
                  </p>
                </div>

                <div className="space-y-5 text-[15px] font-light leading-[1.6] text-[#333333]">
                  {card.body.map((paragraph, paragraphIdx) => (
                    <p key={paragraphIdx}>{paragraph}</p>
                  ))}
                </div>

                <p className="mt-6 text-[13px] font-light leading-[1.6] text-[#333333]/80">
                  {card.footer}
                </p>
              </div>

              {idx !== operators.length - 1 && (
                <div className="mt-4 h-[1px] w-full bg-black/10" />
              )}
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MobileBuildingAfter;
