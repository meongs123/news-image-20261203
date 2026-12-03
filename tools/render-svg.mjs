// news-image-20261203 — SVG pipeline (branch svg-resvg).
// Rewrites the Variant D monolith emission from HTML+CSS (headless Chromium
// screenshot) to pure standalone SVG, rasterised with @resvg/resvg-js at
// 2800px and downscaled to entry.png 1024x1024. Content (data.mjs) is
// byte-identical to tools/render.mjs; only the emission changed.
//
// Layout (v2-fix, hand-computed; all text is <text> with manual wrapping —
// resvg cannot render HTML/CSS, so nothing may overflow or clip):
//   masthead navy band 0-152 (nameplate serif 30 gold, date serif 18,
//   subline, 6 KPI cells, proof line)
//   leads 160-360 (200 tall, scene 80) · cards 372-520 / 532-680 (148 tall,
//   scene 44) · briefs header 696, rule 702, rows 714 + k*15 (11 rows,
//   last 864) · region bar 878-894 · foot rule 902, DATE CHECK 914/927/940,
//   PROOF TAGS 954, last line 966, bottom margin ~58px (v1 ~53px).
//   Map band REMOVED (Red Team MAYOR-1: geography wrong, unreadable at
//   300px; its 110px returned to leads/cards/briefs). No map code remains.
//
// Fonts (bundled in tools/fonts/, see FONTS-LICENSE.md): Liberation Serif
// for serif (masthead, lead heads, in-scene text), DejaVu Sans for body
// (the face Chromium used), Liberation Sans Italic for italic source lines
// (resvg does NOT synthesise oblique: DejaVu italic renders upright).
// resvg is pointed at these files explicitly (loadSystemFonts:false), so
// the masthead renders serif on any machine — the trial failure (masthead
// falling back to sans because Georgia is absent on Linux) cannot recur.
//
// Determinism: no timestamps, no randomness, fixed zlib level. Two runs
// must be byte-identical (kit requirement).
//
// Usage (node 22):
//   node tools/render-svg.mjs        # writes out/page.svg + entry.png
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { deflateSync } from "node:zlib";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";
import {
  STORIES, KPI, DATE_CHECK, TIER_WORD, tierOf, GATE, TIER_TALLY,
  REGIONS, RCOLOR, sceneInner,
} from "./data.mjs";

const TOOLS = dirname(fileURLToPath(import.meta.url));
const ROOT = join(TOOLS, "..");
const FONT_FILES = [
  "LiberationSerif-Regular.ttf", "LiberationSerif-Bold.ttf",
  "LiberationSans-Italic.ttf",
  "DejaVuSans.ttf", "DejaVuSans-Bold.ttf",
].map((f) => join(TOOLS, "fonts", f));

const FONT_OPTS = {
  loadSystemFonts: false,
  fontFiles: FONT_FILES,
  serifFamily: "Liberation Serif",
  sansSerifFamily: "DejaVu Sans",
  defaultFontFamily: "DejaVu Sans",
};

const SERIF = "Liberation Serif";
const SANS = "DejaVu Sans";
const ITAL = "Liberation Sans";
const PAPER = "#fdfbf7";
const INK = "#111";
const RED = "#b91c1c";
const MX = 16;          // page margin
const RIGHT = 1008;     // content right edge
const CW = 992;         // content width
const WARN = [];
const warn = (m) => { WARN.push(m); console.error(`WARN: ${m}`); };

