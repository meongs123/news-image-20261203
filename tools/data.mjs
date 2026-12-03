// news-image-20261203 — shared data (STORIES, KPI, DATE_CHECK, TIER, SCENES).
// Extracted verbatim from tools/render.mjs (the Chromium pipeline) by
// tools/build-data.py at branch creation; the ONLY change is the in-scene
// text font Georgia -> Liberation Serif (the bundled serif for resvg).
// DO NOT edit facts here by hand: change render.mjs and re-extract, or
// change both files together. The SVG pipeline (tools/render-svg.mjs)
// imports this module; render.mjs keeps its own copy so main stays d6e49ec.

const TIER = { 3: "C", 13: "C" };
const TIER_WORD = { O: "OFFICIAL", C: "CONFIRMED", R: "REPORTED", L: "CLAIM" };
const tierOf = (s) => TIER[s.n] || "R";

// ---------------------------------------------------------------- data
// kind: lead (3) | card (10) | brief (22). num 1..35 continuous.
// region: Europe | Asia-Pacific | Americas | Middle East | Africa | Global
// Borderline stories (event 1-2 Dec, covered 3 Dec) are marked UPDATE in body.
const STORIES = [
  // ---- LEADS (3) ----
  { n: 1, kind: "lead", region: "Asia-Pacific", place: "BEIJING", field: "DIPLOMACY",
    head: "Kim meets Xi in Beijing, pledge closer ties",
    body: "Kim Jong Un makes his first state visit to China, meeting Xi in Beijing; the leaders vow deeper ties. UPDATE: visit 1–3 Dec, main talks 1 Dec.",
    src: "One Turn · IBC Global Times", scene: "summit" },
  { n: 2, kind: "lead", region: "Europe", place: "KYIV", field: "CONFLICT",
    head: "Russian strikes kill at least 25 across Ukraine",
    body: "Drone and missile strikes kill at least 25 people nationwide; a drone damages the German embassy in Kyiv.",
    src: "One Turn (≥25 killed)", scene: "strikes" },
  { n: 3, kind: "lead", region: "Global", place: "WORLD", field: "CLIMATE",
    head: "November heat smashes record: +2.05°C",
    body: "Global November averaged 2.05°C above pre-industrial — a level models did not expect until the 2030s. Fifteen days passed 2°C. UPDATE: Copernicus data released 2 Dec.",
    src: "AP via WNCW · Copernicus", scene: "heat" },
  // ---- CARDS (10) ----
  { n: 4, kind: "card", region: "Europe", place: "OSLO", field: "POLITICS",
    head: "Norway ousts Nobel Peace Prize chair",
    body: "Labour drops Jørgen Watne Frydnes in a first in the Nobel's 125-year history. UPDATE: decision announced 2 Dec.",
    src: "VidiaNews · MetroPunch", scene: "medal" },
  { n: 5, kind: "card", region: "Asia-Pacific", place: "NEW DELHI", field: "POLITICS",
    head: "India: delimitation bills reach upper house",
    body: "Rajya Sabha takes up delimitation + 33% women's quota; Lok Sabha passed the package 363–166. UPDATE: vote was 1 Dec.",
    src: "News Orbit Live · JagranJosh", scene: "parliament" },
  { n: 6, kind: "card", region: "Asia-Pacific", place: "PAPUA", field: "CONFLICT",
    head: "At least 17 killed in Papua unrest",
    body: "Unrest in Indonesia's Papua province leaves at least 17 people dead, officials say.",
    src: "One Turn", scene: "hills" },
  { n: 7, kind: "card", region: "Asia-Pacific", place: "KATHMANDU", field: "DISASTER",
    head: "Nepal flood toll jumps to 5,366",
    body: "August flood deaths rise to 5,366 after a high-altitude glacier collapse released water, ice and debris.",
    src: "One Turn", scene: "flood" },
  { n: 8, kind: "card", region: "Americas", place: "WASHINGTON", field: "LAW",
    head: "Senate passes Epstein files bill unanimously",
    body: "Epstein Files Transparency Act II clears the Senate and heads to President Trump. UPDATE: Senate vote was 2 Dec.",
    src: "One Turn · News Orbit Live", scene: "court" },
  { n: 9, kind: "card", region: "Americas", place: "CALIFORNIA", field: "DISASTER",
    head: "Record storm floods Southern California",
    body: "At least 2 dead and 100+ rescues as record rain floods Los Angeles and Ventura counties. UPDATE: storm hit 1 Dec.",
    src: "One Turn · WSNext", scene: "storm" },
  { n: 10, kind: "card", region: "Americas", place: "WASHINGTON", field: "POLITICS",
    head: "Trump seeks $1.5 trillion military budget",
    body: "President Trump urges Congress to approve a $1.5 trillion defence budget to keep pace with China.",
    src: "News Orbit Live", scene: "budget" },
  { n: 11, kind: "card", region: "Middle East", place: "RIYADH", field: "POLITICS",
    head: "Trump rules out new Iran deal; Gulf pact signed",
    body: "Trump says the US is 'not seeking' a new Iran deal as Saudi Arabia and Qatar sign a defence pact.",
    src: "News Orbit Live", scene: "pact" },
  { n: 12, kind: "card", region: "Africa", place: "TURKANA", field: "ENERGY",
    head: "Kenya starts commercial oil at 20,000 bpd",
    body: "Kenya begins commercial crude output in Turkana, targeting 50,000 bpd by 2032. UPDATE: launch was 2 Dec.",
    src: "Daily Nation 3 Dec", scene: "oil" },
  { n: 13, kind: "card", region: "Global", place: "GENEVA", field: "CLIMATE",
    head: "Supersized El Niño to persist into 2027",
    body: "WMO: the strongest El Niño since 1950 will last into 2027, putting 49 million more at risk of acute food insecurity.",
    src: "Reuters via WNCY · WMO", scene: "elnino" },
  // ---- BRIEFS (22) ----
  { n: 14, kind: "brief", region: "Europe", place: "BRUSSELS", field: "POLITICS",
    head: "Rubio warns Ukraine war could spread; Poland urges downing Russian missiles",
    src: "One Turn" },
  { n: 15, kind: "brief", region: "Europe", place: "MADRID", field: "POLITICS",
    head: "Spain's Feijóo opens coalition talks with Vox after right-wing win",
    src: "News Orbit Live" },
  { n: 16, kind: "brief", region: "Europe", place: "BALKANS", field: "WEATHER",
    head: "Siberian cold sweeps Balkans; temperatures plunge to −20°C",
    src: "w3space" },
  { n: 17, kind: "brief", region: "Europe", place: "LONDON", field: "SPORT",
    head: "Newcastle 2–1 Man Utd; Arsenal 1–1 at Brentford — UPDATE: matches 2 Dec",
    src: "Dave.sport" },
  { n: 18, kind: "brief", region: "Americas", place: "WASHINGTON", field: "LAW",
    head: "US Supreme Court divided over bans on AR-15-style rifles",
    src: "Jabulani Radio" },
  { n: 19, kind: "brief", region: "Asia-Pacific", place: "KASHMIR", field: "POLITICS",
    head: "MP Rashid vote row: correction slip turns 'No' into 'Aye'",
    src: "Kashmir InFocus" },
  { n: 20, kind: "brief", region: "Asia-Pacific", place: "MUMBAI", field: "MARKETS",
    head: "Sensex 83,228 (−0.48%), Nifty 25,556 (−0.44%) dip ahead of RBI decision",
    src: "Hindu BusinessLine" },
  { n: 21, kind: "brief", region: "Asia-Pacific", place: "TOKYO", field: "MARKETS",
    head: "Yen breaks ¥160 to the dollar; China tests new space weapon",
    src: "The Japan Times" },
  { n: 22, kind: "brief", region: "Asia-Pacific", place: "GUJARAT", field: "SCIENCE",
    head: "5,000-year-old Harappan child burial: teeth reveal early childhood life",
    src: "Research Matters" },
  { n: 23, kind: "brief", region: "Asia-Pacific", place: "RAJASTHAN", field: "ENERGY",
    head: "India's fourth indigenous 700 MW nuclear reactor reaches first criticality",
    src: "JagranJosh" },
  { n: 24, kind: "brief", region: "Asia-Pacific", place: "TOKYO", field: "TECH",
    head: "Sony builds tech to trace original music inside AI songs",
    src: "Gadgets 360 / Nikkei" },
  { n: 25, kind: "brief", region: "Americas", place: "NEW YORK", field: "MARKETS",
    head: "Dollar and yields climb; US 10-year at 5.076%, S&P 500 at 7,401",
    src: "One Turn" },
  { n: 26, kind: "brief", region: "Americas", place: "WASHINGTON", field: "TECH",
    head: "Nvidia chief Huang faces lawmakers over chips reaching China",
    src: "One Turn" },
  { n: 27, kind: "brief", region: "Africa", place: "SUDAN", field: "POLITICS",
    head: "UAE quits Sudan Quad; Rubio urges truce — UPDATE: UAE exit 2 Dec",
    src: "ZANN" },
  { n: 28, kind: "brief", region: "Middle East", place: "RIYADH", field: "CONFLICT",
    head: "Houthi missile debris injures four in Riyadh",
    src: "One Turn" },
  { n: 29, kind: "brief", region: "Middle East", place: "HORMUZ", field: "CONFLICT",
    head: "LNG carrier hit in Hormuz; IRGC claims three tankers hit mines",
    src: "IBC Global Times" },
  { n: 30, kind: "brief", region: "Middle East", place: "WEST BANK", field: "POLITICS",
    head: "Israel dismantles six settler outposts after church arson",
    src: "IBC Global Times" },
  { n: 31, kind: "brief", region: "Africa", place: "UNITED NATIONS", field: "HUMANITARIAN",
    head: "UN warns famine in Somalia, Sudan — UPDATE: 2 Dec",
    src: "Hiiraan Online" },
  { n: 32, kind: "brief", region: "Africa", place: "CAPE TOWN", field: "CRIME",
    head: "S. Africa probes funeral fraud after 122 bodies found in Cape Town",
    src: "Jabulani Radio" },
  { n: 33, kind: "brief", region: "Africa", place: "WESTERN SAHARA", field: "CONFLICT",
    head: "W. Sahara risks escalation as UN observers leave after 35 yrs",
    src: "ISS Africa" },
  { n: 34, kind: "brief", region: "Global", place: "OXFORD", field: "CULTURE",
    head: "Oxford names 'slopaganda' Word of the Year 2026",
    src: "JagranJosh" },
  { n: 35, kind: "brief", region: "Global", place: "LONDON", field: "MARKETS",
    head: "Gold +2.7%, palladium +9.1%, silver +7.7%; Nvidia −3.2%",
    src: "Live2Finance" },
];

