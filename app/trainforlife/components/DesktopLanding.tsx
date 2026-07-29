"use client";

import React, { useEffect, useMemo, useState } from "react";
import Footer from "@/app/rewire/components/Footer";
import Navbar from "@/app/rewire/components/Navbar";
import { createTrainForLifeApplication } from "@/app/server";
import { trackMetaLead } from "@/app/component/MetaPixel";

type FormState = {
  fullName: string;
  email: string;
  whatsapp: string;
  location: string;
  social: string;
  company: string;
  bodySlip: string;
  hardestHit: string;
  triedBefore: string;
  fullCapacity: string;
  standardFit: string;
  whyNow: string;
  investmentReady: string;
  healthHistory: string;
  whyYou: string;
};

type FieldName = keyof FormState;

const initialForm: FormState = {
  fullName: "",
  email: "",
  whatsapp: "",
  location: "",
  social: "",
  company: "",
  bodySlip: "",
  hardestHit: "",
  triedBefore: "",
  fullCapacity: "",
  standardFit: "",
  whyNow: "",
  investmentReady: "",
  healthHistory: "",
  whyYou: "",
};

const TRAIN_FOR_LIFE_IMAGES = {
  hero: {
    name: "Francis Lee",
    src: "/assets/THYBRID-1157-cf1a94b3bbd6afec.jpg",
  },
  training: {
    name: "Training Floor",
    src: "/assets/THYBRID-1149-87fc705c51ca162f.jpg",
  },
  founderTraining: {
    name: "Francis Training",
    src: "/assets/Fran-20Train-202-20-92515f425da9cb45.jpg",
  },
  coworking: {
    name: "Co-working",
    src: "/assets/Co-working-20-822a911820adc5ef.jpg",
  },
  cta: {
    name: "cta",
    src: "/assets/THYBRID-1010-ac3f13188c089244.jpg",
  },
} as const;

const applicationGroups = [
  {
    id: "01",
    title: "Identity",
    fields: ["fullName", "email", "whatsapp", "location", "social"],
  },
  {
    id: "02",
    title: "Founder",
    fields: ["company", "bodySlip"],
  },
  {
    id: "03",
    title: "Pressure",
    fields: ["hardestHit", "triedBefore", "fullCapacity"],
  },
  {
    id: "04",
    title: "Commitment",
    fields: ["standardFit", "whyNow", "investmentReady"],
  },
  {
    id: "05",
    title: "Close",
    fields: ["healthHistory", "whyYou"],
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

        .f-editorial {
          font-family: 'EditorialNew', serif !important;
          -webkit-font-smoothing: antialiased;
        }

        .f-editorial-italic {
          font-family: 'EditorialNewItalic', serif !important;
          -webkit-font-smoothing: antialiased;
        }

        html {
          scroll-behavior: smooth;
          background: #f3ede3;
        }

        body {
          margin: 0;
          background: #f3ede3;
        }

        input::placeholder,
        textarea::placeholder {
          color: rgba(26, 22, 18, 0.36);
        }
      `,
    }}
  />
);

function TrainImage({
  image,
  height = "h-[520px]",
  objectPosition = "center",
  className = "",
}: {
  image: { name: string; src: string };
  height?: string;
  objectPosition?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-[#d8d0c6] ${height} ${className}`}
    >
      <img
        src={image.src}
        alt={image.name}
        className="h-full w-full object-cover"
        style={{ objectPosition }}
        loading={height === "h-[680px]" ? "eager" : "lazy"}
      />
    </div>
  );
}

function FieldLabel({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-3 block text-[10px] uppercase tracking-[0.28em] text-black/46">
        {label}
      </span>
      {children}
    </label>
  );
}

