"use client";
import { useEffect, useRef, useState } from "react";
import { knownSpans } from "@/variants/with-taste-skill/opus-5.6/source/lib/engine";
import { useReducedMotion } from "@/variants/with-taste-skill/opus-5.6/source/lib/motion";
import { NOTES } from "@/variants/with-taste-skill/opus-5.6/source/lib/notes";
import s from "./page.module.css";

/** x and y are the center as a share of the canvas, size is the height of the brain in pixels. */
export type Pose = { x: number; y: number; size: number; yaw: number; zoom: number };

/* Characters the type sheet can draw. Position 0 is a space. */
const GLYPHS = [" ", ...new Set([...`!"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]_abcdefghijklmnopqrstuvwxyz“”‘’–—…€£ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÑÒÓÔÕÖØÙÚÛÜßàáâãäåæçèéêëìíîïñòóôõöøùúûüÿœ`])];
const GLYPH = new Map(GLYPHS.map((g, i) => [g, i]));
const WEIGHTS = [300, 400, 500, 600, 700];
const SHEET = { cols: 32, w: 32, h: 56 };
const SHEET_ROWS = Math.ceil((GLYPHS.length * WEIGHTS.length) / SHEET.cols);

const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

/* First pass: a small image of the brain, one pixel per character. */
const SHAPE = `#version 300 es
precision highp float;
uniform vec2 uCell, uCenter; uniform float uSize, uYaw, uPitch, uRows;
out vec4 o;
float hash(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f);
  return mix(mix(mix(hash(i), hash(i+vec3(1,0,0)), f.x), mix(hash(i+vec3(0,1,0)), hash(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i+vec3(0,0,1)), hash(i+vec3(1,0,1)), f.x), mix(hash(i+vec3(0,1,1)), hash(i+vec3(1,1,1)), f.x), f.y), f.z); }
float smin(float a, float b, float k){ float h = max(k-abs(a-b), 0.)/k; return min(a,b) - h*h*k*.25; }
float ball(vec3 p, vec3 r){ float a = length(p/r), b = length(p/(r*r)); return a*(a-1.)/b; }
float fold(vec3 p){ vec3 q = vec3(abs(p.x)*1.1, p.y, p.z);
  float n = noise(q*2.9 + vec3(4.1,1.7,8.3)) + .42*noise(q*6.1 + 2.);
  return smoothstep(0., .62, abs(sin(n*10.5))); }
vec2 map(vec3 p){
  float side = abs(p.x);
  float f = fold(p);
  float top = ball(vec3(side-.3, p.y-.1, p.z), vec3(.4,.6,.88));
  top = -smin(-top, p.y+.36, .22);
  float low = ball(vec3(side-.42, p.y+.24, p.z-.2), vec3(.25,.25,.5));
  float d = smin(top, low, .07) + .062*(1.-f);
  float leaf = abs(sin(p.y*34. + side*3.));
  float back = ball(vec3(side-.17, p.y+.44, p.z+.5), vec3(.3,.23,.32)) + .022*(1.-leaf);
  vec3 a = p - vec3(0.,-.3,-.22), b = vec3(0.,-.68,-.16);
  float stem = length(a - b*clamp(dot(a,b)/dot(b,b), 0., 1.)) - .1;
  back = smin(back, stem, .08);
  return d < back ? vec2(d, f) : vec2(back, .45 + .55*leaf);
}
void main(){
  vec2 at = vec2(gl_FragCoord.x, uRows - gl_FragCoord.y) * uCell;
  vec2 uv = (at - uCenter) / uSize * vec2(1., -1.) * 1.62;
  uv.y -= .1;
  o = vec4(0.);
  if (dot(uv, uv) > 1.5) return;
  float cy = cos(uYaw), sy = sin(uYaw), cx = cos(uPitch), sx = sin(uPitch);
  mat3 m = mat3(cy,0.,-sy, 0.,1.,0., sy,0.,cy) * mat3(1.,0.,0., 0.,cx,sx, 0.,-sx,cx);
  vec3 ro = m * vec3(uv, 1.6), rd = m * vec3(0.,0.,-1.);
  float t = 0.; vec2 h; bool hit = false;
  for (int i = 0; i < 90; i++) { h = map(ro + rd*t); if (h.x < .003) { hit = true; break; } t += h.x*.6; if (t > 3.4) break; }
  if (!hit) return;
  vec3 p = ro + rd*t; vec2 e = vec2(.012, 0.);
  vec3 n = normalize(vec3(map(p+e.xyy).x-map(p-e.xyy).x, map(p+e.yxy).x-map(p-e.yxy).x, map(p+e.yyx).x-map(p-e.yyx).x));
  vec3 l = m * normalize(vec3(-.55, .75, .62));
  float lit = clamp(dot(n, l), 0., 1.) * .86 + .2;
  lit *= .16 + .84*h.y;
  float rim = pow(1. - clamp(dot(n, -rd), 0., 1.), 2.5);
  o = vec4(clamp(1.04 - lit + rim*.34, 0., 1.), 1., 0., 1.);
}`;

