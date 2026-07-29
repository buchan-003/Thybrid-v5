"use client";

import React, { useState } from "react";
import { motion as m } from "framer-motion";
import Footer from "@/app/rewire/components/Footer";
import Navbar from "@/app/rewire/components/NavbarMobile";
import { createApplication } from "@/app/server";
import { grantThankYouAccess } from "@/app/apply/thank-you-access";


const questions = [
  { id: "fullName", title: "Full name", type: "text", placeholder: "Your full name..." },
  { id: "email", title: "Email", type: "email", placeholder: "you@example.com" },
  { id: "whatsapp", title: "WhatsApp number", type: "text", placeholder: "+1 555 000 0000" },
  { id: "countryOfResidence", title: "Country of residence", type: "text", placeholder: "Thailand..." },
  {
    id: "role",
    title: "What best describes your current role?",
    type: "radio",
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
    title: "What's your annual income? (USD)",
    type: "radio",
    options: ["Under $100k", "$100k - $250k", "$250k - $500k", "$500k+", "Prefer not to disclose"],
  },
  {
    id: "timeline",
    title: "When are you looking to come?",
    type: "radio",
    options: ["Within 30 days", "Within 60 days", "Within 90 days", "3 to 6 months out", "Just exploring"],
  },
  {
    id: "stayLength",
    title: "How long are you thinking of staying?",
    type: "radio",
    options: ["7 days", "14 days", "21 days", "28+ days", "Not sure yet"],
  },
  {
    id: "currentStateTags",
    title: "Which of these feel true for you right now?",
    type: "checkbox",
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
    title: "Why now? What's changed — or what hasn't — that's made you apply?",
    type: "textarea",
    placeholder: "Minimum 80 characters...",
  },
  {
    id: "depositReady",
    title: "If accepted, are you ready to secure your spot with a deposit?",
    type: "radio",
    options: [
      "Yes — ready to move forward if accepted",
      "Yes — I'd need a few days to arrange",
      "Not yet — still evaluating",
    ],
  },
  {
    id: "source",
    title: "How did you hear about Thybrid?",
    type: "radio",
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

const initialAnswers = questions.reduce<Record<string, any>>((acc, question) => {
  acc[question.id] = question.type === "checkbox" ? [] : "";
  return acc;
}, {});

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
        }

        .f-editorial-italic {
          font-family: 'EditorialNewItalic', serif !important;
        }
      `,
    }}
  />
);

const MobileLanding = () => {
  const [answers, setAnswers] = useState(initialAnswers);
  const [step, setStep] = useState(0);
  const [referrerName, setReferrerName] = useState("");
  const [error, setError] = useState("");
  const [status] = useState<"form">("form");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const investmentStep = step === 11;
  const question = investmentStep ? null : questions[step > 11 ? step - 1 : step];
  const isLast = question?.id === "source";
  const progress = Math.round(((step + 1) / 13) * 100);

  const setAnswer = (id: string, value: string) => {
    setError("");
    setAnswers((current) => ({ ...current, [id]: value }));
  };

  const toggleAnswer = (id: string, option: string) => {
    setError("");
    setAnswers((current) => {
      const existing = current[id] as string[];

      return {
        ...current,
        [id]: existing.includes(option)
          ? existing.filter((item) => item !== option)
          : [...existing, option],
      };
    });
  };

  const validate = () => {
    if (investmentStep) return "";
    if (!question) return "";

    const value = answers[question.id];

    if (question.type === "checkbox" && value.length === 0) {
      return "Select at least one option.";
    }

    if (question.type !== "checkbox" && !String(value || "").trim()) {
      return "This question is required.";
    }

    if (question.id === "fullName" && !String(value).includes(" ")) {
      return "Please enter your full name.";
    }

    if (
      question.id === "email" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      return "Please enter a valid email.";
    }

    if (question.id === "whyNow" && String(value).trim().length < 80) {
      return "Please write at least 80 characters.";
    }

    return "";
  };

  const next = () => {
    const issue = validate();

    if (issue) {
      setError(issue);
      return;
    }

    setStep((current) => current + 1);
  };

  const submit = async () => {
    const issue = validate();

    if (issue) {
      setError(issue);
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      await createApplication({
        fullName: answers.fullName,
        email: answers.email,
        whatsapp: answers.whatsapp,
        countryOfResidence: answers.countryOfResidence,
        role: answers.role,
        incomeBand: answers.incomeBand,
        timeline: answers.timeline,
        stayLength: answers.stayLength,
        currentStateTags: answers.currentStateTags,
        whyNow: answers.whyNow,
        depositReady: answers.depositReady,
        investmentAcknowledged: true,
        source: answers.source,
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
    <main className="min-h-screen bg-[#e9e4d9] pt-20 text-[#15130f] font-['Geist']">
      <FontStyles />
      <Navbar />

      {status === "form" && (
        <section className="px-5 pb-20 pt-28">
          <p className="mb-7 text-[10px] uppercase tracking-[0.32em] text-[#8c8274]">
            Thybrid Application
          </p>

          <h1 className="f-editorial text-[48px] leading-[0.94] tracking-[-0.05em]">
            Roughly 7 minutes.{" "}
            <span className="f-editorial-italic">We read every one.</span>
          </h1>

          <div className="mt-8 h-[1px] bg-[#d4cec0]">
            <div
              className="h-full bg-[#15130f] transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>

          <m.div
            key={step}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 border border-[#d4cec0] bg-[#e1dbcf] p-5"
          >
            {!investmentStep && question && (
              <>
                <p className="mb-6 font-mono text-[9px] uppercase tracking-[0.2em] text-[#8c8274]">
                  {String(step > 11 ? step : step + 1).padStart(2, "0")} / 12
                </p>

                <h2 className="f-editorial text-[33px] leading-[1.02]">
                  {question.title}
                </h2>

                <div className="mt-8">
                  {["text", "email"].includes(question.type) && (
                    <input
                      value={answers[question.id]}
                      onChange={(event) =>
                        setAnswer(question.id, event.target.value)
                      }
                      placeholder={question.placeholder}
                      className="h-12 w-full border border-[#d0c8b9] bg-[#eee9df] px-4 text-[13px] outline-none"
                    />
                  )}

                  {question.type === "textarea" && (
                    <>
                      <textarea
                        value={answers[question.id]}
                        onChange={(event) =>
                          setAnswer(question.id, event.target.value)
                        }
                        placeholder={question.placeholder}
                        rows={7}
                        className="w-full resize-none border border-[#d0c8b9] bg-[#eee9df] px-4 py-4 text-[13px] leading-[1.7] outline-none"
                      />
                      <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-[#8c8274]">
                        {String(answers.whyNow || "").trim().length} / 80
                        minimum
                      </p>
                    </>
                  )}

                  {question.type === "radio" && (
                    <div className="space-y-3">
                      {question.options?.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setAnswer(question.id, option)}
                          className={`w-full border px-4 py-4 text-left text-[13px] leading-[1.45] ${
                            answers[question.id] === option
                              ? "border-[#15130f] bg-[#15130f] text-[#f3efe5]"
                              : "border-[#d0c8b9] bg-[#eee9df]"
                          }`}
                        >
                          {option}
                        </button>
                      ))}

                      {question.id === "source" &&
                        answers.source ===
                          "Referral from a friend or previous client" && (
                          <input
                            value={referrerName}
                            onChange={(event) =>
                              setReferrerName(event.target.value)
                            }
                            placeholder="Who referred you? Optional."
                            className="h-12 w-full border border-[#d0c8b9] bg-[#eee9df] px-4 text-[13px] outline-none"
                          />
                        )}
                    </div>
                  )}

                  {question.type === "checkbox" && (
                    <div className="space-y-3">
                      {question.options?.map((option) => {
                        const active = answers.currentStateTags.includes(option);

                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => toggleAnswer(question.id, option)}
                            className={`w-full border px-4 py-4 text-left text-[13px] leading-[1.45] ${
                              active
                                ? "border-[#15130f] bg-[#15130f] text-[#f3efe5]"
                                : "border-[#d0c8b9] bg-[#eee9df]"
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

            {investmentStep && (
              <>
                <p className="mb-6 text-[9px] uppercase tracking-[0.28em] text-[#9a3f2d]">
                  Investment Alignment
                </p>

                <h2 className="f-editorial text-[34px] leading-[1.02]">
                  Confirm the investment works for you.
                </h2>

                <p className="mt-7 border border-[#d0c8b9] bg-[#eee9df] p-5 text-[14px] leading-[1.75]">
                  Your stay includes coaching from four specialist coaches,
                  programmed daily training, recovery protocols, accommodation,
                  and full board. Packages range from $800–$2,000 per week
                  depending on length and accommodation. By submitting, you're
                  confirming this works for you.
                </p>
              </>
            )}

            {error && <p className="mt-6 text-[12px] text-[#9a3f2d]">{error}</p>}

            <div className="mt-9 flex items-center justify-between">
              <button
                disabled={step === 0 || isSubmitting}
                onClick={() => {
                  setError("");
                  setStep((current) => Math.max(0, current - 1));
                }}
                className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#8c8274] disabled:opacity-30"
              >
                ← Previous
              </button>

              <button
                disabled={isSubmitting}
                onClick={isLast ? submit : next}
                className="rounded-full bg-[#15130f] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f3efe5] disabled:opacity-50"
              >
                {isSubmitting ? "Submitting..." : isLast ? "Submit" : "Continue →"}
              </button>
            </div>
          </m.div>
        </section>
      )}

      <Footer />
    </main>
  );
};

export default MobileLanding;
