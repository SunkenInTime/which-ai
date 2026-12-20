import type { Metadata } from "next";

// Gallery adaptation: this page's next/font/google calls are gone. fonts.css declares the same faces under
// "Helium Design" family names, and globals.css sets their CSS variables on the data-source-html div.

export const metadata: Metadata = {
  title: "Margin — Field Journal",
  description:
    "A quiet garden for thoughts that take their time. A serene second brain inspired by stitched field notebooks.",
};

export default function IterationFiveLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        fontFamily:
          "var(--font-instrument-sans), ui-sans-serif, system-ui, sans-serif",
      }}
    >
      {children}
    </div>
  );
}
