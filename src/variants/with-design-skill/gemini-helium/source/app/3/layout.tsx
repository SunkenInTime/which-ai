import type { Metadata } from "next";

// Gallery adaptation: this page's next/font/google calls are gone. fonts.css declares the same faces under
// "Helium Design" family names, and globals.css sets their CSS variables on the data-source-html div.

export const metadata: Metadata = {
  title: "Margin — Transit Map",
  description:
    "Your notes deserve a map, not a pile. Explore your second brain like a clean Swiss transit diagram.",
};

export default function IterationThreeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        fontFamily: "var(--font-archivo), ui-sans-serif, system-ui, sans-serif",
      }}
    >
      {children}
    </div>
  );
}
