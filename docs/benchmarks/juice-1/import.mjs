// Turns Juice's standalone HTML pages into gallery sources.
//
//   node docs/benchmarks/juice-1/import.mjs <dir with 1.json … 5.json from GET /v1/generations/{id}?include=artifacts>
//
// For each page n it writes, under src/variants/without-design-skill/juice-1/source:
//   originals/n.html  the HTML exactly as the API returned it (artifacts.html)
//   n/page.css        the page's <style>, with :root/html moved onto [data-source-html="n"], body onto its
//                     [data-source-body] child, and every other rule nested under [data-source-html="n"] (and also
//                     tried on that div itself where the original rule could have matched <html>)
//   n/page.ts         the <body> markup and the inline scripts
// It copies the images each page uses from images.tryjuice.ai into public/variants/without-design-skill/juice-1/n, and
// bundles the Google Fonts each page links in <head> (into …/juice-1/fonts, under "Juice-1 <n> <family>" names, with
// the faces at the top of page.css). page.css also starts with a layer that restores browser defaults under Tailwind.
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import postcss from "postcss";
import selectorParser from "postcss-selector-parser";

const GROUP = "without-design-skill";
const MODEL = "juice-1";
const root = process.cwd();
const sourceDir = path.join(root, "src/variants", GROUP, MODEL, "source");
const publicDir = path.join(root, "public/variants", GROUP, MODEL);
const inputDir = process.argv[2];
if (!inputDir) throw new Error("usage: import.mjs <dir with 1.json … 5.json>");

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

