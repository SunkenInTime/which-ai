import type { Metadata } from "next";
import type { ReactNode } from "react";
// Gallery adaptation: <html>/<body> become divs, globals.css and fonts.css (the original build's @font-face rules
// under "Helium Design" family names) come in through their scoped copies, and the model's <IterationSwitcher />
// isn't rendered (the gallery has its own). Original: see docs/benchmarks/gemini-helium.
import "@/generated/scoped-variant-css/with-design-skill/gemini-helium/source/app/fonts.css";
import "@/generated/scoped-variant-css/with-design-skill/gemini-helium/source/app/globals.css";

export const metadata: Metadata = {
  title: "Margin — Second Brain Explorations",
  description:
    "Five landing page design iterations for Margin, a note-taking application built as a quiet second brain.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div data-source-html lang="en">
      <div data-source-body className="min-h-screen antialiased">
        {children}
      </div>
    </div>
  );
}
