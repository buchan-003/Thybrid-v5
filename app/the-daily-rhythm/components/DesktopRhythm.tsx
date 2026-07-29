"use client";

import React from "react";
import { motion as m } from "framer-motion";
import { Helmet } from "react-helmet-async";
import Footer from "@/app/rewire/components/Footer";
import Navbar from "@/app/rewire/components/Navbar";
import { images } from "@/app/images";

const revealTransition = {
  duration: 1.2,
  ease: [0.22, 1, 0.36, 1],
};

const sharpTransition = { duration: 0.9, ease: [0.16, 1, 0.3, 1] };

const RHYTHM_IMAGES = {
  bell: {
    name: "Morning bell",
    src: "/assets/Dawn-a859c0a080b03419.jpg",
    position: "center",
  },
  run: {
    name: "Sunrise run",
    src: images.dSanctuarySliderImageEight,
    position: "center",
  },
  technique: {
    name: "Muay Thai technique",
    src: images.dV2SanctuarySliderImageSeven,
    position: "center",
  },
  standard: {
    name: "The Physical Standard",
    src: images.dSanctuarySliderImageThree,
    position: "center",
  },
  recovery: {
    name: "Recovery pool",
    src: images.dSanctuarySliderImageTen,
    position: "center",
  },
  breakfast: {
    name: "Round One Cafe",
    src: images.dV2SanctuarySliderImageTwo,
    position: "center",
  },
  deepWork: {
    name: "Co-working space",
    src: images.dV2SanctuarySliderImageFive,
    position: "center",
  },
  combat: {
    name: "Muay Thai combat",
    src: images.dSanctuarySliderImageOne,
    position: "center",
  },
  evening: {
    name: "Sunset gym views",
    src: images.dSanctuarySliderImageNine,
    position: "center",
  },
  dawn: {
    name: "Sanctuary at dawn",
    src: "/assets/Dawn-a859c0a080b03419.jpg",
    position: "center",
  },
  roundOne: {
    name: "Round One Coffee",
    src: "/assets/Anthony-20Test-20-e480aeecc98251cc.jpg",
    position: "center",
  },
};

type RhythmImageData = {
  name: string;
  src: string;
  position?: string;
};

type ScheduleItem = {
  time: string;
  activity: string;
  tag?: string;
  desc: string;
  why: string;
  image: RhythmImageData;
};

type ScheduleAdjustment = {
  day: string;
  rows: Array<{ time: string; label: string }>;
  note?: string;
};

const introParagraphs = [
  "At 6:15 the bell is rung by Arjan Pom, who has trained twelve world champion Muay Thai fighters. At 6:30 we run or walk down to the beach as the sun comes up. Use it to test yourself or to meditate, whichever the morning asks for. This is before the caffeine, before the phone, before you've let the cortisol hit. You move first.",
  "Then we come back for a light refuel and a coffee at Round One, sitting with the people you'll train with. This is the part people don't expect to matter. The Physical Standard starts at 8, run by Francis, and you eat properly once you've trained.",
  "By the time training's done the day opens up, and from here it's yours. Some people work, some reset, some do very little on purpose. The food is built for performance and not for greed, cooked to order, no seed oils, no MSG, just real fuel when your body asks for it. You spend time with the other guests and move through the day without the usual noise pulling at you.",
  "At 4 it's combat. Two hours of real work, conditioning and technique, led by Arjan Pom, Kru Den and Kru Wan. This is where you become more capable than you've been in years, and you feel it by the end of the week.",
  "The evening is yours. Unwind, recover, sit in the sauna or the ice, or get into deeper work if that's what you want. However you spend it, you'll get the best sleep you've had in a long time. Then the bell goes again, and you do it knowing exactly why.",
];

