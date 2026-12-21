import type { Metadata } from "next";
import type { ReactNode } from "react";
// Gallery adaptation: <html>/<body> become divs, globals.css and fonts.css come in through their scoped copies, and
// the model's <Switcher /> isn't rendered (the gallery has its own). The pages' next/font/google calls are replaced by
// fonts.css, which holds the same @font-face rules and files the original build served, under "Opus Base" family names;
// globals.css sets the fonts' CSS variables. Original: see docs/benchmarks/opus-5-6.
import "@/generated/scoped-variant-css/without-design-skill/opus-5.6/source/app/fonts.css";
import "@/generated/scoped-variant-css/without-design-skill/opus-5.6/source/app/globals.css";

export const metadata: Metadata = {
  title: { default: "Mull", template: "%s · Mull" },
  description:
    "Mull is a note-taking app that works as a second brain. Put things in once and they come back when they matter.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div data-source-html lang="en" data-scroll-behavior="smooth">
      <div data-source-body>
        {children}
      </div>
    </div>
  );
}
