"use client";

import React, { useEffect } from "react";
import Footer from "@/app/rewire/components/Footer";
import Navbar from "@/app/rewire/components/Navbar";

/**
 * Put all founder story image links here.
 * Keep the `name` as the file/reference name, then paste the final image link in `src`.
 */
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

const team = [
  {
    name: "Francis Lee",
    role: "Founder",
    body:
      "Built the environment. Sets the standard. Reads every application personally.",
    image: FOUNDER_IMAGES.francis,
  },
  // {
  //   name: "Kate",
  //   role: "Head of Operations & Experience",
  //   body:
  //     "Owns the floor. Every detail of your stay runs through her. If the experience is consistent, it is because she made it that way.",
  //   image: FOUNDER_IMAGES.kate,
  // },
  // {
  //   name: "Prince",
  //   role: "Head of Admissions & Partnerships",
  //   body:
  //     "Reviews applications alongside Francis. Holds the gate that protects the room.",
  //   image: FOUNDER_IMAGES.prince,
  // },
  {
    name: "Samantha",
    role: "Brand & Communications",
    body:
      "Owns how Thybrid shows up in the world. Every word, every image, every line you have read on this site.",
    image: FOUNDER_IMAGES.samantha,
  },
  // {
  //   name: "Ross",
  //   role: "Admissions & Client Experience",
  //   body:
  //     "First person you will speak to. Walks every applicant from first contact through to their first 06:30, and stays close throughout the stay.",
  //   image: FOUNDER_IMAGES.ross,
  // },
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

function FounderPlaque({
  text,
  height = "h-[340px]",
  reversed = false,
}: {
  text: string;
  height?: string;
  reversed?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden bg-black ${height}`}>
      <div
        className={`absolute top-0 h-full w-[78%] rounded-r-[999px] bg-[#9f583f] ${
          reversed ? "right-[-28%] scale-x-[-1]" : "left-[-28%]"
        }`}
      />
      <div className="absolute inset-0 flex items-center justify-center px-8">
        <p className="text-center text-[10px] uppercase tracking-[0.42em] text-[#f3ede3]/68">
          {text}
        </p>
      </div>
    </div>
  );
}

function FounderImage({
  image,
  fallbackText,
  height = "h-[340px]",
  reversed = false,
  objectPosition = "center",
}: {
  image: { name: string; src: string };
  fallbackText: string;
  height?: string;
  reversed?: boolean;
  objectPosition?: string;
}) {
  if (!image.src) {
    return (
      <FounderPlaque
        text={`${fallbackText} — ${image.name}`}
        height={height}
        reversed={reversed}
      />
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#d8d0c6] ${height}`}>
      <img
        src={image.src}
        alt={image.name}
        className="h-full w-full object-cover"
        style={{ objectPosition }}
        loading={height === "h-[500px]" ? "eager" : "lazy"}
      />
    </div>
  );
}

function TeamCard({
  person,
  index,
}: {
  person: (typeof team)[number];
  index: number;
}) {
  return (
    <article>
      <FounderImage
        image={person.image}
        fallbackText={`${index === 0 ? "Francis Lee" : person.name} - portrait`}
        height="h-[630px]"
      />

      <div className="mt-5">
        <h3 className="f-editorial text-[34px] leading-none text-[#1a1612]">
          {person.name}
        </h3>

        <p className="mt-2 text-[9px] uppercase tracking-[0.34em] text-black/48">
          {person.role}
        </p>

        <p className="mt-4 text-[14px] leading-[1.8] text-black/76">
          {person.body}
        </p>
      </div>
    </article>
  );
}

