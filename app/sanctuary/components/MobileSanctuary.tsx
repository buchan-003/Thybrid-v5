"use client";

import React, { useEffect } from "react";
import Footer from "@/app/rewire/components/Footer";
import Navbar from "@/app/rewire/components/NavbarMobile";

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
  nutchAction: {
    name: "Onsite Menu.jpg",
    src: "/assets/Onsite-20Menu-20-4a68c552411d78b1.jpg",
  },
} as const;

type SanctuaryImageData = {
  name: string;
  src: string;
};

type Facility = {
  label: string;
  title: string;
  emphasis?: string;
  body: string[];
  kicker: string;
  caption: string;
  image: SanctuaryImageData;
  imageFirst?: boolean;
  tall?: boolean;
  objectPosition?: string;
};

type Coach = {
  name: string;
  role: string;
  caption: string;
  body: string;
  image: SanctuaryImageData;
  objectPosition?: string;
};

const facilities: Facility[] = [
  {
    label: "I. THE TRAINING FLOOR",
    title: "Open. Purpose-built.",
    emphasis: "Nothing decorative.",
    body: [
      "It's an open-air gym with a view of the mountains, the fields and the cattle beyond them. No air-con, no fans, just the space and the air. The equipment is the real thing, everything functional you can think of, plus the machines that let you build serious strength, size and muscular endurance. Concept2 cardio, barbells and dumbbells, wall balls, sandbags, the prowler, free runners, safety-squat bars, med balls, battle ropes. Whatever the work needs is here.",
      "There are mirrors around the room and a speaker you can connect and play whatever you need to hear. This is where the Physical Standard happens, and where you put in the extra work when you want it.",
    ],
    kicker: "FOR PHYSICAL CAPABILITY AND THE DAILY STANDARD",
    caption: "TRAINING FLOOR - WIDE SHOT, IN USE",
    image: SANCTUARY_IMAGES.trainingFloor,
  },
  {
    label: "II. COMBAT AREA & BOXING RINGS",
    title: "Cognitive load",
    emphasis: "under physical demand.",
    body: [
      "Combat is one of the fastest ways to grow, and it ties straight back to neuroplasticity. As a founder, the real gain is the confidence that comes from knowing you can hold yourself together and make decisions under pressure. You don't just learn it here, you put it into practice.",
      "Combat doesn't only mean war, it also means play. You learn to stay relaxed under pressure and then apply force when it's needed, and that carries over into almost everything else you do. Two full-size rings, all the equipment, bags and pads, and coaches who've operated at the top of the sport.",
    ],
    kicker: "FOR DECISION SPEED AND CAPACITY UNDER PRESSURE",
    caption: "COMBAT SESSION - STRIKING, MOVEMENT, MID-DRILL",
    image: SANCTUARY_IMAGES.combatBoxing,
    imageFirst: true,
  },
  {
    label: "III. STRENGTH & FUNCTIONAL FITNESS",
    title: "Strength as the foundation,",
    emphasis: "not the focus.",
    body: [
      "Strength is the base everything else is built on. Not because of how it looks, but because of what it holds up. A strong body gives you more energy to spend on the work, more capacity before you tire, and a frame that carries you for the long run rather than breaking down under the pressure you put it through.",
      "Most people chase strength as the goal. Here it's the foundation, the thing that makes the training, the combat and the long days possible in the first place. Build it properly and everything above it gets easier.",
    ],
    kicker: "FOR THE PHYSICAL STANDARD AND CAPACITY",
    caption: "LOADED BARBELL, KETTLEBELL MID-RACK, ATHLETIC MOMENT",
    image: SANCTUARY_IMAGES.strengthFunctional,
  },
  {
    label: "IV. THE 20-METRE POOL",
    title: "A full lap pool.",
    emphasis: "Quiet most of the day.",
    body: [
      "Twenty metres, on-site, and a real working pool rather than something to look at. It's there for conditioning, for active recovery between sessions, and for the days when the best thing for the body is simply being in the water after a long morning on land. Open from dawn, deep enough to swim proper laps, cool enough to reset you. Most of the day it sits empty, which is part of why it works.",
    ],
    kicker: "FOR CONDITIONING, RECOVERY, AND THE RESET BETWEEN BLOCKS",
    caption: "20M LAP POOL - EMPTY AT DAWN, OR SINGLE SWIMMER",
    image: SANCTUARY_IMAGES.pool20m,
    imageFirst: true,
  },
  {
    label: "V. SAUNA",
    title: "Part of the standard,",
    emphasis: "not the spa.",
    body: [
      "The sauna is part of the training, not an add-on to it. Heat exposure helps the body adapt faster, supports your cardiovascular system, and sets you up for deeper sleep that night. It feels good, and it earns its place for what it does rather than how it looks.",
    ],
    kicker: "FOR ADAPTATION, RECOVERY, AND SLEEP",
    caption: "SAUNA INTERIOR - SINGLE GUEST, SOFT WARM LIGHT",
    image: SANCTUARY_IMAGES.sauna,
  },
  {
    label: "VI. ICE BATH",
    title: "Cold contrast.",
    emphasis: "Real, not for show.",
    body: [
      "Used after sessions, usually paired with the sauna. Cold exposure does its work in three to five minutes, so there's no need to make a performance of it. You get in, you breathe, you let the system settle, you get out, and you train again the next day. The benefit is in doing it consistently, not in how it looks.",
    ],
    kicker: "FOR RECOVERY AND NERVOUS-SYSTEM CONTROL",
    caption: "ICE PLUNGE - SINGLE GUEST, NO THEATRICS",
    image: SANCTUARY_IMAGES.iceBath,
    imageFirst: true,
  },
  {
    label: "VII. ROUND ONE COFFEE",
    title: "Where the room becomes",
    emphasis: "the network.",
    body: [
      "Round One is the coffee shop and restaurant on-site, and it's the meeting point for everyone. Before the run and after it, before training and after, for breakfast, lunch, dinner and whatever else. It's the one spot people pass through all day, so it's where the talking happens, the casual stuff between sessions that turns into the real conversations and the connections you didn't plan on.",
    ],
    kicker: "FOR COFFEE, FOOD, AND THE PEOPLE YOU MEET OVER BOTH",
    caption: "ROUND ONE INTERIOR - DAYLIGHT, TWO OPERATORS TALKING, COFFEE ON THE TABLE",
    image: SANCTUARY_IMAGES.roundOne,
  },
  {
    label: "VIII. THE COWORKING FLOOR",
    title: "Deep work,",
    emphasis: "between the training.",
    body: [
      "There's proper workspace on-site with fast, reliable wifi, so you keep running your business while you're here. The day is built around the training, and the work fits into the space around it, which sounds backwards until you feel it. You come off a hard morning clear-headed instead of drained, and the focused hours after that are worth more than a full day spent grinding at home with nothing else holding you up.",
    ],
    kicker: "FOR FOCUSED OUTPUT AND THE HOURS THAT MATTER",
    caption: "COWORKING FLOOR MID-DAY - LIGHTLY OCCUPIED, QUIET LIGHT",
    image: SANCTUARY_IMAGES.coworking,
    imageFirst: true,
  },
  {
    label: "IX. THE ROOMS",
    title: "Private. Quiet.",
    emphasis: "Built for sleep.",
    body: [
      "Private, en-suite, and genuinely comfortable. A calm space that's yours at the end of the day, to work in, to unwind, to sleep properly. There's no TV, by design, because the best of this place is outside the room, and the room is what lets you go out and meet it rested. You sleep well here, and you wake up ready.",
    ],
    kicker: "FOR DEEP SLEEP AND PROPER RECOVERY",
    caption: "ROOM INTERIOR - DAYLIGHT, MADE BED, WINDOW VIEW, DESK",
    image: SANCTUARY_IMAGES.rooms,
  },
  {
    label: "X. THE KITCHEN",
    title: "Cooked to order.",
    emphasis: "Built for performance.",
    body: [
      "The food is simple. Real ingredients chosen for how they make you perform, without giving up on taste. No MSG, no seed oils, nothing refined, and everything freshly prepared on cast iron or stainless steel. What surprises most people is the taste, you actually taste whole food again, properly, maybe for the first time in years.",
      "We spend so much attention on the training and almost none on what we eat, when food is doing the quiet work underneath all of it. For a lot of people it ends up being one of the biggest takeaways from the whole experience, not the part they expected to remember.",
    ],
    kicker: "FOR ENERGY, RECOVERY, AND ACTUALLY ENJOYING IT",
    caption: "PLATED MEAL ON DINING TABLE, DAYLIGHT",
    image: SANCTUARY_IMAGES.kitchen,
    imageFirst: true,
  },
  {
    label: "XI. MOUNTAIN & SEA",
    title: "The two things",
    emphasis: "that reset you.",
    body: [
      "The morning run goes out into this, the mountains on one side, the sea on the other, the national park right behind us. It's not a view you look at through a window, it's the ground you actually cover. Some days the reset is the climb, some days it's standing in the sea after a hard session and letting everything settle. Having both on the doorstep means the landscape does part of the work, the open space pulls you out of your head in a way four walls and a treadmill never will.",
    ],
    kicker: "FOR THE RUN, THE RESET, AND GETTING OUT OF YOUR OWN HEAD",
    caption: "MOUNTAIN AND SEA LANDSCAPE, DAWN OR DUSK",
    image: SANCTUARY_IMAGES.location,
  },
];

