"use client";

import React, { useEffect } from "react";
import Footer from "@/app/rewire/components/Footer";
import Navbar from "@/app/rewire/components/NavbarMobile";
import { images } from "@/app/images";

type ScheduleRow = {
  time: string;
  title: string;
  tag?: string;
  detail: string;
  why: string;
  image: RhythmImageData;
};

type ScheduleAdjustment = {
  day: string;
  rows: Array<{ time: string; label: string }>;
  note?: string;
};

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
    name: "Dawn.jpg",
    src: "/assets/Dawn-a859c0a080b03419.jpg",
    position: "center",
  },
  roundOne: {
    name: "Round One",
    src: "/assets/Anthony-20Test-20-e480aeecc98251cc.jpg",
    position: "center",
  },
} as const;

type RhythmImageData = {
  name: string;
  src: string;
  position?: string;
};

const introParagraphs = [
  "At 6:15 the bell is rung by Arjan Pom, who has trained twelve world champion Muay Thai fighters. At 6:30 we run or walk down to the beach as the sun comes up. Use it to test yourself or to meditate, whichever the morning asks for. This is before the caffeine, before the phone, before you've let the cortisol hit. You move first.",
  "Then we come back for a light refuel and a coffee at Round One, sitting with the people you'll train with. This is the part people don't expect to matter. The Physical Standard starts at 8, run by Francis, and you eat properly once you've trained.",
  "By the time training's done the day opens up, and from here it's yours. Some people work, some reset, some do very little on purpose. The food is built for performance and not for greed, cooked to order, no seed oils, no MSG, just real fuel when your body asks for it.",
  "At 4 it's combat. Two hours of real work, conditioning and technique, led by Arjan Pom, Kru Den and Kru Wan. This is where you become more capable than you've been in years, and you feel it by the end of the week.",
  "The evening is yours. Unwind, recover, sit in the sauna or the ice, or get into deeper work if that's what you want. However you spend it, you'll get the best sleep you've had in a long time. Then the bell goes again, and you do it knowing exactly why.",
];

