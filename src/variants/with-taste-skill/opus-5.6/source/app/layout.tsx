import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
// Gallery adaptation: <html>/<body> become divs, globals.css and fonts.css come in through their scoped copies, and
// the model's switcher isn't rendered (the gallery has its own). The pages' next/font/google calls are replaced by
// fonts.css, which holds the same @font-face rules and files the original build served, under "Opus Taste" family
// names; globals.css applies them. Original: see docs/benchmarks/opus-5-6.
import "@/generated/scoped-variant-css/with-taste-skill/opus-5.6/source/app/fonts.css";
import "@/generated/scoped-variant-css/with-taste-skill/opus-5.6/source/app/globals.css";

export const metadata: Metadata = {
  title: { default: "Mull, a second brain for your notes", template: "%s" },
  description: "Write a thought down. Mull links it to your other notes and finds it when you ask.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div data-source-html lang="en" data-scroll-behavior="smooth">
      <div data-source-body>
        {children}
      </div>
    </div>
  );
}
