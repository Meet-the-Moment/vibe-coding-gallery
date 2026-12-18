// The "backglass" on each game's card, in the spirit of the front of a pinball machine.
//
// A game's painting lives at site/assets/tiles/<its folder name>.jpg (16:9, about 720px wide,
// with the game's title lettered in the painting). Maintainers add one when a game is merged.
// A game with no painting yet gets a generated tile: its own colours and bumpers, worked out
// from its folder name, so it is the same on every build and different from its neighbours.
//
// COLOURS below frame each card: a = main colour, edge = dark outline, lamp = the chase lights.
// Nothing here comes from a maker's own files.

const COLOURS = {
  'roll-it-home': { a: '#ff5fa8', edge: '#5a1638', lamp: '#ffe066' },
  'deep-data-dive': { a: '#00c2ff', edge: '#03184a', lamp: '#7df9ff' },
  'github-land': { a: '#ff4fd8', edge: '#190a40', lamp: '#fff06a' },
  'history-fib-finder': { a: '#f2c14e', edge: '#3b0c14', lamp: '#ffe9a8' },
  'ethics-trivia': { a: '#f4c430', edge: '#081430', lamp: '#ffe680' },
  'which-sweater-fits-which-kitten': { a: '#1ab1d2', edge: '#0d3a57', lamp: '#fff3b0' },
  'wake-the-grumbleroo': { a: '#f28c28', edge: '#0b3a44', lamp: '#ffe680' },
  'bardic-beats': { a: '#c04cff', edge: '#1a0b33', lamp: '#ffd36a' },
  'imagine-if': { a: '#ff7ac6', edge: '#2a1450', lamp: '#fff3b0' },
  'moms-house-of-chaos': { a: '#ff6f61', edge: '#0c4a4f', lamp: '#ffd23f' },
  'random-pictionary': { a: '#f2784b', edge: '#3b2f2a', lamp: '#f4b740' },
  'starfleet-sorter': { a: '#e0a83a', edge: '#14213d', lamp: '#ffd166' },
  'help-desk-legends': { a: '#f07a3a', edge: '#2f4858', lamp: '#8ee07a' },
  'real-fix-or-fake-fix': { a: '#e8685c', edge: '#3b2418', lamp: '#7ed08f' },
  'true-north-trivia': { a: '#3fbf8f', edge: '#0f2a3d', lamp: '#ffd166' },
};

const star = (x, y, r, fill) => {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * 0.45 : r, t = (i / 10) * Math.PI * 2 - Math.PI / 2;
    d += `${i ? 'L' : 'M'}${(x + Math.cos(t) * rr).toFixed(1)},${(y + Math.sin(t) * rr).toFixed(1)} `;
  }
  return `<path d="${d}Z" fill="${fill}"/>`;
};

const rays = (cx, cy, n, a, b) => {
  let out = '';
  for (let i = 0; i < n; i++) {
    const t1 = (i / n) * Math.PI * 2, t2 = ((i + 0.5) / n) * Math.PI * 2;
    const p = (t) => `${(cx + Math.cos(t) * 420).toFixed(1)},${(cy + Math.sin(t) * 420).toFixed(1)}`;
    out += `<path d="M${cx},${cy} L${p(t1)} L${p(t2)} Z" fill="${i % 2 ? a : b}"/>`;
  }
  return out;
};

function seeded(slug) {
  let h = 2166136261;
  for (const c of slug) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return () => { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; return h / 4294967296; };
}

// Frame colours for a card.
export function colours(slug) {
  if (COLOURS[slug]) return COLOURS[slug];
  const hue = Math.floor(seeded(slug)() * 360);
  return { a: `hsl(${hue} 90% 62%)`, edge: '#0b0b1a', lamp: '#fff06a' };
}

// The stand-in tile for a game with no painting yet (320 x 180, title goes over the lower third).
export function generatedTile(slug) {
  const next = seeded(slug);
  const hue = Math.floor(next() * 360), hue2 = (hue + 150 + Math.floor(next() * 60)) % 360;
  const b = `hsl(${hue2} 60% 22%)`;
  let bumpers = '';
  for (let i = 0; i < 5; i++) {
    const x = 40 + i * 60 + Math.floor(next() * 20), y = 30 + Math.floor(next() * 60), r = 14 + Math.floor(next() * 10);
    bumpers += `<circle cx="${x}" cy="${y}" r="${r}" fill="hsl(${(hue + i * 47) % 360} 90% 62%)" stroke="#0b0b1a" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r * 0.5}" fill="#fff" opacity=".85"/>${star(x, y, r * 0.38, `hsl(${hue2} 80% 45%)`)}`;
  }
  return `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="320" height="180" fill="${b}"/>${rays(160, 190, 24, `hsl(${hue2} 60% 27%)`, b)}${bumpers}</svg>`;
}
