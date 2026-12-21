#!/usr/bin/env python3
"""extract-fonts.py <original css> <original .next/static/media dir> <prefix> <public font dir> <url base> <out css>
Copies every @font-face rule next/font emitted in the original production build (all subsets, and the
size-adjusted "<Family> Fallback" faces) with the family renamed "<prefix> <Family>", copies the font files
next to it, and writes the CSS variables next/font set (--font-inter: "Inter", "Inter Fallback") with the
renamed families. Rules are emitted in the original order, deduplicated."""
import re, sys, shutil, os
css_path, media_dir, prefix, pub_dir, url_base, out_path = sys.argv[1:]
css = open(css_path).read()
os.makedirs(pub_dir, exist_ok=True)
seen, rules, families, files = set(), [], [], {}
for body in re.findall(r"@font-face\{([^}]*)\}", css):
    decls = []
    for part in re.split(r";(?![^(]*\))", body):
        if ":" not in part: continue
        k, v = part.split(":", 1); k, v = k.strip(), v.strip()
        if k == "font-family":
            fam = v.strip('"\'')
            if fam not in families: families.append(fam)
            cur_family = fam
            v = f'"{prefix} {fam}"'
        if k == "src":
            def repl(m):
                name = m.group(1).split("/")[-1]
                short = re.sub(r"[^a-z0-9]+", "-", cur_family.lower()).strip("-") + "-" + name.split("-")[0][:8] + ".woff2"
                files[name] = short
                return f'url("{url_base}/{short}")'
            v = re.sub(r'url\("?([^")]+)"?\)', repl, v)
            v = v.replace(')format(', ') format(')
        decls.append(f"  {k}: {v};")
    key = "\n".join(decls)
    if key in seen: continue
    seen.add(key); rules.append("@font-face {\n" + key + "\n}")
for name, short in files.items():
    shutil.copyfile(os.path.join(media_dir, name), os.path.join(pub_dir, short))
vars_ = {}
for m in re.finditer(r"\.([\w-]+)\{(--font-[\w-]+):([^}]+)\}", css):
    fams = [f.strip().strip('"') for f in m.group(3).split(",")]
    vars_[m.group(2)] = ", ".join(f'"{prefix} {f}"' for f in fams)
with open(out_path, "w") as f:
    f.write("\n".join(rules) + "\n")
print("families:", [x for x in families if not x.endswith("Fallback")])
print("files:", len(files), "bytes:", sum(os.path.getsize(os.path.join(pub_dir, s)) for s in files.values()))
for k, v in vars_.items(): print(f"  {k}: {v};")