const scheduleItems: ScheduleItem[] = [
  {
    time: "06:15",
    activity: "Bell",
    tag: "Fixed",
    image: RHYTHM_IMAGES.bell,
    desc: "The day starts on time. No negotiation.",
    why:
      "The first decision is removed. You wake on the bell, not on a screen, and the day starts before the world gets access to you.",
  },
  {
    time: "06:30",
    activity: "Run",
    tag: "Fixed",
    image: RHYTHM_IMAGES.run,
    desc: "Sun on the eyes within minutes of waking.",
    why:
      "Light and movement set the rhythm for everything that follows. The pace can be yours; the point is that you move first.",
  },
  {
    time: "07:00",
    activity: "Muay Thai Technique",
    tag: "Fixed",
    image: RHYTHM_IMAGES.technique,
    desc: "Movement and technique. Coached.",
    why:
      "The morning Muay Thai block is technical before it is hard. Clean movement, coached reps and sharper mechanics come first.",
  },
  {
    time: "09:00",
    activity: "Physical Standard",
    tag: "Fixed",
    image: RHYTHM_IMAGES.standard,
    desc: "Strength + conditioning. Logged weekly.",
    why:
      "The Standard gives the week a measurable signal. You train it, log it and use the number to see whether the wider system is working.",
  },
  {
    time: "09:00",
    activity: "Recovery",
    image: RHYTHM_IMAGES.recovery,
    desc: "Sauna, ice, pool. Yours to use.",
    why:
      "Recovery is placed into the day instead of left to chance. Use the sauna, ice and pool before the work block and again when needed.",
  },
  {
    time: "10:00",
    activity: "Breakfast",
    image: RHYTHM_IMAGES.breakfast,
    desc: "Eaten together. Cooked to order.",
    why:
      "You eat properly once the morning work is done. Food is cooked to order and shared with the people you're training with.",
  },
  {
    time: "11:00",
    activity: "Deep Work",
    image: RHYTHM_IMAGES.deepWork,
    desc: "Protected until 16:00. Quiet by default.",
    why:
      "Work blocks sit between the training, not around it. Calls, deep work and recovery happen inside a room that stays quiet by default.",
  },
  {
    time: "16:00",
    activity: "Muay Thai Combat",
    tag: "Fixed",
    image: RHYTHM_IMAGES.combat,
    desc: "Striking, sparring, conditioning. Coached. 4–6pm.",
    why:
      "This is the harder Muay Thai block. Striking, sparring and conditioning are coached so the day finishes with real work, not drift.",
  },
  {
    time: "19:00",
    activity: "Dinner / Wind-Down",
    image: RHYTHM_IMAGES.evening,
    desc: "Three hours before sleep. Devices down.",
    why:
      "The evening protects the next morning. Dinner lands early, light drops and devices go down so sleep can do its job.",
  },
];

const scheduleAdjustments: ScheduleAdjustment[] = [
  {
    day: "Wednesday",
    rows: [
      { time: "06:15", label: "Bell" },
      { time: "06:30", label: "Stretch" },
    ],
    note: "No run, no morning Muay Thai.",
  },
  {
    day: "Saturday",
    rows: [
      { time: "07:15", label: "Bell" },
      { time: "08:00", label: "Muay Thai, to 09:30" },
    ],
  },
  {
    day: "Sunday",
    rows: [
      { time: "07:30", label: "Meditation, stretch & breathwork, to 09:00" },
    ],
  },
];

const arcItems = [
  {
    label: "Week One",
    title: "Programme",
    body:
      "The bell, the run, the Standard and the combat give the day a frame. You stop spending willpower deciding what happens next.",
  },
  {
    label: "Week Two",
    title: "Habit",
    body:
      "The same rhythm repeats until the body starts anticipating it. Sleep deepens. Energy flattens. The system begins running without negotiation.",
  },
  {
    label: "Week Four",
    title: "Identity",
    body:
      "The rhythm follows you home. The point is not just a better week in Thailand. It is a structure you can keep after you leave.",
  },
];

