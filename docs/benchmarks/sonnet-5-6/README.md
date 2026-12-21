# Sonnet 5.6 in Claude Code

Three frontend runs on 2026-12-21, Without Design Skill, With Design Skill and With Taste Skill v2.6, with `claude-sonnet-5-6` at `xhigh` effort in headless Claude Code 2.1.354 on t3os (Ubuntu 26.04). Sonnet 5.6 joins the `anthropic-sonnet` lineage, so Sonnet 5.5 moves under Show Archived in all three sections.

## How it ran

The setup is the [Opus 5.6 runs'](../opus-5-6/README.md), made the same day: the same starter (`@eeeb008`), frontend-design `SKILL.md`, taste skill (@bada7b70, 2.6.0 plus 18 commits), Playwright browser, isolation and hub sign-in, with ports 3561 to 3563. The scripts are in [runner/](runner/), and [provenance.json](provenance.json) has the exact arguments, environment and hashes.

An unscored preflight ([prompt](preflight.prompt.txt), [reply](preflight.final.txt)) ran alongside the sessions. It listed `frontend-design` and Claude Code's built-in `plugin-authoring` as its skills, the browser as its only MCP server and no personal or user-level instructions, and described the canvas test page correctly.

## Sessions

| Condition | Product | Started (UTC) | Model time | Turns | Cost |
| --- | --- | --- | ---: | ---: | ---: |
| Without Design Skill | Engram | 21:27:58 | 12m 20s | 86 | $1.92 |
| With Design Skill | Hindmind | 21:27:58 | 13m 51s | 71 | $2.04 |
| With Taste Skill v2.6 | Annex | 21:28:08 | 19m 09s | 102 | $2.94 |

Each session got one prompt and ended on its own with a final reply ([without](no-skills.final.txt), [design skill](frontend-design.final.txt), [taste skill](design-taste.final.txt)), after a type-check, lint and production build. None started a helper agent or used a generated image. The three ran at the same time as each other and as Opus 5.6's taste run, so the times aren't a latency comparison. No session touched another's port or folder.

## What it made

- **Without Design Skill (Engram):** Constellation (a dark, draggable note graph), Marginalia (serif on paper, with margin notes), Console (a keyboard-first file search in monospace), Pinboard (draggable sticky notes with "Tidy up" and "Make a mess") and Recall (big Swiss-style type with a forgetting-curve slider).
- **With Design Skill (Hindmind):** a transit map that routes between notes, a paragraph that fades as you drag time forward, a desk of scraps to tidy, a search for the thing on the tip of your tongue, and an index that files each note as you add it.
- **With Taste Skill v2.6 (Annex):** Workbench (a working editor with `[[` links and backlinks), Constellation (a map with paths between two ideas), Card box (index cards to move, flip and write), Ask (huge type on cobalt, answers with their sources) and One week (one note growing day by day as you scroll).

## Cost

API-equivalent at [Anthropic's list prices](https://platform.claude.com/docs/en/about-claude/pricing) for Sonnet 5.6, checked 2026-12-21: per million tokens, $2 input, $2.50 five-minute cache writes, $0.10 cache reads, $10 output including thinking.

| Condition | Input | Cache writes | Cache reads | Output | Cost |
| --- | ---: | ---: | ---: | ---: | ---: |
| Without Design Skill | 72 | 202,830 | 3,928,928 | 101,660 | $1.92 |
| With Design Skill | 90 | 204,831 | 4,595,219 | 106,912 | $2.04 |
| With Taste Skill v2.6 | 122 | 263,194 | 8,161,772 | 146,879 | $2.94 |

The runs used a subscription, so these are estimates, not charges. [costs.json](costs.json) has the arithmetic, which matches the total Claude Code reports.

## Gallery adaptation

[runner/adapt.py](runner/adapt.py) made the import, as for Opus 5.6: `<html>`/`<body>` become divs, `globals.css` goes through the scoped copy, the models' switchers aren't rendered, and `next/font/google` is replaced by `app/fonts.css`, the exact `@font-face` rules and files the original build served, under "Sonnet Base", "Sonnet Design" and "Sonnet Taste" family names. The notices are next to the files.

- **Without Design Skill /1 and /3** are dark pages that set `color-scheme: dark` on `<html>`. The gallery forces a light scheme there, so each page sets its own on its root.

- **Without Design Skill /3** also gets an explicit `{" "}` in its command line. The gallery's Next.js 16.2.0 compiler drops the plain space there; the originals' 16.3.8 keeps it.

Source hashes for every file the models changed or added are in the `*.source-sha256.json` files.

## Gallery verification

Each original was rebuilt from its final source and ran as a production build next to the production gallery build on t3os. All 15 pages were loaded at 1440×1000 and 390×844 with reduced motion, from the original and from the gallery's preview route. In 29 of the 30 pairs the full-page screenshots are pixel-identical (`diffPixels = 0`, with the originals' switchers hidden), and every element with its own text has the same font, size, weight, style, letter spacing and line height. The other, Without Design Skill /1 on desktop, draws its note graph on a canvas that a full-page capture can catch between frames. Compared as a visitor sees it, after settling at four scroll positions, it is identical too. Neither side has page errors, failed requests, broken images or sideways scrolling on phones.

This checks that the embed is faithful. It is not an aesthetic score.
