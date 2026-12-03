# THE WORLD IN ONE PAGE — 3 December 2026

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/meongs123/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/meongs123/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

**Thursday, 3 December 2026 · 35 stories · 6 regions · 13 picture stories · 15 fields**

One image that sums up 3 December 2026's world news: Kim meets Xi in Beijing,
Russian strikes kill at least 25 across Ukraine, and November heat smashes the
record at +2.05°C above pre-industrial.

## The picture

- **3 leads** (Kim–Xi summit, Ukraine strikes, November heat record)
- **10 picture cards** (Nobel chair ousted, India delimitation, Papua unrest,
  Nepal floods, Epstein files bill, California storm, $1.5 trillion US military
  budget, Gulf defence pact, Kenya oil, El Niño)
- **22 one-line briefs** — the rest of the day
- **Region split:** Europe 6 · Asia-Pacific 10 · Americas 6 · Middle East 4 ·
  Africa 5 · Global 4 (= 35, stated in the page footer and counted from the
  layout SVG before rendering)
- **Key numbers strip:** at least 25 killed in Ukraine · +2.05°C November heat ·
  5,366 Nepal flood dead · $1.5 trillion US military budget ask · 20,000 bpd Kenya oil ·
  49M more at risk from El Niño (the 6th KPI)
- **A location map** ("THE DAY ON THE MAP") with pins 1–13, one per picture story
- **DATE CHECK footer:** items deliberately left out (Buffett died 1 Dec, not
  3 Dec; MLB lockout began 2 Dec; Gukesh chess score disputed; two stories
  dropped as unverified/weakly sourced) plus items not yet happened (RBI
  decision 4 Dec, Gambia election 5 Dec, Nobel ceremony 10 Dec)
- **Proof tags (tier) on every story:** O = OFFICIAL, C = CONFIRMED
  (Reuters/AP/wire), R = REPORTED (single-outlet report), L = CLAIM
  (unverified). This page: 2 CONFIRMED, 33 REPORTED — stated in the footer.
- **13 full illustrations**, one per picture story — detailed scene art
  (Beijing gate, Kyiv skyline, climate thermometer, Nobel medal, Delhi
  parliament, Papua highlands, Kathmandu valley, Capitol, California storm,
  Pentagon shield, Gulf handshake, Turkana pumpjack, Geneva globe), not
  flat geometric shapes.

## How the picture was built

This revision adopts the author's own finished layout instead of redrawing
it. The layout file `page/world-in-one-page-layout.svg` (1024×1024) and
the 13 illustrations in `assets/illustrations/` are the author's own
artwork, supplied explicitly for this entry. They are used as committed
assets — the SVG is not pasted into `main.ts`, and no file from the
author's working package (render script, package files, draft uploads)
was copied into this repo.

`tools/render-user-svg.mjs` rasterises the layout with the repo's own
toolchain only: `@resvg/resvg-js` 2.6.2 from `tools/node_modules`
(already vendored), fonts bundled in `tools/fonts`, `loadSystemFonts:
false`, fonts pinned by explicit file list. The SVG's `<image>` hrefs are
relative (`assets/illustrations/…`), so the renderer is pointed at the
repo root as `resourcesDir` and the SVG lives in `page/`.

Illustrations were downsampled to ~2× their displayed size (heroes
330 px wide → 660 px; cards 195 px wide → 390 px) with Lanczos, from
18,063,241 bytes to 818,404 bytes total (4.5%). A control render from
the full-resolution originals is pixel-identical to the committed
render at this output size (mean abs diff 0.000), so the downsampling
costs no visible fidelity here.

Determinism: no network, no clock, no randomness, fixed zlib level 9.
Two renders from a clean state are byte-identical — both sha256
`eb006951f1a0e885db3481ebbde11ff41d02e8838d73dddba055be7a9c0530b4`
(396,380 bytes, 1024×1024, under the 1 MiB cap). `entry.png` is
pre-rendered and committed; `main.ts` only validates it (PNG signature,
1 MiB cap, IHDR dimensions ≤ 1024, IEND trailer) and copies it to the
output directory.

## Known differences from the author's canonical render

The author's reference render and this entry were compared pixel by
pixel (mean abs diff 8.536, 22.50% of pixels differ, 12.37% by more
than 10 levels). Visually the pages are near-identical — same layout,
same illustrations, same text — and the difference is concentrated in
text antialiasing, not in content or layout:

- **Serif font substitution (the main cause).** The layout asks for
  Georgia, a commercial font absent from this system. The closest
  bundled serif is Liberation Serif, which is narrower with a smaller
  x-height, so the masthead date and the 13 serif headlines render a
  little narrower and lighter. No Georgia-metric font is bundled, and
  none was downloaded. Sans text uses Liberation Sans, which is
  metric-compatible with the layout's Arial, so sans lines keep their
  intended widths (the all-sans footer differs by only 0.636 mean abs).
- **Illustrations: no difference.** The downsampled assets render
  pixel-identically to the full-resolution originals (see above).
- **Renderer quirk, matched deliberately.** In resvg-js 2.6.2, setting
  `resourcesDir` makes resvg ignore `fitTo` and render at the SVG's
  intrinsic 1024×1024 (verified by probe). The author's own render
  script sets the same two options, so the canonical render is likewise
  a native 1024 render — this entry renders the same way rather than
  supersampling, which keeps it closest to the reference.
- **Brief headlines restored to the previous revision's full text
  (v3-fix).** The layout author's draft had shortened 10 of the 22
  briefs, dropping numbers and qualifiers; all 10 are restored verbatim
  from the previous revision (Sensex 83,228 / Nifty 25,556 with
  percentages, gold +2.7% / palladium +9.1% / silver +7.7%, "5,000-year-old"
  and "teeth", "fourth indigenous", and the three "UPDATE: … 2 Dec"
  suffixes). Two restored lines (#14, #17) are set at 6.4 px instead of
  6.8 px so they fit their columns; the rest fit at 6.8 px. The story set
  is 1:1 — no story added, dropped, or contradicted.
- **Map pins** were re-spaced in the v3-fix: all pins are now r=3.5 px
  (was r=4.5), the Europe cluster (Oslo/Kyiv/Geneva) and the US cluster
  (Washington ×2 / California) were spread so the closest pair of pin
  centres is 10.8 px apart (pin diameter 7 px), and at the 300 px
  judging view the clusters read as separate dots (checked on the
  300 px downscale). Story 3 is GLOBAL, so it has no pin on land: it is
  shown as a "3 · GLOBAL" globe legend in the panel's empty corner.
  Papua island and the Arabian peninsula were drawn into the map
  silhouette so pins 6 and 11 sit on land. The empty paper band at the
  bottom is in the author's layout itself, not a rendering artefact.

## Build

```sh
node tools/render-user-svg.mjs   # renders entry.png (needs tools/node_modules; see tools/package.json)
```

## Sources

Sourcing line per story on the page; full outlet + URL list in `SOURCES.md`.
Borderline stories (event 1–2 Dec, covered 3 Dec — including the Kim–Xi
visit 1–3 Dec, the Copernicus heat data released 2 Dec, and the UAE Quad
exit announced 2 Dec) are marked UPDATE on the page and never claimed as
3 Dec events. All stories on the page were published or updated 3 December
2026.