// ---------------------------------------------------------------- measure
// Exact widths from resvg itself (same engine + same bundled fonts as the
// final render, so ligatures/kerning match). Whole-line probing is used for
// wrap decisions (see wrapText); space width comes from an "a a" probe.
const wordCache = new Map();
function styleKey(s) { return `${s.family}|${s.size}|${s.weight}|${s.style}`; }
function measureStr(text, s) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="3000" height="200"><text x="0" y="100" font-family="${s.family}" font-size="${s.size}" font-weight="${s.weight}" font-style="${s.style}"${s.ls ? ` letter-spacing="${s.ls}"` : ""}>${esc(text)}</text></svg>`;
  const bb = new Resvg(svg, { font: FONT_OPTS }).getBBox();
  if (!bb) throw new Error(`measure failed for ${JSON.stringify(text)}`);
  return bb.width;
}
function spaceWidth(s) {
  // Advance of a space, exactly: ink("X X") - ink("XX") == advance(space)
  // (side bearings of X cancel; these faces kern nothing with a space).
  // NOTE: the naive "a a" - 2*"a" trick overstates by LSB(a)+RSB(a) (~1.5px
  // at 10.5px) — that bug used to truncate briefs ~15px too early.
  const k = `sp|${styleKey(s)}`;
  if (!wordCache.has(k)) {
    const w = measureStr("X X", s) - measureStr("XX", s);
    wordCache.set(k, w);
  }
  return wordCache.get(k);
}
// Greedy wrap (same rule as CSS): fill each line until the next word no
// longer fits. Lines are measured WHOLE with resvg (ink width) plus a 2px
// correction: ink width understates advance width by the first/last glyphs'
// side bearings (~1-2.5px, verified against PIL advances). firstPrefixW
// reserves width on line 1 (e.g. "DATE CHECK. ").
const lineCache = new Map();
function wrapText(text, s, maxW, firstPrefixW = 0) {
  const words = text.split(" ");
  const lines = [];
  let cur = "";
  let avail = maxW - firstPrefixW;
  const wOf = (ln) => {
    const k = `${styleKey(s)}|${ln}`;
    if (!lineCache.has(k)) lineCache.set(k, measureStr(ln, s) + 2);
    return lineCache.get(k);
  };
  for (const w of words) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cur && wOf(cand) > avail) {
      lines.push(cur);
      cur = w;
      avail = maxW;
    } else cur = cand;
  }
  if (cur) lines.push(cur);
  for (let i = 0; i < lines.length; i++) {
    const w = wOf(lines[i]) + (i === 0 ? firstPrefixW : 0);
    if (w > maxW + 0.5) warn(`line overflows ${maxW.toFixed(1)}px: ${w.toFixed(1)}px :: ${lines[i].slice(0, 60)}`);
  }
  return lines;
}
// ---------------------------------------------------------------- helpers
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const f1 = (n) => (Math.round(n * 10) / 10).toString();
function text(x, y, s, attrs, content) {
  return `<text x="${f1(x)}" y="${f1(y)}" font-family="${s.family}" font-size="${s.size}" font-weight="${s.weight}" font-style="${s.style}"${s.ls ? ` letter-spacing="${s.ls}"` : ""}${attrs || ""}>${content}</text>`;
}
function tspan(content, s, extra = "") {
  return `<tspan font-family="${s.family}" font-size="${s.size}" font-weight="${s.weight}" font-style="${s.style}"${extra}>${content}</tspan>`;
}
const S = (family, size, weight = "normal", style = "normal", ls = 0) => ({ family, size, weight, style, ls });

// Tier badge: red bordered box at the right edge of a kick row.
function tierBadge(s, rightX, baselineY) {
  const st = S(SANS, 8.5, "bold");
  const t = tierOf(s);
  const w = measureStr(t, st) + 7; // 3px padding each side + 1px border
  const h = 11;
  const x = rightX - w;
  const y = baselineY - 9.5;
  return `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${h}" fill="none" stroke="${RED}" stroke-width="1"/>` +
    text(x + w / 2, baselineY, st, ` text-anchor="middle" fill="${RED}"`, t);
}
function kickRow(s, x, rightX, baselineY, size) {
  const st = S(SANS, size, "bold");
  const left = `${s.n} · ${esc(s.place)} — ${esc(s.field)}`;
  return text(x, baselineY, st, ` fill="${RCOLOR[s.region]}"`, left) + tierBadge(s, rightX, baselineY);
}

