# With Juice

Juice-1 (tryjuice.ai, "the first taste model") ships a plugin for coding agents: a [SKILL.md](juice.SKILL.md) and an MCP server that makes Juice designs. These runs give it to three agents with the gallery prompt and add a home-page section, **With Juice**, next to the other skill sections. Juice-1 on its own is the [Without Design Skill entry](../juice-1/README.md).

The skill tells the agent to leave design to Juice: send the user's request in their own words ("do not overcomplicate the brief"), make one Juice call per design direction, and build each page exactly as Juice made it ("Do not restyle, tidy, refactor or 'improve' it"). All three built Juice's pages as Juice made them, so these pages are Juice's pages; Fable and Opus also passed the request on almost word for word, while Astra rewrote it (see Sessions). What differs is how each agent got its pages and what it added.

## Setup

All three ran on 2026-12-04 on t3os (Ubuntu 26.04), each from a fresh copy of the usual Next.js 16.3.8 / React 19.2.8 starter (`@eeeb008`, lockfile SHA-256 `ce550054…cb915`), with the runner, isolation and browser of the [Gemini design skill runs](../gemini-design-skill/README.md): Playwright MCP 0.0.83 with isolated headless Chromium 1247 at 1440×960. The [runner](runner/) is that runner with the skill and one MCP server added.

| Model | Harness | Reasoning | Sign-in |
| --- | --- | --- | --- |
| Fable 5.2 | Claude Code 2.1.337, headless | `--effort high` | the box's claude.ai login |
| Opus 5.5 | Claude Code 2.1.337, headless | `--effort high` | the box's claude.ai login |
| GPT-6.2 Astra | Codex CLI 0.174.0, headless | `xhigh` | the box's Codex ChatGPT login |

- **The plugin.** Juice's page for coding agents ([docs/agents](https://tryjuice.ai/platform/docs/agents)) installs two things: `SKILL.md` from `https://tryjuice.ai/platform/skills/juice/SKILL.md` (copied here, SHA-256 `f5ec8b00…a4418`) and the MCP server `https://api.tryjuice.ai/mcp`. The skill went in the harness's project skill folder, as the other skills did. The `.zip` plugin Juice offers for Claude.ai has a different SKILL.md that tells the agent to render designs as Claude Artifacts, so it wasn't used.
- **Signing in.** The MCP server normally signs in through a browser (OAuth). These sessions were headless, so they sent an API key from Dara's Juice account instead: Claude Code through a `headersHelper` script, Codex through `http_headers` in the run's own config. The key appears in no command line or record.
- **The prompt** is the gallery's design-skill prompt with the skill named `juice` and each run's own port (3461, 3464, 3465), saved next to this file.
- **Versions.** Claude Code is 2.1.337 (the Gemini-skill runs used 2.1.331) and Codex is 0.174.0 (0.172.0 there).
- **Isolation** is the Gemini runs': a private mount namespace hiding the box's and Dara's agent instructions, an isolated `HOME` and `env -i`. Unscored check runs ([prompt](preflight.prompt.txt)) for Fable and Astra listed only `juice` (plus Claude Code's built-in `design`, `doctor` and `plugin-authoring`), both MCP servers, no instructions beyond the starter's `CLAUDE.md`/`AGENTS.md`, and read a test screenshot correctly. Opus ran in the same Claude Code setup; its session's `init` lists the same skills and servers.

## Sessions

| Model | Time | Juice calls | Juice pages | Browser use | Cost: agent + Juice |
| --- | ---: | --- | ---: | --- | ---: |
| Fable 5.2 | 28m 10s | 2 (4 + 1) | 5 | 7 Playwright scripts, no screenshots | $5.35 + $4.77 = **$10.12** |
| Opus 5.5 | 9m 49s | 4 (4 + 1, then 2 redos) | 7 | 14 screenshots | $2.01 + ~$5.38 = **~$7.39** |
| GPT-6.2 Astra | 12m 09s | 2 (4 + 1) | 5 | its own Playwright scripts | ~$3.16 + ~$4.11 = **~$7.27** |