const KPI = [
  { v: "at least 25", l: "killed in Ukraine strikes" },
  { v: "+2.05°C", l: "November heat record" },
  { v: "5,366", l: "Nepal flood dead" },
  { v: "$1.5 trillion", l: "US military budget ask" },
  { v: "20,000", l: "bpd — Kenya oil starts" },
];

const DATE_CHECK =
  "Left out on purpose: Warren Buffett died Tue 1 Dec, not 3 Dec · Michael Caine died 1 Dec · " +
  "MLB lockout began 2 Dec · Estonia closed Russia border crossings 2 Dec · Gaza storm flooded tents 2 Dec · " +
  "CAF Awards (Hakimi) 2 Dec · Ebola vaccine first dose 1 Dec · Gukesh chess score disputed, not used · " +
  "China humanoid-robot export limits unverified, not used · Mauritania boat toll (224) from weak social sources, not used. " +
  "Not yet happened: RBI rate decision Fri 4 Dec · Gambia election Sat 5 Dec · Nobel Peace ceremony 10 Dec.";

// ------------------------------------------------------- gates (data)
// Region-parity throw (podium gate): every story number appears exactly once
// in exactly one region, and the region tally sums to the total.
function regionParity() {
  const seen = new Set();
  const tally = {};
  for (const s of STORIES) {
    if (seen.has(s.n)) throw new Error(`duplicate story number ${s.n}`);
    seen.add(s.n);
    tally[s.region] = (tally[s.region] || 0) + 1;
  }
  const total = Object.values(tally).reduce((a, b) => a + b, 0);
  if (total !== STORIES.length) throw new Error(`region tally ${total} != total ${STORIES.length}`);
  for (let i = 1; i <= STORIES.length; i++) if (!seen.has(i)) throw new Error(`missing story number ${i}`);
  const kinds = { lead: 0, card: 0, brief: 0 };
  for (const s of STORIES) kinds[s.kind]++;
  if (kinds.lead !== 3 || kinds.card !== 10 || kinds.brief !== 22)
    throw new Error(`split ${kinds.lead}/${kinds.card}/${kinds.brief} != 3/10/22`);
  for (const s of STORIES) if (!s.src) throw new Error(`story ${s.n} has no source`);
  return { tally, total, kinds };
}
const GATE = regionParity();
const TIER_TALLY = STORIES.reduce((a, s) => { const t = tierOf(s); a[t] = (a[t] || 0) + 1; return a; }, {});
const REGIONS = ["Europe", "Asia-Pacific", "Americas", "Middle East", "Africa", "Global"];
const RCOLOR = { "Europe": "#1d4ed8", "Asia-Pacific": "#b45309", "Americas": "#047857", "Middle East": "#9d174d", "Africa": "#6d28d9", "Global": "#0f766e" };

