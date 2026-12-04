// Turns standalone HTML pages (or one stylesheet per page) into gallery sources for StaticHtmlPageView.
//
//   node scripts/import-static-html.mjs <config.json>
//
// config: {
//   "group": "with-juice", "model": "opus-5.5",
//   "familyPrefix": "Opus Juice",            // bundled fonts are named "<familyPrefix> <n> <family>"
//   "hashes": "docs/benchmarks/with-juice/opus-5-5.import-sha256.json",
//   "pages": { "1": { "html": "<path>", "root": "<folder that absolute /… paths in the page resolve to>" }, … },
//   "remove": ["<regex>"]                    // optional: cut from every page's body, each matching exactly once
// }
// Paths are relative to the config file. A page can instead give { "css": "<path>", "stylesheets": [<Google Fonts
// hrefs>], "rewrite": [<files>] } when the markup and scripts are already React components: then only page.css is
// written, and the images the "rewrite" files name are hosted and those files changed in place to use the copies.
//
// For each page n it writes, under src/variants/<group>/<model>/source:
//   n/page.css  the page's styles: its <style> blocks and linked stylesheets, with :root/html moved onto
//               [data-source-html="n"], body onto its [data-source-body] child, and every other rule nested under
//               [data-source-html="n"] (and also tried on that div itself where the original rule could have matched
//               <html>). It starts with a layer that undoes Tailwind's preflight inside the page.
//   n/page.ts   the <body> markup and the scripts (inline and linked, in document order)
// It copies what the page loads into public/variants/<group>/<model>: images from images.tryjuice.ai, local files the
// page names by absolute path, and the Google Fonts it links, renamed per page so one page can't borrow a weight
// another page loaded, or stand in for another generation's font of the same name.
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import postcss from "postcss";
import selectorParser from "postcss-selector-parser";

const configPath = process.argv[2];
if (!configPath) throw new Error("usage: import-static-html.mjs <config.json>");
const config = JSON.parse(await fs.readFile(configPath, "utf8"));
const configDir = path.dirname(path.resolve(configPath));
const fromConfig = (p) => path.resolve(configDir, p);
const { group: GROUP, model: MODEL, familyPrefix: FAMILY_PREFIX } = config;
if (!GROUP || !MODEL || !FAMILY_PREFIX) throw new Error("config needs group, model and familyPrefix");

const root = process.cwd();
const sourceDir = path.join(root, "src/variants", GROUP, MODEL, "source");
const publicDir = path.join(root, "public/variants", GROUP, MODEL);
const publicUrl = `/variants/${GROUP}/${MODEL}`;
const sha256 = (data) => crypto.createHash("sha256").update(data).digest("hex");

// [data-source-html="n"], quoted: unquoted, a digit can't start a CSS identifier and the browser drops the whole rule.
const pageRootNode = (n) => selectorParser().astSync(`[data-source-html="${n}"]`).first.nodes[0].clone();

function remapSelectors(selector, n) {
  return selectorParser((selectors) => {
    const additions = [];
    selectors.each((sel) => {
      let touchedRoot = false;
      sel.walk((node) => {
        const isRoot = (node.type === "pseudo" && node.value === ":root") || (node.type === "tag" && node.value === "html");
        const isBody = node.type === "tag" && node.value === "body";
        if (isRoot) {
          node.replaceWith(pageRootNode(n));
          touchedRoot = true;
        } else if (isBody) {
          // `html body`/`:root body` already start at the page root; a bare `body` needs it in front.
          node.replaceWith(selectorParser.attribute({ attribute: "data-source-body", raws: {} }));
        }
      });
      const first = sel.nodes.find((node) => node.type !== "combinator" && node.type !== "comment");
      const startsAtRoot = first?.type === "attribute" && first.attribute === "data-source-html";
      if (startsAtRoot || touchedRoot) return;

      // In the original, a selector's first compound could match <html> itself: scripts mark it (`.page-loaded
      // .hero-h1`, `.js-motion [data-reveal]`), and those marks now land on the page's root div. So a first compound
      // that only has classes, attributes, ids or pseudo-classes is also tried on the root div.
      const firstCompound = [];
      for (const node of sel.nodes) {
        if (node.type === "combinator") break;
        firstCompound.push(node);
      }
      const couldMatchRoot =
        firstCompound.length > 0 &&
        firstCompound.every((node) => ["class", "attribute", "id"].includes(node.type) || (node.type === "pseudo" && !node.value.startsWith("::"))) &&
        sel.nodes.length > firstCompound.length;
      if (couldMatchRoot) {
        const onRoot = sel.clone();
        // The root attribute takes over the first node's leading whitespace (a line break in a multi-line list);
        // left in between them, it would be a descendant combinator again.
        const pageRoot = pageRootNode(n);
        pageRoot.spaces.before = onRoot.first.spaces.before;
        onRoot.first.spaces.before = "";
        onRoot.prepend(pageRoot);
        additions.push([sel, onRoot]);
      }
      sel.prepend(selectorParser.combinator({ value: " " }));
      sel.prepend(pageRootNode(n));
    });
    for (const [after, node] of additions) selectors.insertAfter(after, node);
  }).processSync(selector);
}

