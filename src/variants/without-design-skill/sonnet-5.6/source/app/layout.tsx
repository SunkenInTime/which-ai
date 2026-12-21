import type { Metadata } from "next";
import { BRAND } from "./_shared/versions";
import type { ReactNode } from "react";
// Gallery adaptation: <html>/<body> become divs, globals.css and fonts.css come in through their scoped copies, and
// the model's switcher isn't rendered (the gallery has its own). The pages' next/font/google calls are replaced by
// fonts.css, which holds the same @font-face rules and files the original build served, under "Sonnet Base" family
// names; globals.css applies them. Original: see docs/benchmarks/sonnet-5-6.
import "@/generated/scoped-variant-css/without-design-skill/sonnet-5.6/source/app/fonts.css";
import "@/generated/scoped-variant-css/without-design-skill/sonnet-5.6/source/app/globals.css";

export const metadata: Metadata = {
  title: { default: `${BRAND}, your second brain`, template: `%s · ${BRAND}` },
  description: "A note-taking app that works as your second brain.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div data-source-html lang="en" data-scroll-behavior="smooth" className="antialiased">
      <div data-source-body>
        {children}
      </div>
    </div>
  );
}
