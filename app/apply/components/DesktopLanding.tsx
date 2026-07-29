"use client";

import React, { useState } from "react";
import { motion as m } from "framer-motion";
import { Helmet } from "react-helmet-async";
import Footer from "@/app/rewire/components/Footer";
import Navbar from "@/app/rewire/components/Navbar";
import { images } from "@/app/images";
import { createApplication } from "@/app/server";
import { grantThankYouAccess } from "@/app/apply/thank-you-access";

const transition = { duration: 0.75, ease: [0.16, 1, 0.3, 1] };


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

type QuestionType =
  | "text"
  | "email"
  | "phone"
  | "country"
  | "radio"
  | "checkbox"
  | "textarea";

type Question = {
  id: string;
  number: string;
  title: string;
  type: QuestionType;
  required: boolean;
  ghlField: string;
  options?: string[];
  placeholder?: string;
};

const questions: Question[] = [
  {
    id: "fullName",
    number: "01",
    title: "Full name",
    type: "text",
    required: true,
    ghlField: "full_name",
    placeholder: "Type your full name...",
  },
  {
    id: "email",
    number: "02",
    title: "Email",
    type: "email",
    required: true,
    ghlField: "email",
    placeholder: "you@example.com",
  },
  {
    id: "whatsapp",
    number: "03",
    title: "WhatsApp number",
    type: "phone",
    required: true,
    ghlField: "phone",
    placeholder: "+1 555 000 0000",
  },
  {
    id: "countryOfResidence",
    number: "04",
    title: "Country of residence",
    type: "country",
    required: true,
    ghlField: "country",
    placeholder: "Thailand, United States, United Kingdom...",
  },
  {
    id: "role",
    number: "05",
    title: "What best describes your current role?",
    type: "radio",
    required: true,
    ghlField: "role",
    options: [
      "Founder / Business Owner",
      "C-Suite Executive (CEO, CFO, CTO, COO)",
      "Senior Leader / VP / Director",
      "Investor / Private Wealth",
      "Professional Athlete / Competitor",
      "Self-Employed / Freelance Professional",
      "Employee / Mid-Level Manager",
      "Other",
    ],
  },
  {
    id: "incomeBand",
    number: "06",
    title: "What's your annual income? (USD)",
    type: "radio",
    required: true,
    ghlField: "income_band",
    options: [
      "Under $100k",
      "$100k - $250k",
      "$250k - $500k",
      "$500k+",
      "Prefer not to disclose",
    ],
  },
  {
    id: "timeline",
    number: "07",
    title: "When are you looking to come?",
    type: "radio",
    required: true,
    ghlField: "timeline",
    options: [
      "Within 30 days",
      "Within 60 days",
      "Within 90 days",
      "3 to 6 months out",
      "Just exploring",
    ],
  },
  {
    id: "stayLength",
    number: "08",
    title: "How long are you thinking of staying?",
    type: "radio",
    required: true,
    ghlField: "stay_length",
    options: ["7 days", "14 days", "21 days", "28+ days", "Not sure yet"],
  },
  {
    id: "currentStateTags",
    number: "09",
    title: "Which of these feel true for you right now?",
    type: "checkbox",
    required: true,
    ghlField: "current_state_tags",
    options: [
      "My days lack structure",
      "I'm mentally 'on' too much",
      "I want hard training",
      "I've plateaued in my performance",
      "I need a full reset",
      "I want to train with serious people",
      "I'm working through burnout",
      "I'm preparing for a specific event or challenge",
    ],
  },
  {
    id: "whyNow",
    number: "10",
    title: "Why now? What's changed — or what hasn't — that's made you apply?",
    type: "textarea",
    required: true,
    ghlField: "why_now",
    placeholder: "Minimum 80 characters. Keep it direct.",
  },
  {
    id: "depositReady",
    number: "11",
    title: "If accepted, are you ready to secure your spot with a deposit?",
    type: "radio",
    required: true,
    ghlField: "deposit_ready",
    options: [
      "Yes — ready to move forward if accepted",
      "Yes — I'd need a few days to arrange",
      "Not yet — still evaluating",
    ],
  },
  {
    id: "source",
    number: "12",
    title: "How did you hear about Thybrid?",
    type: "radio",
    required: true,
    ghlField: "source",
    options: [
      "Instagram",
      "YouTube",
      "The Whole Man Podcast",
      "Referral from a friend or previous client",
      "Google search",
      "Other",
    ],
  },
];