const coaches: Coach[] = [
  {
    name: "Francis Lee",
    role: "FOUNDER, HEAD OF PHYSICAL STANDARD",
    caption: "FRANCIS LEE PORTRAIT",
    body: "Ex Muay Thai fighter and current hybrid competitor.",
    image: SANCTUARY_IMAGES.francis,
  },
  {
    name: "Arjan Pom",
    role: "COMBAT",
    caption: "ARJAN POM PORTRAIT",
    body: "Trained twelve world champions over his career.",
    image: SANCTUARY_IMAGES.comingSoon,
  },
  {
    name: "Kru Wan",
    role: "COMBAT",
    caption: "KRU WAN PORTRAIT",
    body: "Rajadamnern stadium record behind him.",
    image: SANCTUARY_IMAGES.comingSoon,
  },
  {
    name: "Kru Den",
    role: "COMBAT",
    caption: "KRU DEN PORTRAIT",
    body: "Ex-Fairtex fighter.",
    image: SANCTUARY_IMAGES.comingSoon,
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

        html {
          scroll-behavior: smooth;
          background: #f1ece2;
        }

        body {
          margin: 0;
          background: #f1ece2;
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

function ApplyButton({ light = false }: { light?: boolean }) {
  return (
    <a
      href="/apply"
      className={[
        "inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-3 text-[13px] transition-all duration-300",
        light
          ? "bg-[#f1ece2] text-[#17130f] hover:bg-white"
          : "bg-[#17130f] text-[#f1ece2] hover:bg-black",
      ].join(" ")}
    >
      <span>Apply</span>
      <span aria-hidden="true">&rarr;</span>
    </a>
  );
}

function VisualPanel({
  caption,
  image,
  portrait = false,
  tall = false,
  objectPosition = "center",
}: {
  caption: string;
  image: SanctuaryImageData;
  portrait?: boolean;
  tall?: boolean;
  objectPosition?: string;
}) {
  const heightClass = portrait ? "h-[500px]" : tall ? "h-[360px]" : "h-[320px]";

  if (!image.src) {
    const blobWidth = portrait ? "72%" : tall ? "82%" : "78%";
    const blobHeight = portrait ? "78%" : tall ? "76%" : "68%";

    return (
      <div className={`relative w-full overflow-hidden bg-[#050505] ${heightClass}`}>
        <div
          className="absolute left-0 top-0 bg-[#8d4332]"
          style={{
            width: blobWidth,
            height: blobHeight,
            borderBottomRightRadius: portrait ? 180 : 160,
          }}
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p className="font-mono text-[8px] uppercase leading-[1.7] tracking-[0.28em] text-[#d8cabd]/85">
            {caption} - image coming soon
          </p>
        </div>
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
        loading={tall ? "eager" : "lazy"}
      />
    </div>
  );
}

function FacilitySection({ facility }: { facility: Facility }) {
  const content = (
    <div className="space-y-4">
      <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-black/56">
        {facility.label}
      </p>

      <h3 className="f-editorial text-[34px] leading-[0.96] tracking-[-0.04em] text-[#17130f]">
        {facility.title}
        {facility.emphasis ? (
          <>
            {" "}
            <span className="f-editorial-italic text-black">
              {facility.emphasis}
            </span>
          </>
        ) : null}
      </h3>

      <div className="space-y-5 text-[15px] leading-[1.95] text-[#4f463f]">
        {facility.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-black">
        {facility.kicker}
      </p>
    </div>
  );

  const image = (
    <VisualPanel
      caption={facility.caption}
      image={facility.image}
      tall={facility.tall}
      objectPosition={facility.objectPosition}
    />
  );

  return (
    <section className="border-t border-[#ddd2c5] px-5 py-10">
      <div className="space-y-6">
        {facility.imageFirst ? (
          <>
            {image}
            {content}
          </>
        ) : (
          <>
            {content}
            {image}
          </>
        )}
      </div>
    </section>
  );
}

export default function MobileSanctuary() {
  useEffect(() => {
    document.title = "Inside The Sanctuary | Thybrid Training Centre";
    document.documentElement.lang = "en";
  }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f1ece2] pt-20 text-[#17130f] selection:bg-black/10">
      <FontStyles />

      <div className="mx-auto w-full max-w-[430px] bg-[#f1ece2]">
        <Navbar />

        <section className="px-5 pb-14 pt-28">
          <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-black/56">
            Inside the Sanctuary
          </p>

          <h1 className="f-editorial mt-6 text-[52px] leading-[0.93] tracking-[-0.05em] text-[#17130f]">
            Every facility exists{" "}
            <span className="f-editorial-italic text-black">
              to support performance.
            </span>
          </h1>

          <p className="mt-6 max-w-[21rem] text-[16px] leading-[1.85] text-[#4f463f]">
            A national park on the Gulf of Thailand. The environment is the
            first piece of the system.
          </p>

          <div className="mt-7 flex flex-col items-start gap-4">
            <ApplyButton />
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8a7f74]">
              21 rooms. Small group. By application only.
            </p>
          </div>

          <div className="mt-12">
            <VisualPanel
              caption="WIDE LANDSCAPE - FULL COMPOUND FROM ABOVE, MOUNTAINS AND SEA"
              image={SANCTUARY_IMAGES.sanctuaryHero}
              tall
              objectPosition="center 80%"
            />
          </div>
        </section>

        <section className="px-5 pb-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-black/56">
            Why the Environment Matters
          </p>

          <div className="mt-5 space-y-5">
            <p className="relative pl-10">
              <span className="f-editorial absolute left-0 top-0 text-[64px] leading-none text-[#17130f]">
                T
              </span>
              <span className="f-editorial text-[34px] leading-[1] tracking-[-0.04em] text-[#17130f]">
                he location is{" "}
                <span className="f-editorial-italic text-black">
                  the system.
                </span>
              </span>
            </p>

            <p className="text-[15px] leading-[1.95] text-[#4f463f]">
              Sam Roi Yot is a hidden corner of Thailand, not overrun with
              tourists or distractions. For anyone looking for presence and
              clarity, it's hard to beat. The mountains, the sea, and the
              national parks behind it, there's something real about being here
              that goes beyond the facility itself.
            </p>

            <p className="text-[15px] leading-[1.95] text-[#4f463f]">
              Most people leave their normal lives thinking they need more. Here
              you get less, and you don't realise what that's worth until you've
              felt it. You don't need more energy drinks, more coffee shops,
              more places to eat. Fewer options is more life.
            </p>

            <p className="text-[15px] leading-[1.95] text-[#4f463f]">
              That's why we don't treat the location as a backdrop. It's the
              first part of how this works. Put the same week in a city and it
              falls apart by the end of day one.
            </p>

            <p className="pt-6 text-center font-mono text-[10px] uppercase leading-[2] tracking-[0.26em] text-black">
              Operating since October 2024. The facility has been running since
              2010, refined and rebuilt into what it is now.
            </p>
          </div>
        </section>

        {facilities.map((facility, index) => (
          <React.Fragment key={facility.label}>
            <FacilitySection facility={facility} />

            {index === 9 && (
              <div
                id="nutritionist-nutch-mobile"
                className="w-full border-y border-black/10 px-6 py-16"
              >
                <div className="flex flex-col">
                  <div className="mb-12 flex flex-col text-left">
                    <p className="mb-8 font-mono text-[9px] uppercase tracking-[0.34em] text-black/56">
                      The Chef
                    </p>

                    <h2 className="f-editorial text-[40px] leading-[0.95] tracking-[-0.05em] text-[#1a1612]">
                      Nutch cooks everything{" "}
                      <span className="f-editorial-italic text-black">
                        to order.
                      </span>
                    </h2>

                    <p className="mt-8 text-[15px] leading-[1.95] text-[#4f463f]">
                      Nutch cooks everything to order, all day. There are no
                      fixed meal times and no set menu you're working around,
                      you eat when your body needs it and it's made fresh when
                      you ask. Having someone who cooks this way on-site is what
                      makes the standard hold, every plate, every day, without
                      you having to think about it.
                    </p>
                  </div>

                  <div className="relative flex w-full flex-col">
                    <div className="aspect-[3/4] w-[80%] self-end overflow-hidden">
                      <img
                        src={SANCTUARY_IMAGES.nutch.src}
                        alt="Nutch portrait"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="relative z-10 mt-10 aspect-square w-[90%] self-start overflow-hidden">
                      <img
                        src={SANCTUARY_IMAGES.nutchAction.src}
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

        <section className="bg-[#17130f] px-5 py-12 text-[#f1ece2]">
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-white/48">
            Four Training Experts
          </p>

          <h2 className="f-editorial mt-4 text-[40px] leading-[0.98] tracking-[-0.05em]">
            The people who{" "}
            <span className="f-editorial-italic text-white">
              hold the standard.
            </span>
          </h2>

          <div className="mt-8 space-y-8">
            {coaches.map((coach) => (
              <article
                key={coach.name}
                className="space-y-4 border-t border-white/10 pt-8 first:border-t-0 first:pt-0"
              >
                <VisualPanel
                  caption={coach.caption}
                  image={coach.image}
                  portrait
                  objectPosition={coach.objectPosition}
                />

                <div className="space-y-2">
                  <h3 className="f-editorial text-[30px] leading-none">
                    {coach.name}
                  </h3>
                  <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-white/52">
                    {coach.role}
                  </p>
                  <p className="text-[14px] leading-[1.9] text-[#d8d0c8]">
                    {coach.body}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-10 text-center font-mono text-[10px] uppercase leading-[1.8] tracking-[0.24em] text-white/58">
            The standard is only as good as the people holding it.
          </p>
        </section>

        <section className="border-t border-[#ddd2c5] px-5 py-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-black/56">
            Community
          </p>

          <div className="mt-5 space-y-5">
            <p className="relative pl-10">
              <span className="f-editorial absolute left-0 top-0 text-[64px] leading-none text-[#17130f]">
                T
              </span>
              <span className="f-editorial text-[34px] leading-[1] tracking-[-0.04em] text-[#17130f]">
                he room is{" "}
                <span className="f-editorial-italic text-black">
                  the product.
                </span>
              </span>
            </p>

            <p className="text-[15px] leading-[1.95] text-[#4f463f]">
              The people who end up here are the kind who don't coast. Founders,
              operators, athletes, people who've built something or are in the
              middle of building it, and that does something to a room. You
              train next to them, eat next to them, work next to them, and their
              standard rubs off without anyone making a point of it. Nobody's
              here to drift, so you don't drift either.
            </p>

            <p className="text-[15px] leading-[1.95] text-[#4f463f]">
              What comes out of it is real. People leave with friendships, with
              people they end up working with, with a few who become the ones
              they call when something's hard. For a lot of guests that turns
              out to be half the reason they come back, not the training or the
              place, but the people who were in the room with them.
            </p>

            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-black">
              For the standard you keep by being around it.
            </p>
          </div>
        </section>

        <section className="border-t border-[#ddd2c5] px-5 py-12">
          <div className="space-y-6">
            <div className="max-w-[520px]">
              <VisualPanel
                caption="AYMAN OUEINI PORTRAIT - SQUARE CROP, DAYLIGHT"
                image={SANCTUARY_IMAGES.ayman}
                portrait
              />
            </div>

            <div className="space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-black/56">
                A Returning Guest
              </p>

              <blockquote className="f-editorial text-[34px] leading-[1.18] tracking-[-0.04em] text-[#17130f]">
                &quot;Sam Roi Yot and Thybrid are the perfect place to lead a
                team from.{" "}
                <span className="f-editorial-italic text-black">
                  My health and my productivity have skyrocketed.
                </span>
                &quot;
              </blockquote>

              <div className="space-y-3 border-t border-[#ddd2c5] pt-4">
                <p className="f-editorial text-[30px] leading-none">
                  Ayman Oueini
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#766c62]">
                  Business Leader
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-black">
                  Came for one month. Returned.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#ddd2c5] px-5 py-12">
          <p className="text-center font-mono text-[10px] uppercase tracking-[0.32em] text-black/56">
            What Is Not Here
          </p>

          <h2 className="f-editorial mt-5 text-center text-[42px] leading-[1.02] tracking-[-0.04em] text-[#17130f]">
            The things we{" "}
            <span className="f-editorial-italic text-black">
              left out on purpose.
            </span>
          </h2>

          <div className="mt-7 space-y-5 text-left text-[15px] leading-[1.95] text-[#4f463f]">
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
              because the place works better without it. What's left is the stuff
              that actually moves you forward, and a lot more room to feel it.
            </p>
          </div>
        </section>

        <section className="bg-[#17130f] px-5 py-16 text-center text-[#f1ece2]">
          <h2 className="f-editorial mx-auto max-w-[18rem] text-[46px] leading-[1.02] tracking-[-0.05em]">
            21 rooms.{" "}
            <span className="f-editorial-italic text-white">Small group.</span>{" "}
            By application only.
          </h2>

          <div className="mt-8 flex flex-col items-center gap-4">
            <ApplyButton light />
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#a79d94]">
              Every application is read personally.
            </p>
          </div>
        </section>

        <div className="bg-[#17130f]">
          <Footer />
        </div>
      </div>
    </main>
  );
}