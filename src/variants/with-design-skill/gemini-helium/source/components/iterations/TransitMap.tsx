"use client";

import { useState } from "react";

type RouteId = "civic" | "craft" | "reading";

type Station = {
  id: string;
  label: string;
  x: number;
  y: number;
  labelAnchor: "start" | "middle" | "end";
  labelDx: number;
  labelDy: number;
  routes: RouteId[];
  date: string;
  excerpt: string;
  links: string[];
};

const ROUTE_META: Record<RouteId, { name: string; color: string }> = {
  civic: { name: "Civic design", color: "#FFFFFF" },
  craft: { name: "Materials", color: "#8EC2FF" },
  reading: { name: "Book notes", color: "#FFCC4D" },
};

const STATIONS: Station[] = [
  {
    id: "zoning",
    label: "Zoning Reform",
    x: 100,
    y: 110,
    labelAnchor: "start",
    labelDx: 0,
    labelDy: -22,
    routes: ["civic"],
    date: "Oct 04",
    excerpt:
      "Mixed-use ground floors pull foot traffic throughout the day, making side streets feel safer without adding cameras or fences.",
    links: ["cycling"],
  },
  {
    id: "cycling",
    label: "Urban Cycling",
    x: 300,
    y: 110,
    labelAnchor: "middle",
    labelDx: 0,
    labelDy: -22,
    routes: ["civic", "reading"],
    date: "Oct 12",
    excerpt:
      "Protected curb lanes increase family ridership within a single season. The paint matters far less than a concrete lip.",
    links: ["zoning", "quiet", "patterns"],
  },
  {
    id: "quiet",
    label: "Quiet Cities",
    x: 500,
    y: 220,
    labelAnchor: "middle",
    labelDx: 0,
    labelDy: -38,
    routes: ["civic", "craft"],
    date: "Oct 18",
    excerpt:
      "Reducing tire speed from 50 km/h to 30 km/h cuts ambient street roar almost in half—and opens windows on avenues again.",
    links: ["cycling", "daylight", "timber", "acoustic"],
  },
  {
    id: "daylight",
    label: "Daylight Rooms",
    x: 780,
    y: 220,
    labelAnchor: "end",
    labelDx: -16,
    labelDy: -18,
    routes: ["civic", "reading"],
    date: "Oct 14",
    excerpt:
      "Tall narrow windows reach farther into the floor plan than ribbon glazing, giving rear worktables even northern light.",
    links: ["quiet", "sketches"],
  },
  {
    id: "timber",
    label: "Timber Joinery",
    x: 190,
    y: 330,
    labelAnchor: "start",
    labelDx: 0,
    labelDy: 30,
    routes: ["craft"],
    date: "Sep 22",
    excerpt:
      "Pegged mortise joints flex with winter humidity instead of cracking glue lines. Repairable furniture changes how long a desk lasts.",
    links: ["quiet", "acoustic"],
  },
  {
    id: "acoustic",
    label: "Acoustic Panels",
    x: 500,
    y: 330,
    labelAnchor: "middle",
    labelDx: 0,
    labelDy: 30,
    routes: ["craft"],
    date: "Sep 29",
    excerpt:
      "Slatted oak strips over dense wool felt dampen harsh cafe chatter while keeping upper room warmth intact.",
    links: ["quiet", "timber", "plaster"],
  },
  {
    id: "plaster",
    label: "Lime Plaster",
    x: 820,
    y: 330,
    labelAnchor: "end",
    labelDx: 0,
    labelDy: 30,
    routes: ["craft"],
    date: "Aug 19",
    excerpt:
      "Breathable mineral walls scatter sidelight softly across the room, eliminating the shiny hot spots of latex paint.",
    links: ["acoustic"],
  },
  {
    id: "patterns",
    label: "Pattern Language",
    x: 300,
    y: 220,
    labelAnchor: "end",
    labelDx: -18,
    labelDy: 6,
    routes: ["reading"],
    date: "Jul 30",
    excerpt:
      "Alexander's chapters read like a proto-wiki: every room pattern links upward to the neighborhood and downward to the windowsill.",
    links: ["cycling", "sketches"],
  },
  {
    id: "sketches",
    label: "Field Sketches",
    x: 780,
    y: 110,
    labelAnchor: "end",
    labelDx: 0,
    labelDy: -22,
    routes: ["reading"],
    date: "Sep 08",
    excerpt:
      "Two-minute ink elevations force you to notice roof pitch and awning depth you would otherwise walk straight past.",
    links: ["patterns", "daylight"],
  },
];