// Juice's pages were written for a fresh document, but the gallery's Tailwind preflight resets lists, headings,
// images, borders and buttons everywhere. This layer undoes exactly what preflight sets: the same rules, inside the
// page, with each property set to `revert` (the browser's default). It comes after Tailwind's layers, so it beats
// preflight, and the page's own rules, which aren't in a layer, still beat it. Only preflight's properties are
// reverted, so presentational attributes such as an SVG's fill keep working.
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
  return `@layer juice-1-browser-defaults {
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

const sha256 = (data) => crypto.createHash("sha256").update(data).digest("hex");
const manifest = [];

// Google Fonts sends woff2 with unicode-range subsets to a current Chrome, as the original pages got.
const CHROME_UA =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36";
// Each page gets its own names ("Juice-1 2 Inter"): with one shared name, a page would pick up weights that only
// another page loaded, where the original fell back to the nearest weight it had.
const familyPrefix = (n) => `Juice-1 ${n} `;

// Bundles a Google Fonts stylesheet: its faces are renamed "Juice-1 <n> <family>" so they can't stand in for another
// generation's fonts of the same name, and their files are copied into public/…/fonts.
async function bundleGoogleFonts(href, n) {
  const res = await fetch(href, { headers: { "user-agent": CHROME_UA } });
  if (!res.ok) throw new Error(`${href} → ${res.status}`);
  const ast = postcss.parse(await res.text());
  const families = new Set();
  const files = [];
  await fs.mkdir(path.join(publicDir, "fonts"), { recursive: true });
  for (const rule of ast.nodes) {
    if (rule.type !== "atrule" || rule.name !== "font-face") continue;
    for (const decl of rule.nodes) {
      if (decl.prop === "font-family") {
        const family = decl.value.replace(/^['"]|['"]$/g, "");
        families.add(family);
        decl.value = `'${familyPrefix(n)}${family}'`;
      }
      if (decl.prop === "src") {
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
        decl.value = decl.value.replace(url, `/variants/${GROUP}/${MODEL}/fonts/${file}`);
      }
    }
  }
  return { css: ast.toString(), families: [...families], files };
}

function renameFamilies(css, families, n) {
  const ast = postcss.parse(css);
  ast.walkDecls((decl) => {
    if (!(decl.prop === "font-family" || decl.prop === "font" || decl.prop.startsWith("--"))) return;
    for (const family of families) {
      const escaped = family.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      decl.value = decl.value.replace(new RegExp(`(['"])${escaped}\\1|(?<![-\\w'"])${escaped}(?![-\\w'"])`, "g"), `'${familyPrefix(n)}${family}'`);
    }
  });
  return ast.toString();
}

for (const n of ["1", "2", "3", "4", "5"]) {
  const gen = JSON.parse(await fs.readFile(path.join(inputDir, `${n}.json`), "utf8"));
  if (gen.status !== "completed") throw new Error(`${n}: ${gen.id} is ${gen.status}`);
  const html = gen.artifacts.html;

  await fs.mkdir(path.join(sourceDir, "originals"), { recursive: true });
  await fs.writeFile(path.join(sourceDir, "originals", `${n}.html`), html);

  const head = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? "";
  const htmlTag = html.match(/<html\b[^>]*>/i)?.[0] ?? "<html>";
  const bodyMatch = html.match(/(<body\b[^>]*>)([\s\S]*)<\/body>/i);
  if (!bodyMatch) throw new Error(`${n}: no <body>`);
  const styles = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]);
  if (/<style\b/i.test(bodyMatch[2])) throw new Error(`${n}: <style> inside <body> isn't handled`);

  const stylesheets = [...head.matchAll(/<link\b[^>]*>/gi)]
    .map((m) => attrs(m[0]))
    .filter((a) => /\bstylesheet\b/i.test(a.rel ?? ""))
    .map((a) => a.href);
  const otherHead = head
    .replace(/<style\b[\s\S]*?<\/style>/gi, "")
    .replace(/<link\b[^>]*>/gi, "")
    .replace(/<meta\b[^>]*>/gi, "")
    .replace(/<title\b[\s\S]*?<\/title>/gi, "")
    .trim();
  if (otherHead) throw new Error(`${n}: unexpected <head> content: ${otherHead.slice(0, 200)}`);

  const scripts = [];
  let body = bodyMatch[2].replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (_, a, code) => {
    if (/\bsrc\s*=/.test(a)) throw new Error(`${n}: external script isn't handled: ${a}`);
    if (/type\s*=\s*["']?module/i.test(a)) throw new Error(`${n}: module script isn't handled`);
    scripts.push(code);
    return "";
  });
  let css = transformCss(styles.join("\n"), n);
  const fonts = [];
  for (const href of stylesheets) {
    if (!href.startsWith("https://fonts.googleapis.com/")) throw new Error(`${n}: stylesheet isn't Google Fonts: ${href}`);
    const bundled = await bundleGoogleFonts(href, n);
    css = `/* ${href}, bundled */\n${bundled.css}\n${renameFamilies(css, bundled.families, n)}`;
    fonts.push({ href, families: bundled.families, files: bundled.files });
  }

  // Host the images in the gallery, so the pages don't depend on Juice keeping them.
  const images = [];
  const urls = new Set([...`${body}\n${css}`.matchAll(/https:\/\/images\.tryjuice\.ai\/[^\s"'()<>]+/g)].map((m) => m[0]));
  await fs.mkdir(path.join(publicDir, n), { recursive: true });
  for (const url of urls) {
    const file = path.basename(new URL(url).pathname);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${n}: ${url} → ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(path.join(publicDir, n, file), buf);
    const local = `/variants/${GROUP}/${MODEL}/${n}/${file}`;
    body = body.split(url).join(local);
    css = css.split(url).join(local);
    for (const s in scripts) scripts[s] = scripts[s].split(url).join(local);
    images.push({ url, local, sha256: sha256(buf) });
  }

  await fs.mkdir(path.join(sourceDir, n), { recursive: true });
  await fs.writeFile(path.join(sourceDir, n, "page.css"), browserDefaults(n) + css);
  const data = {
    title: gen.title,
    htmlAttributes: attrs(htmlTag),
    bodyAttributes: attrs(bodyMatch[1]),
    body: body.trim(),
    scripts,
  };
  await fs.writeFile(
    path.join(sourceDir, n, "page.ts"),
    `// Generated by docs/benchmarks/juice-1/import.mjs from originals/${n}.html (${gen.id}). Don't edit by hand.\n` +
      `import type { StaticHtmlPage } from "@/variants/${GROUP}/${MODEL}/static-html-page";\n\n` +
      `const page: StaticHtmlPage = ${JSON.stringify(data, null, 2)};\n\nexport default page;\n`,
  );
  manifest.push({ iteration: n, id: gen.id, title: gen.title, html_sha256: sha256(html), images, fonts });
  console.log(n, gen.id, gen.title, `${fonts.flatMap((f) => f.families).join("/")}, ${scripts.length} script(s), ${images.length} image(s)`);
}

await fs.writeFile(path.join(root, "docs/benchmarks/juice-1/source-sha256.json"), JSON.stringify(manifest, null, 2) + "\n");