export default function DesktopLanding() {
  useEffect(() => {
    document.title = "Founder’s Story | Thybrid Training Centre";
    document.documentElement.lang = "en";

    const upsertMeta = (
      selector: string,
      attrs: Record<string, string>,
      appendToHead = true,
    ) => {
      let tag = document.head.querySelector(selector) as
        | HTMLMetaElement
        | HTMLLinkElement
        | null;

      if (!tag && appendToHead) {
        const tagName = selector.startsWith("link") ? "link" : "meta";
        tag = document.createElement(tagName) as
          | HTMLMetaElement
          | HTMLLinkElement;
        document.head.appendChild(tag);
      }

      if (!tag) return;

      for (const [key, value] of Object.entries(attrs)) {
        tag.setAttribute(key, value);
      }
    };

    upsertMeta('meta[name="description"]', {
      name: "description",
      content:
        "Francis Lee's founder story and the environment philosophy behind Thybrid.",
    });
    upsertMeta('meta[name="viewport"]', {
      name: "viewport",
      content: "width=device-width, initial-scale=1, viewport-fit=cover",
    });
    upsertMeta('meta[property="og:title"]', {
      property: "og:title",
      content: "Founder’s Story | Thybrid Training Centre",
    });
    upsertMeta('meta[property="og:description"]', {
      property: "og:description",
      content:
        "The founder story behind Thybrid and the environment built to hold a higher standard.",
    });
    upsertMeta('meta[property="og:type"]', {
      property: "og:type",
      content: "website",
    });
  }, []);

  return (
    <main className="bg-[#f3ede3] text-[#1a1612]">
      <FontStyles />
      <Navbar />

      <section className="border-b border-black/10">
        <div className="mx-auto max-w-[1440px] px-10 pb-16 pt-28">
          <p className="text-[10px] uppercase tracking-[0.4em] text-black/52">
            The Founder
          </p>

          <div className="mt-10">
            <h1 className="f-editorial max-w-[980px] text-[94px] leading-[0.92] tracking-[-0.065em] text-[#181410]">
              I built Thybrid because{" "}
              <span className="f-editorial-italic">nothing</span>
              <br />
              <span className="f-editorial-italic">I tried worked.</span>
            </h1>

            <p className="mt-8 max-w-[620px] text-[20px] leading-[1.7] text-black/76">
              Francis Lee. Founder, Thybrid. Built the environment he could not
              find anywhere else, and runs his own life inside it.
            </p>

            <div className="mt-10 flex items-center gap-6">
              <a
                href="/apply"
                className="inline-flex items-center gap-2 rounded-full bg-[#181410] px-5 py-3 text-[13px] font-medium text-[#f3ede3]"
              >
                Apply <span aria-hidden="true">→</span>
              </a>
              <p className="text-[10px] uppercase tracking-[0.34em] text-black/46">
                Every application is read personally.
              </p>
            </div>
          </div>
        </div>

        <FounderImage
          image={FOUNDER_IMAGES.hero}
          fallbackText="Francis - full-bleed portrait, daytime, on-site, mid-action or mid-stillness"
          height="h-[700px]"
          objectPosition="center 0%"
        />
      </section>

      <section className="border-b border-black/10">
        <div className="mx-auto max-w-[980px] px-10 py-20">
          <div className="max-w-[860px]">
            <p className="f-editorial text-[42px] leading-[1.18] tracking-[-0.045em] text-[#1a1612]">
              <span className="mr-3 inline-block align-top text-[110px] leading-[0.72]">
                I
              </span>
              <span className="f-editorial-italic">
                ’m a founder. I built and run Wodii. Thybrid is the environment
                I built so I could keep building everything else.
              </span>
            </p>
          </div>

          <div className="mt-10 border-t border-black/10 pt-10">
            <div className="max-w-[760px] space-y-10 text-[20px] leading-[1.75] text-black/78">
              <p>I built Thybrid because nothing I tried worked.</p>

              <p>
                Not the gyms. Not the camps. Not the fitness retreats packaged
                for executives. Not the wellness weeks. I would go, I would feel
                something for a few days, I would come home, and inside two
                weeks the standard would erode back to whatever the environment
                around me allowed.
              </p>

              <p>
                I&apos;m not unusual. Almost every operator I know lives the same
                loop. They train in bursts, recover badly, sleep with the phone
                next to the bed, push hard for a year, then break. The cycle is
                so common we mistake it for normal.
              </p>

              <p>
                The realisation took longer than it should have. It isn&apos;t a
                discipline problem. It&apos;s an environment problem. Hold someone
                inside the right environment for long enough and the behaviour
                holds without effort. Pull them out and it erodes regardless of
                how serious they are. So I stopped trying to solve it with
                willpower and started building the environment.
              </p>

              <p>
                I chose Sam Roi Yot because the rhythm needs the right
                environment to hold. Mountains behind. Sea in front. Quiet
                roads. Two hours from Bangkok. Close enough to be reachable, far
                enough to be unbroken. You can&apos;t run this in a city. You
                can&apos;t run it next to a beach bar circuit. The location does
                work the schedule cannot.
              </p>

              <p>
                The schedule is mine. The training is mine. The coworking floor
                is where I run my own work. I&apos;m not an absentee founder. The
                standard you walk into is the one I hold myself to.
              </p>

              <p>
                If you read this and recognise yourself, the loop, the leak,
                the gap between what you&apos;re capable of and what your week
                actually contains, Thybrid is for you. Apply. I&apos;ll read it
                personally. If you want it softer than it is, we are not for
                you. That&apos;s by design.
              </p>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-12">
            <FounderImage
              image={FOUNDER_IMAGES.francisTraining}
              fallbackText="Francis training - secondary image"
              height="h-[360px]"
            />
            <FounderImage
              image={FOUNDER_IMAGES.francisOnsite}
              fallbackText="Francis on-site - candid"
              height="h-[360px]"
              reversed
            />
          </div>
        </div>
      </section>

      <section className="border-b border-black/10">
        <div className="mx-auto max-w-[1440px] px-10 py-20">
          <p className="text-[10px] uppercase tracking-[0.34em] text-black/50">
            The Team
          </p>

          <h2 className="f-editorial mt-8 max-w-[700px] text-[70px] leading-[0.98] tracking-[-0.055em] text-[#1a1612]">
            The people <span className="f-editorial-italic">who run the room.</span>
          </h2>

          <p className="mt-8 max-w-[760px] text-[21px] leading-[1.8] text-black/76">
            Thybrid is small by design. But the standard you walk into is held
            by a small, deliberate team. Every guest is known by everyone here.
            Nobody slips through the cracks because there are no cracks.
          </p>

          {/* Replaced the rigid grid blocks with a single centered Flexbox */}
          <div className="mt-14 flex flex-wrap justify-center gap-7">
            {team.map((person, index) => (
              <div 
                key={person.name} 
                /* Calculates exact width to match your previous 3-column grid */
                className="w-[calc((100%-56px)/3)] min-w-[300px]" 
              >
                <TeamCard person={person} index={index} />
              </div>
            ))}
          </div>
          
        </div>
      </section>

      <section className="bg-[#17130f] text-[#f3ede3]">
        <div className="mx-auto max-w-[1440px] px-10 py-20">
          <p className="text-[10px] uppercase tracking-[0.34em] text-white/42">
            The Mission
          </p>

          <div className="mt-8 max-w-[920px]">
            <p className="f-editorial text-[54px] leading-[1.18] tracking-[-0.05em] text-[#f3ede3]">
              <span className="mr-3 inline-block align-top text-[112px] leading-[0.72]">
                T
              </span>
              o build the environment high performers need{" "}
              <span className="f-editorial-italic">and cannot find.</span>
            </p>
          </div>
        </div>

        <div className="border-t border-white/12">
          <div className="mx-auto max-w-[1120px] px-10 py-24 text-center">
            <h2 className="f-editorial mx-auto max-w-[760px] text-[66px] leading-[1.08] tracking-[-0.055em] text-[#f3ede3]">
              Applications are read personally.{" "}
              <span className="f-editorial-italic">Every one.</span>
            </h2>

            <a
              href="/apply"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-[#f3ede3] px-7 py-3 text-[13px] font-medium text-[#17130f]"
            >
              Apply <span aria-hidden="true">→</span>
            </a>

            <p className="mt-6 text-[10px] uppercase tracking-[0.34em] text-white/48">
              By application. Reviewed personally within 24 hours.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
