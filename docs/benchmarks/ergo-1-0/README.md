# Ergo 1.0

Two frontend runs (Without Design Skill, With Design Skill) on 2026-12-01, with Amazon's Ergo 1.0 (`amazon/ergo-1.0`) through OpenRouter, served by Amazon Bedrock, in OpenCode 1.19.6, headless on t3os (Ubuntu 26.04). Ergo came out the same day as an open-weights model. On release day, Bedrock was the only provider OpenRouter listed for it. The With Taste Skill run is still going and will be added separately.

## Prompts and source

The prompts are the gallery prompt with only the port changed (3531, 3532), saved next to this file. They match the GLM 5.4 and SWE-2.1 prompts word for word apart from the port. Each workspace is a fresh copy of the usual Next.js 16.3.8 / React 19.2.8 starter (`@eeeb008`, lockfile SHA-256 `ce550054…cb915`, the same tarball as the GLM 5.4, SWE-2.1, GPT-6.2 Astra and Fable 5.2 runs), with the condition's skill in `.agents/skills/<name>` and a baseline commit. The skill files are byte-identical to the GLM 5.4 run's. [provenance.json](provenance.json) has the exact argv, environment, token counts and hashes.

## Settings

- **Reasoning: fixed.** Ergo always reasons, and OpenRouter lists no effort control for it. A request with effort `none` is refused ("Reasoning is mandatory"), and the same coding prompt at `low` and `max` used the same range of reasoning tokens, so no `--variant` was passed. Amazon's Bedrock setup page sets `reasoningEffort: "medium"` in its examples. Whether Bedrock's own API honours that setting wasn't tested.
- **Context: 1,048,568 tokens**, as OpenRouter lists it, pinned in the run config.
- **Output cap: 131,072 tokens**, Ergo's own limit. OpenCode's default cap of 32,000 tokens cut off a GLM 5.4 run, so the cap was raised the same way. No step reached either cap. The largest single step, With Design Skill writing a page, produced 25,510 output and 315 reasoning tokens, about 81% of OpenCode's default cap. The most any step spent on reasoning was 5,853 tokens.
- **Screenshots: Ergo can't see them.** It accepts text only, so OpenCode drops the images the browser returns. In an unscored check, Ergo analysed a screenshot's pixels with Python instead and misread the test page's text (KESTREL as DEMO). The With Design Skill run took one screenshot and said in its final reply that it couldn't inspect it.

## Isolation

