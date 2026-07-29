"use client";

import React, { useEffect } from "react";
import Footer from "@/app/rewire/components/Footer";
import Navbar from "@/app/rewire/components/NavbarMobile";

const STANDARD_IMAGES = {
  dawn: {
    name: "Dawn.jpg",
    src: "/assets/Dawn-a859c0a080b03419.jpg",
  },
  anthony: {
    name: "Anthony Test.JPG",
    src: "/assets/Anthony-20Test-20-e480aeecc98251cc.jpg",
  },
} as const;

type StandardImageData = {
  name: string;
  src: string;
};

const scheduleRows = [
  {
    time: "06:30",
    title: "Run",
    detail: "Road. Solo pace. Distance to guest.",
    why:
      "Sun on the eyes within an hour of waking calibrates circadian rhythm. Within a week, sleep deepens, hormones stabilise, energy curves out flatter through the day. The first decision is already made. You moved.",
  },
  {
    time: "07:00",
    title: "Combat",
    detail: "Striking, movement, conditioning. Boxing rings on-site. Coached.",
    why:
      "Train before you work and you stop negotiating with your standards later in the day. Combat compresses cognitive demand and physical demand into the same block. The closest analogue to what an operator does inside a market every day.",
  },
  {
    time: "08:30",
    title: "Breakfast",
    detail: "On the table. Performance-grade. Prepared on-site.",
    why:
      "Fixed timing removes one of the most expensive decisions of the day. Same time, same fuel, same rhythm. Your hormones stop running on uncertainty. Eating with the people you just trained with installs the social rhythm too.",
  },
  {
    time: "09:00",
    title: "Physical Standard",
    detail: "Strength and conditioning. Logged, measured, repeated weekly.",
    why:
      "Not a test to pass. A signal to read. The Standard is you showing up for yourself. The number that moves when the rest of the system is doing what it is supposed to. If the number does not move, we know exactly what to adjust.",
  },
  {
    time: "10:00-13:00",
    title: "Deep work block",
    detail: "Coworking floor open. Calls bookable. Quiet by default.",
    why:
      "Cognitive performance peaks 2-4 hours after waking. The schedule places your highest-leverage work inside that window. The phone is out of your pocket because the morning sessions trained you out of it. The room is the most inspirational room on-site.",
  },
  {
    time: "13:00",
    title: "Lunch",
    detail: "Light. Performance-grade. Prepared on-site.",
    why:
      "Light midday meal preserves cognitive output through the afternoon. Heavy lunches collapse the second half of the day. Yours does not.",
  },
  {
    time: "16:00-17:30",
    title: "Combat (afternoon)",
    detail: "Striking, sparring, technique. Coached.",
    why:
      "The afternoon combat block is where technique sharpens. Morning combat is for capacity and conditioning; afternoon combat is for skill. Slower, more technical, with full coaching attention. Two combat blocks a day is the fastest way to build a real fighter's body and a real fighter's mind.",
  },
  {
    time: "18:00+",
    title: "Recovery",
    detail: "Sauna. Ice bath. The 20-metre pool. Massage when needed.",
    why:
      "Recovery is half the training. Without it, training load compounds into burnout instead of capacity. Sauna and ice bath contrast accelerate adaptation. Sleep that night does the rest. Round One Coffee sits in the gap: unstructured, optional, often where the conversations happen.",
  },
  {
    time: "19:00",
    title: "Dinner",
    detail: "Quiet, shared, lights low.",
    why:
      "Three hours between dinner and sleep. Dim light from sundown onward triggers melatonin production. By 21:30 the system is already ramping toward sleep, not fighting it.",
  },
  {
    time: "21:30",
    title: "Wind-down",
    detail: "No structure. Devices already down. Most guests are asleep by ten.",
    why:
      "Eight hours of protected sleep is the most undervalued performance variable in the modern operator's life. Built in, not aspirational. The reason all of the above works is that the day beneath it does too.",
  },
] as const;

const arcSteps = [
  {
    label: "Week One",
    body:
      "The first two days are harder than expected, and never for the reason you expect. It is not the training. It is the silence. By day four sleep changes. By day seven the rhythm becomes a place you can live inside.",
  },
  {
    label: "Week Two",
    body:
      "The body catches up. Numbers move. Resting heart rate drops. The morning run stops feeling like a test. Most guests who came for a week extend here. They can feel something genuinely shifting and want to know what four weeks does.",
  },
  {
    label: "Week Four",
    body:
      "The operator who leaves is not the one who arrived. The work has not changed. The company has not changed. The problems waiting at home have not changed. The person carrying all of it has. That is the entire point.",
  },
] as const;

