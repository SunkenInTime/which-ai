import type { Metadata } from "next";
import type { ReactNode } from "react";
// Gallery adaptation: the source loaded Geist, Inter, JetBrains Mono, Newsreader, Bebas Neue, Fraunces, DM Sans,
// IBM Plex Mono and IBM Plex Sans through next/font/google. fonts.css holds the same @font-face rules and files the
// original build served, under "Helium Base" family names, and globals.css sets next/font's variables on the
// data-source-html div. <html>/<body> become divs, both stylesheets come in through their scoped copies, and the
// model's <IterationSwitcher /> isn't rendered (the gallery has its own). Original: see docs/benchmarks/gemini-helium.
import "@/generated/scoped-variant-css/without-design-skill/gemini-helium/source/app/fonts.css";
import "@/generated/scoped-variant-css/without-design-skill/gemini-helium/source/app/globals.css";

export const metadata: Metadata = {
  title: "Cairn — A Second Brain for Quiet Thinking",
  description:
    "Five distinct landing page explorations for Cairn, a local-first note-taking application designed as a lasting second brain.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div data-source-html lang="en" className="h-full antialiased scroll-smooth">
      {/* Gallery adaptation: overflow-x-clip, not hidden, so this div doesn't become a scroll container. */}
      <div data-source-body className="min-h-full overflow-x-clip">
        {children}
      </div>
    </div>
  );
}
