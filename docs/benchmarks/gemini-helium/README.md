# Gemini Helium in Antigravity

Two frontend runs on 2026-12-20 UTC (the evening of 2026-12-19 US Eastern), Without Design Skill and With Design Skill, with `gemini-helium` at thinking level `xhigh` in Google's Antigravity, driven headless over ACP on t3os (Ubuntu 26.04). Google released Helium on 2026-12-18 as the successor to Gemini 4 Hydrogen, which has no gallery entry, so Helium gets its own lineage and no card is archived. The setup is the [Gemini 4 Neon run](../gemini-4-neon/README.md)'s, moved to the newer Antigravity.

## How it ran

Antigravity is now a single CLI binary, release 1.6.1, the build T3 Code installs. Its ACP server is started the way T3 Code starts it: `antigravity acp --gemini-dir $GEMINI_HOME --app-data-dir antigravity-acp`, with `SSH_CONNECTION` set so the Google sign-in stays in a token file instead of the OS keyring. [runner/acp-run.mjs](runner/acp-run.mjs) is the Neon client with three changes for 1.6.1: it starts that command instead of `agy_acp_server.par`, it selects `gemini-helium`, and it switches to `auto` mode, because 1.6.1 has no `yolo` mode (the client approves every permission request either way). The other scripts in [runner/](runner/) set up the workspaces and run the sessions. [provenance.json](provenance.json) has the exact environment and hashes.

Isolation is the same as Neon's. Each session had its own home whose `GEMINI_HOME` held only a copy of the Antigravity sign-in. It ran under `env -i` with a short PATH, in a private mount namespace with an empty folder over `/etc/codex` and `/etc/claude-code` (the box's own agent instructions) and its own folder over `/tmp`. The browser is the gallery's usual one: Playwright MCP 0.0.83 with isolated headless Chromium 1247 at 1440×960, with screenshots returned to the model, passed as a session MCP server.

An unscored preflight in the same setup ([prompt](preflight.prompt.txt), [reply](preflight.final.txt)) confirmed `gemini-helium` at `xhigh`. It listed the assigned `frontend-design` skill and Antigravity 1.6.1's own built-in skills (`agy-customizations`, `antigravity-guide`, `conversations`, `run-workflow`, `swarm_monitor`, `swarm_pane`), none of them about design. It also listed the 25 browser tools, Antigravity's built-in tools and its `self`, `research` and `image-generator` subagents. It reported no personal, user-level or box instructions beyond the starter's `AGENTS.md`, and it described the canvas test page correctly from screenshot pixels. Unlike 1.4.5, 1.6.1 didn't write a `run-workflow` skill into the workspaces.

## Prompts and source

The prompts are the gallery prompt with only the port changed (3541, 3542), saved next to this file. Each workspace is a fresh copy of the Next.js 16.3.8 / React 19.2.8 starter (`@eeeb008`, lockfile SHA-256 `ce550054…cb915`, the same tarball as the Gemini 4 Neon and GPT-6.3 Astra runs), with the condition's skill in `.agents/skills/<name>` and a baseline commit. The frontend-design `SKILL.md` is the one the Neon and GPT-6.3 Astra runs used.

## Sessions

| Condition | Product | Prompt sent (UTC) | Model time | Tool calls | Browser use | Instruction files read |
| --- | --- | --- | ---: | ---: | --- | --- |
| Without Design Skill | Cairn | 00:03:02 | 8m 30s | 145 | 13 navigations, 21 screenshots, 4 clicks, 6 evaluates | `AGENTS.md` |
| With Design Skill | Margin | 00:03:02 | 9m 35s | 159 | 12 navigations, 21 screenshots, 2 clicks | `AGENTS.md`, `frontend-design/SKILL.md` |

Each session got one prompt and nothing else, and its turn ended on its own (`end_turn`) with a final reply ([without](no-skills.final.txt), [with](frontend-design.final.txt)). Both ran lint and a production build and checked all five pages at desktop and phone sizes before replying. The With Design Skill reply stops after its notes on /4; that is all the model sent. The two sessions ran at the same time on one machine, so the times aren't a latency comparison.

The With Design Skill session made its three photos itself. It started three of Antigravity's built-in `image-generator` subagents (`midnight-desk`, `riso-collage`, `field-journal`) and used the results as JPEGs in `public/images/`. Without Design Skill used no images and no subagents. Neither installed a package. Both loaded their fonts through `next/font/google`.

## What it made

- **Without Design Skill (Cairn):** Archival Paper (warm paper, a slip-box desk of linked index cards and marginalia), Nocturnal Graph (a dark constellation graph with a working ⌘K palette), Swiss Signal (a vermilion poster grid with a ticker and capture/synthesis toggle), Botanical Studio (a sage garden canvas of draggable note cards joined by live threads), and Terminal Monograph (blueprint paper with a live Markdown scratchpad).
- **With Design Skill (Margin):** Drafting Desk (linked index cards with search), Midnight Room (a dark navy reading room beside a lamp-lit desk photo, with margin notes), Transit Map (notes drawn as a Swiss transit diagram with a station inspector), Pinboard Studio (a risograph collage with a quick-capture pin composer and "Sort my pile"), and Field Journal (a sunlit botanical journal with a seedling-to-evergreen note growth switcher).

