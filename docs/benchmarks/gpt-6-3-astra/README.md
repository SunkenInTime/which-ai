# GPT-6.3 Astra

Two frontend runs (Without Design Skill, With Design Skill) on 2026-12-11, with `gpt-6.3-astra` at xhigh reasoning through the Codex CLI 0.177.1, headless on t3os (Ubuntu 26.04). The With Taste Skill run was launched alongside them and was still going when these two were added; it will be added separately.

## Prompts and source

The prompts are the gallery prompt with only the port changed (3431, 3432), saved next to this file. They match the GPT-6.2 Astra prompts word for word apart from the port. Each workspace is a fresh copy of the usual Next.js 16.3.8 / React 19.2.8 starter (`@eeeb008`, lockfile SHA-256 `ce550054…cb915`, the same tarball as the GPT-6.2 Astra, Ergo 1.0 and Fable 5.2 runs), with the condition's skill in Codex's project skill folder, `.agents/skills/<name>`, and a baseline commit. The frontend-design `SKILL.md` is the one the GPT-6.2 Astra, Fable 5.2 and Gemini 4 Carbon runs used. [provenance.json](provenance.json) has the exact argv, environment and hashes.

## Isolation

The same runner as GPT-6.2 Astra, moved to the newer Codex. Each session had a fresh `HOME` and `CODEX_HOME` holding only a copy of the Codex ChatGPT login and a config with one MCP server, the browser. Codex ran with bundled skills, ChatGPT apps, plugins, remote plugins, tool suggestions, memories, pets and goals off. Its own browser (`browser_use`, `browser_use_external`, `browser_use_full_cdp_access`, `in_app_browser`) and computer use were off too, so the browser was Playwright MCP 0.0.83 (isolated headless Chromium 1247, 1440×960, screenshots returned to the model), as in every earlier gallery run. Shell, patches, web search, image generation and subagents stayed on.

Sessions ran in a private mount namespace with an empty folder over `/etc/codex` (so the box's managed Codex config and its developer instructions didn't load) and their own folder over `/tmp`, then as the normal user with only the listed environment. In both scored rollout files, the developer messages are Codex's built-in ones, and the skill catalog lists only `frontend-design` for With Design Skill and nothing for Without Design Skill. This is context isolation, not a filesystem jail.

An unscored preflight in the same setup ([preflight.final.txt](preflight.final.txt), with the taste condition's skill) listed one skill and one MCP server, and described the canvas test page correctly from screenshot pixels.

## Sessions

| Condition | Product | Started (UTC) | Time | Requests | Browser calls | Generated images |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| Without Design Skill | Mimo | 20:37:18 | 19m 18s | 51 | 102 | 6 |
| With Design Skill | Ponder | 20:37:18 | 20m 24s | 59 | 227 | 5 |

Each session got one prompt and nothing else, and exited with code 0. They ran at the same time on one machine, with the taste session, so the times aren't a latency comparison. Codex ran every tool through its code-mode `exec` (50 and 58 calls), and both sessions drove the browser from those scripts: Without Design Skill took 28 screenshots across 14 page loads at desktop and phone sizes, With Design Skill 44 across 41. Without Design Skill also opened three of its generated images with `view_image`. Neither ran a web search or started a subagent.

Both models installed `@fontsource` packages and `lucide-react` from npm. Each made its own sound file in the session: Without Design Skill's `shore.mp3` (the ambient sound on /3) is ffmpeg-filtered pink and brown noise; With Design Skill's `walk.mp3` (the voice memo on /1) is a spoken line synthesised with Piper TTS, which it pip-installed into `/tmp` and which downloaded the `en_US-lessac-medium` voice. With Design Skill's /3 soundscape is synthesised live with the Web Audio API.

Two Without Design Skill shell commands that tried to pass a whole base64 image on the command line failed with "Argument list too long", and the session carried on. With Design Skill's first lint failed on `react-hooks/purity` and it fixed the code. Both left their own server running when the session ended. The models' own summaries are in [no-skills.final.txt](no-skills.final.txt) and [frontend-design.final.txt](frontend-design.final.txt).

## What it made

- **Without Design Skill (Mimo):** five pages around one shared notebook (notes, search, tags, a graph, saved in the browser): a playful page with cartoon mascots and a dashboard mock-up (Playroom), a dark knowledge graph over a glowing particle cloud (Neural), a serif journal over a painted lake landscape with an ambient sound toggle (Stillness), a poster-type scrapbook with a draggable photo collage (Scrapbook), and floating note cards in a blue cloud sky (Daydream).
- **With Design Skill (Ponder):** a paper-collage page with a sticky note, a polaroid and a playable voice memo (Paper trail), a dark constellation around a glowing sphere (Constellation), an illustrated meadow with writing prompts and a synthesised soundscape (Meadow), a pink cut-and-paste poster with a marble head collage (Cut & paste), and a shelf of clickable notebook covers (Bookshelf). They share one working notebook.

The two runs reuse ideas: both have a dark graph page and a painted landscape journal page, and both open their pages with "Think in connections." and "A quiet place to think." on /2 and /3.

## Cost

API-equivalent, at OpenAI's Standard rates for `gpt-6.3-astra` (checked 2026-12-11 on [OpenAI's pricing page](https://developers.openai.com/api/docs/pricing)): $8.00 per million uncached input tokens, $0.40 cached and $40.00 output, doubling input and cache rates above 272K input tokens. The sessions' context window was 258,400 tokens, so no request went over 272K; the largest was 138,276.

| Condition | Input tokens (cached) | Output tokens (reasoning) | Cost |
| --- | --- | --- | ---: |
| Without Design Skill | 4,021,773 (3,937,152) | 42,806 (5,901) | $3.96 |
| With Design Skill | 4,855,689 (4,761,216) | 43,274 (6,429) | $4.39 |

The rollouts record one usage entry per model response; the per-request sums equal each session's own totals. Image generation is billed separately from tokens and isn't priced here. Codex ran on a ChatGPT sign-in, so these are estimates, not charges. [costs.json](costs.json) has the per-request tiers.

## Gallery adaptation

Both: `<html>`/`<body>` become `data-source-html`/`data-source-body` divs and their CSS rules move onto them, every CSS file comes in through its scoped copy, pictures and sounds move under `/variants/<group>/gpt-6.3-astra/`, the models' design switchers aren't rendered, and each `<audio>` element pauses when its design unmounts, so a playing sound stops when the visitor moves to another design or page. The gallery renders the five route pages inside the source layout. Logos already linked to `#top` on the page, so they stay inside preview, compare and Lab Guess panes. Source hashes for every file the models changed or added are in the `*.source-sha256.json` files.

**Fonts.** The models loaded their fonts from `@fontsource` packages, which the gallery doesn't install. The gallery serves the same `.woff2` files from `/variants/<group>/gpt-6.3-astra/fonts` (with the packages' licenses), declared with the same descriptors and unicode ranges under "Astra63 Base" (Without Design Skill) and "Astra63 Design" (With Design Skill) family names, so other entries' faces with the same names can't stand in for them. None is preloaded.

