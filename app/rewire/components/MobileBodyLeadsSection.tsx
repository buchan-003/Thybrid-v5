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
        }

        .f-editorial-italic {
          font-family: 'EditorialNewItalic', serif !important;
          font-style: normal !important;
          -webkit-font-smoothing: antialiased;
        }
      `,
    }}
  />
);

const identityCards = [
  {
    id: "i.",
    title: "The Founder.",
    subMain: "Run your company sharper, ",
    subItalic: "not lighter.",
    body:
      "Coming here was never about stepping away from the work. It's about putting the most important thing first. Offered the choice tomorrow between your life or ten million dollars, every person alive takes the life. This is the version of that choice you get to make before you're forced to. You build longevity with the same drive you already run on, and the work doesn't suffer for it. The output holds. Locking in at nine, off the back of a real routine, you get what you'd have got grinding from six, without paying for it later.",
    footer: "Coworking. Protected hours.",
    image:
      "/assets/The-20founder-2001-9b03c69c423ab493.jpg",
    imageAlt: "Coworking floor with a focused founder working at a monitor",
  },
  {
    id: "ii.",
    title: "The Leader.",
    subMain: "How you operate is ",
    subItalic: "how your team operates.",
    body:
      "When you let your health slide and stop feeling like yourself, it shows. It shows in how you lead and in the team around you. The leaders who operate at the highest level are physically fit and mentally clear, and they get there because they understand the value of doing something for themselves first. An unhealthy leader builds a poor environment and, before long, an unhealthy team. It runs the other way too. Sort yourself out and the people around you feel it.",
    footer: "Discipline as default.",
    image:
      "/assets/The-20Leader-2001-aae07cf669683e1b.jpg",
    imageAlt: "Focused leader in a quiet high-performance environment",
  },
  {
    id: "iii.",
    title: "The Athlete.",
    subMain: "The body is ",
    subItalic: "the foundation again.",
    body:
      "Athletes and high performers run on the same discipline. They know how to get the job done, they stick to the assignment, they hold the standard in their field. The one thing most of them stop doing is training the body itself. Getting physically fit does more than make you feel better. It raises your work capacity, gives you the energy to work longer and sharper, and leaves you more productive for it. It builds confidence too, in how you carry yourself, how you walk into a room and own it, how readily you speak up or stand your ground. Few things give you that. It's worth more than almost anything an expert could prescribe, and it's the one thing nobody can do for you. You have to do it yourself.",
    footer: "The Physical Standard.",
    image:
      "/assets/The-20Athlete-2001-560e4d96fd0d810c.jpg",
    imageAlt: "Loaded barbell strength work during a training session",
  },
  {
    id: "iv.",
    title: "The Individual.",
    subMain: "The person ",
    subItalic: "under the role.",
    body:
      "Most of us live inside small circles. The WhatsApp groups, the work relationships, the same close friends. And those people, through no fault of their own, often hold an old version of you. They don't quite see who you're becoming, because they still see who you were five, ten, twenty years ago. That's not on them, it's just human nature. So when you're trying to grow, the people closest to you don't always understand the path you're walking. What we find here is that you get to turn up without the mask, and have some of the most honest conversations you've ever had, often with people you've only just met. That's the part that surprises people most. You can come here as a stranger and leave understood.",
    footer: "Time to think.",
    image:
      "/assets/Screenshot-202026-05-07-20at-205-13-34-E2-80-AFPM-1007b2fb7825bd1b.png",
    imageAlt: "Single figure standing alone in a quiet courtyard landscape",
  },
];

const MobileWhoThisIsFor = () => {
  const accentColor = "#E2462C";

  return (
    <div className="w-full overflow-hidden bg-[#f4f1ea] px-7 pb-10 selection:bg-black/10">
      <FontStyles />

      <div className="mx-auto max-w-[450px] space-y-24">
        {identityCards.map((card, idx) => (
          <m.div
            key={card.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={revealTransition}
            className="flex flex-col gap-10"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#d8d0c6]">
              <img
                src={card.image}
                alt={card.imageAlt}
                className="h-full w-full object-cover"
                loading={idx === 0 ? "eager" : "lazy"}
              />
            </div>

            <div>
              <span
                className="f-editorial-italic mb-4 block text-[18px]"
                style={{ color: accentColor }}
              >
                {card.id}
              </span>

              <h2 className="f-editorial mb-6 text-[42px] leading-[0.9] tracking-[-0.04em] text-[#1a1a1a]">
                {card.title}
              </h2>

              <h3 className="f-editorial mb-6 text-[20px] leading-tight text-[#1a1a1a]">
                {card.subMain}
                <span className="f-editorial-italic" style={{ color: accentColor }}>
                  {card.subItalic}
                </span>
              </h3>

              <p className="mb-8 text-[16px] font-light leading-[1.6] text-[#333333]">
                {card.body}
              </p>

              <div className="border-t border-black/10 pt-6">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#1a1a1a]/70">
                  {card.footer}
                </p>
              </div>
            </div>
          </m.div>
        ))}
      </div>
    </div>
  );
};

export default MobileWhoThisIsFor;