## Cost

API-equivalent estimates at Google's rates for Helium (checked 2026-12-19): $1.50 per million input tokens and $7.50 per million output tokens, including thinking, from [Google's announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/). Cached reads get a 95% discount ($0.075), per the [Helium developer guide](https://docs.cloud.google.com/gemini/platform/models/guides/gemini-helium), which lists no long-context surcharge.

| Condition | Uncached input | Cached input | Output (incl. thinking) | Cost |
| --- | ---: | ---: | ---: | ---: |
| Without Design Skill | 237,209 | 5,576,939 | 89,514 | $1.45 |
| With Design Skill | 244,541 | 5,981,498 | 81,916 | $1.43 |

These figures are the usage Antigravity reports when the turn ends. Antigravity 1.6.1 counts usage differently from 1.4.5. Its `inputTokens` leave out cache reads, and its `outputTokens` include thinking: at every step, input + output + cache reads add up exactly to the reported total. The image-generator subagents' work and the images aren't priced. Antigravity ran on Dara's subscription, so these are estimates, not charges. [costs.json](costs.json) has the arithmetic.

## Gallery adaptation

Both entries:

- `<html>`/`<body>` become `data-source-html`/`data-source-body` divs. `globals.css` goes through the scoped copy, the model's iteration switcher isn't rendered (the gallery has its own), and `@/components` imports point into the variant folder. The root page's redirect to `/1` is kept in the source but not rendered.
- **Fonts.** In the gallery, a `next/font/google` call keeps the plain family name, and other entries load the same families, so their faces could stand in for these. The sources' `next/font/google` calls are replaced by `app/fonts.css`, which holds the exact `@font-face` rules the original production build served, with every subset and the size-adjusted `… Fallback` faces. Each family is renamed "Helium Base <Family>" (Without Design Skill) or "Helium Design <Family>" (With Design Skill). The `.woff2` files are the original build's, served from `/variants/<group>/gemini-helium/fonts` with their OFL notices. The CSS variables next/font set (`--font-inter`, `--font-bricolage` and so on) are set on the `data-source-html` div with the renamed families. Nothing is preloaded, so other gallery pages don't fetch these files.

Per entry:

- **Without Design Skill:** the gallery strips Tailwind's `@theme`, which defined the pages' font utilities (`font-editorial`, `font-poster`, `font-garden-serif`, `font-garden-sans`, `font-tech-mono`, `font-tech-sans`, `font-geist`, and Inter and JetBrains Mono as `font-sans` and `font-mono`). These are written out in `globals.css`, and the page and code fonts are set on the wrapper. The body's `overflow-x-hidden` becomes `overflow-x-clip`, so the wrapper div doesn't become a scroll container.
- **With Design Skill:** each page's own layout (`app/<n>/layout.tsx`) loaded that page's fonts and set its font on a wrapping div. The layouts are kept and rendered around their pages, minus the `next/font` calls. The `@layer base` rules for `html` and `body` (smooth scrolling, `overflow-x: clip`) move onto the wrapper divs. The three photos move to `/variants/with-design-skill/gemini-helium/images/`, byte-for-byte; the gallery, like the source's `next.config.ts`, serves images unoptimized.

Source hashes for every file the models changed or added are in [no-skills.source-sha256.json](no-skills.source-sha256.json) and [frontend-design.source-sha256.json](frontend-design.source-sha256.json). [runner/extract-fonts.py](runner/extract-fonts.py) generated the font rules.

## Gallery verification

Each original was rebuilt from its final source and ran as a production build with `next start` on t3os, next to the production gallery build. All 10 pages were loaded at 1440×1000 and 390×844 with reduced motion, from the original and from the gallery's preview route. In all 20 pairs:

- the page height and the first heading's text, size, weight and box match, and so does the first paragraph's;
- every element with its own text renders in the same font (the first family in its computed `font-family`, minus the "Helium Base"/"Helium Design" prefix), size, weight, style, letter spacing and line height, in the same order;
- the gallery loads only the prefixed faces;
- neither side has page errors, failed requests, broken images or horizontal overflow.

Full-page screenshots at 1440 and 390 wide, with animations off and the originals' switchers hidden, are pixel-identical (`diffPixels = 0`) across all 20 pairs.

This checks that the embed is faithful. It is not an aesthetic score.

The complete Playwright suite passed (684 tests) against the final production build. That includes route smoke tests for the 10 new pages, new-arrival and lineage tests for Gemini Helium, and a test that every Helium page renders its heading in a prefixed face, has no broken images and no model switcher, and keeps its logo link inside preview panes. `npm run lint` reports 209 errors and 254 warnings, the same as master, with nothing in the new files.