const scheduleRows: ScheduleRow[] = [
  {
    time: "06:15",
    title: "Bell",
    tag: "Fixed",
    image: RHYTHM_IMAGES.bell,
    detail: "The day starts on time. No negotiation.",
    why:
      "The first decision is removed. You wake on the bell, not on a screen, and the day starts before the world gets access to you.",
  },
  {
    time: "06:30",
    title: "Run",
    tag: "Fixed",
    image: RHYTHM_IMAGES.run,
    detail: "Sun on the eyes within minutes of waking.",
    why:
      "Light and movement set the rhythm for everything that follows. The pace can be yours; the point is that you move first.",
  },
  {
    time: "07:00",
    title: "Muay Thai Technique",
    tag: "Fixed",
    image: RHYTHM_IMAGES.technique,
    detail: "Movement and technique. Coached.",
    why:
      "The morning Muay Thai block is technical before it is hard. Clean movement, coached reps and sharper mechanics come first.",
  },
  {
    time: "09:00",
    title: "Physical Standard",
    tag: "Fixed",
    image: RHYTHM_IMAGES.standard,
    detail: "Strength + conditioning. Logged weekly.",
    why:
      "The Standard gives the week a measurable signal. You train it, log it and use the number to see whether the wider system is working.",
  },
  {
    time: "09:00",
    title: "Recovery",
    image: RHYTHM_IMAGES.recovery,
    detail: "Sauna, ice, pool. Yours to use.",
    why:
      "Recovery is placed into the day instead of left to chance. Use the sauna, ice and pool before the work block and again when needed.",
  },
  {
    time: "10:00",
    title: "Breakfast",
    image: RHYTHM_IMAGES.breakfast,
    detail: "Eaten together. Cooked to order.",
    why:
      "You eat properly once the morning work is done. Food is cooked to order and shared with the people you're training with.",
  },
  {
    time: "11:00",
    title: "Deep Work",
    image: RHYTHM_IMAGES.deepWork,
    detail: "Protected until 16:00. Quiet by default.",
    why:
      "Work blocks sit between the training, not around it. Calls, deep work and recovery happen inside a room that stays quiet by default.",
  },
  {
    time: "16:00",
    title: "Muay Thai Combat",
    tag: "Fixed",
    image: RHYTHM_IMAGES.combat,
    detail: "Striking, sparring, conditioning. Coached. 4–6pm.",
    why:
      "This is the harder Muay Thai block. Striking, sparring and conditioning are coached so the day finishes with real work, not drift.",
  },
  {
    time: "19:00",
    title: "Dinner / Wind-Down",
    image: RHYTHM_IMAGES.evening,
    detail: "Three hours before sleep. Devices down.",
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

const arcCards = [
  {
    label: "Week one",
    title: "Programme",
    body:
      "The bell, the run, the Standard and the combat give the day a frame. You stop spending willpower deciding what happens next.",
  },
  {
    label: "Week two",
    title: "Habit",
    body:
      "The same rhythm repeats until the body starts anticipating it. Sleep deepens. Energy flattens. The system begins running without negotiation.",
  },
  {
    label: "Week four",
    title: "Identity",
    body:
      "The rhythm follows you home. The point is not just a better week in Thailand. It is a structure you can keep after you leave.",
  },
];

const questions = [
  {
    q: "Is the whole day scheduled?",
    a: "No. The training is fixed. Everything around it is yours. You eat when you're hungry, recover when you need it and work when your head is sharpest.",
  },
  {
    q: "Can I still work from there?",
    a: "Yes. The coworking floor is open, calls are bookable and the quiet is protected. The rhythm is built to make the best work window of the day usable.",
  },
  {
    q: "Why repeat the same frame every day?",
    a: "Because repetition removes the negotiation. By week two the rhythm starts running on its own. By week four it becomes portable.",
  },
  {
    q: "Why protect the evening?",
    a: "Because sleep is what makes the rest work. Low light, devices down and no extra structure let the system wind toward recovery instead of fighting it.",
  },
];

const leaveWith = [
  {
    title: "Your rhythm.",
    body: "A daily frame you can reinstall at home without needing a retreat around you.",
  },
  {
    title: "Your standard.",
    body: "A measured signal for whether the wider system is actually working.",
  },
  {
    title: "Your energy.",
    body: "Morning light, movement, food, recovery and sleep stacked in the right order.",
  },
  {
    title: "Your space.",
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

function VisualImage({
  image,
  caption,
  heightClass = "h-[240px]",
  objectPosition = "center",
  eager = false,
}: {
  image: RhythmImageData;
  caption: string;
  heightClass?: string;
  objectPosition?: string;
  eager?: boolean;
}) {
  if (!image.src) {
    return (
      <div className={`relative w-full overflow-hidden bg-black ${heightClass}`}>
        <div className="absolute -left-[34%] top-0 h-full w-[82%] rounded-r-[999px] bg-[#9e573f]" />
        <p className="absolute bottom-10 left-1/2 w-full -translate-x-1/2 px-6 text-center text-[7px] uppercase tracking-[0.4em] text-[#f3ede3]/70">
          {caption} — {image.name}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative w-full overflow-hidden bg-[#d8d0c6] ${heightClass}`}>
      <img
        src={image.src}
        alt={image.name}
        className="h-full w-full object-cover"
        style={{ objectPosition }}
        loading={eager ? "eager" : "lazy"}
      />
    </div>
  );
}

export default function MobileRhythm() {
  useEffect(() => {
    document.title = "The Daily Rhythm | Thybrid";
    document.documentElement.lang = "en";

    const upsertMeta = (name: string, content: string) => {
      let tag = document.head.querySelector(
        `meta[name="${name}"]`,
      ) as HTMLMetaElement | null;

      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", name);
        document.head.appendChild(tag);
      }

      tag.setAttribute("content", content);
    };

    upsertMeta(
      "description",
      "The fixed daily training rhythm at Thybrid: the bell, the run, Muay Thai, the 9am Physical Standard, recovery, work and protected sleep.",
    );
    upsertMeta("viewport", "width=device-width, initial-scale=1, viewport-fit=cover");
  }, []);

  return (
    <main className="min-h-screen bg-[#f4f1ea] font-['Geist'] text-[#1a1612]">
      <FontStyles />
      <Navbar />

      <div className="pt-[72px]">
        <section className="px-4 pb-18 pt-16">
          <p className="mb-8 text-[9px] uppercase tracking-[0.42em] text-black/45">
            The Daily Rhythm
          </p>

          <h1 className="f-editorial text-[53px] leading-[0.96] tracking-[-0.06em] text-[#17130f]">
            The bell goes first. You move before {" "}
            <span className="f-editorial-italic text-[#E2462C]">
              the world gets access to you.
            </span>
          </h1>

          <p className="mt-8 max-w-[340px] text-[14px] leading-[1.75] text-black/65">
            The training is fixed. Everything around it is yours. The bell, the
            run, the Standard and the combat hold the frame so the rest of the
            day can finally open.
          </p>

          <a
            href="/apply"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#17130f] px-6 py-3 text-[12px] font-medium text-[#f4f1ea]"
          >
            Apply <span aria-hidden="true">→</span>
          </a>
        </section>

        <VisualImage
          image={RHYTHM_IMAGES.dawn}
          caption="THE ROAD, THE BEACH, THE FIRST LIGHT"
          heightClass="h-[260px]"
          objectPosition="center"
          eager
        />

        <section className="border-b border-black/10 px-4 py-16">
          <p className="mb-10 font-mono text-[9px] uppercase tracking-[0.34em] text-black/55">
            One day
          </p>

          <div className="space-y-7 text-[15px] leading-[1.8] text-black/75">
            {introParagraphs.map((paragraph, index) => (
              <p key={paragraph}>
                {index === 0 && (
                  <span className="f-editorial float-left mr-3 text-[76px] leading-[0.72] text-[#1a1612]">
                    A
                  </span>
                )}
                {index === 0 ? paragraph.slice(1) : paragraph}
              </p>
            ))}
          </div>
        </section>

        <section className="border-b border-black/10 px-4 py-16 text-center">
          <p className="mb-8 text-[9px] uppercase tracking-[0.38em] text-black/55">
            The Schedule
          </p>

          <h2 className="f-editorial mx-auto max-w-[380px] text-[36px] leading-[1.04] tracking-[-0.05em] text-[#1a1612]">
            The structure is fixed. {" "}
            <span className="f-editorial-italic text-[#E2462C]">
              The space around it stays yours.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-[350px] text-[13px] leading-[1.75] text-black/65">
            Monday to Friday has a clear spine: bell, run, morning Muay Thai,
            the 9am Physical Standard, recovery, breakfast, deep work, combat
            and an evening wind-down.
          </p>
        </section>

        <section className="border-b border-black/10 px-4 py-16">
          <p className="mb-8 text-center text-[9px] uppercase tracking-[0.38em] text-black/55">
            Monday to Friday
          </p>

          <h2 className="f-editorial mx-auto max-w-[380px] text-center text-[36px] leading-[1.04] tracking-[-0.05em] text-[#1a1612]">
            The few things that matter most. {" "}
            <span className="f-editorial-italic">Repeated until they install.</span>
          </h2>

          <div className="mt-12 border-t border-black/35">
            {scheduleRows.map((row) => (
              <div
                key={`${row.time}-${row.title}`}
                className="grid grid-cols-[60px_minmax(0,0.95fr)_minmax(0,1.15fr)] gap-4 border-b border-black/10 py-5"
              >
                <div className="pt-1 text-[8px] font-medium uppercase tracking-[0.22em] text-black/65">
                  {row.time}
                </div>

                <div>
                  <h3 className="f-editorial text-[21px] leading-[1.05] tracking-[-0.03em] text-[#1a1612]">
                    {row.title}
                  </h3>
                  {row.tag && (
                    <p className="mt-1 font-mono text-[7px] uppercase tracking-[0.22em] text-[#E2462C]">
                      {row.tag}
                    </p>
                  )}

                  <p className="mt-2 text-[10px] italic leading-[1.65] text-black/55">
                    {row.detail}
                  </p>
                </div>

                <div className="col-span-3 h-[250px] overflow-hidden rounded-sm bg-[#d8d0c6]">
                  <img
                    src={row.image.src}
                    alt={row.image.name}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: row.image.position ?? "center" }}
                    loading="lazy"
                  />
                </div>

                <div className="col-span-3">
                  <p className="text-[7px] uppercase tracking-[0.35em] text-[#9e573f]">
                    Why
                  </p>

                  <p className="mt-2 text-[11px] leading-[1.72] text-black/72">
                    {row.why}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 space-y-8 border-t border-black/15 pt-10">
            {scheduleAdjustments.map((block) => (
              <div key={block.day} className="border-b border-black/10 pb-7 last:border-b-0">
                <h3 className="mb-4 text-[9px] font-semibold uppercase tracking-[0.34em] text-[#E2462C]">
                  {block.day}
                </h3>
                <div className="space-y-2.5">
                  {block.rows.map((row) => (
                    <div
                      key={`${block.day}-${row.time}`}
                      className="grid grid-cols-[60px_minmax(0,1fr)] gap-4 text-[12px] leading-relaxed text-black/72"
                    >
                      <p className="font-mono font-bold text-black/70">
                        {row.time}
                      </p>
                      <p>{row.label}</p>
                    </div>
                  ))}
                </div>
                {block.note && (
                  <p className="mt-3 text-[11px] leading-relaxed text-black/45">
                    {block.note}
                  </p>
                )}
              </div>
            ))}
          </div>

          <p className="mt-10 text-[11px] leading-relaxed text-black/45">
            Work blocks sit between the training, not around it — the day decides.
            You just operate inside it.
          </p>
        </section>

        <section className="border-b border-black/10 px-4 py-16">
          <p className="mb-8 text-[9px] uppercase tracking-[0.38em] text-black/55">
            Why Repetition Rewires
          </p>

          <div className="max-w-[390px]">
            <p className="f-editorial text-[33px] leading-[1.2] tracking-[-0.04em] text-[#1a1612]">
              <span className="mr-2 inline-block align-top text-[76px] leading-[0.78]">
                I
              </span>
              dentity is the byproduct of {" "}
              <span className="f-editorial-italic text-[#E2462C]">
                repeated structure.
              </span>
            </p>
          </div>

          <div className="mt-8 space-y-7 text-[15px] leading-[1.8] text-black/74">
            <p>
              A week of this is a programme. Two weeks is a habit. Four weeks is
              identity. The reason most fitness experiences don't hold is that
              they don't last long enough for the rhythm to install, and they
              don't give you a system you can take home.
            </p>
            <p>
              Thybrid does both. The training rhythm is the same for everyone in
              the room, and it repeats every day. By week two it's running on
              its own. By week four the rhythm follows you home.
            </p>
          </div>
        </section>

        <section className="border-b border-black/10 px-4 py-16">
          <p className="mb-8 text-[9px] uppercase tracking-[0.38em] text-black/55">
            The Arc
          </p>

          <h2 className="f-editorial mb-12 text-[42px] leading-[1.02] tracking-[-0.055em] text-[#1a1612]">
            A programme becomes a habit. {" "}
            <span className="f-editorial-italic">A habit becomes identity.</span>
          </h2>

          <div className="space-y-10">
            {arcCards.map((card) => (
              <div key={card.label} className="border-t border-black/10 pt-5">
                <p className="mb-3 font-mono text-[8px] uppercase tracking-[0.32em] text-black/45">
                  {card.label}
                </p>
                <h3 className="f-editorial text-[30px] leading-[1.05] tracking-[-0.04em] text-[#1a1612]">
                  {card.title}
                </h3>
                <p className="mt-4 text-[13px] leading-[1.75] text-black/70">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <VisualImage
          image={RHYTHM_IMAGES.roundOne}
          caption="ROUND ONE, COFFEE, THE PEOPLE YOU TRAIN WITH"
          heightClass="h-[600px]"
          objectPosition="center"
        />

        <section className="border-b border-black/10 px-4 py-16">
          <p className="mb-8 text-[9px] uppercase tracking-[0.38em] text-black/55">
            Round One
          </p>

          <h2 className="f-editorial text-[34px] leading-[1.08] tracking-[-0.04em] text-[#1a1612]">
            The coffee, the table, the people you'll train with — {" "}
            <span className="f-editorial-italic">the day opens from there.</span>
          </h2>

          <p className="mt-7 text-[14px] leading-[1.8] text-black/72">
            Round One sits in the gap between the fixed blocks. Light refuel,
            coffee, conversation, quiet work. It is often where the rhythm starts
            to feel social instead of forced.
          </p>
        </section>

        <section className="border-b border-black/10 bg-[#ece6d8] px-4 py-16">
          <p className="mb-8 text-[9px] uppercase tracking-[0.38em] text-black/55">
            What it actually looks like
          </p>

          <h2 className="f-editorial text-[40px] leading-[1.05] tracking-[-0.055em] text-[#1a1612]">
            Fixed where it matters, {" "}
            <span className="f-editorial-italic">open where you need it.</span>
          </h2>

          <div className="mt-12 space-y-8">
            {questions.map((item) => (
              <div key={item.q} className="border-t border-black/10 pt-6">
                <h3 className="f-editorial-italic text-[24px] leading-[1.1] tracking-[-0.03em] text-[#1a1612]">
                  "{item.q}"
                </h3>
                <p className="mt-4 text-[13px] leading-[1.75] text-black/72">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-b border-black/10 px-4 py-16">
          <p className="mb-10 text-[9px] uppercase tracking-[0.38em] text-black/55">
            What you leave with
          </p>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10">
            {leaveWith.map((item) => (
              <div key={item.title} className="border-t border-black/10 pt-5">
                <h3 className="f-editorial text-[32px] leading-[1.08] tracking-[-0.04em] text-[#1a1612]">
                  {item.title.split(" ")[0]}{" "}
                  <span className="f-editorial-italic">
                    {item.title.replace(`${item.title.split(" ")[0]} `, "")}
                  </span>
                </h3>

                <p className="mt-3 text-[12px] leading-[1.8] text-black/75">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#17130f] px-4 py-16 text-center text-[#f3ede3]">
          <h2 className="f-editorial mx-auto max-w-[360px] text-[42px] leading-[1.08] tracking-[-0.05em]">
            The rhythm is the product. Everything else is delivery.
          </h2>

          <a
            href="/apply"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#f3ede3] px-6 py-3 text-[12px] font-medium text-[#17130f]"
          >
            Apply <span aria-hidden="true">→</span>
          </a>

          <p className="mt-6 text-[8px] uppercase tracking-[0.34em] text-white/55">
            One week minimum. By application.
          </p>
        </section>
      </div>

      <Footer />
    </main>
  );
}