- **Fable 5.2** sent the request almost word for word ("Landing page for a note-taking application that is essentially a second brain.") in one call for four designs and one for one, then wrote a converter that turned each Juice page into a Next.js page, CSS file and behaviour component, and compared every element with Juice's page at three widths in dev and production. Its pages are pixel-identical to Juice's apart from its switcher, except one spot: in its app, /2's frosted-glass blur behind the "Ideas" card in the library section is missing. The port kept the CSS (`backdrop-filter` and `-webkit-backdrop-filter`), but the starter's production build (Next.js 16.3.8's default bundler, Turbopack) kept only the `-webkit-` form, which current Chrome ignores.
- **Opus 5.5** sent the same kind of brief, served Juice's HTML files as they are through route handlers, and added only its switcher. Two of Juice's pages (/4 and /5) had an illustration with a checkerboard pattern painted into it where the background should have been transparent; Opus asked Juice for each again (`reference_ids`, "keep everything the same") with a clean cutout and used those.
- **GPT-6.2 Astra** rewrote the request into "This is one of five distinct landing page iterations. Include a little button that lets visitors switch between the five designs", which the skill says not to do, and served Juice's HTML as static files. It moved the fonts and images into the project and added a scratchpad shared by all five pages: a "Try a note" dialog that keeps the note in the browser.

Every session exited with code 0 after its own checks; the final replies are in the `*.final.txt` files. Costs: the agent part is API-equivalent at list prices (all three used subscriptions), the Juice part is credit actually spent. Juice reports no price per job, so it comes from the account balance; Opus's redos and Astra's pages ran at the same time as each other and as two unscored test pages, so those are an even split. [costs.json](costs.json) has the arithmetic.

## What they made

All fifteen are Juice's light or dark SaaS template: a centred headline, an app window or device mock-up, feature cards. Juice named each page itself, and at least six of the fifteen carry the names of real products or sites: RemNote, Logseq and Daring Fireball (Fable /1, /4, /3), Notesnook (Opus /3, Astra /5) and Mem (Astra /2). Their layouts and headlines aren't copies of those sites. Fable and Opus pointed the names out in their replies.

- **Fable 5.2:** RemNote, a white product page with an editor mock-up; "Notes", a warm editorial page with a deep-red stage, an astronaut photo and a phone; Daring Fireball, a playful teal page with sticker illustrations; Logseq, a minimal cream page with an orange button; "lin", soft grey panels with orange and a dark brown section.
- **Opus 5.5:** Synapse, a quiet near-monochrome page; Memoize, a sky-and-clouds hero over an app window; Notesnook, serif headlines on warm paper; Fathom Notes, a pastel 3D sculpture; Memex, white and blue with a tablet and line drawings.
- **GPT-6.2 Astra:** noties, cartoon characters in a chat; Mem, a minimal workspace with desktop and phone previews; notes.ai, serif headlines and floating notes; "second brain.", an inbox and a graph; Notesnook, layered devices and a photo gallery.

## Is this using Juice right?

The pages looked weak enough that this was checked before importing them:

- **The ports are faithful.** Fable's pages were compared with Juice's originals over the whole page at 1440 and 390 wide: identical apart from the switcher and the one blur above, which its build dropped. Opus and Astra serve Juice's HTML itself.
- **The brief is what Juice asks for.** Its skill says to pass the request in the user's words and that Juice "makes great pages from simple prompts"; its docs give no other advice.
- **Juice's own example doesn't reproduce.** One unscored page from the brief "Low Temp Coffee, a cold-brew subscription.", one of the examples on Juice's home page, came back as a different, plainer page than the one shown there, with an empty product row and a heading reading "Draft Cold Cold Brew". A second, "Tidepool, a note-taking app that works as a second brain for researchers and writers.", gave the same template as above. A more specific brief didn't help.

## Gallery adaptation

- **Opus 5.5 and GPT-6.2 Astra** go through [`scripts/import-static-html.mjs`](../../../scripts/import-static-html.mjs) ([opus](opus-5-5.import.json), [astra](astra-6-2.import.json)), the converter written for Juice-1: each page's styles are scoped to that page's root div (`:root`/`html` on the div, `body` on its child), a CSS layer undoes the gallery's Tailwind preflight inside the page, Google Fonts and images are copied into `public/variants/with-juice/<model>/` with the fonts renamed per page ("Opus Juice 2 Inter"), in the CSS and wherever the markup names a font (Opus /2's SVG wordmarks set `font-family="Inter"`), and the page's scripts run on the page's divs with their listeners, timers and observers removed when the design leaves (see the [Juice-1 README](../juice-1/README.md#gallery-adaptation)). Astra's own fonts, images, `quick-note.css` and three scripts come along the same way, in document order. The models' switchers aren't rendered, as in every gallery entry: Opus added its switcher when serving, so it isn't in the HTML; Astra had asked Juice to build one, and that `<nav>` is cut from each page by the config's `remove` pattern. Its links went to `/1`–`/5`, which in the gallery are other pages; the scripts that marked the current link find nothing and skip it.
- **Fable 5.2** is a React port, so its components are imported as they are and only each page's `styles.css` goes through the converter ([fable](fable-5-2.import.json)), with the Google Fonts its layouts linked. Its pages were each a root layout; two divs stand in for `<html>` and `<body>`. The layouts, its switcher and the favicon aren't copied (they'd never render, and the layouts' route types only fit Fable's own app); their hashes are with the rest in `fable-5-2.source-sha256.json`. Two edits: pages 1 and 4 put their motion classes (`js-motion`, `js-anim`) on `document.documentElement`, and now put them on the page's root div, where its `html` rules went; the 29 images pages 2 and 3 loaded from Juice's server are copied into the gallery and their URLs changed, and page 4's one SVG `fontFamily="Roboto"` uses the page's renamed Roboto. The import records where each image came from; a re-run keeps that record, since the files then name only the copies.

Source hashes for every file each agent changed are in `*.source-sha256.json`; the import configs' outputs and the files they copied are in `*.import-sha256.json`.

## Gallery verification

Each agent's own production build (`next build` in its workspace, then `next start`) was compared with the gallery's preview route on a production build of the gallery, at 1440×1000 and 390×844 with reduced motion and the agents' switchers hidden. In all 30 pairs:

- the page height and the first heading's and paragraph's box, size, weight, line height and letter spacing match;
- every text element uses the same font family, apart from the renamed families;
- the gallery side has no page errors, failed requests, broken images or horizontal overflow.

Full-page screenshots are pixel-identical for 20 of the 30. In the other ten:

- **Fable /2** shows the frosted blur in the gallery that Fable's own build lost (see Sessions): the gallery builds Fable's CSS as written.
- **Opus /4**: a carousel counter reads "3 / 4" in one capture and "1 / 4" in the other, from where the carousel was when each was taken.
- **Fable /4 and /5, Opus /2 and /5, Astra /5** differ by a few dozen to about a thousand faint pixels of anti-aliasing (a dashed border, thin lines, text edges); the elements' boxes and computed styles are the same.
- **Five phone captures** of the originals (Fable /2 and /5, Opus /1 and /2, Astra /1) are wider than the screen, because those pages lay content past the edge and clip it; inside the 390 px screen they match, apart from Fable /2's blur.

With motion on, Fable's pages 1 and 4 mark their root div (`js-motion`, `js-anim`) and not `<html>`, Opus's and Astra's scripts run on their own divs, and Astra's scratchpad opens. This checks that the embed is faithful. It is not an aesthetic score.

