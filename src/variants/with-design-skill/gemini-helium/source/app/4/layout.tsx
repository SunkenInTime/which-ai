import type { Metadata } from "next";

// Gallery adaptation: this page's next/font/google calls are gone. fonts.css declares the same faces under
// "Helium Design" family names, and globals.css sets their CSS variables on the data-source-html div.

export const metadata: Metadata = {
  title: "Margin — Pinboard Studio",
  description:
    "Throw it in messy. Find it when it clicks. A playful, tactile second brain for makers, students, and curious minds.",
};

export default function IterationFourLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        fontFamily: "var(--font-jakarta), ui-sans-serif, system-ui, sans-serif",
      }}
    >
      {children}
    </div>
  );
}
