# Opus 5.6 in Claude Code

Three frontend runs on 2026-12-21, Without Design Skill, With Design Skill and With Taste Skill, with `claude-opus-5-6` at `xhigh` effort in headless Claude Code 2.1.354 on t3os (Ubuntu 26.04). The taste run came later the same day, with taste skill v2.6; it has [its own section](#with-taste-skill-v26). Opus 5.6 joins the `anthropic-opus` lineage, so Opus 5.5 moves under Show Archived in these three sections and stays visible in the others.

## How it ran

The setup is the Fable 5.2 frontend runs' (headless Claude Code, `--effort xhigh`, the gallery prompt with only the port changed), with the runner and isolation of the [Gemini design skill runs](../gemini-design-skill/README.md). The scripts are in [runner/](runner/), and [provenance.json](provenance.json) has the exact arguments, environment and hashes.

- **Workspace.** Each session got a fresh copy of the Next.js 16.3.8 / React 19.2.8 starter (`@eeeb008`, lockfile SHA-256 `ce550054…cb915`), with the condition's skill in `.claude/skills` and a baseline commit. The frontend-design `SKILL.md` is the one the Gemini Helium and GPT-6.3 Astra runs used.
- **Isolation.** Each session had its own `HOME`, `env -i`, and a private mount namespace hiding the box's and Dara's agent instructions and the shared `/tmp`. Bundled, policy and account-synced skills were off.
- **Browser.** Playwright MCP 0.0.83 with isolated headless Chromium 1247 at 1440×960, the only MCP server.
- **Sign-in.** Dara's CLIProxyAPI hub on the box, as in Fable 5.2's Gemini-skill run, because the box's own Claude login had ended.

An unscored preflight ([prompt](preflight.prompt.txt), [reply](preflight.final.txt)) ran alongside the sessions in the same setup. It listed `frontend-design` and Claude Code's built-in `plugin-authoring` as its skills, the browser as its only MCP server, no personal or user-level instructions, and read the canvas test page correctly.

## Sessions

| Condition | Product | Started (UTC) | Model time | Turns | Browser use | Cost |
| --- | --- | --- | ---: | ---: | --- | ---: |
| Without Design Skill | Mull | 19:54:03 | 25m 25s | 121 | 21 Playwright scripts, 1 screenshot call | $5.86 |
| With Design Skill | Mull | 19:54:03 | 22m 35s | 97 | 13 Playwright scripts, 3 screenshot calls | $5.08 |

Each session got one prompt and ended on its own with a final reply ([without](no-skills.final.txt), [with](frontend-design.final.txt)), after a type-check, lint and production build. Neither started a helper agent, installed a package or used a generated image; every picture is drawn in SVG or CSS. The sessions ran at the same time, so the times aren't a latency comparison.

**Same name.** Both sessions called the product "Mull", each on its own and before writing any page. Fable 5.2's With Design Skill run picked the same name.

**One crossed port.** The sessions shared the machine's network ports. After its pages were built, the Without Design Skill session tried to serve a production build on port 3552, which the other session was using. Its server didn't start, so its check reached the other app. It got back only HTTP 200 statuses and a click timeout, no page text or picture, then found the port was taken, discarded the check and repeated it on a free port.

## What it made

- **Without Design Skill:** Margin (a ruled exercise book where you write in blue and Mull answers in red in the margin), Sleep on it (one night from dusk to morning as you scroll), Forgetting curve (Ebbinghaus's 1885 curve in highlighter yellow, with a time slider that blanks out the copy), The pile (a green table of draggable receipts, photos and sticky notes), and The index (the page as the back-of-book index to someone's life).
- **With Design Skill:** Pile (a heap of scraps that answers questions by sliding out the right ones), Sentence (the whole site as one sentence whose phrases unfold), Map (notes as stations on a transit map with a route planner), House (a memory palace drawn as a cutaway house, with a camera that walks room to room), and Strata (years of notes as layers of rock, with a drill that fetches one).

## Cost

API-equivalent at [Anthropic's list prices](https://platform.claude.com/docs/en/about-claude/pricing) for Opus 5.6, checked 2026-12-21: per million tokens, $4 input, $5 five-minute cache writes, $0.20 cache reads, $20 output including thinking.

| Condition | Input | Cache writes | Cache reads | Output | Cost |
| --- | ---: | ---: | ---: | ---: | ---: |
| Without Design Skill | 88 | 310,585 | 6,082,732 | 154,457 | $5.86 |
| With Design Skill | 68 | 269,491 | 3,670,766 | 149,797 | $5.08 |

The runs used a subscription, so these are estimates, not charges. [costs.json](costs.json) has the arithmetic, which matches the total Claude Code reports.

## Gallery adaptation

Both entries:

- `<html>`/`<body>` become `data-source-html`/`data-source-body` divs, `globals.css` goes through the scoped copy, and the model's switcher isn't rendered (the gallery has its own). The root page's redirect to `/1` is kept in the source but not rendered.
- **Fonts.** The `next/font/google` calls are replaced by `app/fonts.css`: the exact `@font-face` rules the original production build served, with each family renamed "Opus Base …" or "Opus Design …" so other entries' faces can't stand in for them. The `.woff2` files are the original build's, under `public/variants/<group>/opus-5.6/fonts` with their OFL notices. `globals.css` sets the variables next/font set. Nothing is preloaded.

Per page:

- **Without Design Skill /5:** three paragraphs get an explicit `{" "}` after their bold lead-in. The gallery's Next.js 16.2.0 compiler drops the plain space there; the original's 16.3.8 keeps it.
- **With Design Skill /2:** the page sets a font size and measures it in the same frame. Under `prefers-reduced-motion` the gallery gives every element a 0.01 ms transition, so the measurement returned the old size and the text came out far too big. `transition-property: none` on that text fixes it.

Source hashes for every file the model changed or added are in [no-skills.source-sha256.json](no-skills.source-sha256.json) and [frontend-design.source-sha256.json](frontend-design.source-sha256.json).

## Gallery verification

Each original was rebuilt from its final source and ran as a production build next to the production gallery build on t3os. All 10 pages were loaded at 1440×1000 and 390×844 with reduced motion, from the original and from the gallery's preview route. In all 20 pairs the full-page screenshots are pixel-identical (`diffPixels = 0`, with animations off and the originals' switcher hidden), every element with its own text has the same font, size, weight, style, letter spacing and line height, and neither side has page errors, failed requests, broken images or sideways scrolling on phones.

This checks that the embed is faithful. It is not an aesthetic score. One quirk is the model's own: With Design Skill /2 leaves a full stop alone at the start of a line at some window sizes (1440×960, the thumbnail's size, is one), and so does the original.

