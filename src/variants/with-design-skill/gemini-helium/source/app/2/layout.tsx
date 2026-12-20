import type { Metadata } from "next";

// Gallery adaptation: this page's next/font/google calls are gone. fonts.css declares the same faces under
// "Helium Design" family names, and globals.css sets their CSS variables on the data-source-html div.

export const metadata: Metadata = {
  title: "Margin — Midnight Room",
  description:
    "Think at the pace of a quiet room. A calm second brain built for late-night reading, writing, and long-term memory.",
};

export default function IterationTwoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        fontFamily: "var(--font-plex-sans), ui-sans-serif, system-ui, sans-serif",
      }}
    >
      {children}
    </div>
  );
}
