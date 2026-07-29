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
  height = "h-[420px]",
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
        loading="lazy"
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
      <span className="mb-3 block text-[9px] font-semibold uppercase tracking-[0.24em] text-black/48">
        {label}
      </span>
      {children}
    </label>
  );
}

const MobileLanding = () => {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    document.title = "Train For Life | The Hybrid Founder";
    document.documentElement.lang = "en";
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
    "h-14 w-full border border-[#d0c8b9] bg-[#eee9df] px-4 text-[14px] text-[#15130f] outline-none placeholder:text-[#aaa093] transition focus:border-[#15130f]";

  const textareaClass =
    "w-full resize-none border border-[#d0c8b9] bg-[#eee9df] px-4 py-4 text-[14px] leading-[1.7] text-[#15130f] outline-none placeholder:text-[#aaa093] transition focus:border-[#15130f]";

  return (
    <main className="min-h-screen overflow-hidden bg-[#f3ede3] text-[#1a1612] selection:bg-[#15130f] selection:text-[#f3ede3]">
      <FontStyles />
      <Navbar />

      <section className="border-b border-black/10">
        <div className="px-5 pb-10 pt-24">
          <p className="mb-8 text-[11px] font-semibold uppercase tracking-[0.14em] text-black">
            Train For Life
          </p>

          <h1 className="f-editorial text-[62px] leading-[0.88] tracking-[-0.045em] text-[#181410]">
            A private standard{" "}
            <span className="f-editorial-italic text-black/58">
              for founders
            </span>{" "}
            who still have to build.
          </h1>

          <p className="mt-9 text-[17px] leading-[1.65] text-black/78">
            Private 1:1 coaching with The Hybrid Founder. Five clients. By
            application. Built for the founder whose business grew faster than
            their physical standard.
          </p>

          <div className="mt-8 border-l border-black/14 pl-5">
            <p className="text-[10px] font-semibold uppercase leading-[2.05] tracking-[0.24em] text-black/70">
              No public pricing. <br />
              No checkout. <br />
              No Typeform. <br />
              <span className="text-black underline decoration-red-500 decoration-wavy underline-offset-4">
                One native application.
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToApplication}
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#181410] px-7 py-4 text-[12px] font-medium text-[#f3ede3]"
          >
            Apply <span aria-hidden="true">→</span>
          </button>

          <p className="mt-5 text-[9px] font-semibold uppercase tracking-[0.28em] text-black/58">
            Every application is read personally.
          </p>
        </div>

        <TrainImage
          image={TRAIN_FOR_LIFE_IMAGES.hero}
          height="h-full"
          objectPosition="100% center"
          className="h-full w-full object-cover"
        />

        <div className="px-5 pb-8 pt-8">
          <div className="grid grid-cols-2 border-y border-black/10">
            {[
              ["01", "Founder-aware coaching"],
              ["02", "Five active clients"],
              ["03", "Built around business pressure"],
              ["04", "Standard held for years"],
            ].map(([number, label]) => (
              <div
                key={number}
                className="min-h-[118px] border-b border-r border-black/10 px-4 py-5 even:border-r-0 last:border-b-0 [&:nth-child(3)]:border-b-0"
              >
                <p className="text-[10px] font-semibold text-black">
                  {number}
                </p>
                <p className="mt-4 text-[10px] font-semibold uppercase leading-[1.55] tracking-[0.2em] text-black/74">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-black/10 px-5 py-16">
        <p className="mb-8 text-[11px] font-semibold uppercase tracking-[0.14em] text-black">
          The Point
        </p>

        <h2 className="f-editorial text-[58px] leading-[0.88] tracking-[-0.045em] text-[#181410]">
          The trade-off is{" "}
          <span className="f-editorial-italic text-black/42">not real.</span>
        </h2>

        <p className="mt-9 text-[17px] leading-[1.78] text-black/78">
          The body does not have to become the{" "}
          <span className="font-semibold text-black">cost of the company</span>.
          The problem is{" "}
          <span className="font-semibold text-black">not discipline</span>. It
          is context, pressure, rhythm, and the absence of a system built for
          the founder’s actual week.
        </p>

        <div className="mt-12">
          <TrainImage
            image={TRAIN_FOR_LIFE_IMAGES.training}
            height="h-[520px]"
            objectPosition="26% center"
          />
        </div>

        <div className="mt-8 border-l-2 border-[#181410] pl-5">
          <p className="f-editorial-italic text-[28px] leading-[1.28] text-[#181410]">
            Capacity, not abs. A body that supports the business instead of
            quietly being spent by it.
          </p>
        </div>

        <div className="mt-10">
          <TrainImage
            image={TRAIN_FOR_LIFE_IMAGES.founderTraining}
            height="h-[390px]"
            objectPosition="center"
          />
        </div>
      </section>

      <section className="border-b border-black/10 px-5 py-16">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-black">
          The Coaching Arm
        </p>

        <h2 className="f-editorial mt-7 text-[56px] leading-[0.92] tracking-[-0.045em] text-[#1a1612]">
          Not a sprint.{" "}
          <span className="f-editorial-italic">A held standard.</span>
        </h2>

        <div className="mt-12 border border-black/10">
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
              className="border-b border-black/10 p-6 last:border-b-0"
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#9f583f]">
                {item.id}
              </p>

              <h3 className="f-editorial mt-10 text-[40px] leading-none tracking-[-0.04em]">
                {item.title}
              </h3>

              <p className="mt-5 text-[15px] leading-[1.75] text-black/72">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="application" className="border-b border-black/10 px-5 py-16">
        <div>
          <p className="mb-7 text-[11px] font-semibold uppercase tracking-[0.14em] text-black">
            Application
          </p>

          <h2 className="f-editorial text-[58px] leading-[0.9] tracking-[-0.045em] text-[#17140f]">
            One of five{" "}
            <span className="f-editorial-italic">coaching spots.</span>
          </h2>

          <p className="mt-8 text-[14px] leading-[1.75] text-[#312d25]">
            This is the doorway. No separate funnel. No checkout. No public
            price block. The application is the filter.
          </p>

          <div className="mt-10 h-[1px] w-full bg-[#d4cec0]">
            <div
              className="h-full bg-black transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-black">
              {progress}% complete
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-black">
              Reviewed personally
            </span>
          </div>
        </div>

        {submitted ? (
          <div className="mt-10 border border-[#d4cec0] bg-[#e1dbcf] px-6 py-8">
            <p className="mb-7 font-mono text-[10px] uppercase tracking-[0.24em] text-[#9a3f2d]">
              Application Received
            </p>

            <h2 className="f-editorial text-[48px] leading-[1] tracking-[-0.045em] text-[#17140f]">
              Every application is read personally.
            </h2>

            <p className="mt-7 text-[16px] leading-[1.8] text-black/72">
              If it is a fit, you will hear back within 24-48 hours to arrange
              a short call. If now is not the right time, you will hear that
              too.
            </p>

            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setSubmitError("");
                setForm(initialForm);
              }}
              className="mt-9 rounded-full bg-[#15130f] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f3efe5]"
            >
              Submit Another Application
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 border border-[#d4cec0] bg-[#e1dbcf]"
          >
            <div className="border-b border-[#d4cec0] px-5 py-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-black">
                train_for_life
              </p>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.2em] text-black/48">
                native application
              </p>
            </div>

            <FormGroup number="01" title="Identity">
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

              <FieldLabel label="Instagram or LinkedIn">
                <input
                  name="social"
                  value={form.social}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Optional"
                />
              </FieldLabel>
            </FormGroup>

            <FormGroup number="02" title="Founder">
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
            </FormGroup>

            <FormGroup number="03" title="Pressure">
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
            </FormGroup>

            <FormGroup number="04" title="Fit">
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
                  <option value="I want a quick fix">I want a quick fix</option>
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
                  <option value="Yes, if it is right">Yes, if it is right</option>
                  <option value="I would want the numbers first">
                    I would want the numbers first
                  </option>
                  <option value="Not right now">Not right now</option>
                </select>
              </FieldLabel>
            </FormGroup>

            <FormGroup number="05" title="Close">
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
            </FormGroup>

            <div className="border-t border-[#d4cec0] px-5 py-7">
              <p className="text-[10px] uppercase leading-[1.8] tracking-[0.2em] text-black/48">
                Submits as coaching-lead. UTM/source should be captured by the
                integration layer.
              </p>

              {submitError && (
                <p className="mt-4 text-[11px] uppercase leading-relaxed tracking-[0.16em] text-[#9a3f2d]">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 w-full rounded-full bg-[#15130f] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f3efe5] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? "Submitting..." : "Submit Application →"}
              </button>
            </div>
          </form>
        )}
      </section>

      <section className="border-y border-black/10 bg-[#f3ede3] text-[#181410]">
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:divide-x lg:divide-black/10">
          <div className="w-full lg:h-auto lg:min-h-[720px]">
            <TrainImage
              image={TRAIN_FOR_LIFE_IMAGES.cta}
              height="h-[430px] lg:h-full"
              objectPosition="0% center"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col items-center justify-center px-6 py-20 text-center md:px-12 lg:px-10 lg:py-24">
            <p className="mb-8 text-[10px] font-bold uppercase tracking-[0.34em] text-black/50">
              Confirmation
            </p>

            <h2 className="f-editorial text-[54px] leading-[0.92] tracking-[-0.04em] text-[#181410] lg:text-[64px]">
              The application protects <br className="hidden lg:block" />
              <span className="f-editorial-italic text-black/50">
                the standard.
              </span>
            </h2>

            <p className="mx-auto mt-9 max-w-[340px] text-[16px] leading-[1.75] text-black/70">
              If it is a fit, you will hear back within{" "}
              <span className="font-semibold text-black">24-48 hours</span>. If
              now is not the right time, you will hear that too.
            </p>

            <button
              type="button"
              onClick={scrollToApplication}
              className="mt-11 inline-flex items-center gap-3 rounded-full bg-[#181410] px-8 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#f3ede3] transition-transform hover:scale-[1.02]"
            >
              Apply <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="hidden w-full lg:block lg:h-auto lg:min-h-[720px]">
            <TrainImage
              image={TRAIN_FOR_LIFE_IMAGES.cta}
              height="h-full"
              objectPosition="100% center"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

function FormGroup({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-b border-[#d4cec0] last:border-b-0">
      <div className="border-b border-[#d4cec0] px-5 py-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-black/46">
          {number}
        </p>

        <h3 className="f-editorial mt-5 text-[42px] leading-none tracking-[-0.04em] text-[#17140f]">
          {title}
        </h3>
      </div>

      <div className="space-y-5 px-5 py-6">{children}</div>
    </section>
  );
}

export default MobileLanding;