import type { Metadata, Viewport } from "next";
import React from "react";
import TrackedPage from "@/app/component/TrackedPage";
import Providers from "@/app/providers";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: {
    default: "Thybrid Training Centre | The 28-Day Identity Reset",
    template: "%s | Thybrid Training Centre",
  },
  description:
    "A selective identity reset for founders to restore discipline, clarity, and internal stability.",
  icons: { icon: "/assets/Title-dc135e1975223ae4.jpg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <TrackedPage>{children}</TrackedPage>
        </Providers>
      </body>
    </html>
  );
}