const ROUTE_PATHS: { id: RouteId; d: string; color: string }[] = [
  {
    id: "civic",
    d: "M 100 110 L 300 110 L 500 220 L 780 220",
    color: "#FFFFFF",
  },
  {
    id: "craft",
    d: "M 190 330 L 500 330 L 820 330 M 500 220 L 500 330",
    color: "#8EC2FF",
  },
  {
    id: "reading",
    d: "M 300 110 L 300 220 L 780 220 L 780 110",
    color: "#FFCC4D",
  },
];

export function TransitMap() {
  const [activeId, setActiveId] = useState<string>("quiet");
  const [routeFilter, setRouteFilter] = useState<RouteId | "all">("all");

  const activeStation =
    STATIONS.find((s) => s.id === activeId) ?? STATIONS[2];

  const isStationActiveRoute = (station: Station) =>
    routeFilter === "all" || station.routes.includes(routeFilter);

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Sharp Swiss header */}
      <header className="sticky top-0 z-30 border-b border-black bg-white">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-6 py-3.5 lg:px-10">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-black"
            aria-label="Margin home"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <rect width="24" height="24" fill="#0038FF" />
              <line x1="7" y1="0" x2="7" y2="24" stroke="#FFFFFF" strokeWidth="2.5" />
              <circle cx="15.5" cy="12" r="3" fill="#FF5A1F" />
            </svg>
            <span className="text-[19px] font-black tracking-[-0.03em]">
              Margin
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 text-[14px] font-semibold md:flex"
          >
            <a href="#map" className="hover:text-[#0038FF]">
              Map
            </a>
            <a href="#principles" className="hover:text-[#0038FF]">
              Architecture
            </a>
            <a href="#comparison" className="hover:text-[#0038FF]">
              Compare
            </a>
            <a href="#pricing" className="hover:text-[#0038FF]">
              Pricing
            </a>
          </nav>

          <a
            href="#pricing"
            className="bg-[#0038FF] px-4 py-2 text-[14px] font-bold text-white transition-colors hover:bg-black"
          >
            Start mapping
          </a>
        </div>
      </header>

      <main id="top">
        {/* Monumental Typographic Hero */}
        <section className="mx-auto max-w-[1360px] px-6 pt-8 pb-8 lg:px-10 lg:pt-11 lg:pb-10">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h1 className="text-[clamp(2.85rem,6.2vw,5.3rem)] font-black leading-[0.94] tracking-[-0.045em] text-black">
                Your notes deserve a map, not a pile.
              </h1>
            </div>
            <div className="lg:col-span-4 lg:border-l lg:border-black lg:pl-8">
              <p className="text-[17px] font-medium leading-[1.52] text-[#1D2430]">
                Margin maps your reading highlights, work docs, and stray ideas
                onto intersecting lines—so finding one thought reveals the
                whole neighborhood around it.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#map"
                  className="bg-[#0038FF] px-5 py-3 text-[14.5px] font-bold text-white transition-colors hover:bg-black"
                >
                  Explore the map
                </a>
                <a
                  href="#pricing"
                  className="border border-black px-5 py-3 text-[14.5px] font-bold text-black transition-colors hover:bg-black hover:text-white"
                >
                  Download free
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Bleed International Blue Interactive Transit Map */}
        <section
          id="map"
          className="w-full border-y border-black bg-[#0038FF] text-white"
        >
          <div className="mx-auto max-w-[1360px] px-6 py-6 lg:px-10 lg:py-7">
            {/* Route Filter Bar */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-white/25 pb-3.5">
              <p className="text-[14px] font-semibold">
                Select any station to read its note and connected lines
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setRouteFilter("all")}
                  className={`px-3 py-1.5 text-[13px] font-bold transition-colors ${
                    routeFilter === "all"
                      ? "bg-white text-[#0038FF]"
                      : "border border-white/40 text-white hover:border-white"
                  }`}
                >
                  All routes
                </button>
                {(Object.keys(ROUTE_META) as RouteId[]).map((routeId) => (
                  <button
                    key={routeId}
                    type="button"
                    onClick={() => setRouteFilter(routeId)}
                    className={`flex items-center gap-2 px-3 py-1.5 text-[13px] font-bold transition-colors ${
                      routeFilter === routeId
                        ? "bg-white text-[#0038FF]"
                        : "border border-white/40 text-white hover:border-white"
                    }`}
                  >
                    <span
                      className="inline-block h-2 w-4"
                      style={{
                        backgroundColor:
                          routeFilter === routeId
                            ? "#0038FF"
                            : ROUTE_META[routeId].color,
                      }}
                      aria-hidden="true"
                    />
                    {ROUTE_META[routeId].name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Interactive SVG Transit Diagram */}
              <div className="overflow-x-auto lg:col-span-8">
                <svg
                  viewBox="0 0 920 420"
                  className="h-auto w-full min-w-[600px]"
                  role="img"
                  aria-label="Interactive transit map of connected notes"
                >
                  {/* Subtle drafting coordinate grid */}
                  {[110, 220, 330].map((y) => (
                    <line
                      key={`h-${y}`}
                      x1="0"
                      y1={y}
                      x2="920"
                      y2={y}
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="1"
                    />
                  ))}
                  {[100, 300, 500, 780].map((x) => (
                    <line
                      key={`v-${x}`}
                      x1={x}
                      y1="0"
                      x2={x}
                      y2="420"
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Route lines */}
                  {ROUTE_PATHS.map((route) => {
                    const dimmed =
                      routeFilter !== "all" && routeFilter !== route.id;
                    const containsActive = activeStation.routes.includes(
                      route.id
                    );
                    return (
                      <path
                        key={route.id}
                        d={route.d}
                        fill="none"
                        stroke={route.color}
                        strokeWidth={containsActive ? 7 : 5}
                        strokeLinecap="square"
                        strokeLinejoin="miter"
                        opacity={dimmed ? 0.2 : containsActive ? 1 : 0.72}
                        className="transition-opacity duration-200"
                      />
                    );
                  })}

                  {/* Stations */}
                  {STATIONS.map((station) => {
                    const isSelected = station.id === activeId;
                    const isLinked = activeStation.links.includes(station.id);
                    const inFilter = isStationActiveRoute(station);

                    return (
                      <g
                        key={station.id}
                        onClick={() => setActiveId(station.id)}
                        role="button"
                        tabIndex={0}
                        aria-label={`Inspect note: ${station.label}`}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setActiveId(station.id);
                          }
                        }}
                        style={{ cursor: "pointer" }}
                        opacity={inFilter ? 1 : 0.28}
                        className="outline-none"
                      >
                        <circle
                          cx={station.x}
                          cy={station.y}
                          r={isSelected ? 17 : isLinked ? 13 : 10}
                          fill={isSelected ? "#FF5A1F" : "#FFFFFF"}
                          stroke={isSelected ? "#FFFFFF" : "#0038FF"}
                          strokeWidth={isSelected ? 4 : 3.5}
                        />
                        {isSelected && (
                          <circle
                            cx={station.x}
                            cy={station.y}
                            r={26}
                            fill="none"
                            stroke="#FFFFFF"
                            strokeWidth="2"
                            strokeDasharray="4 4"
                          />
                        )}
                        <text
                          x={station.x + station.labelDx}
                          y={station.y + station.labelDy}
                          textAnchor={station.labelAnchor}
                          fill="#FFFFFF"
                          fontSize={isSelected ? 17 : 14.5}
                          fontWeight={isSelected ? 800 : 600}
                        >
                          {station.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Station Note Inspector Panel */}
              <div
                aria-live="polite"
                className="border border-black bg-white p-6 text-black lg:col-span-4"
              >
                <div className="flex items-center justify-between border-b border-[#D5DCEB] pb-3 text-[13px] font-bold">
                  <span className="flex items-center gap-2 text-[#0038FF]">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full bg-[#FF5A1F]"
                      aria-hidden="true"
                    />
                    {activeStation.routes
                      .map((r) => ROUTE_META[r].name)
                      .join(" / ")}
                  </span>
                  <span className="tabular-nums text-[#4E596B]">
                    {activeStation.date}
                  </span>
                </div>

                <h2 className="mt-4 text-[26px] font-black leading-[1.08] tracking-[-0.03em]">
                  {activeStation.label}
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.58] text-[#1F2735]">
                  {activeStation.excerpt}
                </p>

                <div className="mt-6 border-t border-black pt-4">
                  <div className="mb-2.5 text-[12.5px] font-bold text-[#495366]">
                    Transfers from this note
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeStation.links.map((linkId) => {
                      const dest = STATIONS.find((s) => s.id === linkId);
                      if (!dest) return null;
                      return (
                        <button
                          key={dest.id}
                          type="button"
                          onClick={() => setActiveId(dest.id)}
                          className="border border-black bg-[#F4F6FA] px-2.5 py-1 text-[13px] font-semibold transition-colors hover:bg-[#0038FF] hover:text-white"
                        >
                          {dest.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Three flush Swiss columns */}
        <section
          id="principles"
          className="border-b border-black bg-white"
        >
          <div className="mx-auto grid max-w-[1360px] grid-cols-1 divide-y divide-black md:grid-cols-3 md:divide-x md:divide-y-0">
            <div className="px-6 py-12 lg:px-10 lg:py-16">
              <div className="h-2 w-10 bg-[#0038FF]" aria-hidden="true" />
              <h2 className="mt-6 text-[24px] font-extrabold leading-[1.12] tracking-[-0.025em]">
                Plain Markdown files
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-[#283140]">
                No proprietary database locked behind a login wall. Every note
                lives as clean text you can open, back up, or migrate anytime.
              </p>
            </div>
            <div className="px-6 py-12 lg:px-10 lg:py-16">
              <div className="h-2 w-10 bg-black" aria-hidden="true" />
              <h2 className="mt-6 text-[24px] font-extrabold leading-[1.12] tracking-[-0.025em]">
                Automatic cross-routes
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-[#283140]">
                Reference a project or source once and Margin plots the return
                connection in both notes so ideas never drift into orphan pages.
              </p>
            </div>
            <div className="px-6 py-12 lg:px-10 lg:py-16">
              <div className="h-2 w-10 bg-[#FF5A1F]" aria-hidden="true" />
              <h2 className="mt-6 text-[24px] font-extrabold leading-[1.12] tracking-[-0.025em]">
                Sub-15ms offline lookup
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-[#283140]">
                Jump directly between 10,000 notes from the keyboard without
                waiting on spinners, cloud queries, or nested folder menus.
              </p>
            </div>
          </div>
        </section>

        {/* Structural Comparison: Folder tree vs Map */}
        <section id="comparison" className="bg-[#F4F6FA] py-20 lg:py-24">
          <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
            <h2 className="max-w-[18ch] text-[clamp(2rem,3.6vw,3rem)] font-black leading-[1.02] tracking-[-0.035em]">
              One note belongs in three conversations at once.
            </h2>

            <div className="mt-12 grid grid-cols-1 border border-black bg-white md:grid-cols-2">
              <div className="border-b border-black p-8 md:border-r md:border-b-0 lg:p-10">
                <h3 className="text-[18px] font-bold text-[#4B5567]">
                  Traditional nested folders
                </h3>
                <pre className="mt-5 overflow-x-auto bg-[#F4F6FA] p-5 text-[13.5px] leading-[1.8] text-[#2E3746]">
{`Documents/
  2026/
    Archive/
      Research-Misc/
        Old/
          quiet-cities.txt  (buried 5 levels deep)`}
                </pre>
                <p className="mt-5 text-[15px] leading-[1.58] text-[#3B4454]">
                  Every time a thought spans architecture and reading notes, you
                  have to pick one drawer and hope future-you guesses correctly.
                </p>
              </div>

              <div className="p-8 lg:p-10">
                <h3 className="text-[18px] font-bold text-[#0038FF]">
                  Margin transit graph
                </h3>
                <div className="mt-5 border-l-4 border-[#0038FF] bg-[#F4F6FA] p-5 text-[15px] font-semibold leading-[1.85] text-black">
                  <div>Quiet Cities</div>
                  <div className="mt-2 flex flex-wrap gap-2 text-[13px]">
                    <span className="border border-black bg-white px-2.5 py-0.5">
                      Civic design
                    </span>
                    <span className="border border-black bg-white px-2.5 py-0.5">
                      Materials
                    </span>
                    <span className="border border-[#0038FF] bg-[#0038FF] px-2.5 py-0.5 text-white">
                      Acoustic Panels
                    </span>
                    <span className="border border-black bg-white px-2.5 py-0.5">
                      Daylight Rooms
                    </span>
                  </div>
                </div>
                <p className="mt-5 text-[15px] leading-[1.58] text-[#1D2430]">
                  Write the note once. It appears automatically wherever any of
                  its connected lines intersect.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="border-t border-black bg-white py-20 lg:py-24">
          <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:px-10">
            <div className="lg:col-span-5">
              <h2 className="text-[clamp(2rem,3.4vw,2.8rem)] font-black leading-[1.02] tracking-[-0.035em]">
                Simple fare, unlimited stops.
              </h2>
              <p className="mt-4 max-w-[40ch] text-[16px] leading-[1.58] text-[#2B3444]">
                Everything you need locally costs nothing. Turn on encrypted
                cloud sync only when you want every device connected.
              </p>
            </div>

            <div className="grid grid-cols-1 border border-black sm:grid-cols-2 lg:col-span-7">
              <div className="border-b border-black p-8 sm:border-r sm:border-b-0">
                <h3 className="text-[20px] font-extrabold">Desktop local</h3>
                <p className="mt-3 text-[40px] font-black leading-none tracking-[-0.03em]">
                  $0
                </p>
                <p className="mt-4 text-[15px] leading-[1.56] text-[#353F50]">
                  Mac, Windows, and Linux apps with map view, Markdown files,
                  and full offline search.
                </p>
                <button
                  type="button"
                  className="mt-7 w-full border border-black px-4 py-3 text-[14.5px] font-bold text-black transition-colors hover:bg-black hover:text-white"
                >
                  Download desktop app
                </button>
              </div>

              <div className="bg-[#0038FF] p-8 text-white">
                <h3 className="text-[20px] font-extrabold">Sync pass</h3>
                <p className="mt-3 text-[40px] font-black leading-none tracking-[-0.03em] tabular-nums">
                  $6{" "}
                  <span className="text-[15px] font-semibold text-white/80">
                    / month
                  </span>
                </p>
                <p className="mt-4 text-[15px] leading-[1.56] text-white/90">
                  End-to-end encrypted sync across desktop, phone, and browser,
                  plus shared read-only map links.
                </p>
                <button
                  type="button"
                  className="mt-7 w-full bg-white px-4 py-3 text-[14.5px] font-bold text-[#0038FF] transition-colors hover:bg-[#FF5A1F] hover:text-white"
                >
                  Activate sync
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-black bg-white py-10 pb-24">
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-4 px-6 text-[14px] font-semibold sm:flex-row sm:items-center lg:px-10">
          <span>Margin</span>
          <span className="font-normal text-[#414B5C]">
            Built for clear routes between ideas.
          </span>
        </div>
      </footer>
    </div>
  );
}
