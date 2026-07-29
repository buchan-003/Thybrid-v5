"use client";

import React, { useEffect } from "react";
import Footer from "@/app/rewire/components/Footer";
import Navbar from "@/app/rewire/components/Navbar";

/**
 * Put all sanctuary image links here.
 * Keep the `name` as the file/reference name, then paste the final image link in `src`.
 */
const SANCTUARY_IMAGES = {
  sanctuaryHero: {
    name: "The Sanctuary.jpg",
    src: "/assets/The-20Sanctuary-c709e643f111fbfd.jpg",
  },
  trainingFloor: {
    name: "Training Floor.jpg",
    src: "/assets/Training-20Floor-20-b57cac4b4dd64920.jpg",
  },
  combatBoxing: {
    name: "Combat and boxing.jpg",
    src: "/assets/Combat-20and-20boxing-20-ef9b82d00e6e7bc6.jpg",
  },
  strengthFunctional: {
    name: "Strength & Functional.jpg",
    src: "/assets/Strength-20-20Functional-20-acb2dc1c119f03cb.jpg",
  },
  pool20m: {
    name: "20m Pool.jpg",
    src: "/assets/20m-20Pool-20-8919aa2ec8d6dbe9.jpg",
  },
  sauna: {
    name: "Sauna.jpg",
    src: "/assets/Sauna-20-344232fab1c1eb3a.jpg",
  },
  iceBath: {
    name: "Ice Bath.jpg",
    src: "/assets/Ice-20Bath-20-111665396b33b65d.jpg",
  },
  roundOne: {
    name: "Round One.jpg",
    src: "/assets/Round-20One-20-61c7f6b045e89cef.jpg",
  },
  coworking: {
    name: "Co-working.jpg",
    src: "/assets/Co-working-20-822a911820adc5ef.jpg",
  },
  rooms: {
    name: "The Room.JPG",
    src: "/assets/The-20Room-20-6e6e1867db92f59b.jpg",
  },
  kitchen: {
    name: "The Kitchen.jpg",
    src: "/assets/The-20Kitchen-20-491731b94ab08285.jpg",
  },
  location: {
    name: "Location.jpg",
    src: "/assets/Location-20-fba1b2d963ccd65d.jpg",
  },
  francis: {
    name: "Francis.jpg",
    src: "/assets/Francis-65e4714830ea3279.jpg",
  },
  comingSoon: {
    name: "Coming Soon",
    src: "",
  },
  ayman: {
    name: "Ayman Reurn.jpg",
    src: "/assets/Ayman-20Reurn-20-a14df2a0da64d667.jpg",
  },
  nutch: {
    name: "Nutch.jpg",
    src: "/assets/WhatsApp-20Image-202026-05-26-20at-2012-26-39-dd02a3e5c4aa979f.jpg",
  },
  menu: {
    name: "Onsite.jpg",
    src: "/assets/Onsite-20Menu-20-4a68c552411d78b1.jpg",
  },
} as const;

