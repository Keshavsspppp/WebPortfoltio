/*
 * Generates the project art into /public/projects + the wordmark into /public.
 *
 * Each project gets its own composition rather than a shared noise template —
 * the art is supposed to say what the project does at card size.
 *
 * Work.tsx paints these with `bg-contain` over a panel filled with the same
 * project accent, so the whole canvas is always visible and the letterbox is
 * invisible. That means no safe zone to dodge — but keep a margin anyway, and
 * do not repeat the project name, which the card already renders as an <h3>.
 */
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'public', 'projects');
fs.mkdirSync(OUT, { recursive: true });

const INK = '#0e0e0c';
const BONE = '#fbf8f1';
/* The site accent. On the two cobalt-backed cards (snapcdn, trackerr) it is the
   same hue as the background and washes out, so those use TANGERINE to pop —
   the old chartreuse was warm enough to carry both jobs, cyan is not. */
const ELECTRIC = '#22d3ee';
const COBALT = '#2e5dd6';
const TANGERINE = '#ff5a1f';
const VERMILLION = '#e2522e';

const W = 960;
const H = 720;
const M = 70; // margin
const IN = W - M * 2; // usable width

/* ---------- primitives ---------- */

const rect = (x, y, w, h, fill, o = 1) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${o === 1 ? '' : ` opacity="${o}"`}/>`;

const panel = (x, y, w, h, fill, stroke, sw = 6) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;

const text = (x, y, size, fill, body, { ls = 3, weight = 700, anchor = 'start' } = {}) =>
  `<text x="${x}" y="${y}" font-family="ui-monospace, monospace" font-size="${size}" font-weight="${weight}" letter-spacing="${ls}" fill="${fill}" text-anchor="${anchor}">${body}</text>`;

/** deterministic pseudo-random so builds are reproducible */
function rng(seed) {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/** sparse 40px cell texture — reads as background grain, never over content */
function grain(seed, fg, cut = 0.9) {
  const rand = rng(seed);
  let out = '';
  for (let y = 0; y < H / 40; y++) {
    for (let x = 0; x < W / 40; x++) {
      if (rand() > cut) out += rect(x * 40, y * 40, 40, 40, fg, 0.13);
    }
  }
  return out;
}

/* ---------- one composition per project ---------- */

// 01 — the URL is the API: request in, two cache layers, cached latency out.
function snapcdn() {
  const layer = (y, label, badge, badgeFill) =>
    panel(M, y, IN, 96, 'none', BONE, 5) +
    text(M + 30, y + 60, 32, BONE, label) +
    rect(M + IN - 150, y + 22, 126, 52, badgeFill) +
    text(M + IN - 87, y + 60, 29, INK, badge, { anchor: 'middle' });

  return [
    grain(13, BONE),
    text(M, 92, 26, BONE, 'THE URL IS THE API', { ls: 4, weight: 400 }),
    panel(M, 122, IN, 96, BONE, INK),
    text(M + 28, 182, 30, INK, '/img/a1f?w=800&amp;webp', { ls: 1 }),
    layer(268, 'EDGE · NGINX', 'HIT', TANGERINE),
    layer(392, 'ORIGIN · EXPRESS', 'MISS', BONE),
    text(M, 590, 44, BONE, '1.6 S', { ls: 6 }),
    rect(M - 4, 574, 150, 8, BONE),
    text(M + 196, 590, 44, BONE, '→', { ls: 0 }),
    text(M + 280, 600, 86, TANGERINE, '3 MS', { ls: 4 }),
  ].join('');
}

// 02 — the whole point of the project is this bar chart.
function polycache() {
  const base = 546;
  const bars = [
    { x: 150, pct: 51.3, label: 'LRU', fill: INK },
    // the winning bar sits on the electric background, so cobalt would blend —
    // tangerine is the only palette colour that reads against cyan here
    { x: 395, pct: 100, label: 'LFU', fill: TANGERINE },
    { x: 640, pct: 51.3, label: 'FIFO', fill: INK },
  ];

  const drawn = bars
    .map(b => {
      const h = Math.round((b.pct / 100) * 320);
      return (
        rect(b.x, base - h, 170, h, b.fill) +
        text(b.x + 85, base - h - 22, 30, INK, `${b.pct}%`, { anchor: 'middle', ls: 1 }) +
        text(b.x + 85, base + 50, 32, INK, b.label, { anchor: 'middle', ls: 4 })
      );
    })
    .join('');

  return [
    grain(17, INK),
    text(M, 92, 26, INK, 'ONE WORKLOAD · THREE POLICIES', { ls: 4, weight: 400 }),
    drawn,
    rect(M, base, IN, 8, INK),
    text(W / 2, 648, 36, INK, '49 PT HIT-RATIO SPREAD', { ls: 3, anchor: 'middle' }),
  ].join('');
}

// 03 — nearest-first sweep: rings out from the drop pin, one store commits.
function darkstore() {
  const cx = W / 2;
  const cy = 400;
  const rings = [100, 185, 270]
    .map(r => panel(cx - r, cy - r, r * 2, r * 2, 'none', INK, 6))
    .join('');

  const store = (dx, dy, ok) => {
    const x = cx + dx;
    const y = cy + dy;
    return (
      rect(x, y, 60, 60, ok ? ELECTRIC : INK) +
      text(x + 30, y + 43, 33, ok ? INK : BONE, ok ? '✓' : '✕', { anchor: 'middle', ls: 0 })
    );
  };

  return [
    grain(7, INK),
    text(M, 92, 26, INK, 'NEAREST FIRST · ALL LINES OR NONE', { ls: 4, weight: 400 }),
    rings,
    store(150, -215, false),
    store(-235, 165, false),
    store(215, 140, false),
    store(-150, -80, true),
    rect(cx - 22, cy - 22, 44, 44, BONE),
    rect(cx - 8, cy - 8, 16, 16, INK),
  ].join('');
}

// 04 — notes in, vector index, retention decaying over time.
function prepwise() {
  const rand = rng(31);
  let grid = '';
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 5; c++) {
      grid += rect(440 + c * 58, 170 + r * 58, 46, 46, rand() > 0.45 ? INK : BONE);
    }
  }

  // Ebbinghaus-ish decay, drawn as steps so it stays pixel-flavoured
  let curve = '';
  const baseY = 650;
  const amp = 150;
  for (let i = 0; i < 14; i++) {
    const x = M + i * 58;
    const y = baseY - Math.round(amp * Math.exp(-i / 4.2));
    curve += rect(x, y, 58, 10, INK);
    if (i < 13) {
      const yn = baseY - Math.round(amp * Math.exp(-(i + 1) / 4.2));
      curve += rect(x + 50, Math.min(y, yn), 10, Math.abs(yn - y) + 10, INK);
    }
  }

  return [
    grain(3, INK),
    text(M, 92, 26, INK, 'NOTES → INDEX → RECALL', { ls: 4, weight: 400 }),
    panel(M, 150, 210, 268, BONE, INK),
    [0, 1, 2, 3, 4].map(i => rect(M + 30, 194 + i * 44, i === 4 ? 88 : 150, 14, INK)).join(''),
    text(M + 236, 292, 46, INK, '→', { ls: 0 }),
    grid,
    text(M, 468, 26, INK, 'RETENTION', { ls: 4, weight: 400 }),
    curve,
  ].join('');
}

// 05 — the pipeline board, plus the cron that mails the reminder.
function trackerr() {
  const cols = [
    { label: 'APPLIED', n: 4 },
    { label: 'SCREEN', n: 3 },
    { label: 'ONSITE', n: 2 },
    { label: 'OFFER', n: 1 },
  ];
  const colW = 176;
  const gap = (IN - colW * 4) / 3;

  const board = cols
    .map((c, i) => {
      const x = M + i * (colW + gap);
      let cards = '';
      for (let k = 0; k < c.n; k++) {
        cards += rect(x, 210 + k * 74, colW, 60, c.label === 'OFFER' ? TANGERINE : BONE);
      }
      return (
        text(x, 180, 25, BONE, c.label, { ls: 3, weight: 400 }) +
        rect(x, 194, colW, 6, BONE) +
        cards
      );
    })
    .join('');

  return [
    grain(11, BONE),
    text(M, 92, 26, BONE, 'APPLICATION PIPELINE', { ls: 4, weight: 400 }),
    board,
    panel(M, 560, 430, 92, 'none', BONE, 5),
    text(M + 30, 618, 30, BONE, '✉ DAILY CRON', { ls: 3 }),
    text(W - M, 620, 64, TANGERINE, '50 ✓', { ls: 2, anchor: 'end' }),
  ].join('');
}

// 06 — the canvas split before/after, with the filter rack under it.
function imageEditor() {
  const fy = 148;
  const fh = 250;
  const half = IN / 2;

  // right half ramps darker in steps — reads as a filter applied to that side
  const bands = 6;
  let filtered = '';
  for (let i = 0; i < bands; i++) {
    filtered += rect(M + half + (i * half) / bands, fy, half / bands + 1, fh, INK, 0.1 + i * 0.13);
  }

  const slider = (y, label, pct) => {
    const tx = M + 270;
    const tw = IN - 270;
    return (
      text(M, y + 24, 27, INK, label, { ls: 3, weight: 400 }) +
      rect(tx, y + 12, tw, 8, INK, 0.32) +
      rect(tx + Math.round((pct / 100) * (tw - 34)), y, 34, 32, INK)
    );
  };

  return [
    grain(23, INK),
    text(M, 92, 26, INK, 'EVERY PIXEL STAYS IN THE BROWSER', { ls: 4, weight: 400 }),
    rect(M, fy, IN, fh, BONE),
    filtered,
    panel(M, fy, IN, fh, 'none', INK, 6),
    rect(M + half - 3, fy, 6, fh, INK),
    slider(452, 'BRIGHTNESS', 72),
    slider(516, 'CONTRAST', 45),
    slider(580, 'GRAYSCALE', 88),
    text(M, 672, 32, INK, '0 DEPENDENCIES', { ls: 4 }),
  ].join('');
}

const defs = [
  { id: 'snapcdn', bg: COBALT, body: snapcdn },
  { id: 'polycache', bg: ELECTRIC, body: polycache },
  { id: 'darkstore', bg: VERMILLION, body: darkstore },
  { id: 'prepwise', bg: TANGERINE, body: prepwise },
  { id: 'trackerr', bg: COBALT, body: trackerr },
  { id: 'image-editor', bg: ELECTRIC, body: imageEditor },
];

for (const d of defs) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" shape-rendering="crispEdges">
${rect(0, 0, W, H, d.bg)}
${d.body()}
</svg>`;
  fs.writeFileSync(path.join(OUT, d.id + '.svg'), svg);
  console.log('art', d.id);
}