// Pages written for a fresh document meet the gallery's Tailwind preflight, which resets lists, headings, images,
// borders and buttons everywhere. This layer undoes exactly what preflight sets: the same rules, inside the page, with
// each property set to `revert` (the browser's default). It comes after Tailwind's layers, so it beats preflight, and
// the page's own rules, which aren't in a layer, still beat it. Only preflight's properties are reverted, so
// presentational attributes such as an SVG's fill keep working.
// The root div starts from initial values, as <html> does, instead of inheriting the gallery's font and colour.
const preflight = postcss.parse(await fs.readFile(path.join(root, "node_modules/tailwindcss/preflight.css"), "utf8"));

function browserDefaults(n) {
  const layer = preflight.clone();
  layer.walkComments((comment) => comment.remove());
  layer.walkRules((rule) => {
    // html/:host is the root div's rule below; [hidden] is display: none in the browser too.
    if (/(^|[\s,(])(html|:host)\b|\[hidden\]/.test(rule.selector)) {
      rule.remove();
      return;
    }
    rule.selectors = rule.selectors.map((sel) => `[data-source-html="${n}"] ${sel}`);
    rule.walkDecls((decl) => {
      decl.value = "revert";
      decl.important = false;
    });
  });
  layer.walkAtRules((atRule) => {
    if (!atRule.nodes?.length) atRule.remove();
  });
  return `@layer static-html-browser-defaults {
  [data-source-html="${n}"] { all: initial; display: block; }
${layer.toString().trim()}
}
`;
}

function transformCss(css, n) {
  const ast = postcss.parse(css);
  ast.walkRules((rule) => {
    if (rule.parent?.type === "atrule" && /keyframes$/.test(rule.parent.name)) return;
    rule.selector = remapSelectors(rule.selector, n);
  });
  return ast.toString();
}

function attrs(tag) {
  const out = {};
  const inner = tag.replace(/^<[a-zA-Z][-a-zA-Z0-9]*/, "").replace(/\/?>$/, "");
  for (const m of inner.matchAll(/([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
    out[m[1]] = m[3] ?? m[4] ?? m[5] ?? "";
  }
  return out;
}

// Google Fonts sends woff2 with unicode-range subsets to a current Chrome, as the original pages got.
const CHROME_UA =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36";
// Each page gets its own names ("Juice-1 2 Inter"): with one shared name, a page would pick up weights that only
// another page loaded, where the original fell back to the nearest weight it had.
const familyPrefix = (n) => `${FAMILY_PREFIX} ${n} `;

// Renames a stylesheet's @font-face families for page n and returns the families it defined.
function renameFaces(ast, n) {
  const families = new Set();
  ast.walkAtRules("font-face", (rule) => {
    rule.walkDecls("font-family", (decl) => {
      const family = decl.value.replace(/^['"]|['"]$/g, "");
      families.add(family);
      decl.value = `'${familyPrefix(n)}${family}'`;
    });
  });
  return [...families];
}

// Bundles a Google Fonts stylesheet: faces renamed for page n, files copied into public/…/fonts.
async function bundleGoogleFonts(href, n) {
  const res = await fetch(href, { headers: { "user-agent": CHROME_UA } });
  if (!res.ok) throw new Error(`${href} → ${res.status}`);
  const ast = postcss.parse(await res.text());
  const families = renameFaces(ast, n);
  const files = [];
  await fs.mkdir(path.join(publicDir, "fonts"), { recursive: true });
  for (const rule of ast.nodes) {
    if (rule.type !== "atrule" || rule.name !== "font-face") continue;
    for (const decl of rule.nodes) {
      if (decl.prop !== "src") continue;
      const url = decl.value.match(/url\(([^)]+)\)/)[1].replace(/^['"]|['"]$/g, "");
      const parts = new URL(url).pathname.split("/"); // /s/<family>/<version>/<file>.woff2
      const file = `${parts[2]}-${parts[3]}-${parts.at(-1)}`;
      const target = path.join(publicDir, "fonts", file);
      try {
        await fs.access(target);
      } catch {
        const font = await fetch(url);
        if (!font.ok) throw new Error(`${url} → ${font.status}`);
        await fs.writeFile(target, Buffer.from(await font.arrayBuffer()));
      }
      files.push({ file, sha256: sha256(await fs.readFile(target)) });
      decl.value = decl.value.replace(url, `${publicUrl}/fonts/${file}`);
    }
  }
  return { css: ast.toString(), families, files };
}

function renameFamilies(css, families, n) {
  const ast = postcss.parse(css);
  ast.walkDecls((decl) => {
    if (!(decl.prop === "font-family" || decl.prop === "font" || decl.prop.startsWith("--"))) return;
    // @font-face names were renamed with their files (renameFaces); renaming them here would prefix them twice.
    if (decl.parent?.type === "atrule" && decl.parent.name === "font-face") return;
    for (const family of families) {
      const escaped = family.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      decl.value = decl.value.replace(new RegExp(`(['"])${escaped}\\1|(?<![-\\w'"])${escaped}(?![-\\w'"])`, "g"), `'${familyPrefix(n)}${family}'`);
    }
  });
  return ast.toString();
}

// Fonts named in markup (an SVG's font-family attribute, an inline style, JSX fontFamily) get the same names as in the
// CSS; left alone, "Inter" there would resolve to whichever page or generation last defined an Inter face. A value that
// already has the page's prefix (a React file rewritten by an earlier run) is left as it is.
function renameMarkupFamilies(text, families, n) {
  const renameList = (value) => {
    if (value.includes(familyPrefix(n).trim())) return value;
    for (const family of families) {
      const escaped = family.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      value = value.replace(new RegExp(`(['"]|&quot;)${escaped}\\1|(?<![-\\w'"])${escaped}(?![-\\w'"])`, "g"), `'${familyPrefix(n)}${family}'`);
    }
    return value;
  };
  return text
    .replace(/\b(font-family|fontFamily)(\s*=\s*)(["'])([^"']*)\3/g, (_, attr, eq, q, value) => `${attr}${eq}${q}${renameList(value).replaceAll(q, q === '"' ? "'" : '"')}${q}`)
    .replace(/\b(fontFamily\s*:\s*)(["'])([^"']*)\2/g, (_, key, q, value) => `${key}${q}${renameList(value).replaceAll(q, q === '"' ? "'" : '"')}${q}`)
    .replace(/(style\s*=\s*"[^"]*?font-family\s*:\s*)([^;"]+)/g, (_, head, value) => `${head}${renameList(value).replaceAll('"', "'")}`);
}

// Copies what a page names by URL into public/…: images from images.tryjuice.ai (into <n>/) and, with a root, local
// files named by absolute path (keeping their path), and points the page at the copies.
const LOCAL_ASSET = /(?<=["'(\s,=])\/(?!\/)[A-Za-z0-9._~\/-]+\.(?:png|jpe?g|webp|gif|svg|avif|ico|woff2?|ttf|otf|mp4|webm)(?=["')\s,?#])/g;
async function hostAssets(texts, n, pageRoot) {
  const assets = [];
  const replace = (from, to) => texts.forEach((t, i) => (texts[i] = t.split(from).join(to)));
  const joined = () => texts.join("\n");
  for (const url of new Set([...joined().matchAll(/https:\/\/images\.tryjuice\.ai\/[^\s"'()<>]+/g)].map((m) => m[0]))) {
    const file = path.basename(new URL(url).pathname);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${n}: ${url} → ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await fs.mkdir(path.join(publicDir, n), { recursive: true });
    await fs.writeFile(path.join(publicDir, n, file), buf);
    const local = `${publicUrl}/${n}/${file}`;
    replace(url, local);
    assets.push({ from: url, to: local, sha256: sha256(buf) });
  }
  if (pageRoot) {
    for (const ref of new Set([...joined().matchAll(LOCAL_ASSET)].map((m) => m[0]))) {
      if (ref.startsWith(publicUrl)) continue;
      const src = path.join(pageRoot, ref);
      let buf;
      try {
        buf = await fs.readFile(src);
      } catch {
        throw new Error(`${n}: ${ref} isn't under ${pageRoot}`);
      }
      const local = `${publicUrl}${ref}`;
      await fs.mkdir(path.dirname(path.join(publicDir, ref)), { recursive: true });
      await fs.writeFile(path.join(publicDir, ref), buf);
      replace(ref, local);
      assets.push({ from: ref, to: local, sha256: sha256(buf) });
    }
  }
  return assets;
}

const manifest = [];
const previous = new Map();
if (config.hashes) {
  try {
    for (const entry of JSON.parse(await fs.readFile(fromConfig(config.hashes), "utf8"))) previous.set(entry.iteration, entry);
  } catch {
    // First run: nothing to keep.
  }
}
for (const [n, page] of Object.entries(config.pages)) {
  const pageRoot = page.root ? fromConfig(page.root) : null;
  let styles = []; // in document order: { css } for <style> and local sheets, { google: href } for Google Fonts
  let body = null;
  let scripts = [];
  let htmlAttributes = {};
  let bodyAttributes = {};
  let title = null;
  let sourceSha = null;

  if (page.html) {
    const html = await fs.readFile(fromConfig(page.html), "utf8");
    sourceSha = sha256(html);
    title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1].trim() ?? null;
    const head = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? "";
    htmlAttributes = attrs(html.match(/<html\b[^>]*>/i)?.[0] ?? "<html>");
    const bodyMatch = html.match(/(<body\b[^>]*>)([\s\S]*)<\/body>/i);
    if (!bodyMatch) throw new Error(`${n}: no <body>`);
    bodyAttributes = attrs(bodyMatch[1]);
    if (/<style\b/i.test(bodyMatch[2])) throw new Error(`${n}: <style> inside <body> isn't handled`);

    for (const m of head.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>|<link\b[^>]*>/gi)) {
      if (m[0].startsWith("<style")) {
        styles.push({ css: m[1] });
        continue;
      }
      const a = attrs(m[0]);
      if (!/\bstylesheet\b/i.test(a.rel ?? "")) continue;
      if (a.href.startsWith("https://fonts.googleapis.com/")) styles.push({ google: a.href });
      else if (a.href.startsWith("/") && pageRoot) {
        const file = path.join(pageRoot, a.href);
        styles.push({ css: await fs.readFile(file, "utf8"), from: a.href, sha256: sha256(await fs.readFile(file)) });
      } else throw new Error(`${n}: stylesheet isn't handled: ${a.href}`);
    }
    const otherHead = head
      .replace(/<style\b[\s\S]*?<\/style>/gi, "")
      .replace(/<link\b[^>]*>/gi, "")
      .replace(/<meta\b[^>]*>/gi, "")
      .replace(/<title\b[\s\S]*?<\/title>/gi, "")
      .trim();
    if (otherHead) throw new Error(`${n}: unexpected <head> content: ${otherHead.slice(0, 200)}`);

    const scriptSources = [];
    body = bodyMatch[2];
    // config "remove": patterns cut from the body, such as a model's own design switcher (the gallery has its own).
    for (const pattern of config.remove ?? []) {
      const re = new RegExp(pattern, "g");
      const found = body.match(re)?.length ?? 0;
      if (found !== 1) throw new Error(`${n}: "remove" pattern matched ${found} times: ${pattern}`);
      body = body.replace(re, "");
    }
    for (const m of body.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      const a = attrs(`<script ${m[1]}>`);
      if (/module/i.test(a.type ?? "")) throw new Error(`${n}: module script isn't handled`);
      if (a.src !== undefined) {
        if (!a.src.startsWith("/") || !pageRoot) throw new Error(`${n}: external script isn't handled: ${a.src}`);
        const buf = await fs.readFile(path.join(pageRoot, a.src));
        scripts.push(buf.toString("utf8"));
        scriptSources.push({ from: a.src, sha256: sha256(buf) });
      } else scripts.push(m[2]);
    }
    body = body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").trim();
    page.scriptSources = scriptSources;
  } else if (page.css) {
    const file = fromConfig(page.css);
    sourceSha = sha256(await fs.readFile(file));
    styles = [...(page.stylesheets ?? []).map((google) => ({ google })), { css: await fs.readFile(file, "utf8") }];
  } else throw new Error(`${n}: a page needs html or css`);

  // Fonts first, as each stylesheet's @font-face rules apply to the whole page: every family a page defines is renamed.
  const fonts = [];
  const parts = [];
  for (const style of styles) {
    if (style.google) {
      const bundled = await bundleGoogleFonts(style.google, n);
      fonts.push({ href: style.google, families: bundled.families, files: bundled.files });
      parts.push({ faces: bundled.css, label: `${style.google}, bundled` });
    } else {
      const ast = postcss.parse(style.css);
      const families = renameFaces(ast, n);
      if (families.length) fonts.push({ href: style.from ?? "<style>", families, sha256: style.sha256 });
      parts.push({ css: ast.toString(), label: style.from });
    }
  }
  const families = fonts.flatMap((f) => f.families);
  let css = parts
    .map((p) => (p.faces ? `/* ${p.label} */\n${p.faces}` : `${p.label ? `/* ${p.label} */\n` : ""}${renameFamilies(transformCss(p.css, n), families, n)}`))
    .join("\n");

  // css mode: the page's React files ("rewrite") can name images too; they're hosted and rewritten in place.
  const rewrite = (page.rewrite ?? []).map(fromConfig);
  const rewritten = await Promise.all(rewrite.map((file) => fs.readFile(file, "utf8")));
  const texts = [css, body ?? "", ...rewritten.map((text) => renameMarkupFamilies(text, families, n)), ...scripts];
  if (body) texts[1] = renameMarkupFamilies(body, families, n);
  let assets = await hostAssets(texts, n, pageRoot);
  // A React file rewritten by an earlier run names local copies; keep that run's record of where each one came from,
  // for every copy the files still use, alongside anything this run hosted.
  if (rewrite.length) {
    const all = texts.join("\n");
    const kept = (previous.get(n)?.assets ?? []).filter((a) => !assets.some((b) => b.to === a.to) && all.includes(a.to));
    assets = [...kept, ...assets];
  }
  [css, body] = texts;
  await Promise.all(rewrite.map((file, i) => fs.writeFile(file, texts[2 + i])));
  scripts = texts.slice(2 + rewrite.length);

  await fs.mkdir(path.join(sourceDir, n), { recursive: true });
  await fs.writeFile(path.join(sourceDir, n, "page.css"), browserDefaults(n) + css);
  if (page.html) {
    const data = { title, htmlAttributes, bodyAttributes, body, scripts };
    await fs.writeFile(
      path.join(sourceDir, n, "page.ts"),
      `// Generated by scripts/import-static-html.mjs from ${path.relative(root, fromConfig(page.html))}. Don't edit by hand.\n` +
        `import type { StaticHtmlPage } from "@/components/gallery/static-html-page";\n\n` +
        `const page: StaticHtmlPage = ${JSON.stringify(data, null, 2)};\n\nexport default page;\n`,
    );
  }
  manifest.push({ iteration: n, source: path.relative(root, fromConfig(page.html ?? page.css)), title, sha256: sourceSha, scripts: page.scriptSources, assets, fonts });
  console.log(n, title ?? page.css, `fonts ${families.join("/") || "-"}, ${scripts.length} script(s), ${assets.length} asset(s)`);
}

if (config.hashes) await fs.writeFile(fromConfig(config.hashes), JSON.stringify(manifest, null, 2) + "\n");
