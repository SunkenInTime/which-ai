import type { Metadata } from "next";
import "@/generated/scoped-variant-css/with-design-skill/gpt-6.3-astra/source/app/globals.css";

export const metadata: Metadata = {
  title: "Ponder — A second brain for your ideas",
  description:
    "Write notes, collect inspiration, and find the connections between your ideas with Ponder.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Gallery adaptation: <html>/<body> become wrapper divs and the source's globals.css is imported through its
    // scoped copy. Original: see docs/benchmarks/gpt-6-3-astra.
    <div data-source-html lang="en" data-scroll-behavior="smooth">
      <div data-source-body>{children}</div>
    </div>
  );
}