const faqs = [
  {
    q: '"Will I really get usable work done?"',
    a:
      "Yes. The coworking floor is the most inspirational room on-site. Fast, stable Wi-Fi, monitors, outlets, and a bookable meeting room. Most operators run their week sharper here than at home. Fewer interruptions, better-protected blocks.",
  },
  {
    q: '"Is there more training time than work time?"',
    a:
      "The opposite. There is more downtime than physical training. The structure makes work blocks more productive, not shorter. You are not pausing your company. You are running it from a sharper version of you.",
  },
  {
    q: '"What if my team needs me urgently?"',
    a:
      "You are reachable. The schedule is structured but not isolating. Emergencies do not have to wait. The work block protects deep focus; outside it, you are reachable for what genuinely cannot wait.",
  },
  {
    q: '"I have not trained in years. Will I be broken?"',
    a:
      "It will break you in a different way than you fear. By demanding more than you have asked of yourself in a while. But it rebuilds you. Coaches scale every session. There is a reason 72% of guests return or extend.",
  },
  {
    q: '"I have an old injury. Can I train?"',
    a:
      "Yes, please disclose it on the application so our coaches can modify plans around your current or previous injuries. We work a lot on keeping your body durable long term, not just for short term aesthetics.",
  },
  {
    q: '"What if I get sick or hurt on-site?"',
    a:
      "We have on-site support and can arrange medical care or transport when it is necessary.",
  },
] as const;

const leaveWith = [
  {
    title: "Your numbers.",
    body:
      "Strength, conditioning, sleep, resting heart rate. All tracked by professionals on site.",
  },
  {
    title: "Your rhythm.",
    body: "A schedule you can re-install at home without a coach.",
  },
  {
    title: "Your standard.",
    body: "Discipline as default, not as effort.",
  },
  {
    title: "Your peer group.",
    body: "A small number of operators who lived the same days you did.",
  },
] as const;

