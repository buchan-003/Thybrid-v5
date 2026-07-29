"use client";

import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import Footer from "@/app/rewire/components/Footer";
import NavbarDesktop from "@/app/rewire/components/Navbar";
import NavbarMobile from "@/app/rewire/components/NavbarMobile";
import { images } from "@/app/images";
import { hasThankYouAccess } from "@/app/apply/thank-you-access";

const WHATSAPP_NUMBER = "+447340578464";

const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi — application just submitted. Sending my video."
)}`;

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

export default function ApplyThankYouPage() {
  const [isAllowed, setIsAllowed] = useState(false);
  const [hasCheckedAccess, setHasCheckedAccess] = useState(false);

  useEffect(() => {
    if (hasThankYouAccess()) {
      setIsAllowed(true);
      setHasCheckedAccess(true);
      return;
    }

    window.location.replace("/apply");
  }, []);

  if (!hasCheckedAccess) {
    return <main className="min-h-screen bg-[#e9e4d9]" />;
  }

  if (!isAllowed) {
    return null;
  }

  return (
    <main className="min-h-screen bg-[#e9e4d9] text-[#15130f] font-['Geist'] selection:bg-[#15130f] selection:text-[#e9e4d9]">
      <Helmet htmlAttributes={{ lang: "en" }}>
        <title>Application Received | Thybrid Training Centre</title>
        <meta
          name="description"
          content="Thank you for applying to Thybrid Training Centre. Your application has been received."
        />
        <link rel="icon" href={images.title} />
        <link rel="apple-touch-icon" href={images.title} />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
      </Helmet>

      <FontStyles />

      <div className="hidden md:block">
        <NavbarDesktop />
      </div>
      <div className="md:hidden">
        <NavbarMobile />
      </div>

      <section className="flex min-h-[calc(100vh-96px)] items-center justify-center border-b border-[#d4cec0] px-5 pb-20 pt-36 md:px-16 md:pt-28 lg:px-24">
        <div className="mx-auto max-w-[900px] text-center">
          <p className="mb-7 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#8c8274]">
            Application Received
          </p>

          <h1 className="f-editorial text-[54px] leading-[0.92] tracking-[-0.055em] text-[#17140f] md:text-[86px] lg:text-[104px]">
            Thank you. <span className="f-editorial-italic">We have it.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-[620px] text-[15px] leading-[1.85] text-[#312d25] md:text-[18px]">
            Your application has been submitted successfully.
          </p>

          <div className="mx-auto mt-12 max-w-[760px] border border-[#d4cec0] bg-[#e1dbcf] px-6 py-7 text-left md:px-10 md:py-9">
            <h2 className="f-editorial text-center text-[42px] leading-[0.94] tracking-[-0.055em] text-[#17140f] md:text-[44px]">
              Final step.{" "}
              <span className="f-editorial-italic">
                Optional, but it moves you forward.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-[660px] text-center text-[15px] leading-[1.8] text-[#25221c] md:text-[16px]">
              Open WhatsApp and send us a 60-second video. Phone selfie. No
              edits. We're not looking for a pitch. We're looking for the real
              version.
            </p>

            <p className="mb-6 mt-9 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9a3f2d]">
              Answer one of these
            </p>

            <div className="space-y-5 text-[16px] leading-[1.6] text-[#17140f] md:text-[18px]">
              <p>
                — What's not where it should be — physically, mentally, or
                personally?
              </p>
              <p>
                — At your best, who are you? And how far from that are you
                right now?
              </p>
              <p>— Why should you be selected for Thybrid?</p>
            </div>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="mt-12 inline-flex rounded-full bg-[#15130f] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f3efe5] transition-opacity hover:opacity-85 md:px-9 md:text-[12px]"
          >
            Send Video On WhatsApp →
          </a>

          <p className="mx-auto mt-8 max-w-[540px] text-[16px] font-bold text-black">
            If you'd rather wait to hear from us, that's fine. Ross will be in
            touch within 48 hours.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