// ---------------------------------------------------------------- masthead
// v2-fix: nameplate restored as the main masthead title (serif gold 30px,
// Red Team MAYOR-3 — in v2 it was an 11px kicker and the page read as
// "date + numbers" at 300px); date is the second line (serif white 18px).
// Dark navy full-bleed band, 6 KPI cells inside, red proof line.
const NAVY = "#0e1a2e";
const GOLD = "#d4a437";
function masthead() {
  const name = S(SERIF, 30, "bold");
  const meta = S(SANS, 10, "bold", "normal", 1);
  const h1 = S(SERIF, 18, "bold");
  const sub = S(SANS, 12);
  const rea = S(SANS, 9.5, "bold", "normal", 1);
  const wName = measureStr("THE WORLD IN ONE PAGE", name);
  const wMeta = measureStr("35 STORIES · 6 REGIONS", meta);
  const wH1 = measureStr("Thursday 3 December 2026", h1);
  const wSub = measureStr("Kim's 1st state visit to China · Russian strikes kill at least 25 in Ukraine · November heat hits +2.05°C", sub);
  const wRea = measureStr("DATE RE-AUDITED · EVERY STORY CARRIES A PROOF TAG", rea);
  if (wName + wMeta > CW) warn(`masthead top line too wide`);
  if (wH1 > CW) warn(`masthead headline too wide: ${wH1}`);
  if (wSub > CW) warn(`masthead subline too wide: ${wSub}`);
  if (wRea > CW) warn(`proof line too wide: ${wRea}`);
  return `<rect x="0" y="0" width="1024" height="152" fill="${NAVY}"/>` +
    text(MX, 38, name, ` fill="${GOLD}"`, "THE WORLD IN ONE PAGE") +
    text(RIGHT, 30, meta, ` text-anchor="end" fill="#cbd5e1"`, "35 STORIES · 6 REGIONS") +
    text(MX, 62, h1, ` fill="#fff"`, "Thursday 3 December 2026") +
    text(MX, 82, sub, ` fill="#dbe4f0"`, "Kim's 1st state visit to China · Russian strikes kill at least 25 in Ukraine · November heat hits +2.05°C") +
    `<line x1="${MX}" y1="90" x2="${RIGHT}" y2="90" stroke="${GOLD}" stroke-width="1"/>` +
    `<text x="512" y="147" font-family="${SANS}" font-size="9.5" font-weight="bold" letter-spacing="1" fill="#f87171" text-anchor="middle">DATE RE-AUDITED · EVERY STORY CARRIES A PROOF TAG</text>`;
}

// ---------------------------------------------------------------- KPI strip
// 6 cells inside the navy band: gold value over grey small-caps label,
// thin navy separators between cells.
function kpis() {
  const val = S(SANS, 17, "bold");
  const lab = S(SANS, 8, "bold", "normal", 1);
  const cellW = 160, gap = 6.4;
  let out = "";
  KPI.forEach((k, i) => {
    const x = MX + i * (cellW + gap);
    const cx = x + cellW / 2;
    if (measureStr(k.v, val) > cellW - 8) warn(`KPI value too wide: ${k.v}`);
    if (measureStr(k.l.toUpperCase(), lab) > cellW - 8) warn(`KPI label too wide: ${k.l}`);
    if (i > 0) out += `<line x1="${f1(x - gap / 2)}" y1="100" x2="${f1(x - gap / 2)}" y2="138" stroke="#2c4a7a" stroke-width="1"/>`;
    out += `<text x="${f1(cx)}" y="108" font-family="${SANS}" font-size="8" font-weight="bold" letter-spacing="1" fill="#9fb3d1" text-anchor="middle">${esc(k.l.toUpperCase())}</text>` +
      `<text x="${f1(cx)}" y="130" font-family="${SANS}" font-size="17" font-weight="bold" fill="#f5c542" text-anchor="middle">${esc(k.v)}</text>`;
  });
  return out;
}

// ---------------------------------------------------------------- leads
// v2-fix: box 160-360 (200 tall). Scene 80px (was 64) — visible slice of
// the 320x150 scene is now ~55.6% (was 44.5%). Kick 256, head 275.
function leadBlock(s, colX) {
  const x = colX + 8.5;
  const w = 307;
  const rightX = colX + 315.5;
  let out = `<rect x="${colX}" y="160" width="324" height="200" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`;
  out += `<svg x="${f1(x)}" y="165.5" width="307" height="80" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">${sceneInner(s.scene)}</svg>`;
  out += kickRow(s, x, rightX, 256, 10);
  const headSt = S(SERIF, 17, "bold");
  const heads = wrapText(s.head, headSt, w);
  let y = 275;
  for (const ln of heads) { out += text(x, y, headSt, "", esc(ln)); y += 19; }
  const bodySt = S(SANS, 11);
  const bodies = wrapText(s.body, bodySt, w);
  y = (275 + (heads.length - 1) * 19) + 15;
  for (const ln of bodies) { out += text(x, y, bodySt, "", esc(ln)); y += 13.8; }
  const srcY = y - 13.8 + 17;
  out += text(x, srcY, S(ITAL, 9.5, "normal", "italic"), ` fill="#444"`, `Source: ${esc(s.src)}`);
  if (srcY + 3 > 360) warn(`lead ${s.n} source overflows box bottom: baseline ${srcY}`);
  return out;
}