/* Second pass: every pixel becomes part of a letter, heavier where the brain is darker. */
const TYPE = `#version 300 es
precision highp float;
uniform sampler2D uShape, uText, uSheet;
uniform vec2 uRes, uCell, uFocus, uGrid, uSheetSize; uniform float uZoom, uGlyphs, uLit, uLod, uFlip;
uniform vec3 uThin, uDeep, uGlow;
out vec4 o;
float rnd(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 g = (uFocus + (px - uFocus) / uZoom) / uCell;
  ivec2 c = ivec2(floor(g));
  if (c.x < 0 || c.y < 0 || c.x >= int(uGrid.x) || c.y >= int(uGrid.y)) discard;
  vec4 b = texelFetch(uShape, ivec2(c.x, int(uGrid.y) - 1 - c.y), 0);
  if (b.g < .5) discard;
  if (uFlip > .5) b.r = clamp(1.02 - b.r, .12, 1.);
  vec4 t = texelFetch(uText, c, 0);
  float on = t.g > .5 && rnd(vec2(float(c.y), floor(float(c.x) / 14.))) < uLit ? 1. : 0.;
  float sunk = on < .5 ? step(.66, b.r) : 0.;
  float w = on > .5 || sunk > .5 ? 4. : floor(clamp(b.r * 1.45, 0., .999) * 5.);
  float id = floor(t.r * 255. + .5) + w * uGlyphs;
  vec2 cell = vec2(mod(id, ${SHEET.cols}.), floor(id / ${SHEET.cols}.));
  float a = textureLod(uSheet, (cell + fract(g)) / uSheetSize, uLod).r;
  a = clamp(a * 1.25, 0., 1.);
  if (sunk > .5) { o = vec4(mix(uDeep, uThin, a * .8), 1.); return; }
  vec3 ink = on > .5 ? uGlow : mix(uThin, uDeep, smoothstep(.08, .58, b.r));
  if (on > .5) { float fill = uFlip > .5 ? 0. : step(.42, b.r); o = vec4(mix(uDeep * fill, ink, a), max(a, fill)); return; }
  o = vec4(ink * a, a);
}`;

const BASE = NOTES.map((n) => n.text).join("  ") + "  ";

function layText(cols: number, rows: number, extra: string, lit: string | null) {
  const data = new Uint8Array(cols * rows * 2);
  const marked = new Uint8Array(BASE.length);
  if (lit) for (const sp of knownSpans(BASE)) if (sp.key === lit) marked.fill(255, sp.start, sp.end);
  const own = extra.trim().slice(0, 90);
  for (let r = 0; r < rows; r++) {
    const shift = (r * 197) % BASE.length;
    for (let c = 0; c < cols; c++) {
      const k = (shift + c) % BASE.length, i = (r * cols + c) * 2;
      data[i] = GLYPH.get(BASE[k]) ?? 0;
      data[i + 1] = marked[k];
    }
    if (own && r % 3 === 1) {
      const gap = own.length + 16 + ((r * 7) % 13);
      for (let at = (r * 23) % gap; at < cols; at += gap)
        for (let j = -1; j <= own.length; j++) {
          if (at + j < 0 || at + j >= cols) continue;
          const i = (r * cols + at + j) * 2;
          data[i] = GLYPH.get(own[j] ?? " ") ?? 0;
          data[i + 1] = 255;
        }
    }
  }
  return data;
}