const faqItems = [
  {
    q: "\"Is the whole day scheduled?\"",
    a: "No. The training is fixed. Everything around it is yours. You eat when you're hungry, recover when you need it and work when your head is sharpest.",
  },
  {
    q: "\"What if I can't run hard?\"",
    a: "Then you walk, jog or choose the distance that fits the morning. The point is the first movement, the sunlight and the decision already being made before the phone gets access to you.",
  },
  {
    q: "\"Can I still work from there?\"",
    a: "Yes. The coworking floor is open, calls are bookable and the quiet is protected. The rhythm is built to make the best work window of the day usable.",
  },
  {
    q: "\"When do I eat?\"",
    a: "When your body is asking for it. The kitchen is on demand, cooked to order and built for performance rather than a rigid timetable.",
  },
  {
    q: "\"Why repeat the same frame every day?\"",
    a: "Because repetition removes the negotiation. By week two the rhythm starts running on its own. By week four it becomes portable.",
  },
  {
    q: "\"Why protect the evening?\"",
    a: "Because sleep is what makes the rest work. Low light, devices down and no extra structure let the system wind toward recovery instead of fighting it.",
  },
];

const takeaways = [
  {
    title: "Your ",
    accent: "rhythm.",
    body: "A daily frame you can reinstall at home without needing a retreat around you.",
  },
  {
    title: "Your ",
    accent: "standard.",
    body: "A measured signal for whether the wider system is actually working.",
  },
  {
    title: "Your ",
    accent: "energy.",
    body: "Morning light, movement, food, recovery and sleep stacked in the right order.",
  },
  {
    title: "Your ",
    accent: "space.",
    body: "Time to work, recover or do very little on purpose without the usual noise pulling at you.",
  },
];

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

function RhythmImage({
  image,
  fallbackText,
  className = "",
}: {
  image: RhythmImageData;
  fallbackText: string;
  className?: string;
}) {
  if (!image.src) {
    return (
      <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#e4ded2] ${className}`}>
        <div className="absolute left-[-10%] top-[-20%] h-[140%] w-[70%] rounded-full bg-[#E2462C] opacity-40 blur-[60px]" />
        <div className="relative z-10 px-12 text-center">
          <span className="mb-4 block text-black/40">◇</span>
          <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.4em] text-black/55">
            {fallbackText} — {image.name}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={image.src}
      alt={image.name}
      className={`h-full w-full object-cover ${className}`}
      style={{ objectPosition: image.position ?? "center" }}
      loading="lazy"
    />
  );
}

const RhythmManifesto = () => (
  <section className="relative w-full overflow-hidden bg-[#f4f1ea] px-8 py-32 text-black selection:bg-black/10 md:px-16 lg:px-24">
    <FontStyles />

    <div className="mx-auto max-w-[1400px]">
      <m.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={revealTransition}
        className="relative mb-32 aspect-[21/9] w-full overflow-hidden rounded-sm bg-[#e4ded2]"
      >
        <RhythmImage
          image={RHYTHM_IMAGES.dawn}
          fallbackText="THE ROAD, THE BEACH, THE FIRST LIGHT"
        />
      </m.div>

      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={revealTransition}
        className="mx-auto max-w-[800px] text-[17px] leading-[1.7] text-black/78 md:text-[18px]"
      >
        <p className="mb-12 font-mono text-[11px] uppercase tracking-[0.3em] text-black">
          One day
        </p>

        <div className="mb-10">
          <span className="f-editorial float-left mr-4 text-[75px] leading-[0.7] text-black md:mr-6 md:text-[90px]">
            A
          </span>
          <p>{introParagraphs[0].slice(1)}</p>
        </div>

        {introParagraphs.slice(1).map((paragraph) => (
          <p key={paragraph} className="mb-10 clear-both">
            {paragraph}
          </p>
        ))}
      </m.div>
    </div>
  </section>
);