const facilities = [
  {
    id: "I.",
    label: "The Training Floor",
    title: "Open. Purpose-built.",
    italic: "Nothing decorative.",
    body: [
      "It's an open-air gym with a view of the mountains, the fields and the cattle beyond them. No air-con, no fans, just the space and the air. The equipment is the real thing, everything functional you can think of, plus the machines that let you build serious strength, size and muscular endurance. Concept2 cardio, barbells and dumbbells, wall balls, sandbags, the prowler, free runners, safety-squat bars, med balls, battle ropes. Whatever the work needs is here.",
      "There are mirrors around the room and a speaker you can connect and play whatever you need to hear. This is where the Physical Standard happens, and where you put in the extra work when you want it.",
    ],
    kicker: "For physical capability and the daily standard.",
    plaque: "Training floor - wide shot on dusk",
    image: SANCTUARY_IMAGES.trainingFloor,
    mediaLeft: false,
  },
  {
    id: "II.",
    label: "Combat Area & Boxing Rings",
    title: "Cognitive load",
    italic: "under physical demand.",
    body: [
      "Combat is one of the fastest ways to grow, and it ties straight back to neuroplasticity. As a founder, the real gain is the confidence that comes from knowing you can hold yourself together and make decisions under pressure. You don't just learn it here, you put it into practice.",
      "Combat doesn't only mean war, it also means play. You learn to stay relaxed under pressure and then apply force when it's needed, and that carries over into almost everything else you do. Two full-size rings, all the equipment, bags and pads, and coaches who've operated at the top of the sport.",
    ],
    kicker: "For decision speed and capacity under pressure.",
    plaque: "Combat sessions - striking, movement, mid-drill",
    image: SANCTUARY_IMAGES.combatBoxing,
    mediaLeft: true,
  },
  {
    id: "III.",
    label: "Strength & Functional Fitness",
    title: "Strength as the foundation,",
    italic: "not the focus.",
    body: [
      "Strength is the base everything else is built on. Not because of how it looks, but because of what it holds up. A strong body gives you more energy to spend on the work, more capacity before you tire, and a frame that carries you for the long run rather than breaking down under the pressure you put it through.",
      "Most people chase strength as the goal. Here it's the foundation, the thing that makes the training, the combat and the long days possible in the first place. Build it properly and everything above it gets easier.",
    ],
    kicker: "For the Physical Standard and capacity.",
    plaque: "Loaded barbell - kettlebells - attack rack",
    image: SANCTUARY_IMAGES.strengthFunctional,
    mediaLeft: false,
  },
  {
    id: "IV.",
    label: "The 20-Metre Pool",
    title: "A full lap pool.",
    italic: "Quiet most of the day.",
    body: [
      "Twenty metres, on-site, and a real working pool rather than something to look at. It's there for conditioning, for active recovery between sessions, and for the days when the best thing for the body is simply being in the water after a long morning on land. Open from dawn, deep enough to swim proper laps, cool enough to reset you. Most of the day it sits empty, which is part of why it works.",
    ],
    kicker: "For conditioning, recovery, and the reset between blocks.",
    plaque: "20m lap pool - empty at dawn",
    image: SANCTUARY_IMAGES.pool20m,
    mediaLeft: true,
  },
  {
    id: "V.",
    label: "Sauna",
    title: "Part of the standard,",
    italic: "not the spa.",
    body: [
      "The sauna is part of the training, not an add-on to it. Heat exposure helps the body adapt faster, supports your cardiovascular system, and sets you up for deeper sleep that night. It feels good, and it earns its place for what it does rather than how it looks.",
    ],
    kicker: "For adaptation, recovery, and sleep.",
    plaque: "Sauna interior - single guest - soft warm light",
    image: SANCTUARY_IMAGES.sauna,
    mediaLeft: false,
  },
  {
    id: "VI.",
    label: "Ice Bath",
    title: "Cold contrast.",
    italic: "Real, not for show.",
    body: [
      "Used after sessions, usually paired with the sauna. Cold exposure does its work in three to five minutes, so there's no need to make a performance of it. You get in, you breathe, you let the system settle, you get out, and you train again the next day. The benefit is in doing it consistently, not in how it looks.",
    ],
    kicker: "For recovery and nervous-system control.",
    plaque: "Ice plunge - single guest - no theatrics",
    image: SANCTUARY_IMAGES.iceBath,
    mediaLeft: true,
  },
  {
    id: "VII.",
    label: "Round One Coffee",
    title: "Where the room becomes",
    italic: "the network.",
    body: [
      "Round One is the coffee shop and restaurant on-site, and it's the meeting point for everyone. Before the run and after it, before training and after, for breakfast, lunch, dinner and whatever else. It's the one spot people pass through all day, so it's where the talking happens, the casual stuff between sessions that turns into the real conversations and the connections you didn't plan on.",
    ],
    kicker: "For coffee, food, and the people you meet over both.",
    plaque: "Round One interior - daylight - two operators talking",
    image: SANCTUARY_IMAGES.roundOne,
    mediaLeft: false,
  },
  {
    id: "VIII.",
    label: "The Coworking Floor",
    title: "Deep work,",
    italic: "between the training.",
    body: [
      "There's proper workspace on-site with fast, reliable wifi, so you keep running your business while you're here. The day is built around the training, and the work fits into the space around it, which sounds backwards until you feel it. You come off a hard morning clear-headed instead of drained, and the focused hours after that are worth more than a full day spent grinding at home with nothing else holding you up.",
    ],
    kicker: "For focused output and the hours that matter.",
    plaque: "Coworking floor - mid-day - daylight",
    image: SANCTUARY_IMAGES.coworking,
    mediaLeft: true,
  },
  {
    id: "IX.",
    label: "The Rooms",
    title: "Private. Quiet.",
    italic: "Built for sleep.",
    body: [
      "Private, en-suite, and genuinely comfortable. A calm space that's yours at the end of the day, to work in, to unwind, to sleep properly. There's no TV, by design, because the best of this place is outside the room, and the room is what lets you go out and meet it rested. You sleep well here, and you wake up ready.",
    ],
    kicker: "For deep sleep and proper recovery.",
    plaque: "Room interior - daylight - made bed - window view",
    image: SANCTUARY_IMAGES.rooms,
    mediaLeft: false,
  },
  {
    id: "X.",
    label: "The Kitchen",
    title: "Cooked to order.",
    italic: "Built for performance.",
    body: [
      "The food is simple. Real ingredients chosen for how they make you perform, without giving up on taste. No MSG, no seed oils, nothing refined, and everything freshly prepared on cast iron or stainless steel. What surprises most people is the taste, you actually taste whole food again, properly, maybe for the first time in years.",
      "We spend so much attention on the training and almost none on what we eat, when food is doing the quiet work underneath all of it. For a lot of people it ends up being one of the biggest takeaways from the whole experience, not the part they expected to remember.",
    ],
    kicker: "For energy, recovery, and actually enjoying it.",
    plaque: "Plated meal on dining table - daylight",
    image: SANCTUARY_IMAGES.kitchen,
    mediaLeft: true,
  },
  {
    id: "XI.",
    label: "Mountain & Sea",
    title: "The two things",
    italic: "that reset you.",
    body: [
      "The morning run goes out into this, the mountains on one side, the sea on the other, the national park right behind us. It's not a view you look at through a window, it's the ground you actually cover. Some days the reset is the climb, some days it's standing in the sea after a hard session and letting everything settle. Having both on the doorstep means the landscape does part of the work, the open space pulls you out of your head in a way four walls and a treadmill never will.",
    ],
    kicker: "For the run, the reset, and getting out of your own head.",
    plaque: "Mountain and sea landscape - dawn at dusk",
    image: SANCTUARY_IMAGES.location,
    mediaLeft: false,
  },
] as const;

