"use client";

import React from "react";
import Footer from "@/app/rewire/components/Footer";
import Navbar from "@/app/rewire/components/NavbarMobile";

const FOUNDER_IMAGES = {
  hero: {
    name: "Fran Main.JPG",
    src: "/assets/Fran-20Main-20-14826f78d0338abd.jpg",
  },
  francisTraining: {
    name: "Francis Train.jpg",
    src: "/assets/Francis-20Train-20-91aa37cd1d018803.jpg",
  },
  francisOnsite: {
    name: "Fran Train 2.jpg",
    src: "/assets/Fran-20Train-202-20-4e5d827d4b454829.jpg",
  },
  francis: {
    name: "Francis.jpg",
    src: "/assets/Francis-65e4714830ea3279.jpg",
  },
  // kate: {
  //   name: "Kate.jpg",
  //   src: "/assets/Kate-a8315d539e44ccd8.jpg",
  // },
  // prince: {
  //   name: "Prince.jpg",
  //   src: "/assets/Prince-7143f2180c891132.jpg",
  // },
  samantha: {
    name: "Samantha.jpg",
    src: "/assets/Samantha-d9947dd745e22e2c.jpg",
  },
  // ross: {
  //   name: "Ross.jpg",
  //   src: "/assets/Ross-a12ad6bd7fe57b73.jpg",
  // },
  dawn: {
    name: "Dawn.jpg",
    src: "",
  },
  anthony: {
    name: "Anthony Test.JPG",
    src: "",
  },
} as const;

type FounderImageData = {
  name: string;
  src: string;
};

type TeamMember = {
  name: string;
  role: string;
  body: string;
  caption: string;
  image: FounderImageData;
  objectPosition?: string;
};

const storyParagraphs = [
  "I built Thybrid because nothing I tried worked.",
  "Not the gyms. Not the camps. Not the fitness retreats packaged for executives. Not the wellness weeks. I would go, I would feel something for a few days, I would come home, and inside two weeks the standard would erode back to whatever the environment around me allowed.",
  "I'm not unusual. Almost every operator I know lives the same loop. They train in bursts, recover badly, sleep with the phone next to the bed, push hard for a year, then break. The cycle is so common we mistake it for normal.",
  "The realisation took longer than it should have. It isn't a discipline problem. It's an environment problem. Hold someone inside the right environment for long enough and the behaviour holds without effort. Pull them out and it erodes regardless of how serious they are. So I stopped trying to solve it with willpower and started building the environment.",
  "I chose Sam Roi Yot because the rhythm needs the right environment to hold. Mountains behind. Sea in front. Quiet roads. Two hours from Bangkok. Close enough to be reachable, far enough to be unbroken. You can't run this in a city. You can't run it next to a beach bar circuit. The location does work the schedule cannot.",
  "The schedule is mine. The training is mine. The coworking floor is where I run my own work. I'm not an absentee founder. The standard you walk into is the one I hold myself to.",
  "If you read this and recognise yourself, the loop, the leak, the gap between what you're capable of and what your week actually contains, Thybrid is for you. Apply. I'll read it personally. If you want it softer than it is, we are not for you. That's by design.",
];