const trackedOutcomes = [
  "STRENGTH",
  "CONDITIONING",
  "SLEEP",
  "RESTING HEART RATE",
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
  image: StandardImageData;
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

export default function MobileStandard() {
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
      "A mobile editorial landing page for Thybrid's Daily Rhythm.",
    );
    upsertMeta(
      "viewport",
      "width=device-width, initial-scale=1, viewport-fit=cover",
    );
  }, []);

  return (
    <main className="bg-[#ede6db] pt-20 text-[#1b1713]">
      <FontStyles />
      <Navbar />

      <div className="mx-auto max-w-[508px] bg-[#f3ede3] font-['Geist']">
        <section className="border-b border-black/10 px-4 pb-12 pt-28">
          <p className="mb-8 text-[9px] uppercase tracking-[0.38em] text-black/65">
            The Daily Rhythm
          </p>

          <h1 className="f-editorial max-w-[430px] text-[clamp(3.2rem,10.4vw,5rem)] leading-[0.92] tracking-[-0.06em] text-[#1a1612]">
            Train before you work. Move before you think.{" "}
            <span className="f-editorial-italic">
              Set the standard before the world gets access to you.
            </span>
          </h1>

          <p className="mt-8 max-w-[330px] text-[14px] leading-[1.75] text-black/80">
            Every block in the schedule exists for a structural reason. Here is
            what each one does, and why it works.
          </p>

          <div className="mt-10 flex flex-col items-start gap-4">
            <a
              href="/apply"
              className="inline-flex items-center gap-2 rounded-full bg-[#1b1713] px-4 py-2.5 text-[11px] font-semibold text-[#f3ede3]"
            >
              Apply <span aria-hidden="true">→</span>
            </a>

            <p className="text-[9px] uppercase tracking-[0.28em] text-black/45">
              By application. Reviewed personally within 24 hours.
            </p>
          </div>
        </section>

        <section className="border-b border-black/10 px-4 py-7">
          <VisualImage
            image={STANDARD_IMAGES.dawn}
            caption="Sanctuary at dawn - road, training floor, pool, sea"
            heightClass="h-[260px]"
            objectPosition="center"
            eager
          />
        </section>

        <section className="border-b border-black/10 px-4 py-14">
          <p className="mb-8 text-[9px] uppercase tracking-[0.38em] text-black/55">
            One Day
          </p>

          <div className="space-y-6 text-[15px] leading-[1.9] text-black/80">
            <p>
              <span className="f-editorial mr-3 float-left text-[72px] leading-[0.78] text-[#1a1612]">
                0
              </span>
              6:30. The road is cool and quiet. You run. Some run two
              kilometres, some run eight. By the end of the week you&apos;ll
              know which one you are.
            </p>

            <p>
              Back, water, training floor. Combat starts at seven. Striking,
              movement, conditioning. No music you did not choose. No mirrors.
              The standard is the same for everyone in the room.
            </p>

            <p>
              Breakfast at half past eight. Food is decided for you.
              Performance-grade, real, the same rhythm for the whole floor. You
              eat with the people you trained with. The conversations at that
              table are why some guests extend.
            </p>

            <p>
              09:00 is Physical Standard. Strength and conditioning, logged,
              repeated weekly. The numbers move here. Week one becomes week two.
            </p>

            <p>
              From ten the day is yours. The coworking floor opens. Wi-Fi holds.
              Calls work. Most guests put in two to four hours of the sharpest
              deep work they&apos;ve run in months. The window that fragments at
              home is intact, because the environment protects it.
            </p>

            <p>
              Lunch is light. Afternoon combat runs from 16:00 to 17:30. Slower,
              more technical, the block where technique sharpens. Then recovery
              from 18:00 onward. Sauna, ice bath, the 20-metre pool, massage on
              the days you need it.
            </p>

            <p>
              Round One Coffee is open through the day. It&apos;s where the
              deals happen. Where founders find the operators they did not know
              they needed. Most of the lasting peer relationships at Thybrid
              start there, not on the training floor.
            </p>

            <p>
              Evening is unstructured. Some read. Some swim. Some sit by the
              water and do nothing for the first time in years. Dinner at seven.
              Lights low. You sleep hard. 06:30 comes again.
            </p>
          </div>
        </section>

        <section className="border-b border-black/10 px-4 py-16 text-center">
          <p className="mb-8 text-[9px] uppercase tracking-[0.38em] text-black/55">
            The Standard
          </p>

          <h2 className="f-editorial mx-auto max-w-[430px] text-[38px] leading-[1] tracking-[-0.05em] text-[#1a1612]">
            The Physical Standard is not a number to hit.{" "}
            <span className="f-editorial-italic">
              It is you, showing up for yourself.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-[355px] text-[13px] leading-[1.8] text-black/75">
            Every guest is measured on arrival. Strength, conditioning, basic
            capacity. Re-measured weekly. The number moves, or it does not. If
            it does not, the rest of the system is not working, and we adjust.
            There is no fitness test to pass to be admitted. The Standard is not
            why you came. It is the proof that you went.
          </p>
        </section>

        <section className="border-b border-black/10 px-4 py-16">
          <p className="mb-8 text-center text-[9px] uppercase tracking-[0.38em] text-black/55">
            The Schedule
          </p>

          <h2 className="f-editorial mx-auto max-w-[380px] text-center text-[36px] leading-[1.04] tracking-[-0.05em] text-[#1a1612]">
            Every block has a reason.{" "}
            <span className="f-editorial-italic">
              Nothing here is decorative.
            </span>
          </h2>

          <div className="mt-12 border-t border-black/35">
            {scheduleRows.map((row) => (
              <div
                key={row.time}
                className="grid grid-cols-[58px_minmax(0,0.95fr)_minmax(0,1.15fr)] gap-4 border-b border-black/10 py-5"
              >
                <div className="pt-1 text-[9px] font-medium tracking-[0.28em] text-black/65">
                  {row.time}
                </div>

                <div>
                  <h3 className="f-editorial text-[21px] leading-[1.05] tracking-[-0.03em] text-[#1a1612]">
                    {row.title}
                  </h3>

                  <p className="mt-2 text-[10px] leading-[1.65] text-black/55">
                    {row.detail}
                  </p>
                </div>

                <div>
                  <p className="text-[7px] uppercase tracking-[0.35em] text-[#9e573f]">
                    Why
                  </p>

                  <p className="mt-2 text-[10px] leading-[1.72] text-black/72">
                    {row.why}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="border-b border-black/10 bg-[#ebe5d9] px-4 py-10">
          <p className="mb-5 font-mono text-[9px] uppercase tracking-[0.3em] text-[#8b4331]">
            Application note
          </p>

          <p className="text-[15px] leading-[1.8] text-[#1a1a1a]">
            Yes, please disclose it on the application so our coaches can modify
            plans around your current or previous injuries. We work a lot on
            keeping your body durable long term, not just for short term
            aesthetics.
          </p>

          <p className="mt-5 text-[15px] leading-[1.8] text-[#1a1a1a]">
            We have on-site support and can arrange medical care or transport
            when it is necessary.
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
              dentity is the byproduct of{" "}
              <span className="f-editorial-italic">repeated structure.</span>
            </p>

            <div className="mt-8 space-y-6 text-[15px] leading-[1.9] text-black/78">
              <p>
                A week of this is a programme. Two weeks is a habit. Four weeks
                is identity. The reason most fitness experiences do not hold is
                they do not last long enough for the rhythm to install. And they
                do not give you a portable system to take home.
              </p>

              <p>
                Thybrid does both. The rhythm is identical for everyone in the
                room. Same time, same training, same food, same recovery, same
                sleep window. And it repeats every day. By week two the body
                stops needing the bell. By week four the rhythm follows you
                home.
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-black/10 bg-[#f4f1ea] px-6 py-20">
          <p className="mb-8 font-mono text-[9px] uppercase tracking-[0.38em] text-black/55">
            The Arc
          </p>

          <h2 className="f-editorial mb-16 max-w-[430px] text-[38px] leading-[1.05] tracking-[-0.05em] text-[#1a1a1a] md:text-[42px]">
            It will break you.{" "}
            <span className="f-editorial-italic">Then it rebuilds you.</span>
          </h2>

          <div className="flex flex-col gap-12">
            {arcSteps.map((step) => (
              <div key={step.label} className="border-t border-black/30 pt-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.34em] text-black/60">
                  {step.label}
                </p>

                <p className="mt-6 max-w-[500px] text-[15px] font-light leading-[1.7] text-black/80 md:text-[16px]">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-b border-black/10 px-4 py-16">
          <div className="flex flex-col gap-6">
            <VisualImage
              image={STANDARD_IMAGES.anthony}
              caption="Anthony Hassan portrait - volume crop, daylight"
              heightClass="h-[530px]"
              objectPosition="center"
            />

            <div>
              <p className="text-[8px] uppercase tracking-[0.34em] text-[#9e573f]">
                Week Four, Two Months Later
              </p>

              <blockquote className="f-editorial mt-6 text-[32px] leading-[1.16] tracking-[-0.04em] text-[#1a1612]">
                "I came for one month. Two months after I left, the habits are
                still there every time. The standard travelled home with me."
              </blockquote>

              <div className="mt-8 border-t border-black/20 pt-4">
                <p className="f-editorial text-[24px] leading-none text-[#1a1612]">
                  Anthony Hassan
                </p>

                <p className="mt-2 text-[9px] uppercase tracking-[0.3em] text-black/50">
                  Founder
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-black/10 px-4 py-16">
          <p className="mb-8 text-[9px] uppercase tracking-[0.38em] text-black/55">
            What It Actually Looks Like
          </p>

          <h2 className="f-editorial max-w-[440px] text-[40px] leading-[1.04] tracking-[-0.05em] text-[#1a1612]">
            For operators worried about leaving the work,{" "}
            <span className="f-editorial-italic">or breaking the body.</span>
          </h2>

          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10">
            {faqs.map((item) => (
              <div key={item.q} className="border-t border-black/10 pt-5">
                <h3 className="f-editorial-italic text-[21px] leading-[1.2] text-[#1a1612]">
                  {item.q}
                </h3>

                <p className="mt-4 text-[11px] leading-[1.9] text-black/78">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-b border-black/10 px-4 py-16">
          <p className="mb-8 text-[9px] uppercase tracking-[0.38em] text-black/55">
            What You Leave With
          </p>

          <div className="mb-10">
            <h2 className="f-editorial text-[34px] leading-[1.08] tracking-[-0.04em] text-[#1a1612]">
              Your numbers.{" "}
              <span className="f-editorial-italic">
                Strength - conditioning - sleep - resting heart rate.
              </span>
            </h2>

            <div className="mt-6 flex flex-wrap gap-2">
              {trackedOutcomes.map((item) => (
                <span
                  key={item}
                  className="border border-black/15 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#1a1612]"
                >
                  {item}
                </span>
              ))}
            </div>

            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-black">
              All tracked by professionals on site.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10">
            {leaveWith.slice(1).map((item) => (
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
            The system is the product. Everything else is delivery.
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