const RhythmFrame = () => (
  <section className="relative w-full overflow-hidden rounded-t-[32px] bg-[#f4f1ea] px-8 py-32 selection:bg-black/10 md:px-16 lg:px-24">
    <FontStyles />

    <div className="mx-auto max-w-[1400px] text-center">
      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={revealTransition}
      >
        <p className="mb-12 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#8E8A84] md:text-[13px]">
          The schedule
        </p>

        <h2 className="f-editorial mx-auto mb-12 max-w-[1200px] text-[42px] leading-[1.05] tracking-[-0.04em] text-[#1a1a1a] md:text-[68px]">
          The structure is fixed. <br className="hidden md:block" />
          <span className="f-editorial-italic text-[#E2462C]">
            The space around it stays yours.
          </span>
        </h2>

        <div className="mx-auto max-w-[820px] text-[17px] font-light leading-[1.6] text-[#333333] md:text-[19px]">
          <p>
            Monday to Friday has a clear spine: bell, run, morning Muay Thai,
            the 9am Physical Standard, recovery, breakfast, deep work, combat
            and an evening wind-down. Work blocks sit between the training, not
            around it.
          </p>
        </div>

        <div className="mx-auto mt-20 w-full max-w-[100px] border-b border-black/10" />
      </m.div>
    </div>
  </section>
);