const team: TeamMember[] = [
  {
    name: "Francis Lee",
    role: "FOUNDER",
    body:
      "Built the environment. Sets the standard. Reads every application personally.",
    caption: "FRANCIS LEE - PORTRAIT",
    image: FOUNDER_IMAGES.francis,
    objectPosition: "center 20%",
  },
  // {
  //   name: "Kate",
  //   role: "HEAD OF OPERATIONS & EXPERIENCE",
  //   body:
  //     "Owns the floor. Every detail of your stay runs through her. If the experience is consistent, it's because she made it that way.",
  //   caption: "KATE - PORTRAIT",
  //   image: FOUNDER_IMAGES.kate,
  // },
  // {
  //   name: "Prince",
  //   role: "HEAD OF ADMISSIONS & PARTNERSHIPS",
  //   body:
  //     "Reviews applications alongside Francis. Holds the gate that protects the room.",
  //   caption: "PRINCE - PORTRAIT",
  //   image: FOUNDER_IMAGES.prince,
  // },
  {
    name: "Samantha",
    role: "BRAND & COMMUNICATIONS",
    body:
      "Owns how Thybrid shows up in the world. Every word, every image, every line you've read on this site.",
    caption: "SAMANTHA - PORTRAIT",
    image: FOUNDER_IMAGES.samantha,
    objectPosition: "center 20%"
  },
  // {
  //   name: "Ross",
  //   role: "ADMISSIONS & CLIENT EXPERIENCE",
  //   body:
  //     "First person you'll speak to. Walks every applicant from first contact through to their first 06:30, and stays close throughout the stay.",
  //   caption: "ROSS - PORTRAIT",
  //   image: FOUNDER_IMAGES.ross,
  //   objectPosition: "center 20%"
  // },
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
          -webkit-font-smoothing: antialiased;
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
        "inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13px] transition-all duration-300",
        light
          ? "bg-[#f1ece2] text-[#17130f] hover:bg-white"
          : "bg-[#17130f] text-[#f1ece2] hover:bg-[#2a241e]",
      ].join(" ")}
    >
      <span>Apply</span>
      <span aria-hidden="true">&rarr;</span>
    </a>
  );
}