// ---------------------------------------------------------------- cards
// v2-fix: rows 372-520 / 532-680 (148 tall). Scene 44px (was 36) — visible
// slice now ~52.7% (was 43.1%). Kick rowTop+58, scene ends rowTop+48.
function cardBlock(s, colX, rowTop) {
  const x = colX + 7;
  const w = 178;
  const rightX = colX + 185;
  const rowH = 148;
  let out = `<rect x="${colX}" y="${rowTop}" width="192" height="${rowH}" fill="#fff" stroke="#999" stroke-width="1"/>`;
  out += `<svg x="${f1(x)}" y="${rowTop + 4}" width="178" height="44" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">${sceneInner(s.scene)}</svg>`;
  const kickY = rowTop + 58;
  out += kickRow(s, x, rightX, kickY, 9);
  const headSt = S(SANS, 11.5, "bold");
  const heads = wrapText(s.head, headSt, w);
  let y = kickY + 13;
  for (const ln of heads) { out += text(x, y, headSt, "", esc(ln)); y += 13.5; }
  const bodySt = S(SANS, 10);
  const bodies = wrapText(s.body, bodySt, w);
  y = (kickY + 13 + (heads.length - 1) * 13.5) + 11;
  for (const ln of bodies) { out += text(x, y, bodySt, "", esc(ln)); y += 12; }
  const srcY = y - 12 + 11;
  out += text(x, srcY, S(ITAL, 9, "normal", "italic"), ` fill="#444"`, `Source: ${esc(s.src)}`);
  if (srcY + 3 > rowTop + rowH) warn(`card ${s.n} source overflows box bottom: baseline ${srcY}`);
  return out;
}

// ---------------------------------------------------------------- briefs
function briefRow(s, x, baselineY, maxW) {
  const numSt = S(SANS, 10, "bold");
  const tierSt = S(SANS, 8.5, "bold");
  const headSt = S(SANS, 10);
  const srcSt = S(ITAL, 9, "normal", "italic");
  const segs = [
    { text: String(s.n), style: numSt, color: RCOLOR[s.region] },
    { text: tierOf(s), style: tierSt, color: RED },
    { text: s.head, style: headSt, color: INK },
    { text: `— ${s.src}`, style: srcSt, color: "#555" },
  ];
  // Chromium does NOT clip any of the 22 briefs and renders no ellipsis:
  // its grid `1fr 1fr` + `white-space:nowrap` lets column A grow to an
  // effective 531 px (x 16–547) and column B start at x=565 and run to the
  // page edge (brief 20 ends x=544, brief 32 ends x=1023 — measured off
  // the d6e49ec PNG). The old 487 px clip was based on a wrong premise and
  // cut brief 14 ("One Tur[n]") and brief 20 ("Hindu Busin[essLine]").
  // So emit the full text and clip with a column clipPath that mirrors
  // Chromium's measured geometry. Overflow is logged for QC awareness only.
  const totalW =
    measureStr(segs[0].text, numSt) + 3 + measureStr(segs[1].text, tierSt) +
    spaceWidth(headSt) + measureStr(segs[2].text, headSt) +
    spaceWidth(headSt) + measureStr(segs[3].text, srcSt) + 8;
  if (totalW > maxW) console.error(`INFO: brief ${s.n} overflows ${maxW}px (${totalW.toFixed(1)}px) — clipped at column edge`);
  let cx = x;
  let out = text(cx, baselineY, numSt, ` fill="${segs[0].color}"`, esc(segs[0].text));
  cx += measureStr(segs[0].text, numSt) + 3;
  out += text(cx, baselineY, tierSt, ` fill="${RED}"`, esc(segs[1].text));
  cx += measureStr(segs[1].text, tierSt) + spaceWidth(headSt);
  out += text(cx, baselineY, headSt, "", esc(segs[2].text));
  cx += measureStr(segs[2].text, headSt) + spaceWidth(headSt);
  out += text(cx, baselineY, srcSt, ` fill="#555"`, esc(segs[3].text));
  return out;
}
function briefs() {
  const briefList = STORIES.filter((s) => s.kind === "brief");
  const half = Math.ceil(briefList.length / 2);
  const cols = [briefList.slice(0, half), briefList.slice(half)];
  let out = `<text x="${MX}" y="696" font-family="${SANS}" font-size="11.5" font-weight="bold" letter-spacing="1">THE REST OF THE DAY — 22 BRIEFS</text>` +
    `<line x1="${MX}" y1="702" x2="${RIGHT}" y2="702" stroke="${INK}" stroke-width="1.5"/>`;
  cols.forEach((col, ci) => {
    const x = ci === 0 ? MX : 565;
    const maxW = ci === 0 ? 531 : 459; // measured Chromium geometry (see briefRow)
    const clip = ci === 0 ? "briefColA" : "briefColB";
    out += `<g clip-path="url(#${clip})">`;
    col.forEach((s, k) => { out += briefRow(s, x, 714 + k * 15, maxW); });
    out += `</g>`;
  });
  return out;
}