Same runner and isolation as the GLM 5.4 runs. Each session had its own `HOME` and XDG folders holding only an OpenCode config: the OpenRouter provider (the API key read from a file outside the session's folders, Ergo declared with its limits and text-only input), one MCP server, the browser, and OpenCode's built-in `customize-opencode` skill denied, so the condition's skill was the only one listed. OpenCode ran with `--pure` (no external plugins) and `--auto` (every permission approved). The browser was Playwright MCP 0.0.83 (isolated headless Chromium 1247, 1440×960, set to return screenshots), as in every earlier gallery run. For Ergo, OpenCode drops those images because the model takes text only (see Settings), so a screenshot reaches it as a file path and the Playwright code that took it. Sessions ran in a private mount namespace with their own folder over `/tmp`, then as the normal user with only the listed environment.

An unscored preflight in this setup listed one skill (`design-taste-frontend`) and one rules file, the starter's own `AGENTS.md`. The GLM 5.4 file-access trace of the same runner showed OpenCode opened no instruction files outside the workspace. This is context isolation, not a filesystem jail.

## Sessions

| Condition | Product | Working time | Steps | Tool calls | Reasoning tokens | Output tokens | Est. cost |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Without Design Skill | five products | 2m 44s | 22 | 27 | 9.7K | 22.9K | $0.16 |
| With Design Skill | five products | 3m 56s | 21 | 34 | 20.1K | 37.4K | $0.27 |

The sessions ran at the same time as each other and as With Taste Skill. Each got one prompt and ended on its own with a final reply ([without](no-skills.final.txt), [with](frontend-design.final.txt)) after a production build and lint. Neither checked its pages visually. Without Design Skill loaded one page in the browser and read its console. With Design Skill invoked its skill first, loaded the pages and fetched each route, and fixed a typo it had written ("not a aesthetic").

The cost column prices the token counts at Bedrock's list prices: $1 per million input and cache-write tokens, $0.03 per million cache reads, and $3 per million output and reasoning tokens. OpenCode's own tally leaves out cache writes and reads lower ($0.12 and $0.20). OpenRouter's billing can't be split per session, because the three conditions shared one key at the same time.

## What it made

Neither run kept one product across its five pages. Each page has its own name, palette and type.

- **Without Design Skill:** Margin, a warm cream editorial page with tilted note cards and an orange italic "Connect it."; Synapse, a dark navy page with a purple glow and a note graph; Still, a white minimal page with a hand-drawn underline and a row of stats; Noodle, a cream page with thick outlines, stickers and a cartoon app window; and Lore, a quiet serif page in green and gold. All five are set in Geist.
- **With Design Skill:** Serein, an archival commonplace book in Gloock on cream with a pinned quote card; Cortex, a dark atlas whose hero is a grid map of notes; Nook, a playful board of sticky notes above a tilted green banner of phrases; Still, a large light headline on off-white with a lot of empty space; and Zapnote, acid yellow with heavy condensed black type, a red bolt and a starburst sticker. The pages use nine Google fonts (Gloock, Public Sans, Space Grotesk, Instrument Sans, Bricolage Grotesque, Work Sans, Shrikhand, DM Sans, Barlow Condensed).

## Gallery adaptation

Both: `<html>`/`<body>` become `data-source-html`/`data-source-body` divs and their rules in `globals.css` (with `:root`) move onto those divs, `globals.css` goes through the scoped copy, and the models' switchers aren't rendered. Each `next/font/google` call is now `next/font/local` with the same CSS variable, weights and styles, pointing at the Latin file the original build was served (in `app/fonts/`, with the OFL notices in `licenses.txt`), and named after Ergo, as in the GLM 5.4 and SWE-2.1 imports. The faces aren't preloaded.

- **Without Design Skill:** nothing else changed. Its logos link to `#`, which already stays on the page.
- **With Design Skill:** the logos linked to `/<n>`. Pointed at the gallery route, they would load a whole gallery page inside a compare or Lab Guess pane, so they scroll to the top of the design instead (`#top` on each page's `<main>`), as SWE-2.1's do.

Ergo is the first Amazon model in the gallery, so this also adds an Amazon lab: the logo in light and dark, search aliases, and a Lab Guess option labelled Ergo.

Source hashes for every file the models changed or added are in the `*.source-sha256.json` files.

## Gallery verification

Each original ran as a production build with `next start` on t3os, next to the production gallery build. All 10 pages were loaded at 1440×1000 and 390×844 with reduced motion, from the original and from the gallery's preview route. In all 20 pairs:

- the page height and the first heading's size, weight, line height, letter spacing and box match;
- the first paragraph's box matches;
- every text element renders in the same font family as in the original, apart from the renamed families;
- neither side has page errors, and the gallery side has no failed requests, broken images or horizontal overflow.

Full-page screenshots at 1440 wide, with animations off and the originals' switchers hidden, are pixel-identical for all 10 pages. The home page shows Ergo 1.0 first in both groups with a "New · Dec 1" badge.

This checks that the embed is faithful. It is not an aesthetic score.

The complete Playwright suite passed (633 tests) against the final production build, including route smoke tests for the 10 new pages, a new-arrival test for Ergo 1.0, and a test that the With Design Skill logos stay on the page. `npm run lint` reports 209 errors and 254 warnings, the same as master, and nothing in the new files.