function FounderPlaque({
  caption,
  heightClass = "h-[340px]",
  portrait = false,
}: {
  caption: string;
  heightClass?: string;
  portrait?: boolean;
}) {
  return (
    <div className={`relative w-full overflow-hidden bg-[#050505] ${heightClass}`}>
      <div
        className="absolute left-0 top-0 bg-[#8d4332]"
        style={{
          width: portrait ? "62%" : "86%",
          height: portrait ? "82%" : "86%",
          borderBottomRightRadius: portrait ? 160 : 220,
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
        <div>
          <div className="mb-3 text-[10px] leading-none text-[#d9cbbc]/70">◇</div>
          <p className="font-mono text-[8px] uppercase leading-[1.8] tracking-[0.28em] text-[#d9cbbc]/80">
            {caption}
          </p>
        </div>
      </div>
    </div>
  );
}

function FounderImage({
  image,
  caption,
  heightClass = "h-[340px]",
  portrait = false,
  objectPosition = "center",
  eager = false,
}: {
  image: FounderImageData;
  caption: string;
  heightClass?: string;
  portrait?: boolean;
  objectPosition?: string;
  eager?: boolean;
}) {
  if (!image.src) {
    return (
      <FounderPlaque
        caption={`${caption} - ${image.name}`}
        heightClass={heightClass}
        portrait={portrait}
      />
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

function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="space-y-4 border-t border-[#ddd2c5] pt-8 first:border-t-0 first:pt-0">
      <FounderImage
        image={member.image}
        caption={member.caption}
        heightClass="h-[430px]"
        portrait
        objectPosition={member.objectPosition || "center"}
      />

      <div className="space-y-2">
        <h3 className="f-editorial text-[32px] leading-none tracking-[-0.03em] text-[#17130f]">
          {member.name}
        </h3>
        <p className="font-mono text-[10px] uppercase leading-[1.6] tracking-[0.26em] text-[#7d7267]">
          {member.role}
        </p>
        <p className="text-[14px] leading-[1.9] text-[#4f463f]">{member.body}</p>
      </div>
    </article>
  );
}

export default function MobileLanding() {
  return (
    <main className="min-h-screen bg-[#f1ece2] pt-20 font-['Geist'] text-[#17130f] selection:bg-black/10">
      <FontStyles />
      <Navbar />

      <div className="mx-auto w-full max-w-[430px]">
        <section className="px-5 pb-12 pt-28">
          <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#766c62]">
            The Founder
          </p>

          <h1 className="mt-6 f-editorial text-[52px] leading-[0.94] tracking-[-0.05em] text-[#17130f]">
            I built Thybrid because{" "}
            <span className="f-editorial-italic">
              nothing
              <br />
              I tried worked.
            </span>
          </h1>

          <p className="mt-6 max-w-[21rem] text-[16px] leading-[1.85] text-[#4f463f]">
            Francis Lee. Founder, Thybrid. Built the environment he could not
            find anywhere else, and runs his own life inside it.
          </p>

          <div className="mt-7 flex flex-col items-start gap-4">
            <ApplyButton />
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8a7f74]">
              Every application is read personally.
            </p>
          </div>

          <div className="mt-12">
            <FounderImage
              image={FOUNDER_IMAGES.hero}
              caption="FRANCIS - FULL-BLEED PORTRAIT, DAYTIME, ON-SITE, MID-ACTION OR MID-STILLNESS"
              heightClass="h-[520px]"
              objectPosition="center 0%"
              eager
            />
          </div>
        </section>

        <section className="px-5 pb-12">
          <div className="border-t border-[#ddd2c5] pt-8">
            <div className="border-b border-[#ddd2c5] pb-6">
              <p className="relative pl-8 f-editorial-italic text-[26px] leading-[1.45] tracking-[-0.03em] text-[#3f3933]">
                <span className="f-editorial absolute left-0 top-[-6px] text-[68px] leading-none text-[#17130f]">
                  I
                </span>
                'm a founder. I built and run Wodii. Thybrid is the environment I
                built so I could keep building everything else.
              </p>
            </div>

            <div className="space-y-6 pt-8">
              {storyParagraphs.map((paragraph, index) => (
                <p key={index} className="text-[15px] leading-[1.95] text-[#4f463f]">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 space-y-4">
              <FounderImage
                image={FOUNDER_IMAGES.francisTraining}
                caption="FRANCIS TRAINING - SECONDARY IMAGE"
                heightClass="h-[360px]"
              />
              <FounderImage
                image={FOUNDER_IMAGES.francisOnsite}
                caption="FRANCIS ON-SITE - CANDID"
                heightClass="h-[360px]"
              />
            </div>
          </div>
        </section>

        <section className="border-t border-[#ddd2c5] px-5 py-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#766c62]">
            The Team
          </p>

          <h2 className="mt-4 f-editorial text-[42px] leading-[0.98] tracking-[-0.05em] text-[#17130f]">
            The people{" "}
            <span className="f-editorial-italic">who run the room.</span>
          </h2>

          <p className="mt-5 text-[15px] leading-[1.95] text-[#4f463f]">
            Thybrid is small by design. But the standard you walk into is held by
            a small, deliberate team. Every guest is known by everyone here.
            Nobody slips through the cracks because there are no cracks.
          </p>

          <div className="mt-8 space-y-8">
            {team.map((member) => (
              <TeamCard key={member.name} member={member} />
            ))}
          </div>
        </section>
      </div>

      <section className="bg-[#17130f] text-[#f1ece2]">
        <div className="mx-auto w-full max-w-[430px] px-5 py-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#9b9188]">
            The Mission
          </p>

          <div className="mt-6 max-w-[21rem] pl-8">
            <p className="relative f-editorial text-[36px] leading-[1.12] tracking-[-0.04em] text-[#f1ece2]">
              <span className="absolute left-[-32px] top-[-8px] text-[76px] leading-none">
                T
              </span>
              o build the environment high performers need{" "}
              <span className="f-editorial-italic">and cannot find.</span>
            </p>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto w-full max-w-[430px] px-5 py-16 text-center">
            <h2 className="mx-auto max-w-[18rem] f-editorial text-[46px] leading-[1.06] tracking-[-0.05em] text-[#f1ece2]">
              Applications are read personally.{" "}
              <span className="f-editorial-italic">Every one.</span>
            </h2>

            <div className="mt-8 flex flex-col items-center gap-4">
              <ApplyButton light />
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#a79d94]">
                By application. Reviewed personally within 24 hours.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <Footer />
        </div>
      </section>
    </main>
  );
}