## With Taste Skill v2.6

The skill is design-taste-frontend at [Leonxlnx/taste-skill@bada7b70](https://github.com/Leonxlnx/taste-skill/tree/bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb), which is 2.6.0 plus the 18 commits after it, the version the skill's install command gave on the day. The gallery's earlier v2 entries used v2.1.4, and 2.6 is a rewrite: SKILL.md is about a page, and it asks for one round of drafts and a browser check instead of the earlier inspect-and-score loop. The card says `v2.6`, and its results aren't a like-for-like comparison with the `v2` cards.

Everything else is the setup above, with the skill folder in `.claude/skills/design-taste-frontend` and port 3553.

| Condition | Product | Started (UTC) | Model time | Turns | Browser use | Cost |
| --- | --- | --- | ---: | ---: | --- | ---: |
| With Taste Skill v2.6 | Mull | 21:20:32 | 30m 15s | 148 | 22 Playwright scripts, plus the skill's own `look.mjs` checks | $7.44 |

Usage: 106 input, 404,781 cache-write, 8,832,345 cache-read and 182,251 output tokens. For scale, Opus 5.5's v2.1.4 run took 60 minutes and $64.80, with five helper agents; this one started none.

**What it made** ([final reply](design-taste.final.txt)): the app itself as the landing page, with notes that link as you type; one sentence whose phrases unfold; a spilled pile of slips that sorts itself as you scroll; eight months of notes fading back into fog; and a 3D brain drawn from the text of the notes.

**Gallery adaptation** follows the same pattern, with fonts renamed "Opus Taste …". The `@/components` and `@/lib` imports point into the variant folder, and `brain-still.webp` (the still picture /5 shows instead of its WebGL brain, for example under reduced motion) moves to `public/variants/with-taste-skill/opus-5.6/`. The skill's `.taste-skill/` notes and screenshots aren't part of the source.

**Gallery verification** used the same 10 page and size pairs. These pages animate and draw to canvases even under reduced motion, so full-page captures taken while other pages loaded caught some of them mid-frame, in the original or in the gallery. The six pairs that differed that way were compared again after settling, at four scroll positions each, and all are pixel-identical, with the same page heights and no page errors or failed requests. The other four matched on the first pass.
