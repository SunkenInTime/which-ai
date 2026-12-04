# Juice-1

Five pages from Juice-1 (`juice-1`, the only model the API lists), made on 2026-12-04 through the Juice Platform API (`https://api.tryjuice.ai/v1`, OpenAPI version 2026-10-15) with curl from t3os. Juice calls itself a "design taste model": it takes a brief and returns one finished HTML page with images it generates and hosts. It isn't a coding agent, so this run works differently from the rest of the gallery. The differences are listed below.

## How this differs from the other runs

- **One page per job.** The gallery prompt asks a coding agent for five designs at `/1`–`/5` with a switcher between them. Juice makes a single page per job, so the brief is the gallery prompt's first sentence, with nothing else ([prompt.txt](prompt.txt)):

  > I want you to design the landing page for a note-taking application as essentially a second brain.

  The routes, switcher and port only make sense for an agent building an app, so they were dropped. The five pages are five separate jobs from that same brief: one call, then one call with `count: 4`, which the API documents as "separate jobs, each its own design". No seed, references or images were sent. The jobs didn't see each other, unlike an agent that designs five pages in one session and can make them differ on purpose.
- **No agent loop.** There are no tool calls, builds or screenshots to report. Each job ran a page stage and an image stage at the same time on Juice's side.
- **Plain HTML.** Each page is one HTML file with a `<style>` block, Google Fonts links and a short inline script. Nothing ran in Next.js.

The settings were the API defaults: `model: "juice-1"`, no seed. The exact requests and every job's stages, timings and usage are in [provenance.json](provenance.json).

## Jobs

| # | Page | Page stage | Images | Prompt tokens | Completion tokens |
| --- | --- | ---: | ---: | ---: | ---: |
| 1 | Mindspark | 4m 37s | 5 | 11,880 | 38,431 |
| 2 | Brain | 4m 11s | 0 | 10,215 | 35,083 |
| 3 | Turtlemind | 4m 07s | 0 | 11,420 | 33,692 |
| 4 | Basin | 4m 11s | 15 | 10,611 | 35,188 |
| 5 | Memorize | 2m 56s | 5 | 10,008 | 26,049 |

Jobs 2–5 ran at the same time. All five completed on the first attempt with `finish_reason: "stop"` and no warnings. The API reports token and image counts but no price, so the gallery card shows no cost.

## What it made

Each page has its own product name, palette and type, and every one is built around mock app windows.

- **1, Mindspark:** a white page with a serif headline ("Build your second brain") over a dark laptop showing a mind map, then bento cards, a template grid, a collaboration mock, a privacy table on laptop and phone, a dark testimonial carousel and one $10/month plan. Inter, STIX Two Text and JetBrains Mono. Its five images are two portraits and three pixel-art landscapes used as note covers.
- **2, Brain:** black with a soft purple glow under a split app window (a document beside a mind map and a "Chat with PDF" panel), then two light rounded panels, "A Second Brain" and "Cross-Platform", with a grid of device mocks. Inter, no images.
- **3, Turtlemind:** dark, centred, with an app window full of floating menus, four feature cards, a "How it works" panel, a features grid, use cases and a glowing closing line. Inter, no images.
- **4, Basin:** a warm off-white page with a large serif headline ("Your second brain for information across") and small generated illustrations set inline in the headings, a painted mountain-lake hero, a daily-note mock and a device lineup. Tinos and Arimo, 15 images.
- **5, Memorize:** a plain white SaaS page with a black band behind an assistant app mock, pastel feature panels, a testimonial with a generated portrait and a closing signup. Arimo, 5 images.

## Gallery adaptation

[`scripts/import-static-html.mjs`](../../../scripts/import-static-html.mjs), run with [import.json](import.json), does the whole conversion and can be run again (`node scripts/import-static-html.mjs docs/benchmarks/juice-1/import.json`). The originals were saved verbatim from each job's `artifacts.html` (see [provenance.json](provenance.json)). For each page it:

- reads the HTML exactly as the API returned it from `src/variants/without-design-skill/juice-1/source/originals/<n>.html`;
- moves the `<style>` block into `source/<n>/page.css`, with `:root` and `html` rules on the page's `[data-source-html="<n>"]` div, `body` rules on its `[data-source-body]` child, and every other rule nested under that page's div, so the five pages' styles can't reach each other. The gallery's usual scoping then nests them under the Juice-1 entry;
- copies the images from `images.tryjuice.ai` into `public/variants/without-design-skill/juice-1/<n>/`, so the pages don't depend on Juice keeping them;
- bundles the Google Fonts the page linked (the same woff2 files Google sends Chrome, with their unicode ranges) into `public/variants/without-design-skill/juice-1/fonts/`, renamed `Juice-1 <n> <family>` per page, so one page can't pick up a weight that only another page loaded;
- puts the `<body>` markup and inline script in `source/<n>/page.ts`.

[`static-html-page.tsx`](../../../src/components/gallery/static-html-page.tsx) renders the markup and runs the script once the page is on screen. The scripts were written for a fresh document. In the gallery a design can come and go without a page load, so they run with `document.body` and `document.documentElement` pointing at the page's two divs, where page.css put the body and root rules. Listeners they add to `window` and `document`, timers, animation frames and observers are removed when the design leaves. Where an original rule could match `<html>` itself (`.page-loaded .hero-h1` after the script marks `<html>`), it is also tried on the page's root div. Tailwind's preflight, which the rest of the gallery relies on, would change lists, headings, images and borders the pages left to the browser (Memorize's numbered lists lost their numbers). So each page.css starts with a CSS layer, generated from Tailwind's own preflight.css, that sets each property preflight touches back to the browser's default. The page's own rules still win over it. Nothing in the markup or scripts was edited by hand. None of the pages links anywhere but `#` anchors and a `mailto:` link, so no link needed changing.

Juice is the first model from its maker in the gallery, so this also adds a Juice lab with its logo (the orange mark from tryjuice.ai), search aliases and a Lab Guess option.

Hashes of each original, image and font file are in [source-sha256.json](source-sha256.json).

## Gallery verification

The originals were loaded as files and the gallery pages from the preview route of a production build (`next start`) on t3os, both at 1440×1000 and 390×844 with reduced motion. In all 10 pairs:

- the page height and the first heading's and paragraph's box, size, weight, line height and letter spacing match;
- every text element uses the same font family as the original, apart from the renamed families;
- the gallery side has no page errors, failed requests, broken images or horizontal overflow.

Full-page screenshots are pixel-identical for 8 of the 10. The other two are Turtlemind (3), whose "↗" arrows differ by a few hundred pixels. Google's Inter files don't have that glyph, so the browser falls back to another font: the original found a copy of Inter installed on t3os, while the renamed family can't match a local font and falls back to DejaVu Sans. A visitor without Inter installed gets the system fallback in both. Turtlemind's phone screenshot of the original is also 10 px wider, because two cards run 10 px past the screen; the page clips them with `overflow: hidden`, and inside the 390 px screen only the arrows differ.

With motion on, after scrolling through each page, the same elements are left invisible in the original and the gallery: none, apart from Mindspark's off-screen testimonial slides. Brain's hero entrance and Memorize's reveals run in the gallery.

This checks that the embed is faithful. It is not an aesthetic score.

The new tests check that the scripts mark the page's own divs and not `<html>` or `<body>`, that the headings use the bundled fonts, and that switching from Brain to Turtlemind removes Brain's resize listener from `window`.