const DesktopLanding = () => {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    document.title = "Train For Life | The Hybrid Founder";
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
      "Train For Life is private 1:1 coaching for founders who refuse to trade their body for the business.",
    );
    upsertMeta(
      "viewport",
      "width=device-width, initial-scale=1, viewport-fit=cover",
    );
  }, []);

  const completedFields = useMemo(() => {
    return Object.values(form).filter((value) => value.trim().length > 0).length;
  }, [form]);

  const progress = Math.round(
    (completedFields / Object.keys(initialForm).length) * 100,
  );

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name as FieldName]: value }));
  };

  const scrollToApplication = () => {
    const target = document.getElementById("application");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !form.fullName ||
      !form.email ||
      !form.whatsapp ||
      !form.location ||
      !form.company ||
      !form.whyYou
    ) {
      alert("Please complete the required fields before submitting.");
      return;
    }

    setSubmitting(true);
    setSubmitError("");

    try {
      await createTrainForLifeApplication(form);
      trackMetaLead("Train For Life Application");

      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("Could not submit Train For Life application:", error);
      setSubmitError("Could not submit your application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "h-14 w-full border border-[#d0c8b9] bg-[#eee9df] px-5 text-[14px] text-[#15130f] outline-none placeholder:text-[#aaa093] transition focus:border-[#15130f]";

  const textareaClass =
    "w-full resize-none border border-[#d0c8b9] bg-[#eee9df] px-5 py-5 text-[14px] leading-[1.7] text-[#15130f] outline-none placeholder:text-[#aaa093] transition focus:border-[#15130f]";

  return (
    <main className="min-h-screen bg-[#f3ede3] text-[#1a1612] selection:bg-[#15130f] selection:text-[#f3ede3]">
      <FontStyles />
      <Navbar />

      <section className="border-b border-black/10">
        <div className="mx-auto max-w-[1440px] px-6 pt-24 md:px-10">
          <div className="mb-16 max-w-[1200px]">
            <p className="mb-12 text-[12px] font-semibold uppercase tracking-[0.12em] text-black">
              Train For Life
            </p>

            <h1 className="f-editorial text-[72px] leading-[0.88] tracking-[-0.04em] text-[#181410] md:text-[112px]">
              A private standard <br className="hidden md:block" />
              <span className="f-editorial-italic text-[#181410]/80">
                for founders
              </span>{" "}
              who still have to build.
            </h1>

            <div className="mt-16 flex flex-col justify-between gap-12 lg:flex-row lg:items-end">
              <div className="flex max-w-[880px] flex-col gap-8 md:flex-row md:gap-12">
                <p className="max-w-[460px] text-[18px] leading-[1.6] text-black/80 md:text-[21px]">
                  Private 1:1 coaching with The Hybrid Founder. Five clients.
                  By application. Built for the founder whose business grew
                  faster than their physical standard.
                </p>

                <div className="border-l border-black/10 pl-8">
                  <p className="text-[10px] uppercase leading-[2.2] tracking-[0.25em] text-black/80">
                    No public pricing. <br />
                    No checkout. <br />
                    No Typeform. <br />
                    <span className="font-medium text-black/90 underline decoration-red-500 decoration-wavy underline-offset-4">
                      One native application.
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start gap-4">
                <button
                  type="button"
                  onClick={scrollToApplication}
                  className="inline-flex items-center gap-3 rounded-full bg-[#181410] px-8 py-4 text-[13px] font-medium text-[#f3ede3] transition-transform hover:scale-[1.02]"
                >
                  Apply <span aria-hidden="true">→</span>
                </button>

                <p className="text-left text-[10px] uppercase tracking-[0.3em] text-black">
                  Every application is read personally.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full">
          <TrainImage
            image={TRAIN_FOR_LIFE_IMAGES.hero}
            height="h-[700px]"
            objectPosition="center 40%"
          />
        </div>

        <div className="mx-auto max-w-[1440px] px-6 pb-14 md:px-10">
          <div className="mt-16 grid grid-cols-2 border-y border-black/10 lg:grid-cols-4">
            {[
              ["01", "Founder-aware coaching"],
              ["02", "Five active clients"],
              ["03", "Built around business pressure"],
              ["04", "Standard held for years"],
            ].map(([number, label]) => (
              <div
                key={number}
                className="border-b border-black/10 px-6 py-8 last:border-b-0 lg:border-b-0 lg:border-r lg:py-6 lg:last:border-r-0"
              >
                <p className="font-semibold text-[10px] text-black">
                  {number}
                </p>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-black">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-black/10">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 lg:py-32">
          <div className="mb-16 flex flex-col justify-between border-b border-black/10 pb-16 lg:mb-24 lg:flex-row lg:items-start">
            <h2 className="f-editorial max-w-[900px] text-[64px] leading-[0.85] tracking-[-0.04em] text-[#181410] md:text-[112px]">
              The trade-off is{" "}
              <span className="f-editorial-italic text-black/40">
                not real.
              </span>
            </h2>

            <p className="mt-8 text-[12px] font-semibold uppercase tracking-[0.12em] text-black lg:mt-4">
              The Point
            </p>
          </div>

          <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div className="flex flex-col justify-between gap-16 lg:py-8">
              <p className="max-w-[420px] text-[18px] leading-[1.8] text-black/80">
                The body does not have to become the{" "}
                <span className="font-semibold text-black">
                  cost of the company
                </span>
                . The problem is{" "}
                <span className="font-semibold text-black">not discipline</span>
                . It is{" "}
                <span className="font-semibold text-black">
                  context, pressure, rhythm
                </span>
                , and the absence of a system built for the founder’s actual
                week.
              </p>

              <div className="w-full bg-black/5">
                <TrainImage
                  image={TRAIN_FOR_LIFE_IMAGES.founderTraining}
                  height="h-[400px] lg:h-[460px]"
                  objectPosition="center"
                  className="w-full object-cover"
                />
              </div>

              <div className="border-l-2 border-[#181410] pl-6">
                <p className="f-editorial-italic max-w-[360px] text-[26px] leading-[1.35] text-[#181410]">
                  Capacity, not abs. A body that supports the business instead
                  of quietly being spent by it.
                </p>
              </div>
            </div>

            <div className="h-full w-full bg-black/5">
              <TrainImage
                image={TRAIN_FOR_LIFE_IMAGES.training}
                height="h-[600px] lg:h-[960px]"
                objectPosition="25% center"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-black/10">
        <div className="mx-auto max-w-[1440px] px-10 py-24">
          <div className="grid grid-cols-[420px_1fr] gap-16">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-black">
                The Coaching Arm
              </p>

              <h2 className="f-editorial mt-8 text-[70px] leading-[0.96] tracking-[-0.06em] text-[#1a1612]">
                Not a sprint.{" "}
                <span className="f-editorial-italic">A held standard.</span>
              </h2>
            </div>

            <div className="grid grid-cols-3 gap-0 border border-black/10">
              {[
                {
                  id: "I.",
                  title: "Founder-aware",
                  body: "Built around inconsistent time, travel, decision fatigue, and pressure.",
                },
                {
                  id: "II.",
                  title: "Selective",
                  body: "Five clients. Application reviewed personally. Fit matters more than volume.",
                },
                {
                  id: "III.",
                  title: "Long-term",
                  body: "A standard you hold for years. Not a transformation challenge.",
                },
              ].map((item) => (
                <article
                  key={item.id}
                  className="min-h-[360px] border-r border-black/10 p-8 last:border-r-0"
                >
                  <p className="text-[10px] uppercase tracking-[0.34em] text-[#9f583f]">
                    {item.id}
                  </p>

                  <h3 className="f-editorial mt-16 text-[42px] leading-none tracking-[-0.045em]">
                    {item.title}
                  </h3>

                  <p className="mt-6 text-[15px] leading-[1.8] text-black/70">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="application"
        className="border-b border-black/10 px-8 py-24 md:px-16 lg:px-24"
      >
        <div className="mx-auto grid max-w-[1320px] grid-cols-[360px_1fr] gap-20">
          <aside className="sticky top-32 h-fit">
            <p className="mb-8 text-[12px] font-semibold uppercase tracking-[0.12em] text-black">
              Application
            </p>

            <h2 className="f-editorial text-[66px] leading-[0.94] tracking-[-0.055em] text-[#17140f]">
              One of five{" "}
              <span className="f-editorial-italic">coaching spots.</span>
            </h2>

            <p className="mt-8 text-[14px] leading-[1.75] text-[#312d25]">
              This is the doorway. No separate funnel. No checkout. No public
              price block. The application is the filter.
            </p>

            <div className="mt-12 h-[1px] w-full bg-[#d4cec0]">
              <div
                className="h-full bg-black transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-5 flex items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-black">
                {progress}% complete
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-black">
                Reviewed personally
              </span>
            </div>

            <div className="mt-12 border-t border-black/10 pt-6">
              {applicationGroups.map((group) => (
                <a
                  key={group.id}
                  href={`#group-${group.id}`}
                  className="flex items-center justify-between border-b border-black/10 py-4 text-[10px] uppercase tracking-[0.28em] text-black/52"
                >
                  <span>{group.title}</span>
                  <span>{group.id}</span>
                </a>
              ))}
            </div>
          </aside>

          {submitted ? (
            <div className="border border-[#d4cec0] bg-[#e1dbcf] px-12 py-12">
              <p className="mb-8 font-mono text-[10px] uppercase tracking-[0.28em] text-[#9a3f2d]">
                Application Received
              </p>

              <h2 className="f-editorial max-w-[780px] text-[62px] leading-[1.02] tracking-[-0.05em] text-[#17140f]">
                Every application is read personally.
              </h2>

              <p className="mt-8 max-w-[680px] text-[17px] leading-[1.85] text-black/72">
                If it is a fit, you will hear back within 24-48 hours to
                arrange a short call. If now is not the right time, you will
                hear that too.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setSubmitError("");
                  setForm(initialForm);
                }}
                className="mt-10 rounded-full bg-[#15130f] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f3efe5]"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="border border-[#d4cec0] bg-[#e1dbcf]"
            >
              <div className="grid grid-cols-[1fr_160px] border-b border-[#d4cec0]">
                <div className="px-12 py-10">
                  <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-black">
                    train_for_life
                  </p>
                </div>
                <div className="border-l border-[#d4cec0] px-8 py-10 text-right">
                  <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-black">
                    Native
                  </p>
                </div>
              </div>

              <div
                id="group-01"
                className="grid grid-cols-[180px_1fr] border-b border-[#d4cec0]"
              >
                <div className="border-r border-[#d4cec0] p-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-black/46">
                    01
                  </p>
                  <h3 className="f-editorial mt-8 text-[42px] leading-none tracking-[-0.04em]">
                    Identity
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-5 p-8">
                  <FieldLabel label="Full name *">
                    <input
                      name="fullName"
                      value={form.fullName}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Type your full name..."
                    />
                  </FieldLabel>
                  <FieldLabel label="Email *">
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="you@example.com"
                    />
                  </FieldLabel>
                  <FieldLabel label="WhatsApp with country code *">
                    <input
                      name="whatsapp"
                      value={form.whatsapp}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="+44..."
                    />
                  </FieldLabel>
                  <FieldLabel label="City, country, timezone *">
                    <input
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="London, UK, GMT"
                    />
                  </FieldLabel>
                  <div className="col-span-2">
                    <FieldLabel label="Instagram or LinkedIn">
                      <input
                        name="social"
                        value={form.social}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Optional"
                      />
                    </FieldLabel>
                  </div>
                </div>
              </div>

              <div
                id="group-02"
                className="grid grid-cols-[180px_1fr] border-b border-[#d4cec0]"
              >
                <div className="border-r border-[#d4cec0] p-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-black/46">
                    02
                  </p>
                  <h3 className="f-editorial mt-8 text-[42px] leading-none tracking-[-0.04em]">
                    Founder
                  </h3>
                </div>

                <div className="space-y-5 p-8">
                  <FieldLabel label="What are you building? *">
                    <textarea
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      rows={6}
                      className={textareaClass}
                      placeholder="The company, the stage, the pressure, and what it asks of you."
                    />
                  </FieldLabel>
                  <FieldLabel label="Where has your body slipped while the business grew?">
                    <textarea
                      name="bodySlip"
                      value={form.bodySlip}
                      onChange={handleChange}
                      rows={6}
                      className={textareaClass}
                      placeholder="Energy, sleep, strength, stress, routine, travel, injuries."
                    />
                  </FieldLabel>
                </div>
              </div>

              <div
                id="group-03"
                className="grid grid-cols-[180px_1fr] border-b border-[#d4cec0]"
              >
                <div className="border-r border-[#d4cec0] p-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-black/46">
                    03
                  </p>
                  <h3 className="f-editorial mt-8 text-[42px] leading-none tracking-[-0.04em]">
                    Pressure
                  </h3>
                </div>

                <div className="space-y-5 p-8">
                  <FieldLabel label="Which hits hardest right now?">
                    <select
                      name="hardestHit"
                      value={form.hardestHit}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Select one</option>
                      <option value="Chronic stress">Chronic stress</option>
                      <option value="Time that is never yours">
                        Time that is never yours
                      </option>
                      <option value="Travel that breaks routine">
                        Travel that breaks routine
                      </option>
                      <option value="Decision fatigue">Decision fatigue</option>
                    </select>
                  </FieldLabel>
                  <FieldLabel label="What have you tried, and why has it not stuck?">
                    <textarea
                      name="triedBefore"
                      value={form.triedBefore}
                      onChange={handleChange}
                      rows={6}
                      className={textareaClass}
                    />
                  </FieldLabel>
                  <FieldLabel label="What would full capacity change for you — in the business and at home?">
                    <textarea
                      name="fullCapacity"
                      value={form.fullCapacity}
                      onChange={handleChange}
                      rows={6}
                      className={textareaClass}
                    />
                  </FieldLabel>
                </div>
              </div>

              <div
                id="group-04"
                className="grid grid-cols-[180px_1fr] border-b border-[#d4cec0]"
              >
                <div className="border-r border-[#d4cec0] p-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-black/46">
                    04
                  </p>
                  <h3 className="f-editorial mt-8 text-[42px] leading-none tracking-[-0.04em]">
                    Fit
                  </h3>
                </div>

                <div className="space-y-5 p-8">
                  <FieldLabel label="Train For Life is a standard you hold for years. Is that what you want?">
                    <select
                      name="standardFit"
                      value={form.standardFit}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Select one</option>
                      <option value="Yes, that is exactly it">
                        Yes, that is exactly it
                      </option>
                      <option value="I want it, but I am unsure">
                        I want it, but I am unsure
                      </option>
                      <option value="I want a quick fix">
                        I want a quick fix
                      </option>
                    </select>
                  </FieldLabel>
                  <FieldLabel label="Why now? What made this the moment?">
                    <textarea
                      name="whyNow"
                      value={form.whyNow}
                      onChange={handleChange}
                      rows={6}
                      className={textareaClass}
                    />
                  </FieldLabel>
                  <FieldLabel label="Are you ready to invest if it is the right fit?">
                    <select
                      name="investmentReady"
                      value={form.investmentReady}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">Select one</option>
                      <option value="Yes, if it is right">
                        Yes, if it is right
                      </option>
                      <option value="I would want the numbers first">
                        I would want the numbers first
                      </option>
                      <option value="Not right now">Not right now</option>
                    </select>
                  </FieldLabel>
                </div>
              </div>

              <div id="group-05" className="grid grid-cols-[180px_1fr]">
                <div className="border-r border-[#d4cec0] p-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-black/46">
                    05
                  </p>
                  <h3 className="f-editorial mt-8 text-[42px] leading-none tracking-[-0.04em]">
                    Close
                  </h3>
                </div>

                <div className="space-y-5 p-8">
                  <FieldLabel label="Anything I should know about your health, injuries, or training history?">
                    <textarea
                      name="healthHistory"
                      value={form.healthHistory}
                      onChange={handleChange}
                      rows={6}
                      className={textareaClass}
                    />
                  </FieldLabel>
                  <FieldLabel label="Why you, for one of five spots? *">
                    <textarea
                      name="whyYou"
                      value={form.whyYou}
                      onChange={handleChange}
                      rows={7}
                      className={textareaClass}
                      placeholder="No performance. Just the truth."
                    />
                  </FieldLabel>
                </div>
              </div>

              <div className="flex items-center justify-between gap-6 border-t border-[#d4cec0] px-12 py-9">
                <div>
                  <p className="max-w-[460px] text-[11px] uppercase tracking-[0.22em] text-black/46">
                    Submits as coaching-lead. UTM/source should be captured by
                    the integration layer.
                  </p>

                  {submitError && (
                    <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-[#9a3f2d]">
                      {submitError}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-full bg-[#15130f] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f3efe5] transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {submitting ? "Submitting..." : "Submit Application →"}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      <section className="bg-[#f3ede3] text-[#181410]">
        <div className="grid grid-cols-1 lg:min-h-[800px] lg:grid-cols-3 lg:divide-x lg:divide-black/10">
          <div className="relative h-[400px] w-full bg-black/5 lg:h-auto">
            <TrainImage
              image={TRAIN_FOR_LIFE_IMAGES.cta}
              height="h-full"
              objectPosition="0% center"
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 hover:opacity-90"
            />
            <div className="absolute bottom-4 left-6 hidden lg:block">
              <p className="font-mono text-[9px] text-[#FCFAF8]/70 mix-blend-difference">
                Fig 04.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center px-8 py-24 text-center md:px-12 lg:px-16 lg:py-16">
            <p className="mb-8 text-[10px] font-bold uppercase tracking-[0.4em] text-black/50">
              Confirmation
            </p>

            <h2 className="f-editorial text-[56px] leading-[0.9] tracking-[-0.04em] text-[#181410] xl:text-[72px]">
              The application protects <br />
              <span className="f-editorial-italic text-black/50">
                the standard.
              </span>
            </h2>

            <p className="mt-10 max-w-[400px] text-[17px] leading-[1.8] text-black/70">
              If it is a fit, you will hear back within{" "}
              <span className="font-semibold text-black">24-48 hours</span>. If
              now is not the right time, you will hear that too.
            </p>

            <button
              type="button"
              onClick={scrollToApplication}
              className="group mt-14 inline-flex items-center gap-3 rounded-full bg-[#181410] px-10 py-4 text-[12px] font-medium uppercase tracking-[0.2em] text-[#f3ede3] transition-transform hover:scale-[1.02]"
            >
              Apply{" "}
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </button>
          </div>

          <div className="relative h-[400px] w-full bg-black/5 lg:h-auto">
            <TrainImage
              image={TRAIN_FOR_LIFE_IMAGES.cta}
              height="h-full"
              objectPosition="80% center"
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 hover:opacity-90"
            />
            <div className="absolute bottom-4 right-6 hidden text-right lg:block">
              <p className="font-mono text-[9px] text-[#FCFAF8]/70 mix-blend-difference">
                Fig 05.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default DesktopLanding;