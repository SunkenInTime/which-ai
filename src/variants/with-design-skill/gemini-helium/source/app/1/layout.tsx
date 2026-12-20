import type { Metadata } from "next";

// Gallery adaptation: this page's next/font/google calls are gone. fonts.css declares the same faces under
// "Helium Design" family names, and globals.css sets their CSS variables on the data-source-html div.

export const metadata: Metadata = {
  title: "Margin — Drafting Desk",
  description:
    "Keep every stray thought within reach. A plain-text second brain modeled after a calm index-card desk.",
};

export default function IterationOneLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        fontFamily: "var(--font-bricolage), ui-sans-serif, system-ui, sans-serif",
      }}
    >
      {children}
    </div>
  );
}