const coaches = [
  {
    name: "Francis Lee",
    role: "Founder, Head of Physical Standard",
    body: "Ex Muay Thai fighter and current hybrid competitor.",
    image: SANCTUARY_IMAGES.francis,
  },
  {
    name: "Arjan Pom",
    role: "Combat",
    body: "Trained twelve world champions over his career.",
    image: SANCTUARY_IMAGES.comingSoon,
  },
  {
    name: "Kru Wan",
    role: "Combat",
    body: "Rajadamnern stadium record behind him.",
    image: SANCTUARY_IMAGES.comingSoon,
  },
  {
    name: "Kru Den",
    role: "Combat",
    body: "Ex-Fairtex fighter.",
    image: SANCTUARY_IMAGES.comingSoon,
  },
] as const;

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
          background: #f3ede3;
        }

        body {
          margin: 0;
          background: #f3ede3;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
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

function SanctuaryPlaque({
  text,
  reversed = false,
  variant = "wide",
}: {
  text: string;
  reversed?: boolean;
  variant?: "hero" | "wide" | "portrait";
}) {
  const heightClass =
    variant === "hero"
      ? "h-[560px]"
      : variant === "portrait"
        ? "h-[420px]"
        : "h-[520px]";

  const shapeClass =
    variant === "portrait"
      ? reversed
        ? "right-0 h-[82%] w-[62%] rounded-bl-[160px]"
        : "left-0 h-[82%] w-[62%] rounded-br-[160px]"
      : reversed
        ? "right-[-26%] h-full w-[78%] scale-x-[-1] rounded-r-[999px]"
        : "left-[-26%] h-full w-[78%] rounded-r-[999px]";

  return (
    <div className={`relative overflow-hidden bg-black ${heightClass}`}>
      <div className={`absolute top-0 bg-[#9f583f] ${shapeClass}`} />
      <div className="absolute inset-0 flex items-center justify-center px-10 text-center">
        <p className="text-[9px] uppercase tracking-[0.42em] text-[#f3ede3]/70">
          {text}
        </p>
      </div>
    </div>
  );
}

function SanctuaryImage({
  image,
  fallbackText,
  reversed = false,
  variant = "wide",
  className = "",
  objectPosition = "center",
}: {
  image: { name: string; src: string };
  fallbackText: string;
  reversed?: boolean;
  variant?: "hero" | "wide" | "portrait";
  className?: string;
  objectPosition?: string;
}) {
  const heightClass =
    variant === "hero"
      ? "h-[560px]"
      : variant === "portrait"
        ? "h-[420px]"
        : "h-[520px]";

  if (!image.src) {
    return (
      <SanctuaryPlaque
        text={`${fallbackText} - image coming soon`}
        reversed={reversed}
        variant={variant}
      />
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#d8d0c6] ${heightClass} ${className}`}
    >
      <img
        src={image.src}
        alt={image.name}
        className="h-full w-full object-cover"
        style={{ objectPosition }}
        loading={variant === "hero" ? "eager" : "lazy"}
      />
    </div>
  );
}

function FacilityRow({ item }: { item: (typeof facilities)[number] }) {
  const media = (
    <SanctuaryImage
      image={item.image}
      fallbackText={item.plaque}
      reversed={!item.mediaLeft}
      variant="wide"
    />
  );

  const content = (
    <div className="pt-3">
      <p className="text-[10px] uppercase tracking-[0.34em] text-black">
        {item.id} {item.label}
      </p>

      <h3 className="f-editorial mt-5 max-w-[560px] text-[55px] leading-[0.98] tracking-[-0.055em] text-[#1a1612]">
        {item.title}{" "}
        <span className="f-editorial-italic text-black">
          {item.italic}
        </span>
      </h3>

      <div className="mt-6 max-w-[540px] space-y-6 text-[18px] leading-[1.75] text-black/76">
        {item.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <p className="mt-8 text-[10px] uppercase tracking-[0.34em] text-black">
        {item.kicker}
      </p>
    </div>
  );

  return (
    <section className="border-t border-black/10 py-16">
      <div className="grid grid-cols-2 items-start gap-16">
        {item.mediaLeft ? (
          <>
            {media}
            {content}
          </>
        ) : (
          <>
            {content}
            {media}
          </>
        )}
      </div>
    </section>
  );
}

export default function DesktopSanctuary() {
  useEffect(() => {
    document.title = "Inside The Sanctuary | Thybrid Training Centre";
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
      "Inside the Thybrid sanctuary: the training floor, combat area, pool, recovery spaces, coworking floor, rooms, kitchen, mountain, sea, and community.",
    );
    upsertMeta(
      "viewport",
      "width=device-width, initial-scale=1, viewport-fit=cover",
    );
  }, []);

  return (
    <main className="bg-[#f3ede3] text-[#1a1612] selection:bg-black selection:text-white">
      <FontStyles />
      <Navbar />

      <section className="border-b border-black/10">
        <div className="mx-auto max-w-[1440px] px-10 pb-16 pt-28">
          <p className="text-[10px] uppercase tracking-[0.4em] text-black">
            Inside The Sanctuary
          </p>

          <div className="mt-10 grid grid-cols-[minmax(0,0.95fr)_minmax(0,0.85fr)] gap-16">
            <div>
              <h1 className="f-editorial max-w-[900px] text-[92px] leading-[0.92] tracking-[-0.065em] text-[#181410]">
                Every facility exists{" "}
                <span className="f-editorial-italic text-black">
                  to support
                </span>{" "}
                performance.
              </h1>

              <p className="mt-8 max-w-[500px] text-[18px] leading-[1.75] text-black/74">
                A national park on the Gulf of Thailand. The environment is the
                first piece of the system.
              </p>

              <div className="mt-10 flex items-center gap-6">
                <a
                  href="/apply"
                  className="inline-flex items-center gap-2 bg-[#181410] px-5 py-3 text-[13px] font-medium text-[#f3ede3] transition hover:bg-black"
                >
                  Apply
                </a>

                <p className="text-[10px] uppercase tracking-[0.34em] text-black/46">
                  21 rooms. Small group. By application only.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-20">
            <SanctuaryImage
              image={SANCTUARY_IMAGES.sanctuaryHero}
              fallbackText="Wide landscape - full compound from above. Mountains and sea"
              variant="hero"
              objectPosition="center 80%"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-black/10">
        <div className="mx-auto max-w-[1180px] px-10 py-20">
          <p className="text-[10px] uppercase tracking-[0.34em] text-black">
            Why The Environment Matters
          </p>

          <div className="mt-8 max-w-[820px]">
            <p className="f-editorial text-[44px] leading-[1.18] tracking-[-0.05em] text-[#1a1612]">
              <span className="mr-3 inline-block align-top text-[92px] leading-[0.78]">
                T
              </span>
              he location is{" "}
              <span className="f-editorial-italic text-black">
                the system.
              </span>
            </p>

            <div className="ml-[96px] mt-6 space-y-6 text-[18px] leading-[1.9] text-black/76">
              <p>
                Sam Roi Yot is a hidden corner of Thailand, not overrun with
                tourists or distractions. For anyone looking for presence and
                clarity, it's hard to beat. The mountains, the sea, and the
                national parks behind it, there's something real about being here
                that goes beyond the facility itself.
              </p>

              <p>
                Most people leave their normal lives thinking they need more.
                Here you get less, and you don't realise what that's worth until
                you've felt it. You don't need more energy drinks, more coffee
                shops, more places to eat. Fewer options is more life.
              </p>

              <p>
                That's why we don't treat the location as a backdrop. It's the
                first part of how this works. Put the same week in a city and it
                falls apart by the end of day one.
              </p>
            </div>
          </div>

          <p className="mx-auto mt-20 max-w-[760px] text-center text-[10px] uppercase leading-[2] tracking-[0.34em] text-black">
            Operating since October 2024. The facility has been running since
            2010, refined and rebuilt into what it is now.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-10">
        {facilities.map((item, index) => (
          <React.Fragment key={item.id}>
            <FacilityRow item={item} />

            {index === 9 && (
              <div
                id="nutritionist-nutch"
                className="w-full border-y border-black/10 py-24"
              >
                <div className="grid grid-cols-1 items-center gap-x-10 gap-y-16 md:grid-cols-12">
                  <div className="col-span-1 flex flex-col justify-center pr-6 md:col-span-5">
                    <p className="mb-12 text-[10px] uppercase tracking-[0.34em] text-black">
                      The Chef
                    </p>

                    <h2 className="f-editorial text-[72px] leading-[1] tracking-[-0.055em] text-[#1a1612]">
                      Nutch cooks everything{" "}
                      <span className="f-editorial-italic text-black">
                        to order.
                      </span>
                    </h2>

                    <p className="mt-12 max-w-[500px] text-[18px] leading-[1.8] text-black/72">
                      Nutch cooks everything to order, all day. There are no
                      fixed meal times and no set menu you're working around,
                      you eat when your body needs it and it's made fresh when
                      you ask. Having someone who cooks this way on-site is what
                      makes the standard hold, every plate, every day, without
                      you having to think about it.
                    </p>
                  </div>

                  <div className="relative col-span-1 flex flex-row items-start justify-end gap-6 md:col-span-7">
                    <div className="aspect-[3/4] w-[45%] overflow-hidden">
                      <img
                        src={SANCTUARY_IMAGES.nutch.src}
                        alt="Nutch portrait"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="mt-32 aspect-square w-[55%] overflow-hidden">
                      <img
                        src={SANCTUARY_IMAGES.menu.src}
                        alt="Fresh Thybrid meal"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <section className="mt-10 bg-[#17130f] text-[#f3ede3]">
        <div className="mx-auto max-w-[1440px] px-10 py-16">
          <p className="text-[10px] uppercase tracking-[0.34em] text-black">
            Four Training Experts
          </p>

          <h2 className="f-editorial mt-5 max-w-[780px] text-[68px] leading-[1] tracking-[-0.055em]">
            The people who{" "}
            <span className="f-editorial-italic text-white">
              hold the standard.
            </span>
          </h2>

          <div className="mt-12 grid grid-cols-4 gap-6">
            {coaches.map((coach) => (
              <article key={coach.name}>
                <SanctuaryImage
                  image={coach.image}
                  fallbackText={`${coach.name} portrait`}
                  variant="portrait"
                />

                <div className="mt-5">
                  <p className="f-editorial text-[34px] leading-none">
                    {coach.name}
                  </p>

                  <p className="mt-2 text-[9px] uppercase tracking-[0.34em] text-black">
                    {coach.role}
                  </p>

                  <p className="mt-4 text-[14px] leading-[1.8] text-white/76">
                    {coach.body}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-12 text-center text-[10px] uppercase tracking-[0.34em] text-black">
            The standard is only as good as the people holding it.
          </p>
        </div>
      </section>

      <section className="border-b border-black/10">
        <div className="mx-auto max-w-[1180px] px-10 py-20">
          <p className="text-[10px] uppercase tracking-[0.34em] text-black">
            Community
          </p>

          <div className="mt-8 max-w-[840px]">
            <p className="f-editorial text-[44px] leading-[1.18] tracking-[-0.05em] text-[#1a1612]">
              <span className="mr-3 inline-block align-top text-[92px] leading-[0.78]">
                T
              </span>
              he room is{" "}
              <span className="f-editorial-italic text-black">
                the product.
              </span>
            </p>

            <div className="ml-[96px] mt-6 space-y-6 text-[18px] leading-[1.9] text-black/76">
              <p>
                The people who end up here are the kind who don't coast.
                Founders, operators, athletes, people who've built something or
                are in the middle of building it, and that does something to a
                room. You train next to them, eat next to them, work next to
                them, and their standard rubs off without anyone making a point
                of it. Nobody's here to drift, so you don't drift either.
              </p>

              <p>
                What comes out of it is real. People leave with friendships,
                with people they end up working with, with a few who become the
                ones they call when something's hard. For a lot of guests that
                turns out to be half the reason they come back, not the training
                or the place, but the people who were in the room with them.
              </p>
            </div>

            <p className="ml-[96px] mt-8 text-[10px] uppercase tracking-[0.34em] text-black">
              For the standard you keep by being around it.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10">
        <div className="mx-auto grid max-w-[1440px] grid-cols-[420px_1fr] gap-16 px-10 py-20">
          <SanctuaryImage
            image={SANCTUARY_IMAGES.ayman}
            fallbackText="Ayman Oueini portrait - square crop - daylight"
            variant="portrait"
          />

          <div className="pt-8">
            <p className="text-[10px] uppercase tracking-[0.34em] text-black">
              A Returning Guest
            </p>

            <blockquote className="f-editorial mt-8 max-w-[800px] text-[56px] leading-[1.1] tracking-[-0.05em] text-[#1a1612]">
              &quot;Sam Roi Yot and Thybrid are the perfect place to lead a team
              from.{" "}
              <span className="f-editorial-italic text-black">
                My health and my productivity have skyrocketed.
              </span>
              &quot;
            </blockquote>

            <div className="mt-10 grid max-w-[820px] grid-cols-3 gap-6 border-t border-black/16 pt-6">
              <p className="f-editorial text-[34px] leading-none text-[#1a1612]">
                Ayman Oueini
              </p>

              <p className="pt-2 text-[9px] uppercase tracking-[0.34em] text-black/50">
                Business Leader
              </p>

              <p className="pt-2 text-[9px] uppercase tracking-[0.34em] text-black">
                Came for one month. Returned.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10">
        <div className="mx-auto max-w-[1120px] px-10 py-20 text-center">
          <p className="text-[10px] uppercase tracking-[0.34em] text-black">
            What Is Not Here
          </p>

          <h2 className="f-editorial mx-auto mt-8 max-w-[860px] text-[64px] leading-[1.04] tracking-[-0.055em] text-[#1a1612]">
            The things we{" "}
            <span className="f-editorial-italic text-black">
              left out on purpose.
            </span>
          </h2>

          <div className="mx-auto mt-10 max-w-[820px] space-y-6 text-left text-[19px] leading-[1.9] text-black/76">
            <p>
              There's no television in the rooms, because the best of this place
              is outside them. There's no buffet and no fixed mealtimes, the
              food is cooked to order when your body actually wants it, not
              dumped out on a schedule. There are no seed oils, no MSG, no
              refined sugar in the kitchen, because we'd rather you felt the
              difference than read about it. And there's none of the noise you
              came here to get away from, the traffic, the screens pulling at
              you, the constant low hum of a city that never settles.
            </p>

            <p>
              None of this is missing because we couldn't manage it. It's gone
              because the place works better without it. What's left is the
              stuff that actually moves you forward, and a lot more room to feel
              it.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#17130f] text-[#f3ede3]">
        <div className="mx-auto max-w-[1120px] px-10 py-24 text-center">
          <h2 className="f-editorial mx-auto max-w-[720px] text-[64px] leading-[1.04] tracking-[-0.055em]">
            21 rooms.{" "}
            <span className="f-editorial-italic text-[#ED1C24]">
              Small group.
            </span>{" "}
            By application only.
          </h2>

          <a
            href="/apply"
            className="mt-10 inline-flex items-center gap-2 bg-[#f3ede3] px-7 py-3 text-[13px] font-medium text-[#17130f] transition hover:bg-[#ED1C24] hover:text-white"
          >
            Apply
          </a>

          <p className="mt-6 text-[10px] uppercase tracking-[0.34em] text-white/48">
            Every application is read personally.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}