// ---------------------------------------------------------------- region bar
function regionBar() {
  let out = "";
  let x = MX;
  for (const r of REGIONS) {
    const c = GATE.tally[r] || 0;
    const w = (CW * c) / GATE.total;
    const label = `${r.toUpperCase()} ${c}`;
    const st = S(SANS, 10, "bold");
    if (measureStr(label, st) > w - 6) warn(`region label too wide: ${label}`);
    out += `<rect x="${f1(x)}" y="878" width="${f1(w)}" height="16" fill="${RCOLOR[r]}"/>` +
      `<text x="${f1(x + w / 2)}" y="890" font-family="${SANS}" font-size="10" font-weight="bold" fill="#fff" text-anchor="middle">${label}</text>`;
    x += w;
  }
  return out;
}

// ---------------------------------------------------------------- footer
function footer() {
  const bodySt = S(SANS, 9.5);
  const boldSt = S(SANS, 9.5, "bold");
  const prefix = "DATE CHECK. ";
  const prefixW = measureStr(prefix, boldSt);
  const lines = wrapText(DATE_CHECK, bodySt, CW, prefixW);
  if (process.env.DEBUG_WRAP) lines.forEach((ln, i) => console.error(`DATE CHECK L${i + 1}: ${ln}`));
  if (lines.length !== 3) warn(`DATE CHECK wrapped to ${lines.length} lines (Chromium: 3) — footer layout will shift`);
  let out = `<rect x="${MX}" y="902" width="${CW}" height="2" fill="${INK}"/>`;
  lines.forEach((ln, i) => {
    const y = 914 + i * 13;
    if (i === 0) {
      out += `<text x="${MX}" y="${f1(y)}" font-family="${SANS}" font-size="9.5">${tspan(esc(prefix), boldSt, ` fill="${RED}"`)}${tspan(esc(ln), bodySt, ` fill="#222"`)}</text>`;
    } else {
      out += text(MX, y, bodySt, ` fill="#222"`, esc(ln));
    }
  });
  const legBold = S(SANS, 9.5, "bold");
  const legRest = S(SANS, 9.5);
  const legText = "O = OFFICIAL (official statement) · C = CONFIRMED (Reuters/AP/wire) · R = REPORTED (single-outlet report) · L = CLAIM (unverified). This page: 2 CONFIRMED, 33 REPORTED.";
  const legW = measureStr("PROOF TAGS: ", legBold) + measureStr(legText, legRest);
  if (legW > CW) warn(`tier legend too wide: ${legW.toFixed(1)}`);
  out += `<text x="512" y="954" font-family="${SANS}" font-size="9.5" text-anchor="middle">${tspan("PROOF TAGS: ", legBold, ` fill="${RED}"`)}${tspan(esc(legText), legRest, ` fill="#333"`)}</text>`;
  out += `<text x="512" y="966" font-family="${SANS}" font-size="9" fill="#666" text-anchor="middle">All stories published or updated 3 December 2026; borderline items marked UPDATE. Sources per story; full list in SOURCES.md.</text>`;
  return out;
}

// ---------------------------------------------------------------- page
function buildSVG() {
  const leads = STORIES.filter((s) => s.kind === "lead");
  const cards = STORIES.filter((s) => s.kind === "card");
  const leadX = [16, 350, 684];
  const cardX = [16, 216, 416, 616, 816];
  let inner = masthead() + kpis();
  leads.forEach((s, i) => { inner += leadBlock(s, leadX[i]); });
  cards.forEach((s, i) => { inner += cardBlock(s, cardX[i % 5], i < 5 ? 372 : 532); });
  inner += briefs() + regionBar() + footer();
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024"><defs><clipPath id="briefColA"><rect x="16" y="0" width="531" height="1024"/></clipPath><clipPath id="briefColB"><rect x="565" y="0" width="459" height="1024"/></clipPath></defs><rect width="1024" height="1024" fill="${PAPER}"/>${inner}</svg>`;
}

