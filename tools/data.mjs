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
  { v: "49M", l: "more at risk — El Niño" },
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
// Style (v2, adopted from the user's reference renders, every shape redrawn
// from scratch as code — nothing traced, copied, or embedded from the JPGs):
// layered flat illustration, warm cream skies, gradient fills, landmark
// detail, dark silhouette foregrounds.
function svgOpen(w, h) { return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">`; }
// 5-point star polygon points (outer ro, inner ri), point-up.
function starPts(cx, cy, ro, ri) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? ro : ri;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(" ");
}
const SCENES = {
  summit(w, h) { return svgOpen(w, h) + `
<defs><linearGradient id="summit-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf6e0"/><stop offset="1" stop-color="#f3e2b3"/></linearGradient></defs>
<rect width="320" height="150" fill="url(#summit-sky)"/>
<rect y="90" width="320" height="8" fill="#d9a441"/><rect y="98" width="320" height="52" fill="#f6ead0"/>
<g fill="#c9922e"><rect x="18" y="84" width="76" height="6"/><path d="M22 84 L30 70 L82 70 L90 84 Z"/>
<rect x="30" y="58" width="52" height="12"/><path d="M34 58 L40 46 L72 46 L78 58 Z"/>
<rect x="40" y="36" width="32" height="10"/><path d="M44 36 L48 26 L64 26 L68 36 Z"/><rect x="54" y="20" width="4" height="6"/></g>
<path d="M0 150 L0 118 L96 104 L150 150 Z" fill="#5aa99a"/><path d="M0 150 L0 128 L70 118 L120 150 Z" fill="#3f8a7d"/>
<path d="M320 150 L320 118 L224 104 L170 150 Z" fill="#5aa99a"/><path d="M320 150 L320 128 L250 118 L200 150 Z" fill="#3f8a7d"/>
<rect x="140" y="104" width="40" height="46" fill="#efe3c2"/>
<g stroke="#1f2937" stroke-width="2"><line x1="150" y1="16" x2="150" y2="150"/><line x1="192" y1="16" x2="192" y2="150"/></g>
<circle cx="150" cy="14" r="2.5" fill="#1f2937"/><circle cx="192" cy="14" r="2.5" fill="#1f2937"/>
<rect x="144" y="146" width="12" height="4" fill="#1f2937"/><rect x="186" y="146" width="12" height="4" fill="#1f2937"/>
<rect x="96" y="40" width="52" height="30" fill="#de2910" stroke="#7f1d1d" stroke-width="1"/>
<polygon points="${starPts(108, 52, 6, 2.5)}" fill="#ffde00"/>
<polygon points="${starPts(126, 46, 2.2, 0.9)}" fill="#ffde00"/><polygon points="${starPts(132, 52, 2.2, 0.9)}" fill="#ffde00"/>
<polygon points="${starPts(129, 60, 2.2, 0.9)}" fill="#ffde00"/><polygon points="${starPts(121, 61, 2.2, 0.9)}" fill="#ffde00"/>
<rect x="194" y="40" width="52" height="30" fill="#ed1c24" stroke="#7f1d1d" stroke-width="1"/>
<rect x="194" y="40" width="52" height="5" fill="#024fa2"/><rect x="194" y="65" width="52" height="5" fill="#024fa2"/>
<circle cx="220" cy="55" r="8" fill="#fff"/><polygon points="${starPts(220, 55, 6.5, 2.6)}" fill="#ed1c24"/>
</svg>`; },
  strikes(w, h) { return svgOpen(w, h) + `
<defs><linearGradient id="strikes-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e425f"/><stop offset="0.55" stop-color="#7d8aa5"/><stop offset="0.8" stop-color="#f2c184"/><stop offset="1" stop-color="#f2c184"/></linearGradient></defs>
<rect width="320" height="150" fill="url(#strikes-sky)"/>
<g fill="#55648a"><rect x="10" y="70" width="26" height="40"/><rect x="42" y="58" width="20" height="52"/><rect x="70" y="76" width="30" height="34"/>
<rect x="180" y="66" width="24" height="44"/><rect x="210" y="74" width="18" height="36"/><rect x="290" y="70" width="22" height="40"/></g>
<ellipse cx="140" cy="58" rx="14" ry="6" fill="#b8c0cf" opacity="0.7"/><ellipse cx="250" cy="66" rx="12" ry="5" fill="#b8c0cf" opacity="0.7"/>
<path d="M30 112 Q150 30 305 20" stroke="#ff8a5c" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M228 44 l14 3 -14 3 z" fill="#ff8a5c"/><circle cx="235" cy="45" r="2" fill="#ff8a5c"/>
<g fill="#1c2739"><rect x="0" y="88" width="34" height="30"/><rect x="40" y="72" width="26" height="46"/><rect x="72" y="92" width="30" height="26"/>
<rect x="108" y="80" width="22" height="38"/><rect x="136" y="96" width="28" height="22"/><rect x="170" y="86" width="26" height="32"/>
<rect x="200" y="94" width="30" height="24"/><rect x="236" y="88" width="24" height="30"/><rect x="266" y="98" width="30" height="20"/><rect x="300" y="90" width="20" height="28"/></g>
<g fill="#f7b267"><rect x="46" y="80" width="4" height="5"/><rect x="52" y="90" width="4" height="5"/><rect x="78" y="98" width="4" height="5"/>
<rect x="112" y="88" width="4" height="5"/><rect x="176" y="94" width="4" height="5"/><rect x="242" y="96" width="4" height="5"/>
<rect x="272" y="104" width="4" height="5"/><rect x="306" y="98" width="4" height="5"/></g>
<g fill="#1c2739"><rect x="246" y="100" width="14" height="18"/><circle cx="253" cy="80" r="3"/><path d="M250 100 L250 86 L256 86 L256 100 Z"/></g>
<line x1="256" y1="86" x2="262" y2="76" stroke="#1c2739" stroke-width="3"/>
<g fill="#d9a441"><circle cx="282" cy="92" r="6"/><rect x="278" y="92" width="8" height="10"/><circle cx="293" cy="96" r="5"/><rect x="290" y="96" width="7" height="8"/></g>
<rect y="118" width="320" height="32" fill="#232f45"/>
<g stroke="#f7b267" stroke-width="2" opacity="0.4"><line x1="20" y1="126" x2="90" y2="126"/><line x1="130" y1="134" x2="200" y2="134"/><line x1="230" y1="126" x2="300" y2="126"/></g>
</svg>`; },
  heat(w, h) { return svgOpen(w, h) + `
<defs><radialGradient id="heat-sun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffd23e"/><stop offset="1" stop-color="#f97316"/></radialGradient></defs>
<rect width="320" height="150" fill="#fdf3d8"/>
<g stroke="#f97316" stroke-width="5" stroke-linecap="round"><line x1="160" y1="8" x2="160" y2="20"/><line x1="160" y1="100" x2="160" y2="112"/>
<line x1="106" y1="60" x2="118" y2="60"/><line x1="202" y1="60" x2="214" y2="60"/></g>
<g stroke="#fbbf24" stroke-width="5" stroke-linecap="round"><line x1="122" y1="22" x2="130" y2="30"/><line x1="198" y1="22" x2="190" y2="30"/>
<line x1="122" y1="98" x2="130" y2="90"/><line x1="198" y1="98" x2="190" y2="90"/></g>
<circle cx="160" cy="60" r="36" fill="url(#heat-sun)"/>
<text x="160" y="65" font-family="Liberation Serif" font-size="17" font-weight="bold" fill="#fff" text-anchor="middle">+2.05°C</text>
<rect x="252" y="18" width="10" height="86" rx="5" fill="#fff" stroke="#0f3050" stroke-width="2"/>
<rect x="255" y="48" width="4" height="54" fill="#ef4444"/><circle cx="257" cy="110" r="13" fill="#fff" stroke="#0f3050" stroke-width="2"/>
<circle cx="257" cy="110" r="9" fill="#ef4444"/>
<g stroke="#0f3050" stroke-width="1.5"><line x1="246" y1="34" x2="251" y2="34"/><line x1="246" y1="50" x2="251" y2="50"/><line x1="246" y1="66" x2="251" y2="66"/><line x1="246" y1="82" x2="251" y2="82"/></g>
<circle cx="160" cy="235" r="110" fill="#2a9d8f"/>
<g fill="#14532d"><ellipse cx="110" cy="132" rx="26" ry="10"/><ellipse cx="185" cy="140" rx="30" ry="10"/><ellipse cx="240" cy="130" rx="18" ry="8"/></g>
<g stroke="#3f3f46" stroke-width="2" fill="none"><path d="M30 128 L30 106 M30 112 L22 100 M30 110 L38 98 M30 106 L26 96"/>
<path d="M58 130 L58 112 M58 118 L51 108 M58 116 L65 106"/><path d="M96 132 L96 118 M96 122 L90 114 M96 121 L102 112"/></g>
<g stroke="#f97316" stroke-width="3" fill="none" opacity="0.65"><path d="M120 118 q6 -10 0 -20 q-6 -10 0 -20"/>
<path d="M205 120 q6 -10 0 -20 q-6 -10 0 -20"/><path d="M88 122 q6 -8 0 -16 q-6 -8 0 -16"/></g>
</svg>`; },
  medal(w, h) { return svgOpen(w, h) + `
<rect width="320" height="150" fill="#cfe4f5"/>
<g opacity="0.55"><g fill="#9ec3e0"><path d="M20 26 l6 -12 l6 12 z"/><path d="M70 16 l6 -12 l6 12 z"/><path d="M120 30 l6 -12 l6 12 z"/>
<path d="M262 22 l6 -12 l6 12 z"/><path d="M300 34 l6 -12 l6 12 z"/><path d="M42 118 l6 -12 l6 12 z"/><path d="M282 122 l6 -12 l6 12 z"/></g>
<g fill="#f6ead0"><rect x="150" y="8" width="10" height="10" transform="rotate(45 155 13)"/><rect x="230" y="96" width="10" height="10" transform="rotate(45 235 101)"/>
<rect x="96" y="104" width="10" height="10" transform="rotate(45 101 109)"/><rect x="200" y="8" width="8" height="8" transform="rotate(45 204 12)"/></g></g>
<path d="M150 0 L160 52 L145 58 L138 0 Z" fill="#1e3a8a"/><path d="M170 0 L160 52 L175 58 L182 0 Z" fill="#16294d"/>
<defs><radialGradient id="medal-gold" cx="0.4" cy="0.35" r="0.75"><stop offset="0" stop-color="#fef08a"/><stop offset="0.6" stop-color="#f59e0b"/><stop offset="1" stop-color="#b45309"/></radialGradient></defs>
<circle cx="160" cy="75" r="30" fill="url(#medal-gold)"/><circle cx="160" cy="75" r="23" fill="none" stroke="#92400e" stroke-width="2"/>
<polygon points="${starPts(160, 75, 15, 6.2)}" fill="#b45309"/>
<g><ellipse cx="126" cy="98" rx="7" ry="3.5" transform="rotate(-40 126 98)" fill="#fef3c7"/><ellipse cx="118" cy="110" rx="7" ry="3.5" transform="rotate(-15 118 110)" fill="#1e3a8a"/>
<ellipse cx="126" cy="120" rx="7" ry="3.5" transform="rotate(10 126 120)" fill="#fef3c7"/><ellipse cx="142" cy="126" rx="7" ry="3.5" transform="rotate(35 142 126)" fill="#1e3a8a"/>
<ellipse cx="194" cy="98" rx="7" ry="3.5" transform="rotate(40 194 98)" fill="#fef3c7"/><ellipse cx="202" cy="110" rx="7" ry="3.5" transform="rotate(15 202 110)" fill="#1e3a8a"/>
<ellipse cx="194" cy="120" rx="7" ry="3.5" transform="rotate(-10 194 120)" fill="#fef3c7"/><ellipse cx="178" cy="126" rx="7" ry="3.5" transform="rotate(-35 178 126)" fill="#1e3a8a"/></g>
<path d="M118 92 Q100 116 140 130 M202 92 Q220 116 180 130" stroke="#1e3a8a" stroke-width="2" fill="none"/>
</svg>`; },
  parliament(w, h) { return svgOpen(w, h) + `
<defs><linearGradient id="parl-stone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c65a33"/><stop offset="1" stop-color="#9c3f22"/></linearGradient></defs>
<rect width="320" height="150" fill="#f7ead0"/><rect y="118" width="320" height="32" fill="#c96f4a"/>
<rect x="52" y="78" width="216" height="40" fill="url(#parl-stone)"/>
<ellipse cx="160" cy="78" rx="108" ry="12" fill="#d97b4a"/>
<path d="M132 78 A28 26 0 0 1 188 78 Z" fill="#c2410c"/><rect x="158" y="44" width="4" height="8" fill="#7c2d12"/><circle cx="160" cy="42" r="3" fill="#7c2d12"/>
<g fill="#f6ead0"><rect x="60" y="82" width="5" height="36"/><rect x="76" y="82" width="5" height="36"/><rect x="92" y="82" width="5" height="36"/>
<rect x="108" y="82" width="5" height="36"/><rect x="124" y="82" width="5" height="36"/><rect x="140" y="82" width="5" height="36"/>
<rect x="172" y="82" width="5" height="36"/><rect x="188" y="82" width="5" height="36"/><rect x="204" y="82" width="5" height="36"/>
<rect x="220" y="82" width="5" height="36"/><rect x="236" y="82" width="5" height="36"/><rect x="252" y="82" width="5" height="36"/></g>
<rect x="152" y="100" width="16" height="18" fill="#5b2313"/>
<text x="160" y="70" font-family="Liberation Serif" font-size="13" font-weight="bold" fill="#fff" text-anchor="middle">363–166</text>
<line x1="232" y1="60" x2="232" y2="118" stroke="#1f2937" stroke-width="2"/>
<rect x="196" y="60" width="36" height="8" fill="#ff9933"/><rect x="196" y="68" width="36" height="7" fill="#fff"/><rect x="196" y="75" width="36" height="8" fill="#138808"/>
<circle cx="214" cy="71" r="3.5" fill="none" stroke="#000080" stroke-width="1"/><circle cx="214" cy="71" r="1" fill="#000080"/>
<g transform="rotate(-8 250 132)"><rect x="238" y="124" width="34" height="20" fill="#fff" stroke="#999"/><line x1="242" y1="130" x2="268" y2="130" stroke="#999" stroke-width="1"/><line x1="242" y1="135" x2="268" y2="135" stroke="#999" stroke-width="1"/><line x1="242" y1="140" x2="258" y2="140" stroke="#999" stroke-width="1"/></g>
<g transform="rotate(6 278 136)"><rect x="266" y="128" width="30" height="18" fill="#fff7ed" stroke="#999"/><line x1="270" y1="134" x2="292" y2="134" stroke="#999" stroke-width="1"/><line x1="270" y1="139" x2="292" y2="139" stroke="#999" stroke-width="1"/></g>
</svg>`; },
  hills(w, h) { return svgOpen(w, h) + `
<defs><linearGradient id="hills-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe8f2"/><stop offset="1" stop-color="#fdf6e0"/></linearGradient></defs>
<rect width="320" height="150" fill="url(#hills-sky)"/><circle cx="252" cy="26" r="13" fill="#fbbf24"/>
<path d="M0 78 L50 46 L95 74 L150 40 L205 72 L260 48 L320 76 L320 150 L0 150 Z" fill="#7fb069"/>
<path d="M0 96 L60 62 L120 92 L180 58 L240 90 L320 66 L320 150 L0 150 Z" fill="#4c9a5f"/>
<path d="M0 112 L70 78 L140 108 L210 76 L280 104 L320 88 L320 150 L0 150 Z" fill="#2e7d4f"/>
<path d="M0 132 L90 104 L170 130 L260 102 L320 124 L320 150 L0 150 Z" fill="#1d5c38"/>
<path d="M118 96 Q140 106 132 118 Q150 126 144 138" stroke="#d9b380" stroke-width="4" fill="none"/>
<g><path d="M104 104 L116 94 L128 104 Z" fill="#8a5a2b"/><rect x="108" y="104" width="16" height="9" fill="#6b4423"/>
<path d="M196 92 L206 84 L216 92 Z" fill="#8a5a2b"/><rect x="199" y="92" width="14" height="8" fill="#6b4423"/>
<path d="M146 120 L154 113 L162 120 Z" fill="#8a5a2b"/><rect x="149" y="120" width="12" height="7" fill="#6b4423"/></g>
<ellipse cx="8" cy="148" rx="42" ry="14" fill="#14532d"/><ellipse cx="312" cy="148" rx="42" ry="14" fill="#14532d"/>
</svg>`; },
  flood(w, h) { return svgOpen(w, h) + `
<rect width="320" height="150" fill="#dfe9ec"/>
<path d="M0 70 L40 34 L80 62 L120 28 L160 58 L200 30 L240 60 L280 36 L320 62 L320 90 L0 90 Z" fill="#8fa1b3"/>
<g fill="#fff"><path d="M32 42 L40 34 L48 42 L44 44 L40 40 L36 44 Z"/><path d="M112 36 L120 28 L128 36 L124 38 L120 34 L116 38 Z"/>
<path d="M192 38 L200 30 L208 38 L204 40 L200 36 L196 40 Z"/><path d="M272 44 L280 36 L288 44 L284 46 L280 42 L276 46 Z"/></g>
<path d="M0 88 L55 52 L110 84 L170 48 L230 82 L285 56 L320 80 L320 110 L0 110 Z" fill="#5b6b7f"/>
<g fill="#fff"><path d="M47 60 L55 52 L63 60 L59 62 L55 58 L51 62 Z"/><path d="M162 56 L170 48 L178 56 L174 58 L170 54 L166 58 Z"/>
<path d="M277 64 L285 56 L293 64 L289 66 L285 62 L281 66 Z"/></g>
<path d="M0 100 Q80 94 160 100 T320 98 L320 112 L0 112 Z" fill="#0284c7"/>
<path d="M0 104 Q80 98 160 104 T320 102" stroke="#bae6fd" stroke-width="2" fill="none"/>
<path d="M0 110 L120 110 L150 150 L0 150 Z" fill="#8a7d5a"/><path d="M200 110 L320 110 L320 150 L230 150 Z" fill="#6b7c4f"/>
<path d="M120 112 Q160 120 150 132 Q140 142 170 150 L230 150 Q200 140 210 130 Q220 120 190 112 Z" fill="#0284c7"/>
<path d="M120 112 Q160 120 150 132 Q140 142 170 150" stroke="#e0f2fe" stroke-width="2" fill="none"/>
<path d="M190 112 Q220 120 210 130 Q200 140 230 150" stroke="#e0f2fe" stroke-width="2" fill="none"/>
<g fill="#fff"><path d="M168 138 L176 132 L184 138 L176 142 Z"/><path d="M196 124 L202 119 L208 124 L202 127 Z"/><path d="M140 126 L146 121 L152 126 L146 129 Z"/></g>
</svg>`; },
  court(w, h) { return svgOpen(w, h) + `
<defs><linearGradient id="court-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b5878"/><stop offset="1" stop-color="#7d9bb8"/></linearGradient></defs>
<rect width="320" height="150" fill="url(#court-sky)"/>
<g fill="#dbe7f0" opacity="0.8"><ellipse cx="60" cy="30" rx="26" ry="8"/><ellipse cx="250" cy="24" rx="30" ry="9"/><ellipse cx="200" cy="55" rx="20" ry="6"/></g>
<rect y="122" width="320" height="28" fill="#f6ead0"/>
<g fill="#e8dcc0"><rect x="48" y="88" width="70" height="34"/><rect x="202" y="88" width="70" height="34"/></g>
<g fill="#1e3a8a"><path d="M48 88 L83 72 L118 88 Z"/><path d="M202 88 L237 72 L272 88 Z"/></g>
<g fill="#f3ead6"><rect x="118" y="86" width="84" height="36"/><path d="M118 86 L160 66 L202 86 Z" fill="#1e3a8a"/><rect x="140" y="52" width="40" height="16"/></g>
<path d="M138 52 A22 20 0 0 1 182 52 Z" fill="#1e3a8a" stroke="#0f2450" stroke-width="1"/>
<rect x="158" y="28" width="4" height="6" fill="#5b4a2a"/><circle cx="160" cy="26" r="2.5" fill="#5b4a2a"/>
<g fill="#fbf6e8"><rect x="56" y="92" width="4" height="30"/><rect x="70" y="92" width="4" height="30"/><rect x="84" y="92" width="4" height="30"/>
<rect x="98" y="92" width="4" height="30"/><rect x="210" y="92" width="4" height="30"/><rect x="224" y="92" width="4" height="30"/>
<rect x="238" y="92" width="4" height="30"/><rect x="252" y="92" width="4" height="30"/>
<rect x="146" y="56" width="3" height="12"/><rect x="156" y="56" width="3" height="12"/><rect x="166" y="56" width="3" height="12"/></g>
<g fill="#334155"><rect x="62" y="96" width="5" height="7"/><rect x="90" y="96" width="5" height="7"/><rect x="216" y="96" width="5" height="7"/><rect x="244" y="96" width="5" height="7"/></g>
<rect x="128" y="118" width="64" height="4" fill="#d9cba6"/>
<g transform="rotate(-6 90 138)"><rect x="66" y="128" width="52" height="16" fill="#d9a441"/><rect x="66" y="128" width="52" height="4" fill="#fff"/><rect x="88" y="128" width="8" height="16" fill="#1e3a8a"/></g>
<g transform="rotate(35 225 136)"><rect x="222" y="132" width="34" height="5" rx="2" fill="#3f2d1e"/><rect x="214" y="126" width="16" height="12" rx="2" fill="#8a5a2b"/></g>
<rect x="232" y="142" width="18" height="5" fill="#8a5a2b"/>
</svg>`; },
  storm(w, h) { return svgOpen(w, h) + `
<defs><linearGradient id="storm-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e293b"/><stop offset="1" stop-color="#475569"/></linearGradient></defs>
<rect width="320" height="150" fill="url(#storm-sky)"/>
<g fill="#0f172a"><ellipse cx="60" cy="12" rx="70" ry="18"/><ellipse cx="180" cy="6" rx="80" ry="16"/><ellipse cx="290" cy="16" rx="60" ry="16"/></g>
<g fill="#334155"><ellipse cx="120" cy="34" rx="50" ry="12"/><ellipse cx="240" cy="40" rx="55" ry="12"/></g>
<g stroke="#7dd3fc" stroke-width="1.5" opacity="0.45"><line x1="20" y1="52" x2="14" y2="86"/><line x1="40" y1="58" x2="34" y2="88"/><line x1="60" y1="52" x2="54" y2="86"/>
<line x1="80" y1="58" x2="74" y2="88"/><line x1="100" y1="52" x2="94" y2="86"/><line x1="130" y1="56" x2="124" y2="88"/><line x1="150" y1="52" x2="144" y2="86"/>
<line x1="180" y1="58" x2="174" y2="88"/><line x1="200" y1="52" x2="194" y2="86"/><line x1="220" y1="58" x2="214" y2="88"/><line x1="250" y1="52" x2="244" y2="86"/>
<line x1="270" y1="58" x2="264" y2="88"/><line x1="300" y1="52" x2="294" y2="86"/><line x1="315" y1="58" x2="309" y2="88"/></g>
<g stroke="#0f172a" stroke-width="3" fill="none"><path d="M44 118 Q42 82 48 54 M48 54 Q34 46 20 52 M48 54 Q36 40 22 40 M48 54 Q52 38 64 34 M48 54 Q62 44 74 48 M48 54 Q48 38 48 32 M48 54 Q60 54 68 60"/>
<path d="M120 118 Q119 92 123 72 M123 72 Q113 66 104 70 M123 72 Q115 60 106 60 M123 72 Q126 58 134 56 M123 72 Q132 66 140 69"/>
<path d="M272 118 Q271 88 276 64 M276 64 Q264 56 254 61 M276 64 Q266 52 256 52 M276 64 Q280 50 290 47 M276 64 Q288 56 298 60"/></g>
<g fill="#1e293b"><rect x="150" y="96" width="44" height="22"/><path d="M146 96 L172 82 L198 96 Z"/><rect x="200" y="100" width="36" height="18"/><path d="M197 100 L218 88 L239 100 Z"/></g>
<g fill="#fbbf24"><rect x="160" y="102" width="6" height="7"/><rect x="176" y="102" width="6" height="7"/><rect x="210" y="105" width="5" height="6"/></g>
<path d="M0 118 Q60 110 120 118 T240 118 T320 116 L320 150 L0 150 Z" fill="#2dd4bf"/>
<g stroke="#99f6e4" stroke-width="2.5" fill="none"><path d="M0 128 Q60 122 120 128 T240 128 T320 126"/><path d="M0 140 Q80 134 160 140 T320 138"/></g>
<rect x="158" y="88" width="4" height="34" fill="#7f1d1d"/><rect x="142" y="72" width="36" height="20" rx="8" fill="#ef4444" stroke="#7f1d1d" stroke-width="1"/>
<rect x="146" y="77" width="28" height="10" fill="#1e293b"/>
</svg>`; },
  budget(w, h) { return svgOpen(w, h) + `
<defs><linearGradient id="budget-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d6a4f"/><stop offset="1" stop-color="#1b4332"/></linearGradient></defs>
<rect width="320" height="150" fill="url(#budget-bg)"/>
<g opacity="0.22"><rect x="0" y="20" width="320" height="7" fill="#b91c1c"/><rect x="0" y="34" width="320" height="7" fill="#b91c1c"/>
<rect x="0" y="48" width="320" height="7" fill="#b91c1c"/><rect x="0" y="62" width="320" height="7" fill="#b91c1c"/><rect x="0" y="76" width="320" height="7" fill="#b91c1c"/>
<rect x="0" y="14" width="110" height="42" fill="#1e3a8a"/></g>
<g fill="#fff" opacity="0.35"><circle cx="14" cy="22" r="2"/><circle cx="30" cy="22" r="2"/><circle cx="46" cy="22" r="2"/><circle cx="62" cy="22" r="2"/><circle cx="78" cy="22" r="2"/><circle cx="94" cy="22" r="2"/>
<circle cx="22" cy="32" r="2"/><circle cx="38" cy="32" r="2"/><circle cx="54" cy="32" r="2"/><circle cx="70" cy="32" r="2"/><circle cx="86" cy="32" r="2"/>
<circle cx="14" cy="42" r="2"/><circle cx="30" cy="42" r="2"/><circle cx="46" cy="42" r="2"/><circle cx="62" cy="42" r="2"/><circle cx="78" cy="42" r="2"/><circle cx="94" cy="42" r="2"/></g>
<g fill="#f3ead6"><rect x="24" y="86" width="104" height="36"/><path d="M62 86 A16 14 0 0 1 94 86 Z"/><rect x="66" y="74" width="24" height="12"/>
<path d="M24 86 L76 70 L128 86 Z"/></g>
<g fill="#e8dcc0"><rect x="34" y="92" width="4" height="30"/><rect x="48" y="92" width="4" height="30"/><rect x="62" y="92" width="4" height="30"/><rect x="90" y="92" width="4" height="30"/><rect x="104" y="92" width="4" height="30"/><rect x="116" y="92" width="4" height="30"/></g>
<text x="180" y="50" font-family="Liberation Serif" font-size="20" font-weight="bold" fill="#fde68a" text-anchor="middle">$1.5T</text>
<g><rect x="140" y="76" width="80" height="20" rx="3" fill="#334155"/><rect x="160" y="62" width="36" height="14" fill="#1f2937"/>
<line x1="196" y1="69" x2="238" y2="63" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>
<rect x="136" y="94" width="88" height="12" rx="6" fill="#0f172a"/>
<circle cx="148" cy="100" r="4" fill="#94a3b8"/><circle cx="168" cy="100" r="4" fill="#94a3b8"/><circle cx="188" cy="100" r="4" fill="#94a3b8"/><circle cx="208" cy="100" r="4" fill="#94a3b8"/></g>
<g transform="rotate(-4 268 110)"><rect x="242" y="72" width="54" height="66" fill="#b91c1c"/></g>
<g transform="rotate(4 272 112)"><rect x="248" y="78" width="52" height="64" fill="#f6ead0" stroke="#999"/>
<rect x="253" y="84" width="42" height="4" fill="#999" opacity="0.5"/><rect x="253" y="92" width="42" height="4" fill="#999" opacity="0.5"/>
<rect x="253" y="100" width="30" height="4" fill="#999" opacity="0.5"/></g>
</svg>`; },
  pact(w, h) { return svgOpen(w, h) + `
<defs><linearGradient id="pact-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7ead0"/><stop offset="1" stop-color="#f3d9a4"/></linearGradient></defs>
<rect width="320" height="150" fill="url(#pact-sky)"/>
<g fill="#d9a441" opacity="0.55"><rect x="8" y="78" width="18" height="40"/><rect x="30" y="66" width="14" height="52"/><rect x="48" y="84" width="20" height="34"/>
<path d="M70 58 L80 48 L80 118 L70 118 Z"/><rect x="86" y="80" width="16" height="38"/></g>
<path d="M0 118 Q90 96 180 114 T320 110 L320 150 L0 150 Z" fill="#e0a458"/>
<path d="M0 132 Q100 116 200 130 T320 128 L320 150 L0 150 Z" fill="#c98a3e"/>
<g stroke="#5b4a2a" stroke-width="2"><line x1="96" y1="20" x2="96" y2="118"/><line x1="240" y1="20" x2="240" y2="118"/></g>
<rect x="98" y="26" width="64" height="36" fill="#006c35"/>
<path d="M108 36 q10 -6 20 0 q10 6 20 0" stroke="#fff" stroke-width="2" fill="none"/>
<rect x="106" y="52" width="44" height="2.5" fill="#fff"/>
<path d="M178 26 L196 26 L190 30 L196 34 L190 38 L196 42 L190 46 L196 50 L190 54 L196 58 L190 62 L178 62 Z" fill="#fff"/>
<rect x="196" y="26" width="44" height="36" fill="#8a1538"/>
<rect x="120" y="104" width="80" height="5" fill="#8a5a2b"/><rect x="126" y="109" width="5" height="12" fill="#8a5a2b"/><rect x="189" y="109" width="5" height="12" fill="#8a5a2b"/>
<rect x="104" y="92" width="14" height="26" fill="#7f1d1d"/><rect x="202" y="92" width="14" height="26" fill="#7f1d1d"/>
<g transform="rotate(-6 160 100)"><rect x="150" y="96" width="20" height="12" fill="#fff" stroke="#999"/></g>
</svg>`; },
  oil(w, h) { return svgOpen(w, h) + `
<defs><linearGradient id="oil-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf0d5"/><stop offset="1" stop-color="#f6c98a"/></linearGradient></defs>
<rect width="320" height="150" fill="url(#oil-sky)"/><circle cx="268" cy="42" r="20" fill="#fbbf24" opacity="0.8"/>
<rect y="104" width="320" height="46" fill="#e07b39"/><path d="M0 118 Q80 110 160 118 T320 116 L320 150 L0 150 Z" fill="#c25e1e"/>
<g stroke="#1f2937" stroke-width="2.5"><line x1="64" y1="118" x2="76" y2="62"/><line x1="94" y1="118" x2="82" y2="62"/>
<line x1="68" y1="100" x2="90" y2="100"/><line x1="71" y1="82" x2="87" y2="82"/><line x1="67" y1="104" x2="89" y2="80"/><line x1="89" y1="104" x2="69" y2="80"/></g>
<rect x="130" y="118" width="110" height="8" fill="#1f2937"/>
<g stroke="#1f2937" stroke-width="4"><line x1="150" y1="118" x2="172" y2="66"/><line x1="196" y1="118" x2="172" y2="66"/></g>
<g transform="rotate(-14 172 66)"><rect x="128" y="60" width="96" height="9" fill="#c2410c"/></g>
<path d="M128 60 q-12 4 -10 16 q2 8 12 6 Z" fill="#c2410c"/>
<rect x="216" y="52" width="14" height="22" fill="#7c2d12"/>
<line x1="124" y1="78" x2="124" y2="112" stroke="#1f2937" stroke-width="2"/><rect x="118" y="110" width="12" height="8" fill="#1f2937"/>
<path d="M282 118 L284 92" stroke="#3f2d1e" stroke-width="4"/><ellipse cx="268" cy="88" rx="22" ry="7" fill="#2f6b4f"/>
<ellipse cx="292" cy="86" rx="20" ry="7" fill="#2f6b4f"/><ellipse cx="280" cy="80" rx="18" ry="6" fill="#2f6b4f"/>
<path d="M18 118 L19 104" stroke="#3f2d1e" stroke-width="3"/><ellipse cx="12" cy="102" rx="12" ry="4" fill="#2f6b4f"/><ellipse cx="26" cy="100" rx="11" ry="4" fill="#2f6b4f"/>
</svg>`; },
  elnino(w, h) { return svgOpen(w, h) + `
<defs><linearGradient id="elnino-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b3b4a"/><stop offset="1" stop-color="#0f766e"/></linearGradient>
<radialGradient id="elnino-globe" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stop-color="#5eead4"/><stop offset="1" stop-color="#0d9488"/></radialGradient></defs>
<rect width="320" height="150" fill="url(#elnino-bg)"/>
<circle cx="268" cy="30" r="16" fill="#fb923c"/>
<g stroke="#fb923c" stroke-width="3" stroke-linecap="round"><line x1="268" y1="6" x2="268" y2="12"/><line x1="268" y1="48" x2="268" y2="54"/>
<line x1="244" y1="30" x2="250" y2="30"/><line x1="286" y1="30" x2="292" y2="30"/>
<line x1="251" y1="13" x2="255" y2="17"/><line x1="285" y1="13" x2="281" y2="17"/></g>
<circle cx="160" cy="76" r="50" fill="url(#elnino-globe)" stroke="#99f6e4" stroke-width="1.5"/>
<g fill="#134e4a"><ellipse cx="140" cy="56" rx="16" ry="10"/><ellipse cx="180" cy="48" rx="12" ry="8"/><ellipse cx="196" cy="80" rx="10" ry="14"/>
<ellipse cx="138" cy="92" rx="12" ry="8"/><ellipse cx="168" cy="100" rx="8" ry="6"/></g>
<g stroke="#fff" stroke-width="1" fill="none" opacity="0.25"><ellipse cx="160" cy="76" rx="20" ry="50"/><ellipse cx="160" cy="76" rx="38" ry="50"/>
<path d="M112 56 Q160 48 208 56"/><path d="M110 96 Q160 104 210 96"/></g>
<g stroke="#fb923c" stroke-width="5" fill="none" stroke-linecap="round"><path d="M60 76 Q160 60 258 76"/><path d="M50 96 Q160 84 268 96"/><path d="M70 56 Q160 44 248 56"/></g>
<g fill="#fb923c"><polygon points="258,76 246,71 246,81"/><polygon points="268,96 256,91 256,101"/><polygon points="248,56 236,51 236,61"/></g>
<g fill="#fef3c7"><ellipse cx="50" cy="30" rx="22" ry="7"/><ellipse cx="270" cy="120" rx="24" ry="8"/><ellipse cx="60" cy="120" rx="18" ry="6"/></g>
<g stroke="#2dd4bf" stroke-width="6" fill="none"><path d="M0 132 Q80 120 160 132 T320 130"/><path d="M0 142 Q80 132 160 142 T320 140"/></g>
<path d="M0 124 Q80 114 160 124 T320 122" stroke="#fef3c7" stroke-width="4" fill="none" opacity="0.8"/>
<g stroke="#5eead4" stroke-width="2" fill="none" opacity="0.6"><path d="M34 58 q8 -6 14 0 q-6 4 -12 0"/><path d="M282 58 q8 -6 14 0 q-6 4 -12 0"/></g>
</svg>`; },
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

