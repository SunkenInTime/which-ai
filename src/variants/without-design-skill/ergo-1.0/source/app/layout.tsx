import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
// Gallery adaptation: <html>/<body> become wrapper divs, the source's globals.css is imported through its scoped
// copy, and the source's SiteSwitcher isn't rendered.
import "@/generated/scoped-variant-css/without-design-skill/ergo-1.0/source/app/globals.css";

// Gallery adaptation: next/font/local with the Latin file the original next/font/google build served, under an Ergo
// family name, so other entries' same-named Google faces can't stand in for it (see docs/benchmarks/ergo-1-0). Not
// preloaded: the gallery registry imports every entry, so a preload would fetch these on every gallery page.
const ergoNoSkillsGeist = localFont({
  src: "./fonts/geist-normal.woff2",
  variable: "--font-geist-sans",
  preload: false,
  weight: "100 900",
  style: "normal",
});

const ergoNoSkillsGeistMono = localFont({
  src: "./fonts/geist-mono-normal.woff2",
  variable: "--font-geist-mono",
  preload: false,
  weight: "100 900",
  style: "normal",
});

export const metadata: Metadata = {
  title: "Second Brain — Five landing page explorations",
  description: "Five distinct landing page concepts for a note-taking app that acts as your second brain.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div
      data-source-html
      lang="en"
      className={`${ergoNoSkillsGeist.variable} ${ergoNoSkillsGeistMono.variable} h-full antialiased`}
    >
      <div data-source-body className="min-h-full flex flex-col">
        {children}
      </div>
    </div>
  );
}