const initialAnswers = questions.reduce<Record<string, string | string[]>>(
  (acc, question) => {
    acc[question.id] = question.type === "checkbox" ? [] : "";
    return acc;
  },
  {}
);

const disposableDomains = [
  "mailinator.com",
  "tempmail.com",
  "10minutemail.com",
  "guerrillamail.com",
];

const getString = (value: string | string[]) =>
  Array.isArray(value) ? value.join(", ") : value;

const DesktopLanding = () => {
  const [answers, setAnswers] = useState(initialAnswers);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [referrerName, setReferrerName] = useState("");
  const [status] = useState<"form">("form");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isInvestmentStep = step === 11;
  const currentQuestion = isInvestmentStep
    ? null
    : questions[step > 11 ? step - 1 : step];

  const questionIndex = currentQuestion
    ? questions.findIndex((item) => item.id === currentQuestion.id)
    : 10;

  const progress = Math.round(((questionIndex + 1) / questions.length) * 100);
  const isLastQuestion = currentQuestion?.id === "source";

  const updateAnswer = (id: string, value: string) => {
    setError("");
    setAnswers((current) => ({ ...current, [id]: value }));
  };

  const toggleAnswer = (id: string, option: string) => {
    setError("");
    setAnswers((current) => {
      const existing = current[id] as string[];
      const next = existing.includes(option)
        ? existing.filter((item) => item !== option)
        : [...existing, option];

      return { ...current, [id]: next };
    });
  };

  const validateQuestion = (question: Question) => {
    const rawValue = answers[question.id];
    const value = getString(rawValue).trim();

    if (question.required && !value) return "This question is required.";

    if (question.id === "fullName") {
      if (value.length < 2 || !value.includes(" ")) {
        return "Please enter your full name.";
      }
    }

    if (question.id === "email") {
      const domain = value.split("@")[1]?.toLowerCase();

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        return "Please enter a valid email.";
      }

      if (domain && disposableDomains.includes(domain)) {
        return "Please use your real email address.";
      }
    }

    if (question.id === "whatsapp") {
      if (!/^\+?[0-9\s().-]{7,20}$/.test(value)) {
        return "Please enter a valid WhatsApp number.";
      }
    }

    if (
      question.id === "currentStateTags" &&
      Array.isArray(rawValue) &&
      rawValue.length === 0
    ) {
      return "Select at least one option.";
    }

    if (question.id === "whyNow" && value.length < 80) {
      return "Please write at least 80 characters before continuing.";
    }

    return "";
  };

  const goNext = () => {
    if (isInvestmentStep) {
      setStep((current) => current + 1);
      return;
    }

    if (!currentQuestion) return;

    const validationError = validateQuestion(currentQuestion);

    if (validationError) {
      setError(validationError);
      return;
    }

    setStep((current) => current + 1);
  };

  const goBack = () => {
    setError("");
    setStep((current) => Math.max(0, current - 1));
  };

  const submitApplication = async () => {
    if (!currentQuestion) return;

    const validationError = validateQuestion(currentQuestion);

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      await createApplication({
        fullName: getString(answers.fullName),
        email: getString(answers.email),
        whatsapp: getString(answers.whatsapp),
        countryOfResidence: getString(answers.countryOfResidence),
        role: getString(answers.role),
        incomeBand: getString(answers.incomeBand),
        timeline: getString(answers.timeline),
        stayLength: getString(answers.stayLength),
        currentStateTags: answers.currentStateTags as string[],
        whyNow: getString(answers.whyNow),
        depositReady: getString(answers.depositReady),
        investmentAcknowledged: true,
        source: getString(answers.source),
        referrerName,
      });

      grantThankYouAccess();
      window.location.assign("/apply/thank-you");
    } catch (submissionError) {
      console.error("Application submit failed:", submissionError);
      setError("Something went wrong while submitting. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <main className="min-h-screen bg-[#e9e4d9] text-[#15130f] font-['Geist'] selection:bg-[#15130f] selection:text-[#e9e4d9]">
      <Helmet htmlAttributes={{ lang: "en" }}>
        <title>Application | Thybrid Training Centre</title>
        <meta
          name="description"
          content="Apply to Thybrid Training Centre. Every application is read personally and reviewed within 24 hours."
        />
        <link rel="icon" href={images.title} />
        <link rel="apple-touch-icon" href={images.title} />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
      </Helmet>

      <FontStyles />
      <Navbar />

      {status === "form" && (
        <section className="min-h-screen border-b border-[#d4cec0] px-8 pb-24 pt-36 md:px-16 lg:px-24">
          <div className="mx-auto grid max-w-[1280px] grid-cols-[0.82fr_1.18fr] gap-20">
            <aside className="sticky top-32 h-fit">
              <p className="mb-8 text-[12px] uppercase font-semibold tracking-[0.12em] text-black">
                Thybrid Application
              </p>

              <h1 className="f-editorial max-w-[520px] text-[68px] leading-[0.94] tracking-[-0.055em] text-[#17140f]">
                Roughly 7 minutes.{" "}
                <span className="f-editorial-italic">We read every one.</span>
              </h1>

              <p className="mt-8 max-w-[420px] text-[14px] leading-[1.75] text-[#312d25]">
                Answer honestly. Keep it simple. This form qualifies financially,
                captures operational data, and protects the environment for the
                people inside it.
              </p>

              <div className="mt-12 h-[1px] w-full max-w-[420px] bg-[#d4cec0]">
                <div
                  className="h-full bg-black transition-all duration-500"
                  style={{ width: `${isInvestmentStep ? 92 : progress}%` }}
                />
              </div>

              <div className="mt-5 flex max-w-[420px] items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-black">
                  {isInvestmentStep
                    ? "Investment alignment"
                    : `${currentQuestion?.number} / 12`}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-black">
                  Reviewed within 24 hours
                </span>
              </div>
            </aside>

            <m.div
              key={step}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={transition}
              className="border border-[#d4cec0] bg-[#e1dbcf] px-12 py-12"
            >
              {!isInvestmentStep && currentQuestion && (
                <>
                  <div className="mb-10 flex items-center justify-between">
                    <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-black">
                       {currentQuestion.ghlField}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-black">
                      {currentQuestion.required ? "Required" : "Optional"}
                    </p>
                  </div>

                  <h2 className="f-editorial max-w-[760px] text-[46px] leading-[1.02] tracking-[-0.04em] text-[#17140f]">
                    {currentQuestion.title}
                  </h2>

                  <div className="mt-10">
                    {["text", "email", "phone", "country"].includes(
                      currentQuestion.type
                    ) && (
                      <input
                        value={getString(answers[currentQuestion.id])}
                        onChange={(event) =>
                          updateAnswer(currentQuestion.id, event.target.value)
                        }
                        placeholder={currentQuestion.placeholder}
                        className="h-14 w-full border border-[#d0c8b9] bg-[#eee9df] px-5 text-[14px] text-[#15130f] outline-none placeholder:text-[#aaa093]"
                      />
                    )}

                    {currentQuestion.type === "textarea" && (
                      <>
                        <textarea
                          value={getString(answers[currentQuestion.id])}
                          onChange={(event) =>
                            updateAnswer(currentQuestion.id, event.target.value)
                          }
                          placeholder={currentQuestion.placeholder}
                          rows={8}
                          className="w-full resize-none border border-[#d0c8b9] bg-[#eee9df] px-5 py-5 text-[14px] leading-[1.7] text-[#15130f] outline-none placeholder:text-[#aaa093]"
                        />
                        <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-[#8c8274]">
                          {getString(answers.whyNow).trim().length} / 80 minimum
                        </p>
                      </>
                    )}

                    {currentQuestion.type === "radio" && (
                      <div className="grid gap-3">
                        {currentQuestion.options?.map((option) => {
                          const active =
                            getString(answers[currentQuestion.id]) === option;

                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() =>
                                updateAnswer(currentQuestion.id, option)
                              }
                              className={`flex min-h-[54px] items-center justify-between border px-5 py-4 text-left text-[14px] transition ${
                                active
                                  ? "border-[#15130f] bg-[#15130f] text-[#f3efe5]"
                                  : "border-[#d0c8b9] bg-[#eee9df] text-[#15130f] hover:border-[#15130f]"
                              }`}
                            >
                              <span>{option}</span>
                              <span className="ml-5 h-2 w-2 rounded-full border border-current">
                                {active && (
                                  <span className="block h-full w-full rounded-full bg-current" />
                                )}
                              </span>
                            </button>
                          );
                        })}

                        {currentQuestion.id === "source" &&
                          getString(answers.source) ===
                            "Referral from a friend or previous client" && (
                            <input
                              value={referrerName}
                              onChange={(event) =>
                                setReferrerName(event.target.value)
                              }
                              placeholder="Who referred you? Optional."
                              className="mt-3 h-14 w-full border border-[#d0c8b9] bg-[#eee9df] px-5 text-[14px] text-[#15130f] outline-none placeholder:text-[#aaa093]"
                            />
                          )}
                      </div>
                    )}

                    {currentQuestion.type === "checkbox" && (
                      <div className="grid grid-cols-2 gap-3">
                        {currentQuestion.options?.map((option) => {
                          const selected = (
                            answers[currentQuestion.id] as string[]
                          ).includes(option);

                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() =>
                                toggleAnswer(currentQuestion.id, option)
                              }
                              className={`min-h-[64px] border px-5 py-4 text-left text-[13px] leading-[1.45] transition ${
                                selected
                                  ? "border-[#15130f] bg-[#15130f] text-[#f3efe5]"
                                  : "border-[#d0c8b9] bg-[#eee9df] text-[#15130f] hover:border-[#15130f]"
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </>
              )}

              {isInvestmentStep && (
                <>
                  <p className="mb-8 font-mono text-[9px] uppercase tracking-[0.28em] text-[#9a3f2d]">
                    Investment Alignment
                  </p>

                  <h2 className="f-editorial max-w-[780px] text-[48px] leading-[1.02] tracking-[-0.04em] text-[#17140f]">
                    Before you submit, confirm the investment works for you.
                  </h2>

                  <div className="mt-10 border border-[#d0c8b9] bg-[#eee9df] p-8">
                    <p className="text-[18px] leading-[1.75] text-[#25221c]">
                      Your stay includes coaching from four specialist coaches,
                      programmed daily training, recovery protocols,
                      accommodation, and full board. Packages range from
                      $800–$2,000 per week depending on length and accommodation.
                      By submitting, you're confirming this works for you.
                    </p>
                  </div>

                  <p className="mt-7 max-w-[640px] text-[12px] leading-[1.75] text-[#6b6257]">
                    This is not a question. It sets price expectation before
                    submit and keeps the call focused on fit, timing, and
                    readiness.
                  </p>
                </>
              )}

              {error && (
                <p className="mt-8 border border-[#9a3f2d] bg-[#ead8d1] px-4 py-3 text-[12px] text-[#7a2e20]">
                  {error}
                </p>
              )}

              <div className="mt-12 flex items-center justify-between">
                <button
                  type="button"
                  onClick={goBack}
                  disabled={step === 0 || isSubmitting}
                  className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7e7568] disabled:opacity-30"
                >
                  ← Previous
                </button>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={isLastQuestion ? submitApplication : goNext}
                  className="rounded-full bg-[#15130f] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f3efe5] transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSubmitting
                    ? "Submitting..."
                    : isLastQuestion
                      ? "Submit Application"
                      : "Continue →"}
                </button>
              </div>
            </m.div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
};

export default DesktopLanding;
