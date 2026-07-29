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
        }
      `,
    }}
  />
);

const scheduleItems = [
  {
    time: "06:30",
    activity: "Run",
    desc: "Road. Solo pace. Distance to guest.",
    why:
      "Sun on the eyes within an hour of waking calibrates circadian rhythm. Within a week, sleep deepens, hormones stabilise, energy curves out flatter through the day. The first decision is already made. You moved.",
  },
  {
    time: "07:00",
    activity: "Combat",
    desc: "Striking, movement, conditioning. Boxing rings on-site. Coached.",
    why:
      "Train before you work and you stop negotiating with your standards later in the day. Combat compresses cognitive demand and physical demand into the same block. The closest analogue to what an operator does inside a market every day.",
  },
  {
    time: "08:30",
    activity: "Breakfast",
    desc: "On the table. Performance-grade. Prepared on-site.",
    why:
      "Fixed timing removes one of the most expensive decisions of the day. Same time, same fuel, same rhythm. Your hormones stop running on uncertainty. Eating with the people you just trained with installs the social rhythm too.",
  },
  {
    time: "09:00",
    activity: "Physical Standard",
    desc: "Strength and conditioning. Logged, measured, repeated weekly.",
    why:
      "Not a test to pass. A signal to read. The Standard is you showing up for yourself. The number that moves when the rest of the system is doing what it is supposed to. If the number doesn't move, we know exactly what to adjust.",
  },
  {
    time: "10:00-13:00",
    activity: "Deep work block",
    desc: "Coworking floor open. Calls bookable. Quiet by default.",
    why:
      "Cognitive performance peaks 2-4 hours after waking. The schedule places your highest-leverage work inside that window. The phone is out of your pocket because the morning sessions trained you out of it. The room is the most inspirational room on-site.",
  },
  {
    time: "13:00",
    activity: "Lunch",
    desc: "Light. Performance-grade. Prepared on-site.",
    why:
      "Light midday meal preserves cognitive output through the afternoon. Heavy lunches collapse the second half of the day. Yours doesn't.",
  },
  {
    time: "16:00-17:30",
    activity: "Combat (afternoon)",
    desc: "Striking, sparring, technique. Coached.",
    why:
      "The afternoon combat block is where technique sharpens. Morning combat is for capacity and conditioning; afternoon combat is for skill. Slower, more technical, with full coaching attention. Two combat blocks a day is the fastest way to build a real fighter's body and a real fighter's mind.",
  },
  {
    time: "18:00+",
    activity: "Recovery",
    desc: "Sauna. Ice bath. The 20-metre pool. Massage when needed.",
    why:
      "Recovery is half the training. Without it, training load compounds into burnout instead of capacity. Sauna and ice bath contrast accelerate adaptation. Sleep that night does the rest. Round One Coffee sits in the gap. Unstructured, optional. Often where the conversations happen.",
  },
  {
    time: "19:00",
    activity: "Dinner",
    desc: "Quiet, shared, lights low.",
    why:
      "Three hours between dinner and sleep. Dim light from sundown onward triggers melatonin production. By 21:30 the system is already ramping toward sleep, not fighting it.",
  },
  {
    time: "21:30",
    activity: "Wind-down",
    desc: "No structure. Devices already down. Most guests are asleep by ten.",
    why:
      "Eight hours of protected sleep is the most undervalued performance variable in the modern operator's life. Built in, not aspirational. The reason all of the above works is that the day below it works.",
  },
];

const trackedOutcomes = [
  "STRENGTH",
  "CONDITIONING",
  "SLEEP",
  "RESTING HEART RATE",
];

const StandardOutcomes = () => {
  return (
    <section className="relative w-full bg-[#f4f1ea] px-8 pb-10 pt-10 selection:bg-black/10 md:px-16 lg:px-24">
      <FontStyles />

      <div className="mx-auto max-w-[1400px]">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={revealTransition}
          className="mb-28 text-center md:mb-32"
        >
          <p className="mb-8 text-[12px] font-semibold uppercase tracking-[0.3em] text-[#1a1a1a]">
            THE SCHEDULE
          </p>

          <h2 className="f-editorial text-[42px] leading-[1.05] tracking-[-0.04em] text-[#1a1a1a] md:text-[68px]">
            Every block has a reason.{" "}
            <span className="f-editorial-italic">
              Nothing here is <br /> decorative.
            </span>
          </h2>
        </m.div>

        <div className="border-t border-black/50">
          {scheduleItems.map((item, idx) => (
            <m.div
              key={item.time}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...revealTransition, delay: idx * 0.05 }}
              className="grid grid-cols-1 items-start gap-8 border-b border-black/15 py-10 md:grid-cols-[150px_1fr_1.5fr]"
            >
              <div className="font-mono text-[13px] font-bold tracking-tighter text-[#1a1a1a]">
                {item.time}
              </div>

              <div>
                <h3 className="f-editorial mb-2 text-[24px] text-[#1a1a1a]">
                  {item.activity}
                </h3>
                <p className="text-[14px] font-light text-[#1a1a1a]">
                  {item.desc}
                </p>
              </div>

              <div className="border-black/15 md:border-l md:pl-12">
                <span className="mb-3 block font-mono text-[9px] uppercase tracking-[0.3em] text-[#8b4331]">
                  Why
                </span>
                <p className="text-[15px] font-light italic leading-relaxed text-[#1a1a1a]">
                  {item.why}
                </p>
              </div>
            </m.div>
          ))}
        </div>

        <m.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={revealTransition}
          className="mt-20 border border-black/15 bg-[#ebe5d9] px-6 py-8 md:px-10 md:py-10"
        >
          <p className="mb-5 font-mono text-[9px] uppercase tracking-[0.3em] text-[#8b4331]">
            Application note
          </p>

          <p className="max-w-[980px] text-[18px] leading-[1.75] text-[#1a1a1a]">
            Yes, please disclose it on the application so our coaches can modify
            plans around your current or previous injuries. We work a lot on
            keeping your body durable long term, not just for short term
            aesthetics.
          </p>

          <p className="mt-6 max-w-[980px] text-[18px] leading-[1.75] text-[#1a1a1a]">
            We have on-site support and can arrange medical care or transport
            when it is necessary.
          </p>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={revealTransition}
          className="mt-16"
        >
          <p className="mb-5 font-mono text-[9px] uppercase tracking-[0.3em] text-[#8b4331]">
            What you leave with
          </p>

          <h3 className="f-editorial max-w-[1100px] text-[38px] leading-[1.08] tracking-[-0.04em] text-[#1a1a1a] md:text-[58px]">
            Your numbers.{" "}
            <span className="f-editorial-italic">
              Strength - conditioning - sleep - resting heart rate.
            </span>
          </h3>

          <div className="mt-8 flex flex-wrap gap-3">
            {trackedOutcomes.map((item) => (
              <span
                key={item}
                className="border border-black/15 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#1a1a1a]"
              >
                {item}
              </span>
            ))}
          </div>

          <p className="mt-6 font-mono text-[13px] uppercase text-black">
            All tracked by professionals on site.
          </p>
        </m.div>
      </div>
    </section>
  );
};

export default StandardOutcomes;
