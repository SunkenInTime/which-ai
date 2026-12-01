import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
// Gallery adaptation: <html>/<body> become wrapper divs, the source's globals.css is imported through its scoped
// copy, and the source's DesignSwitcher isn't rendered.
import "@/generated/scoped-variant-css/with-design-skill/ergo-1.0/source/app/globals.css";

// Gallery adaptation: next/font/local with the Latin files the original next/font/google build served, under Ergo
// family names, so other entries' same-named Google faces can't stand in for them (see docs/benchmarks/ergo-1-0). Not
// preloaded: the gallery registry imports every entry, so a preload would fetch these on every gallery page.
const ergoDesignGloock = localFont({
  src: "./fonts/gloock-normal.woff2",
  variable: "--font-gloock",
  preload: false,
  weight: "400",
  style: "normal",
});

const ergoDesignPublicSans = localFont({
  src: "./fonts/public-sans-normal.woff2",
  variable: "--font-public-sans",
  preload: false,
  weight: "100 900",
  style: "normal",
});

const ergoDesignSpaceGrotesk = localFont({
  src: "./fonts/space-grotesk-normal.woff2",
  variable: "--font-space-grotesk",
  preload: false,
  weight: "300 700",
  style: "normal",
});

const ergoDesignInstrumentSans = localFont({
  src: "./fonts/instrument-sans-normal.woff2",
  variable: "--font-instrument-sans",
  preload: false,
  weight: "400 700",
  style: "normal",
});

const ergoDesignBricolage = localFont({
  src: "./fonts/bricolage-grotesque-normal.woff2",
  variable: "--font-bricolage",
  preload: false,
  weight: "200 800",
  style: "normal",
});

const ergoDesignWorkSans = localFont({
  src: "./fonts/work-sans-normal.woff2",
  variable: "--font-work-sans",
  preload: false,
  weight: "100 900",
  style: "normal",
});

const ergoDesignShrikhand = localFont({
  src: "./fonts/shrikhand-normal.woff2",
  variable: "--font-shrikhand",
  preload: false,
  weight: "400",
  style: "normal",
});

const ergoDesignDmSans = localFont({
  src: "./fonts/dm-sans-normal.woff2",
  variable: "--font-dm-sans",
  preload: false,
  weight: "100 1000",
  style: "normal",
});

const ergoDesignBarlowCondensed = localFont({
  src: [
    { path: "./fonts/barlow-condensed-normal-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/barlow-condensed-normal-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/barlow-condensed-normal-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/barlow-condensed-normal-800.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-barlow-condensed",
  preload: false,
});

export const metadata: Metadata = {
  title: "Second brain — five design studies",
  description: "Five distinct landing page concepts for a note-taking second brain.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div
      data-source-html
      lang="en"
      className={[
        ergoDesignGloock.variable,
        ergoDesignPublicSans.variable,
        ergoDesignSpaceGrotesk.variable,
        ergoDesignInstrumentSans.variable,
        ergoDesignBricolage.variable,
        ergoDesignWorkSans.variable,
        ergoDesignShrikhand.variable,
        ergoDesignDmSans.variable,
        ergoDesignBarlowCondensed.variable,
      ].join(" ")}
    >
      <div data-source-body>{children}</div>
    </div>
  );
}