**Tailwind base.** Neither page uses Tailwind, and the gallery's Tailwind base styles (in `@layer base`) reset browser defaults the pages relied on. Each copied `globals.css` starts with a short block that reverts those properties to the browser's defaults: unlayered, so it beats the gallery's base, and with zero specificity (a single type's for pseudo-elements), so every rule of the source's own still wins. It starts from the block GPT-6.2 Astra's pages use, with three fixes the first comparison build turned up. Pseudo-elements aren't allowed inside `:where()`, so that block's `::before`/`::after`/`::placeholder` parts never matched: here the pseudo-elements get their own selectors, and `box-sizing` is reverted too, because these pages set `border-box` on `*` only, while the gallery's base also sets it on `::before`/`::after` (Without Design Skill /4's checklist boxes sat 1–2 px off). Reverting `height` on SVGs dropped their `width`/`height` attributes, which are author-level hints that `revert` skips, so icons drew at their CSS width's aspect instead (With Design Skill /1 at 390 px came out 5 px shorter, because a heading's 34 px sun icon shrank to 26 px); SVGs now keep their attributes. And the placeholder text colour is the browser's grey again instead of the gallery's half-transparent text colour.

- **Without Design Skill:** the source's `:root` custom properties (`--sans`, `--serif`, `--hand`) move onto the `data-source-html` div. The layout's switcher import is dropped; `components/switcher.tsx` stays in the source unrendered. `body:has(dialog[open])` now targets the body div, so an open notebook no longer locks the gallery page's scroll.
- **With Design Skill:** the switcher moves out of `ui/showcase.tsx` into an unrendered `ui/switcher.tsx`, unchanged apart from the export. `body:has(dialog[open])` changes the same way.

**Icons.** Both runs installed `lucide-react` 1.90.0; the gallery has 0.542, which exports every icon either run uses (34 and 39 icons), but draws some of them differently (Menu, Asterisk, SquarePen, Network, ScanSearch, ListTodo and others). Each source gets an `app/lucide-icons.tsx` holding the exact 1.90.0 icon data for the icons it uses, drawn through the gallery's own `lucide-react` `Icon` component with the same class names, and its imports point there. No package was added.

GPT-6.3 Astra joins the `gpt-astra` lineage, so **GPT-6.2 Astra moves under Show Archived in Without Design Skill and With Design Skill**. It stays visible in With Taste Skill, With Gemini Design Skill and With Juice, where 6.3 has no card yet.

## Gallery verification

Each original ran as a production build with `next start` on t3os, next to the production gallery build. All 10 pages were loaded at 1440×1000 and 390×844 with reduced motion, from the original and from the gallery's preview route. In all 20 pairs:

- the page height and the first heading's size, weight, line height, and box match;
- the first paragraph's box matches;
- every text element renders in the same font family as in the original, apart from the "Astra63 Base" / "Astra63 Design" family prefixes;
- neither side has page errors, failed requests, broken images, or horizontal overflow.

Full-page screenshots at 1440 wide and 390 wide, with animations off and the originals' switchers hidden, are pixel-identical (`diffPixels = 0`) across all 20 pairs. (One initial mobile capture of Without Design Skill /2 differed by 554 pixels on a live canvas frame; re-capturing with animations settled matched at `diffPixels = 0`.)

This checks that the embed is faithful. It is not an aesthetic score.

The complete Playwright suite passed (671 tests) against the final production build, including route smoke tests for all 10 new pages, recency and archiving tests for GPT-6.3 Astra and GPT-6.2 Astra, and a check that every GPT-6.3 Astra page loads its prefixed fonts cleanly with no broken images, no model switcher, and logo links staying inside preview panes. `npm run lint` reports 209 errors and 254 warnings, the same as master, with nothing in the new files.