/* wordmark for StaggeredMenu's logo slot — one per theme */
const wordmark = ({ badge, badgeText, name, url, stroke }) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 132 32" width="132" height="32">
<rect x="1" y="1" width="30" height="30" fill="${badge}" stroke="${stroke}" stroke-width="2"/>
<text x="16" y="23" text-anchor="middle" font-family="ui-monospace, monospace" font-size="17" font-weight="700" fill="${badgeText}">KP</text>
<text x="42" y="14" font-family="ui-monospace, monospace" font-size="11" font-weight="700" letter-spacing="2.5" fill="${name}">KESHAV</text>
<text x="42" y="27" font-family="ui-monospace, monospace" font-size="8" letter-spacing="2.2" fill="${url}">PRASAD</text>
</svg>`;

// dark theme: electric badge, bone wordmark
fs.writeFileSync(
  path.join(__dirname, '..', 'public', 'logo.svg'),
  wordmark({ badge: ELECTRIC, badgeText: INK, name: BONE, url: '#98948a', stroke: INK })
);

// light theme: cobalt badge + cobalt wordmark (cyan is unreadable on paper)
fs.writeFileSync(
  path.join(__dirname, '..', 'public', 'logo-light.svg'),
  wordmark({ badge: COBALT, badgeText: BONE, name: COBALT, url: '#4a4842', stroke: INK })
);

console.log('logo written');