// ---------------------------------------------------------------- scenes
// 13 flat SVG scenes, one per picture story (3 leads + 10 cards). No likeness
// of real people, no photos, no external assets. viewBox is fixed; the
// caller scales via width/height attributes.
function svgOpen(w, h) { return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">`; }
const SCENES = {
  summit(w, h) { return svgOpen(w, h) + `
<rect width="320" height="150" fill="#fde68a"/><rect y="110" width="320" height="40" fill="#92400e"/>
<rect x="30" y="35" width="110" height="75" fill="#b91c1c"/><rect x="180" y="35" width="110" height="75" fill="#1d4ed8"/>
<rect x="30" y="35" width="110" height="15" fill="#fca5a5"/><rect x="180" y="35" width="110" height="15" fill="#93c5fd"/>
<circle cx="85" cy="72" r="16" fill="#fde68a"/><path d="M70 72 l15 -8 15 8 -15 8z" fill="#fde68a"/>
<circle cx="235" cy="72" r="16" fill="#fde68a"/><circle cx="235" cy="72" r="6" fill="#1d4ed8"/>
<rect x="140" y="55" width="40" height="55" fill="#78350f"/><circle cx="160" cy="45" r="12" fill="#fbbf24"/>
</svg>`; },
  strikes(w, h) { return svgOpen(w, h) + `
<rect width="320" height="150" fill="#334155"/><rect y="105" width="320" height="45" fill="#0f172a"/>
<rect x="20" y="60" width="34" height="45" fill="#64748b"/><rect x="62" y="40" width="30" height="65" fill="#475569"/>
<rect x="100" y="70" width="40" height="35" fill="#64748b"/><rect x="230" y="55" width="36" height="50" fill="#475569"/>
<rect x="272" y="70" width="28" height="35" fill="#64748b"/>
<circle cx="250" cy="30" r="14" fill="#f97316"/><circle cx="250" cy="30" r="24" fill="#f97316" opacity="0.35"/>
<circle cx="120" cy="22" r="9" fill="#fbbf24"/>
<path d="M40 105 q20 -18 40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#94a3b8" stroke-width="3" fill="none"/>
</svg>`; },
  heat(w, h) { return svgOpen(w, h) + `
<rect width="320" height="150" fill="#fef3c7"/><circle cx="160" cy="70" r="42" fill="#ea580c"/>
<circle cx="160" cy="70" r="58" fill="#ea580c" opacity="0.25"/>
<g stroke="#ea580c" stroke-width="5" stroke-linecap="round">
<line x1="160" y1="2" x2="160" y2="16"/><line x1="160" y1="124" x2="160" y2="138"/>
<line x1="92" y1="70" x2="106" y2="70"/><line x1="214" y1="70" x2="228" y2="70"/>
<line x1="112" y1="22" x2="122" y2="32"/><line x1="198" y1="108" x2="208" y2="118"/>
<line x1="208" y1="22" x2="198" y2="32"/><line x1="122" y1="108" x2="112" y2="118"/></g>
<rect x="20" y="128" width="280" height="10" fill="#b45309"/><rect x="20" y="128" width="200" height="10" fill="#dc2626"/>
<text x="160" y="48" font-family="Liberation Serif" font-size="20" font-weight="bold" fill="#fff" text-anchor="middle">+2.05°C</text></svg>`; },
  medal(w, h) { return svgOpen(w, h) + `
<rect width="320" height="150" fill="#dbeafe"/><rect y="115" width="320" height="35" fill="#1e3a8a"/>
<circle cx="160" cy="68" r="42" fill="#fbbf24" stroke="#92400e" stroke-width="4"/>
<circle cx="160" cy="68" r="28" fill="none" stroke="#92400e" stroke-width="2"/>
<path d="M160 48 l6 12 13 2 -9 9 2 13 -12 -6 -12 6 2 -13 -9 -9 13 -2z" fill="#92400e"/>
<path d="M128 30 l-14 -18 M192 30 l14 -18" stroke="#b91c1c" stroke-width="6"/>
</svg>`; },
  parliament(w, h) { return svgOpen(w, h) + `
<rect width="320" height="150" fill="#ffedd5"/><rect y="112" width="320" height="38" fill="#7c2d12"/>
<path d="M60 112 L160 40 L260 112 Z" fill="#c2410c"/><circle cx="160" cy="86" r="14" fill="#ffedd5"/>
<rect x="70" y="112" width="180" height="6" fill="#7c2d12"/>
<rect x="90" y="118" width="14" height="32" fill="#fff7ed"/><rect x="120" y="118" width="14" height="32" fill="#fff7ed"/>
<rect x="150" y="118" width="14" height="32" fill="#fff7ed"/><rect x="180" y="118" width="14" height="32" fill="#fff7ed"/>
<rect x="210" y="118" width="14" height="32" fill="#fff7ed"/>
<text x="160" y="70" font-family="Liberation Serif" font-size="15" font-weight="bold" fill="#fff" text-anchor="middle">363–166</text></svg>`; },
  hills(w, h) { return svgOpen(w, h) + `
<rect width="320" height="150" fill="#dcfce7"/><path d="M0 110 L90 40 L170 110 Z" fill="#16a34a"/>
<path d="M120 110 L210 30 L300 110 Z" fill="#15803d"/><path d="M230 110 L290 55 L320 110 Z" fill="#166534"/>
<circle cx="60" cy="30" r="16" fill="#fbbf24"/><rect y="110" width="320" height="40" fill="#14532d"/>
<path d="M40 135 h60 M140 128 h80 M240 138 h50" stroke="#bbf7d0" stroke-width="3"/>
</svg>`; },
  flood(w, h) { return svgOpen(w, h) + `
<rect width="320" height="150" fill="#e0f2fe"/><path d="M0 70 L80 10 L160 70 L240 15 L320 70 L320 150 L0 150 Z" fill="#64748b"/>
<path d="M0 95 L60 60 L130 95 L200 62 L270 95 L320 68 L320 150 L0 150 Z" fill="#94a3b8"/>
<rect y="105" width="320" height="45" fill="#0369a1"/><path d="M0 118 q40 -10 80 0 t80 0 t80 0 t80 0" stroke="#bae6fd" stroke-width="4" fill="none"/>
<path d="M0 132 q40 -10 80 0 t80 0 t80 0 t80 0" stroke="#7dd3fc" stroke-width="4" fill="none"/>
<text x="160" y="40" font-family="Liberation Serif" font-size="16" font-weight="bold" fill="#0c4a6e" text-anchor="middle">5,366</text></svg>`; },
  court(w, h) { return svgOpen(w, h) + `
<rect width="320" height="150" fill="#f1f5f9"/><rect y="118" width="320" height="32" fill="#1e293b"/>
<path d="M40 70 L160 25 L280 70 Z" fill="#334155"/>
<rect x="55" y="70" width="210" height="10" fill="#475569"/>
<rect x="70" y="80" width="16" height="38" fill="#cbd5e1"/><rect x="110" y="80" width="16" height="38" fill="#cbd5e1"/>
<rect x="152" y="80" width="16" height="38" fill="#cbd5e1"/><rect x="194" y="80" width="16" height="38" fill="#cbd5e1"/>
<rect x="234" y="80" width="16" height="38" fill="#cbd5e1"/>
</svg>`; },
  storm(w, h) { return svgOpen(w, h) + `
<rect width="320" height="150" fill="#475569"/><ellipse cx="90" cy="45" rx="60" ry="22" fill="#94a3b8"/>
<ellipse cx="210" cy="35" rx="70" ry="24" fill="#cbd5e1"/><ellipse cx="160" cy="60" rx="80" ry="20" fill="#64748b"/>
<g stroke="#38bdf8" stroke-width="4" stroke-linecap="round">
<line x1="60" y1="80" x2="50" y2="98"/><line x1="110" y1="80" x2="100" y2="98"/><line x1="160" y1="80" x2="150" y2="98"/>
<line x1="210" y1="80" x2="200" y2="98"/><line x1="260" y1="80" x2="250" y2="98"/></g>
<path d="M0 118 q40 -12 80 0 t80 0 t80 0 t80 0" stroke="#7dd3fc" stroke-width="5" fill="none"/>
</svg>`; },
  budget(w, h) { return svgOpen(w, h) + `
<rect width="320" height="150" fill="#ecfdf5"/><rect y="112" width="320" height="38" fill="#065f46"/>
<path d="M40 90 L200 90 L230 70 L260 70 L290 90 L290 100 L40 100 Z" fill="#047857"/>
<rect x="120" y="60" width="60" height="30" fill="#065f46"/><circle cx="255" cy="105" r="10" fill="#064e3b"/>
<circle cx="90" cy="105" r="10" fill="#064e3b"/><circle cx="150" cy="105" r="10" fill="#064e3b"/>
<text x="160" y="50" font-family="Liberation Serif" font-size="22" font-weight="bold" fill="#065f46" text-anchor="middle">$1.5T</text></svg>`; },
  pact(w, h) { return svgOpen(w, h) + `
<rect width="320" height="150" fill="#fef9c3"/><circle cx="265" cy="32" r="18" fill="#f59e0b"/>
<path d="M0 120 Q80 70 160 115 T320 105 L320 150 L0 150 Z" fill="#d97706"/>
<path d="M0 132 Q90 95 180 128 T320 122 L320 150 L0 150 Z" fill="#92400e"/>
<rect x="60" y="55" width="8" height="60" fill="#78350f"/><rect x="68" y="55" width="52" height="30" fill="#16a34a"/>
<rect x="200" y="55" width="8" height="60" fill="#78350f"/><rect x="208" y="55" width="52" height="30" fill="#7c3aed"/>
</svg>`; },
  oil(w, h) { return svgOpen(w, h) + `
<rect width="320" height="150" fill="#fff7ed"/><circle cx="60" cy="32" r="18" fill="#fbbf24"/>
<path d="M150 110 L185 20 L215 20 L250 110 Z" fill="#44403c"/><path d="M175 110 L195 30 L205 30 L225 110 Z" fill="#78716c"/>
<line x1="185" y1="20" x2="140" y2="60" stroke="#44403c" stroke-width="6"/>
<rect x="130" y="55" width="24" height="14" fill="#44403c"/>
<rect y="110" width="320" height="40" fill="#292524"/><circle cx="280" cy="128" r="12" fill="#111"/>
<path d="M268 128 a12 12 0 0 1 24 0" stroke="#fbbf24" stroke-width="3" fill="none"/>
</svg>`; },
  elnino(w, h) { return svgOpen(w, h) + `
<rect width="320" height="150" fill="#f0fdfa"/><circle cx="160" cy="52" r="26" fill="#f97316"/>
<path d="M0 95 q40 -16 80 0 t80 0 t80 0 t80 0" stroke="#0d9488" stroke-width="7" fill="none"/>
<path d="M0 115 q40 -16 80 0 t80 0 t80 0 t80 0" stroke="#14b8a6" stroke-width="7" fill="none"/>
<path d="M0 135 q40 -16 80 0 t80 0 t80 0 t80 0" stroke="#2dd4bf" stroke-width="7" fill="none"/>
<text x="160" y="52" font-family="Liberation Serif" font-size="13" font-weight="bold" fill="#fff" text-anchor="middle">EL NIÑO</text></svg>`; },
};
function scene(key, w, h) {
  const fn = SCENES[key];
  if (!fn) throw new Error(`no scene for key ${key}`);
  return fn(w, h);
}
// every picture story must have exactly one scene, no orphans
for (const s of STORIES) {
  if (s.kind !== "brief" && !SCENES[s.scene]) throw new Error(`story ${s.n} missing scene`);
}
if (Object.keys(SCENES).length !== 13) throw new Error(`scene count ${Object.keys(SCENES).length} != 13`);


// Inner markup of a scene (outer <svg> tag stripped) so the emitter can
// place it in a positioned nested <svg> with its own x/y/width/height.
function sceneInner(key) {
  const s = scene(key, 320, 150);
  return s.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
}

export { STORIES, KPI, DATE_CHECK, TIER, TIER_WORD, tierOf, GATE, TIER_TALLY,
  REGIONS, RCOLOR, SCENES, scene, sceneInner };