const RhythmSchedule = () => (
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
          Monday to Friday
        </p>

        <h2 className="f-editorial text-[42px] leading-[1.05] tracking-[-0.04em] text-[#1a1a1a] md:text-[68px]">
          The few things that matter most. {" "}
          <span className="f-editorial-italic">
            Repeated until they install.
          </span>
        </h2>
      </m.div>

      <div className="border-t border-black/50">
        {scheduleItems.map((item, idx) => (
          <m.div
            key={`${item.time}-${item.activity}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...revealTransition, delay: idx * 0.05 }}
            className="grid grid-cols-1 items-start gap-8 border-b border-black/15 py-10 md:grid-cols-[125px_minmax(220px,0.85fr)_minmax(210px,0.75fr)_minmax(340px,1.35fr)] lg:grid-cols-[140px_minmax(240px,0.9fr)_minmax(240px,0.75fr)_minmax(420px,1.35fr)]"
          >
            <div className="font-mono text-[13px] font-bold uppercase tracking-tighter text-[#1a1a1a]">
              {item.time}
            </div>

            <div>
              <h3 className="f-editorial mb-2 text-[24px] text-[#1a1a1a]">
                {item.activity}{" "}
                {item.tag && (
                  <span className="align-middle font-mono text-[10px] uppercase tracking-[0.18em] text-[#E2462C]">
                    {item.tag}
                  </span>
                )}
              </h3>
              <p className="text-[14px] font-light italic text-[#1a1a1a]">
                {item.desc}
              </p>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[#d8d0c6] shadow-sm shadow-black/5">
              <RhythmImage
                image={item.image}
                fallbackText={`${item.activity} visual`}
              />
            </div>

            <div className="border-black/15 md:border-l md:pl-12">
              <span className="mb-3 block font-mono text-[9px] uppercase tracking-[0.3em] text-[#8b4331]">
                Why
              </span>
              <p className="text-[15px] font-light leading-relaxed text-[#1a1a1a]">
                {item.why}
              </p>
            </div>
          </m.div>
        ))}
      </div>

      <div className="mt-20 grid gap-10 border-t border-black/20 pt-12 md:grid-cols-3">
        {scheduleAdjustments.map((block, idx) => (
          <m.div
            key={block.day}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...revealTransition, delay: idx * 0.08 }}
          >
            <h3 className="mb-5 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-[#E2462C]">
              {block.day}
            </h3>
            <div className="space-y-3">
              {block.rows.map((row) => (
                <div
                  key={`${block.day}-${row.time}`}
                  className="grid grid-cols-[74px_minmax(0,1fr)] gap-4 text-[15px] leading-relaxed text-[#1a1a1a]"
                >
                  <p className="font-mono font-bold">{row.time}</p>
                  <p>{row.label}</p>
                </div>
              ))}
            </div>
            {block.note && (
              <p className="mt-4 text-[13px] font-light leading-relaxed text-black/55">
                {block.note}
              </p>
            )}
          </m.div>
        ))}
      </div>

      <p className="mt-16 max-w-[560px] text-[13px] font-light leading-relaxed text-black/52">
        Work blocks sit between the training, not around it — the day decides.
        You just operate inside it.
      </p>
    </div>
  </section>
);

const RhythmRepetition = () => (
  <section className="relative w-full overflow-hidden bg-[#f4f1ea] px-8 py-32 selection:bg-black/10 md:px-16 lg:px-24">
    <FontStyles />

    <div className="mx-auto max-w-[1400px]">
      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={revealTransition}
        className="mx-auto max-w-[740px] text-[18px] leading-[1.65] text-[#1a1a1a] md:text-[20px]"
      >
        <p className="mb-16 font-mono text-[11px] uppercase tracking-[0.3em] text-[#1a1a1a]">
          Why repetition rewires
        </p>

        <div className="relative mb-5">
          <span className="f-editorial float-left mr-4 mt-2 text-[95px] leading-[0.65] text-[#1a1a1a] md:mr-6 md:text-[115px]">
            I
          </span>

          <p className="f-editorial mb-12 text-[24px] leading-[1.1] tracking-tight text-[#1a1a1a] md:text-[28px]">
            dentity is the byproduct <br className="md:hidden" />
            <span className="f-editorial-italic text-[#E2462C]">
              of repeated structure.
            </span>
          </p>
        </div>

        <div className="clear-both space-y-10 font-light text-[#1a1a1a]">
          <p>
            A week of this is a programme. Two weeks is a habit. Four weeks is
            identity. The reason most fitness experiences don't hold is that
            they don't last long enough for the rhythm to install, and they
            don't give you a system you can take home.
          </p>

          <p>
            Thybrid does both. The training rhythm is the same for everyone in
            the room, and it repeats every day. The bell, the run, the Standard,
            the combat, in the same place at the same time, until your body
            stops needing to be told. By week two it's running on its own. By
            week four the rhythm follows you home.
          </p>
        </div>

        <div className="mt-20 w-24 border-b border-black/10" />
      </m.div>
    </div>
  </section>
);

const RhythmArc = () => (
  <section className="relative w-full overflow-hidden bg-[#f4f1ea] px-8 pb-15 selection:bg-black/10 md:px-16 lg:px-24">
    <FontStyles />

    <div className="mx-auto max-w-[1400px]">
      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={revealTransition}
        className="mb-32"
      >
        <p className="mb-12 text-[11px] font-bold uppercase tracking-[0.3em] text-[#1a1a1a]">
          The arc
        </p>
        <h2 className="f-editorial text-[48px] leading-[1.0] tracking-[-0.04em] text-[#1a1a1a] md:text-[72px]">
          A programme becomes a habit. {" "}
          <span className="f-editorial-italic">A habit becomes identity.</span>
        </h2>
      </m.div>

      <div className="grid grid-cols-1 items-start gap-16 md:grid-cols-3 md:gap-12 lg:gap-24">
        {arcItems.map((item, idx) => (
          <m.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...revealTransition, delay: 0.1 + idx * 0.1 }}
          >
            <div className="mb-8 border-t border-black/20 pt-8">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#1a1a1a]">
                {item.label}
              </p>
            </div>
            <h3 className="f-editorial mb-4 text-[28px] leading-[1.1] tracking-[-0.03em] text-[#1a1a1a]">
              {item.title}
            </h3>
            <p className="f-editorial text-[20px] font-light leading-[1.4] text-[#333333] md:text-[22px]">
              {item.body}
            </p>
          </m.div>
        ))}
      </div>
    </div>
  </section>
);

const RhythmRoundOne = () => (
  <section className="relative w-full overflow-hidden bg-[#f4f1ea] px-8 py-32 selection:bg-black/10 md:px-16 lg:px-24">
    <FontStyles />

    <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-32">
      <m.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={revealTransition}
        className="relative aspect-square overflow-hidden rounded-sm bg-[#d8d0c6]"
      >
        <RhythmImage
          image={RHYTHM_IMAGES.roundOne}
          fallbackText="ROUND ONE, COFFEE, THE PEOPLE YOU TRAIN WITH"
        />
      </m.div>

      <m.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={revealTransition}
        className="flex flex-col"
      >
        <p className="mb-12 font-mono text-[11px] font-bold uppercase tracking-[0.3em] text-[#8b4331]">
          Round One
        </p>

        <h2 className="f-editorial mb-12 text-[32px] leading-[1.15] tracking-[-0.03em] text-[#1a1a1a] md:text-[42px]">
          "This is the part people don't expect to matter. The coffee, the
          table, the people you'll train with — {" "}
          <span className="f-editorial-italic">the day opens from there.</span>"
        </h2>

        <div className="mb-10 h-[1px] w-full bg-black/10" />

        <div className="space-y-2">
          <h3 className="f-editorial text-[24px] font-bold text-[#1a1a1a]">
            The space between the fixed blocks
          </h3>
          <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-[#1a1a1a]">
            Light refuel · coffee · conversation · quiet work
          </p>
          <p className="font-mono text-[12px] leading-relaxed text-[#333333]">
            — Built for the moments that make the training stick.
          </p>
        </div>
      </m.div>
    </div>
  </section>
);

const RhythmQuestions = () => (
  <section className="relative w-full overflow-hidden bg-[#ece6d8] px-8 py-32 selection:bg-black/10 md:px-16 lg:px-24">
    <FontStyles />

    <div className="mx-auto max-w-[1400px]">
      <m.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={revealTransition}
        className="mb-24"
      >
        <p className="mb-12 text-[11px] font-bold uppercase tracking-[0.3em] text-[#1a1a1a]">
          What it actually looks like
        </p>
        <h2 className="f-editorial max-w-[1000px] text-[42px] leading-[1.1] tracking-[-0.04em] text-[#1a1a1a] md:text-[68px]">
          Fixed where it matters, {" "}
          <span className="f-editorial-italic">open where you need it.</span>
        </h2>
      </m.div>

      <div className="grid grid-cols-1 gap-x-16 gap-y-16 md:grid-cols-2 lg:gap-x-32">
        {faqItems.map((item, idx) => (
          <m.div
            key={item.q}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...revealTransition, delay: idx * 0.05 }}
            className="flex flex-col gap-6 border-t border-black/10 pt-10"
          >
            <h3 className="f-editorial-italic text-[22px] font-bold leading-tight tracking-tight text-[#1a1a1a] md:text-[26px]">
              {item.q}
            </h3>
            <p className="text-[16px] font-normal leading-[1.6] text-[#1a1a1a]">
              {item.a}
            </p>
          </m.div>
        ))}
      </div>
    </div>
  </section>
);

const RhythmTakeaways = () => (
  <section className="relative w-full overflow-hidden bg-[#f4f1ea] px-8 py-32 selection:bg-black/10 md:px-16 lg:px-24">
    <FontStyles />

    <div className="mx-auto max-w-[1400px]">
      <m.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={revealTransition}
        className="mb-24"
      >
        <p className="mb-12 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#1a1a1a]">
          What you leave with
        </p>
      </m.div>

      <div className="grid grid-cols-1 gap-x-16 gap-y-20 md:grid-cols-2 lg:gap-x-32">
        {takeaways.map((item, idx) => (
          <m.div
            key={item.accent}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...revealTransition, delay: idx * 0.1 }}
            className="border-t border-black/10 pt-10"
          >
            <h3 className="f-editorial mb-6 text-[32px] font-[600] leading-tight tracking-tight text-[#1a1a1a] md:text-[42px]">
              {item.title}
              <span className="f-editorial-italic">{item.accent}</span>
            </h3>
            <p className="text-[17px] font-light leading-relaxed text-[#333333] md:text-[19px]">
              {item.body}
            </p>
          </m.div>
        ))}
      </div>
    </div>
  </section>
);

const RhythmApply = () => (
  <section className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-[#11100c] px-8 py-48 text-center selection:bg-white/10">
    <FontStyles />

    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(226,70,44,0.04)_0%,_transparent_70%)]" />

    <m.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={revealTransition}
      className="relative z-10"
    >
      <h2 className="f-editorial mb-16 max-w-[1000px] text-[42px] leading-[1.1] tracking-tight text-[#F3F0E8] md:text-[60px]">
        <span className="f-editorial-italic">The rhythm is the product. </span>
        Everything else <br className="hidden md:block" /> is delivery.
      </h2>

      <a
        href="/apply"
        className="group mx-auto mb-12 flex w-fit items-center gap-3 rounded-full bg-[#F3F0E8] px-12 py-5 text-[#0a0a0a] shadow-xl shadow-black/40 transition-all duration-500 hover:bg-white"
      >
        <span className="text-[15px] font-bold uppercase tracking-widest">
          Apply
        </span>
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </a>

      <p className="font-mono text-[10px] tracking-[0.3em] text-[#666666] md:text-[11px]">
        One week minimum. By application.
      </p>
    </m.div>
  </section>
);

const DesktopRhythm = () => {
  return (
    <main className="bg-[#f4f1ea] font-['Geist'] text-black">
      <Helmet htmlAttributes={{ lang: "en" }}>
        <title>THE DAILY RHYTHM | Thybrid Training Centre</title>
        <meta
          name="description"
          content="The fixed daily training rhythm at Thybrid: the bell, the run, the Physical Standard, combat, recovery, work and protected sleep."
        />
        <link rel="icon" href={images.title} />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
      </Helmet>

      <FontStyles />
      <Navbar />

      <m.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-[#f4f1ea] px-8 py-20 text-black selection:bg-black/10 md:px-16 lg:px-24"
      >
        <div className="relative z-10 w-full max-w-[1400px]">
          <m.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...sharpTransition, delay: 0.2 }}
          >
            <p className="mb-8 text-[12px] font-normal uppercase tracking-[0.3em] text-black/48 md:text-[13px]">
              THE DAILY RHYTHM
            </p>
          </m.div>

          <m.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...sharpTransition, delay: 0.4 }}
            className="f-editorial mb-10 max-w-[1100px] text-[48px] leading-[1.0] tracking-[-0.04em] text-[#17130f] md:text-[76px]"
          >
            The bell goes first. <br />
            You move before the world <br />
            <span className="f-editorial-italic" style={{ color: "#E2462C" }}>
              gets access to you.
            </span>
          </m.h1>

          <m.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...sharpTransition, delay: 0.5 }}
            className="mb-16 max-w-[650px] text-[18px] font-light leading-relaxed text-black/72"
          >
            The training is fixed. Everything around it is yours. The bell, the
            run, the Standard and the combat hold the frame so the rest of the
            day can finally open.
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...sharpTransition, delay: 0.6 }}
            className="flex flex-col items-start gap-6"
          >
            <a
              href="/apply"
              className="group inline-flex items-center gap-3 rounded-full bg-[#17130f] px-10 py-4 text-[16px] font-bold tracking-wide text-[#f4f1ea] transition-all duration-300 hover:bg-black"
            >
              Apply
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-black/48 md:text-[12px]">
              By application. Reviewed personally within 24 hours.
            </p>
          </m.div>
        </div>
      </m.section>

      <div className="bg-[#f4f1ea] text-black">
        <RhythmManifesto />
        <RhythmFrame />
        <RhythmSchedule />
        <RhythmRepetition />
        <RhythmArc />
        <RhythmRoundOne />
        <RhythmQuestions />
        <RhythmTakeaways />
        <RhythmApply />
      </div>

      <Footer />
    </main>
  );
};

export default DesktopRhythm;