export default function Brain({ pose, extra = "", lit = null, dark = false }: { pose: () => Pose; extra?: string; lit?: string | null; dark?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const words = useRef({ extra, lit, version: 0 });
  const [flat, setFlat] = useState(false);
  const still = useReducedMotion();

  useEffect(() => {
    words.current = { extra, lit, version: words.current.version + 1 };
  }, [extra, lit]);

  useEffect(() => {
    const el = canvas.current!;
    const gl = el.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl) {
      const id = requestAnimationFrame(() => setFlat(true));
      return () => cancelAnimationFrame(id);
    }
    let raf = 0, on = false, ready = false, dead = false;
    const program = (frag: string) => {
      const p = gl.createProgram()!;
      for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, frag]] as const) {
        const sh = gl.createShader(type)!;
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        gl.attachShader(p, sh);
      }
      gl.bindAttribLocation(p, 0, "p");
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) console.error("Brain shader:", gl.getProgramInfoLog(p));
      const at = new Map<string, WebGLUniformLocation | null>();
      return { p, u: (n: string) => (at.has(n) ? at.get(n)! : (at.set(n, gl.getUniformLocation(p, n)), at.get(n)!)) };
    };
    const shape = program(SHAPE), type = program(TYPE);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const texture = (filter: number) => {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, filter], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, k, v);
      return t;
    };
    const shapeTex = texture(gl.NEAREST), textTex = texture(gl.NEAREST), sheetTex = texture(gl.LINEAR_MIPMAP_LINEAR);
    const buffer = gl.createFramebuffer();
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);

    let W = 0, H = 0, dpr = 1, cols = 0, rows = 0, cw = 0, ch = 0;
    const resize = () => {
      W = el.clientWidth;
      H = el.clientHeight;
      if (!W || !H) return;
      dpr = Math.min(2, devicePixelRatio || 1);
      el.width = Math.round(W * dpr);
      el.height = Math.round(H * dpr);
      const font = W > 760 ? Math.min(14, Math.max(10.5, W / 125)) : 8.6;
      cw = font * 0.6;
      ch = font * 1.05;
      cols = Math.ceil(W / cw);
      rows = Math.ceil(H / ch);
      gl.bindTexture(gl.TEXTURE_2D, shapeTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, cols, rows, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, shapeTex, 0);
      seen = -1;
    };

    const sheet = async () => {
      // Only the first family: asking for a local fallback face rejects where it is not installed.
      const family = getComputedStyle(el).fontFamily.split(",")[0];
      await Promise.allSettled(WEIGHTS.map((w) => document.fonts.load(`${w} 40px ${family}`, "a")));
      if (dead) return;
      const c = document.createElement("canvas");
      c.width = SHEET.cols * SHEET.w;
      c.height = SHEET_ROWS * SHEET.h;
      const x = c.getContext("2d")!;
      x.fillStyle = "#000";
      x.fillRect(0, 0, c.width, c.height);
      x.fillStyle = "#fff";
      x.textAlign = "center";
      x.textBaseline = "alphabetic";
      WEIGHTS.forEach((w, k) => {
        x.font = `${w} 50px ${family}, monospace`;
        GLYPHS.forEach((g, i) => {
          const id = i + k * GLYPHS.length;
          const cx = (id % SHEET.cols) * SHEET.w, cy = Math.floor(id / SHEET.cols) * SHEET.h;
          x.save();
          x.beginPath();
          x.rect(cx + 1, cy + 1, SHEET.w - 2, SHEET.h - 2);
          x.clip();
          x.fillText(g, cx + SHEET.w / 2, cy + 42);
          x.restore();
        });
      });
      gl.bindTexture(gl.TEXTURE_2D, sheetTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, c);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.generateMipmap(gl.TEXTURE_2D);
      ready = true;
    };

    let seen = -1, changed = 0, before = "", tx = 0, ty = 0, px = 0, py = 0, last = 0;
    const born = performance.now();
    const frame = (time: number) => {
      raf = on ? requestAnimationFrame(frame) : 0;
      if (!ready || !cols) return;
      const dt = Math.min(100, time - last);
      last = time;
      const drift = still ? 1 : 1 - Math.exp(-dt / 260);
      px += (tx - px) * drift;
      py += (ty - py) * drift;
      const intro = still ? 1 : 1 - Math.pow(1 - Math.min(1, (time - born) / 2200), 4);
      const q = pose();
      const yaw = q.yaw + px * 0.42 - (1 - intro) * 2.1, pitch = 0.16 + py * 0.2;
      const w = words.current;
      if (w.version !== seen) {
        gl.bindTexture(gl.TEXTURE_2D, textTex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, cols, rows, 0, gl.RG, gl.UNSIGNED_BYTE, layText(cols, rows, w.extra, w.lit));
        seen = w.version;
        changed = time;
      }
      const lit = still ? 1 : Math.min(1, (time - changed) / 700);
      const key = [q.x, q.y, q.size, q.zoom, yaw, pitch, lit, W, H, seen].map((v) => v.toFixed(3)).join();
      if (key === before) return;
      before = key;

      gl.disable(gl.BLEND);
      gl.useProgram(shape.p);
      gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
      gl.viewport(0, 0, cols, rows);
      gl.uniform2f(shape.u("uCell"), cw, ch);
      gl.uniform2f(shape.u("uCenter"), q.x * W, q.y * H);
      gl.uniform1f(shape.u("uSize"), q.size);
      gl.uniform1f(shape.u("uYaw"), yaw);
      gl.uniform1f(shape.u("uPitch"), pitch);
      gl.uniform1f(shape.u("uRows"), rows);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.useProgram(type.p);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, el.width, el.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      [shapeTex, textTex, sheetTex].forEach((t, i) => {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, t);
      });
      gl.activeTexture(gl.TEXTURE0);
      gl.uniform1i(type.u("uShape"), 0);
      gl.uniform1i(type.u("uText"), 1);
      gl.uniform1i(type.u("uSheet"), 2);
      gl.uniform2f(type.u("uRes"), el.width, el.height);
      gl.uniform2f(type.u("uCell"), cw * dpr, ch * dpr);
      gl.uniform2f(type.u("uFocus"), q.x * el.width, q.y * el.height);
      gl.uniform2f(type.u("uGrid"), cols, rows);
      gl.uniform2f(type.u("uSheetSize"), SHEET.cols, SHEET_ROWS);
      gl.uniform1f(type.u("uZoom"), q.zoom);
      gl.uniform1f(type.u("uFlip"), dark ? 1 : 0);
      gl.uniform1f(type.u("uGlyphs"), GLYPHS.length);
      gl.uniform1f(type.u("uLit"), lit * 1.01);
      gl.uniform1f(type.u("uLod"), Math.max(0, Math.log2(SHEET.h / (ch * dpr * q.zoom)) - 0.35));
      const [thin, deep, glow] = dark ? [[0.5, 0.13, 0.25], [0.96, 0.69, 0.73], [1, 1, 1]] : [[0.84, 0.4, 0.5], [0.27, 0.024, 0.1], [1, 1, 1]];
      gl.uniform3fv(type.u("uThin"), thin);
      gl.uniform3fv(type.u("uDeep"), deep);
      gl.uniform3fv(type.u("uGlow"), glow);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      if (on && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(el);
    void sheet();
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      tx = (e.clientX / innerWidth) * 2 - 1;
      ty = (e.clientY / innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      dead = true;
      on = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      [shapeTex, textTex, sheetTex].forEach((t) => gl.deleteTexture(t));
      gl.deleteFramebuffer(buffer);
      gl.deleteProgram(shape.p);
      gl.deleteProgram(type.p);
    };
  }, [pose, still, dark]);

  const alt = `A brain drawn entirely from the words of ${NOTES.length} sample notes`;
  return flat
    // eslint-disable-next-line @next/next/no-img-element -- plain fallback where WebGL is missing
    ? <img className={s.flat} src="/variants/with-taste-skill/opus-5.6/brain-still.webp" alt={alt} />
    : <canvas ref={canvas} className={s.brain} role="img" aria-label={alt} />;
}
