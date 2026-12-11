import type { Metadata } from "next";
import "@/generated/scoped-variant-css/without-design-skill/gpt-6.3-astra/source/app/globals.css";

export const metadata: Metadata = {
  title: "Mimo — Your second brain",
  description:
    "Keep your notes, ideas, and discoveries together in Mimo. A connected notebook for the way you think.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Gallery adaptation: <html>/<body> become wrapper divs, the @fontsource imports become @font-face rules in
    // globals.css (imported through its scoped copy), and the model's switcher (./components/switcher) isn't
    // rendered. Original: see docs/benchmarks/gpt-6-3-astra.
    <div data-source-html lang="en" data-scroll-behavior="smooth">
      <div data-source-body>{children}</div>
    </div>
  );
}