// ---------------------------------------------------------------- raster
// Separable box downscale (exact area average) from 2800px to 1024px.
function downscaleBox(src, sw, sh, dw, dh) {
  const tmp = new Float32Array(dw * sh * 4);
  const sx = sw / dw;
  for (let dx = 0; dx < dw; dx++) {
    const x0 = dx * sx, x1 = (dx + 1) * sx;
    const xa = Math.floor(x0), xb = Math.ceil(x1);
    for (let y = 0; y < sh; y++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (let x = xa; x < xb; x++) {
        const wgt = Math.min(x + 1, x1) - Math.max(x, x0);
        const o = (y * sw + x) * 4;
        r += src[o] * wgt; g += src[o + 1] * wgt; b += src[o + 2] * wgt; a += src[o + 3] * wgt;
      }
      const o = (y * dw + dx) * 4, inv = 1 / sx;
      tmp[o] = r * inv; tmp[o + 1] = g * inv; tmp[o + 2] = b * inv; tmp[o + 3] = a * inv;
    }
  }
  const out = Buffer.alloc(dw * dh * 4);
  const sy = sh / dh;
  for (let dy = 0; dy < dh; dy++) {
    const y0 = dy * sy, y1 = (dy + 1) * sy;
    const ya = Math.floor(y0), yb = Math.ceil(y1);
    for (let dx = 0; dx < dw; dx++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (let y = ya; y < yb; y++) {
        const wgt = Math.min(y + 1, y1) - Math.max(y, y0);
        const o = (y * dw + dx) * 4;
        r += tmp[o] * wgt; g += tmp[o + 1] * wgt; b += tmp[o + 2] * wgt; a += tmp[o + 3] * wgt;
      }
      const o = (dy * dw + dx) * 4, inv = 1 / sy;
      out[o] = Math.max(0, Math.min(255, Math.round(r * inv)));
      out[o + 1] = Math.max(0, Math.min(255, Math.round(g * inv)));
      out[o + 2] = Math.max(0, Math.min(255, Math.round(b * inv)));
      out[o + 3] = Math.max(0, Math.min(255, Math.round(a * inv)));
    }
  }
  return out;
}

// Minimal deterministic PNG encoder (filter 0 per row, zlib level 9).
const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, "latin1");
  data.copy(out, 8);
  out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length);
  return out;
}
function encodePNG(w, h, rgba) {
  const raw = Buffer.alloc(h * (1 + w * 4));
  for (let y = 0; y < h; y++) {
    raw[y * (1 + w * 4)] = 0;
    Buffer.from(rgba.buffer, rgba.byteOffset + y * w * 4, w * 4).copy(raw, y * (1 + w * 4) + 1);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  const idat = deflateSync(raw, { level: 9 });
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr), chunk("IDAT", idat), chunk("IEND", Buffer.alloc(0)),
  ]);
}

// ---------------------------------------------------------------- main
function main() {
  // Gates (same as render.mjs): 35 stories, split 3/10/22, tiers 2C+33R.
  if (STORIES.length !== 35) throw new Error(`stories ${STORIES.length} != 35`);
  if (TIER_TALLY.C !== 2 || TIER_TALLY.R !== 33) throw new Error(`tiers ${JSON.stringify(TIER_TALLY)} != 2C+33R`);
  console.log(`tiers: ${JSON.stringify(TIER_TALLY)} (2 CONFIRMED + 33 REPORTED)`);
  const svg = buildSVG();
  mkdirSync(join(ROOT, "out"), { recursive: true });
  writeFileSync(join(ROOT, "out", "page.svg"), svg);
  console.log(`page.svg: ${svg.length} bytes`);
  const resvg = new Resvg(svg, { fitTo: { mode: "width", value: 2800 }, font: FONT_OPTS, background: PAPER });
  const img = resvg.render();
  if (img.width !== 2800 || img.height !== 2800) throw new Error(`render size ${img.width}x${img.height} != 2800x2800`);
  const small = downscaleBox(img.pixels, 2800, 2800, 1024, 1024);
  const png = encodePNG(1024, 1024, small);
  writeFileSync(join(ROOT, "entry.png"), png);
  const sha = createHash("sha256").update(png).digest("hex");
  console.log(`entry.png: ${png.length} bytes, sha256 ${sha}`);
  if (png.length > 1048576) throw new Error(`entry.png ${png.length} bytes exceeds 1 MiB cap`);
  if (WARN.length) console.log(`warnings: ${WARN.length} (see WARN lines above)`);
  else console.log("warnings: 0");
}
main();
