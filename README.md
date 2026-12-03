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
  Africa 5 · Global 4 (= 35, checked by a region-parity gate in the renderer)
- **Key numbers strip:** at least 25 killed in Ukraine · +2.05°C November heat ·
  5,366 Nepal flood dead · $1.5 trillion US military budget ask · 20,000 bpd Kenya oil
- **DATE CHECK footer:** items deliberately left out (Buffett died 1 Dec, not
  3 Dec; MLB lockout began 2 Dec; Gukesh chess score disputed; two stories
  dropped as unverified/weakly sourced) plus items not yet happened (RBI
  decision 4 Dec, Gambia election 5 Dec, Nobel ceremony 10 Dec).
- **Proof tags (tier) on every story:** O = OFFICIAL, C = CONFIRMED
  (Reuters/AP/wire), R = REPORTED (single-outlet report), L = CLAIM
  (unverified). This page: 2 CONFIRMED (November heat, El Niño), 33
  REPORTED, 0 OFFICIAL, 0 CLAIM — tiers are set from source strength in
  `research.md` and default to REPORTED when in doubt; nothing is inflated.
- **DATE RE-AUDITED** label under the masthead: every date on the page was
  re-checked against the research notes before this revision.
- **13 flat SVG scenes**, one per picture story — no photos, no likeness of
  real people, no external assets.

## How the picture was built

Vector broadsheet, drawn from data. `tools/render-svg.mjs` (branch
`svg-resvg`) is the current renderer: it imports the data from
`tools/data.mjs` (extracted verbatim from `tools/render.mjs` — same
stories, KPI, DATE CHECK, tiers, scenes), emits one standalone SVG
(`out/page.svg`, 1024×1024, hand-computed layout, manual line wrapping
measured with resvg itself), rasterises it with `@resvg/resvg-js` at
2800px, and box-downscales to `entry.png` 1024×1024. Serif is the bundled
Liberation Serif, body is the bundled DejaVu Sans, italic source lines
are Liberation Sans Italic — see `tools/fonts/FONTS-LICENSE.md` (the
trial render fell back to sans because Georgia is absent on Linux; the
bundled fonts fix that). Sharpness is equivalent to the Chromium
original, not better: Sobel gradient means measured on the trial build
were masthead +3%, briefs −0,9%, footer +2,2% versus Chromium, and at
300 px (the judging view) Chromium scored 65,70 vs resvg 64,51 — i.e.
Chromium slightly sharper. The trial's earlier "resvg is sharper" claim
is retracted; the two renders are a tie at judging size. `entry.png` is pre-rendered and committed;
`main.ts` only validates it (PNG signature, 1 MiB cap, IHDR dimensions
≤ 1024, IEND trailer) and copies it to the output directory. No network
at render time; the edition date is fixed, so two runs produce
byte-identical output — both sha256 hashes are recorded in the fix
commit message for this revision.

The old Chromium pipeline is kept untouched in `tools/render.mjs` (it
builds `out/page.html` and screenshots it headless at 1024×1024, scale
factor 1); the d6e49ec entry it produced is the visual reference the SVG
build was matched against.

## Build

```sh
node tools/render-svg.mjs   # renders entry.png (needs tools/node_modules; see tools/package.json)
```

## Sources

Sourcing line per story on the page; full outlet + URL list in `SOURCES.md`.
Borderline stories (event 1–2 Dec, covered 3 Dec — including the Kim–Xi
visit 1–3 Dec, the Copernicus heat data released 2 Dec, and the UAE Quad
exit announced 2 Dec) are marked UPDATE on the page and never claimed as
3 Dec events. All stories on the page were published or updated 3 December
2026.
