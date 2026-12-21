#!/usr/bin/env python3
"""adapt.py <gallery worktree>: imports the four 2026-12-21 runs (Opus 5.6 With Taste Skill, Sonnet 5.6 in three
conditions) into the gallery: copies each app's source, swaps next/font for the exact @font-face rules its production
build served (families renamed with the entry's prefix), and turns <html>/<body> into divs without the switcher."""
import glob, json, os, re, shutil, subprocess, sys
W = sys.argv[1]; H = "/home/dara/Code/"
RUNS = [
  ("bench-opus-5-6", "design-taste", "with-taste-skill", "opus-5.6", "Opus Taste", "opus-5-6"),
  ("bench-sonnet-5-6", "no-skills", "without-design-skill", "sonnet-5.6", "Sonnet Base", "sonnet-5-6"),
  ("bench-sonnet-5-6", "frontend-design", "with-design-skill", "sonnet-5.6", "Sonnet Design", "sonnet-5-6"),
  ("bench-sonnet-5-6", "design-taste", "with-taste-skill", "sonnet-5.6", "Sonnet Taste", "sonnet-5-6"),
]
slug = lambda s: re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
for bench, cond, group, model, prefix, docs in RUNS:
    work, orig = f"{H}{bench}/{cond}/work", f"{H}{bench}/orig/{cond}"
    V, P = f"{W}/src/variants/{group}/{model}", f"{W}/public/variants/{group}/{model}"
    shutil.rmtree(V, ignore_errors=True); shutil.rmtree(P, ignore_errors=True)
    os.makedirs(V + "/source"); os.makedirs(P + "/fonts")
    shutil.copytree(work + "/app", V + "/source/app", ignore=shutil.ignore_patterns("favicon.ico"))
    for d in ("components", "lib"):
        if os.path.isdir(f"{work}/{d}"): shutil.copytree(f"{work}/{d}", f"{V}/source/{d}")
    A = V + "/source/app"
    css = "".join(open(f).read() for f in sorted(glob.glob(orig + "/.next/static/chunks/*.css")))
    allcss = f"{H}{bench}/{cond}/all.css"; open(allcss, "w").write(css)
    url = f"/variants/{group}/{model}"
    subprocess.run([sys.executable, H + "bench-opus-5-6/bin/extract-fonts.py", allcss, orig + "/.next/static/media", prefix, P + "/fonts", url + "/fonts", A + "/fonts.css"], check=True, stdout=subprocess.DEVNULL)
    stacks = {}  # next/font module slug -> renamed stack
    for m in re.finditer(r"\.([a-z0-9_]+?)_[0-9a-f]+-module__[\w-]+?__className\{font-family:([^;}]+)", css):
        stacks[m.group(1)] = ", ".join(f'"{prefix} {f.strip().strip(chr(34))}"' for f in m.group(2).split(","))
    decls, classes, fams = [], [], set()
    for i in "12345":
        p = f"{A}/{i}/page.tsx"; s = open(p).read()
        imp = re.search(r'import \{([^}]*)\} from "next/font/google";\n', s); s = s.replace(imp.group(0), "")
        names = {n.strip() for n in imp.group(1).split(",") if n.strip()}
        for m in list(re.finditer(r"const (\w+) = ([A-Z]\w+)\((\{.*?\})\);\n", s, flags=re.S)):
            if m.group(2) not in names: continue
            stack = stacks[m.group(2).lower()]; fams.add(m.group(2).replace("_", " "))
            var = re.search(r'variable: "(--[\w-]+)"', m.group(3))
            if var: decls.append((var.group(1), stack))
            cls = f"font-{slug(prefix)}-{i}"
            if m.group(1) + ".className" in s:
                classes.append((cls, stack)); s = s.replace("${%s.className}" % m.group(1), cls).replace("{%s.className}" % m.group(1), f'"{cls}"')
            s = s.replace(m.group(0), "")
            s = s.replace("${%s.variable} " % m.group(1), "").replace(" ${%s.variable}" % m.group(1), "").replace("${%s.variable}" % m.group(1), "").replace(" className={%s.variable}" % m.group(1), "")
        s = re.sub(r"className=\{`\$\{(\w+\.\w+)\}`\}", r"className={\1}", s).replace(" className={``}", "")
        s = re.sub(r"\n{3,}", "\n\n", s)
        assert ".variable" not in s and not re.search(r"\w\.className", s), p
        open(p, "w").write(s)
    assert len({k for k, _ in decls}) == len({(k, v) for k, v in decls}), "font variable clash"
    g = open(A + "/globals.css").read().rstrip("\n")
    g += "\n\n/* Gallery adaptation: what next/font set on each page, with the renamed families from fonts.css. */\n[data-source-html] {\n" + "".join(f"  {k}: {v};\n" for k, v in dict(decls).items()) + "}\n" if decls else "\n\n/* Gallery adaptation: what next/font set on each page, with the renamed families from fonts.css. */\n"
    g += "".join(f".{c} {{\n  font-family: {v};\n  font-style: normal;\n}}\n" for c, v in classes)
    open(A + "/globals.css", "w").write(g)
    s = open(A + "/layout.tsx").read()
    s = re.sub(r'import (?:\{ Switcher \}|VersionSwitcher) from "[^"]+";\n', "", s)
    G = f"@/generated/scoped-variant-css/{group}/{model}/source/app"
    s = s.replace('import "./globals.css";\n', f'''import type {{ ReactNode }} from "react";
// Gallery adaptation: <html>/<body> become divs, globals.css and fonts.css come in through their scoped copies, and
// the model's switcher isn't rendered (the gallery has its own). The pages' next/font/google calls are replaced by
// fonts.css, which holds the same @font-face rules and files the original build served, under "{prefix}" family
// names; globals.css applies them. Original: see docs/benchmarks/{docs}.
import "{G}/fonts.css";
import "{G}/globals.css";
''')
    s = s.replace('LayoutProps<"/">', "{ children: ReactNode }")
    s = re.sub(r"( +)<(?:Version)?Switcher />\n", "", s)
    head, body = s.split("export default function", 1)
    body = body.replace("<html ", "<div data-source-html ").replace("</html>", "</div>").replace("<body>", "<div data-source-body>").replace("</body>", "</div>")
    open(A + "/layout.tsx", "w").write(head + "export default function" + body)
    for f in glob.glob(V + "/source/**/*.ts*", recursive=True):
        t = open(f).read(); n = re.sub(r'"@/(components|lib)/', rf'"@/variants/{group}/{model}/source/\1/', t).replace('"/brain-still.webp"', f'"{url}/brain-still.webp"')
        if n != t: open(f, "w").write(n)
    if os.path.exists(work + "/public/brain-still.webp"): shutil.copy(work + "/public/brain-still.webp", P)
    imps = "".join(f'import Page{i} from "@/variants/{group}/{model}/source/app/{i}/page";\n' for i in "12345")
    open(V + "/index.tsx", "w").write(f'''import type {{ VariantModule }} from "@/lib/gallery-types";
import RootLayout from "@/variants/{group}/{model}/source/app/layout";
{imps}
const pages = {{ "1": Page1, "2": Page2, "3": Page3, "4": Page4, "5": Page5 }} as const;

const variant: VariantModule = {{
  render({{ iteration }}) {{
    const Page = pages[iteration];
    return (
      <RootLayout>
        <Page />
      </RootLayout>
    );
  }},
}};

export default variant;
''')
    lic = f"The .woff2 files in this folder are the Google Fonts files the original {model.replace('-', ' ').title()} build downloaded through next/font/google, unmodified (renamed only). Each family is licensed under the SIL Open Font License 1.1; the notices below are from github.com/google/fonts (ofl/<family>/OFL.txt).\n"
    for fam in sorted(fams):
        k = fam.lower().replace(" ", ""); lic += f"\n{'='*64}\n{k}\n{'='*64}\n" + open(f"{H}bench-sonnet-5-6/licenses/{k}.txt").read().replace("\r\n", "\n").rstrip() + "\n"
    open(P + "/fonts/licenses.txt", "w").write(lic)
    print(group, model, sorted(fams), len(os.listdir(P + "/fonts")), "files", [k for k, _ in decls], [c for c, _ in classes])
# Dark pages: the gallery forces color-scheme: light on :root, so set the page's own scheme on its root.
for f in ("1/constellation", "3/console"):
    p = f"{W}/src/variants/without-design-skill/sonnet-5.6/source/app/{f}.module.css"; s = open(p).read()
    a = "html:has(.root) {"; assert s.count(a) == 1
    open(p, "w").write(s.replace(a, "/* Gallery adaptation: the gallery forces a light color-scheme on <html>, so the page sets its own. */\n.root {\n  color-scheme: dark;\n}\n\n" + a))
# The gallery's Next 16.2 compiler drops the space before "capture" (JSX text with a leading space and an entity).
p = f"{W}/src/variants/without-design-skill/sonnet-5.6/source/app/3/page.tsx"; s = open(p).read()
a = "$ {cli} capture &quot;"; assert s.count(a) == 1
open(p, "w").write(s.replace(a, '$ {cli}{" "}capture &quot;'))
