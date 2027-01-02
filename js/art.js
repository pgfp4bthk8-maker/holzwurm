// Selbst gezeichnete Grafiken als SVG-Text: Hugo, Werkzeuge, Bilder zu den Bauschritten.
// Einheitlicher Stil: dicke braune Umrisse, flache warme Farben.
// Werkzeuge: Zeichenfläche 100 × 100. Szenen: 200 × 140. Hugo: 120 × 120.

const C = {
  line: '#5b3a1e',
  wood: '#efcb94',
  woodD: '#d3a062',
  woodDD: '#a8743c',
  hard: '#c98f55',
  ply: '#ead7a8',
  metal: '#c9d0d6',
  metalD: '#8b959d',
  red: '#d2553f',
  yellow: '#f1c232',
  green: '#6aa84f',
  greenD: '#4b7d3a',
  blue: '#4a86c5',
  dark: '#3a2414',
  water: '#9fd3ea',
  sky: '#e3f2f8',
  bamboo: '#d8c477',
  bambooD: '#b49f4f',
  paper: '#e0b263',
  skin: '#f4c08e',
  bark: '#8a5a33',
  brass: '#d9b44a',
  pink: '#e56b9a',
  grass: '#9ccc7a',
};

const S = `stroke="${C.line}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;
const S1 = `stroke="${C.line}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"`;

function svg(vb, label, inner) {
  return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${inner}</svg>`;
}

// ---------- Bausteine ----------

function grain(x, y, w, h) {
  let out = '';
  const n = Math.max(1, Math.round(h / 13));
  for (let i = 1; i <= n; i++) {
    const yy = y + (h * i) / (n + 1);
    const a = x + w * 0.1;
    const b = x + w * 0.9;
    const m = (a + b) / 2;
    out += `<path d="M${a} ${yy} Q${(a + m) / 2} ${yy - 3} ${m} ${yy} T${b} ${yy}" fill="none" stroke="${C.woodD}" stroke-width="1.6" stroke-linecap="round"/>`;
  }
  return out;
}

function grainV(x, y, w, h) {
  let out = '';
  const n = Math.max(1, Math.round(w / 15));
  for (let i = 1; i <= n; i++) {
    const xx = x + (w * i) / (n + 1);
    const a = y + h * 0.08;
    const b = y + h * 0.92;
    const m = (a + b) / 2;
    out += `<path d="M${xx} ${a} Q${xx - 3} ${(a + m) / 2} ${xx} ${m} T${xx} ${b}" fill="none" stroke="${C.woodD}" stroke-width="1.6" stroke-linecap="round"/>`;
  }
  return out;
}

function board(x, y, w, h, fill = C.wood, vertical = false) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${fill}" ${S}/>` +
    (vertical ? grainV(x, y, w, h) : grain(x, y, w, h));
}

function dashed(x1, y1, x2, y2, color = C.line) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2.2" stroke-dasharray="6 5" stroke-linecap="round"/>`;
}

function cross(x, y, r = 6, color = C.red) {
  return `<path d="M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}" stroke="${color}" stroke-width="3" stroke-linecap="round"/>`;
}

function label(x, y, text, size = 13) {
  return `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" fill="${C.line}" text-anchor="middle" font-family="ui-rounded, 'Arial Rounded MT Bold', system-ui, sans-serif">${text}</text>`;
}

// Maßpfeil mit Spitzen an beiden Enden
function measure(x1, y1, x2, y2, text, tx, ty) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const head = (x, y, a) => {
    const l = 7;
    const p1 = [x - l * Math.cos(a - 0.5), y - l * Math.sin(a - 0.5)];
    const p2 = [x - l * Math.cos(a + 0.5), y - l * Math.sin(a + 0.5)];
    return `<path d="M${p1[0]} ${p1[1]} L${x} ${y} L${p2[0]} ${p2[1]}" fill="none" stroke="${C.greenD}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  };
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.greenD}" stroke-width="2.4" stroke-linecap="round"/>` +
    head(x2, y2, ang) + head(x1, y1, ang + Math.PI) + (text ? label(tx, ty, text) : '');
}

// Bewegungspfeil hin und her
function motion(x1, x2, y) {
  return measure(x1, y, x2, y, '', 0, 0);
}

function pencil(x, y, ang) {
  return `<g transform="translate(${x} ${y}) rotate(${ang})">
    <rect x="14" y="-5" width="44" height="10" fill="${C.green}" ${S}/>
    <rect x="58" y="-5" width="7" height="10" rx="2" fill="#f2a3a3" ${S}/>
    <polygon points="0,0 14,-5 14,5" fill="${C.wood}" ${S}/>
    <polygon points="0,0 4.5,-1.6 4.5,1.6" fill="${C.line}"/>
  </g>`;
}

function goggles(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="24" cy="18" r="22" fill="#fff" ${S}/>
    <path d="M4 18 L44 18" stroke="${C.line}" stroke-width="3" stroke-linecap="round"/>
    <rect x="7" y="10" width="15" height="15" rx="6" fill="#bfe3f2" ${S}/>
    <rect x="26" y="10" width="15" height="15" rx="6" fill="#bfe3f2" ${S}/>
  </g>`;
}

function flower(x, y, color) {
  let petals = '';
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * Math.PI) / 5;
    petals += `<circle cx="${x + 5 * Math.cos(a)}" cy="${y + 5 * Math.sin(a)}" r="4.2" fill="${color}" ${S1}/>`;
  }
  return `<path d="M${x} ${y + 4} Q${x - 3} ${y + 14} ${x} ${y + 26}" fill="none" stroke="${C.greenD}" stroke-width="2.4" stroke-linecap="round"/>
    <ellipse cx="${x + 5}" cy="${y + 17}" rx="5" ry="2.6" fill="${C.green}" transform="rotate(-30 ${x + 5} ${y + 17})" ${S1}/>
    ${petals}<circle cx="${x}" cy="${y}" r="3.2" fill="${C.yellow}" ${S1}/>`;
}

function bee(x, y) {
  return `<g transform="translate(${x} ${y})">
    <ellipse cx="-3" cy="-9" rx="7" ry="5" fill="#fff" opacity="0.9" transform="rotate(-25 -3 -9)" ${S1}/>
    <ellipse cx="5" cy="-9" rx="7" ry="5" fill="#fff" opacity="0.9" transform="rotate(25 5 -9)" ${S1}/>
    <ellipse cx="0" cy="0" rx="11" ry="7.5" fill="${C.yellow}" ${S}/>
    <path d="M-3 -7 L-3 7 M3 -7 L3 7" stroke="${C.line}" stroke-width="2.6"/>
    <circle cx="8" cy="-1" r="1.6" fill="${C.line}"/>
  </g>`;
}

// Multiplex-Platte: hell, flach liegend mit Maserung, schmal von der Seite mit Schichten
function ply(x, y, w, h) {
  const r = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${C.ply}" ${S}/>`;
  if (h <= 20) {
    return r + `<path d="M${x + 3} ${y + h / 3} L${x + w - 3} ${y + h / 3} M${x + 3} ${y + (2 * h) / 3} L${x + w - 3} ${y + (2 * h) / 3}" stroke="#cdb37a" stroke-width="1"/>`;
  }
  return r + `<path d="M${x + w * 0.15} ${y + h * 0.35} Q${x + w * 0.5} ${y + h * 0.28} ${x + w * 0.85} ${y + h * 0.38} M${x + w * 0.2} ${y + h * 0.7} Q${x + w * 0.55} ${y + h * 0.62} ${x + w * 0.8} ${y + h * 0.72}" fill="none" stroke="#d8c08a" stroke-width="1.6"/>`;
}

function earmuffs(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M8 30 Q8 2 30 2 Q52 2 52 30" fill="none" stroke="${C.line}" stroke-width="7" stroke-linecap="round"/>
    <path d="M8 30 Q8 2 30 2 Q52 2 52 30" fill="none" stroke="${C.red}" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="0" y="24" width="16" height="24" rx="7" fill="${C.red}" ${S}/>
    <rect x="44" y="24" width="16" height="24" rx="7" fill="${C.red}" ${S}/>
  </g>`;
}

// Rundes Sägeblatt mit Zähnen
function blade(cx, cy, r, n = 24) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a1 = (i / n) * 2 * Math.PI;
    const a2 = ((i + 0.5) / n) * 2 * Math.PI;
    d += `${i ? 'L' : 'M'}${(cx + r * Math.cos(a1)).toFixed(1)} ${(cy + r * Math.sin(a1)).toFixed(1)} L${(cx + (r + 3.5) * Math.cos(a2)).toFixed(1)} ${(cy + (r + 3.5) * Math.sin(a2)).toFixed(1)} `;
  }
  return `<path d="${d}Z" fill="${C.metal}" ${S1}/><circle cx="${cx}" cy="${cy}" r="${r * 0.55}" fill="none" stroke="${C.metalD}" stroke-width="1.5"/>`;
}

function pompom(x, y, r = 6) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.pink}" stroke="${C.line}" stroke-width="1.6" stroke-dasharray="2 1.5"/>`;
}

// Pappbecher-Pyramide (3-2-1), Unterkante bei base, Mitte bei xc
function cups(xc, base) {
  let out = '';
  const cup = (x, y) => `<polygon points="${x + 2},${y} ${x + 12},${y} ${x + 14},${y + 16} ${x},${y + 16}" fill="#fff" ${S1}/><line x1="${x + 1.2}" y1="${y + 11}" x2="${x + 12.8}" y2="${y + 11}" stroke="${C.red}" stroke-width="2.5"/>`;
  for (let row = 0; row < 3; row++) {
    const n = 3 - row;
    for (let i = 0; i < n; i++) out += cup(xc - (n * 15) / 2 + i * 15, base - 16 * (row + 1));
  }
  return out;
}

function sun(x, y, r = 14) {
  let rays = '';
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    rays += `<line x1="${x + (r + 4) * Math.cos(a)}" y1="${y + (r + 4) * Math.sin(a)}" x2="${x + (r + 10) * Math.cos(a)}" y2="${y + (r + 10) * Math.sin(a)}" stroke="${C.yellow}" stroke-width="3" stroke-linecap="round"/>`;
  }
  return rays + `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.yellow}" ${S}/>`;
}

// ---------- Werkzeuge (100 × 100) ----------

const TOOL = {
  zollstock() {
    let ticks = '';
    for (let i = 1; i < 17; i++) {
      const x = 6 + i * 5.2;
      ticks += `<line x1="${x}" y1="30" x2="${x}" y2="${i % 2 ? 35 : 39}" stroke="${C.line}" stroke-width="1.4"/>`;
    }
    return `<rect x="6" y="30" width="88" height="16" rx="2" fill="${C.yellow}" ${S}/>${ticks}
      <circle cx="28" cy="40" r="2.4" fill="${C.metalD}"/><circle cx="50" cy="40" r="2.4" fill="${C.metalD}"/><circle cx="72" cy="40" r="2.4" fill="${C.metalD}"/>
      ${pencil(82, 78, 200)}`;
  },
  winkel() {
    let ticks = '';
    for (let x = 40; x <= 84; x += 6) ticks += `<line x1="${x}" y1="62" x2="${x}" y2="${x % 12 ? 66 : 69}" stroke="${C.line}" stroke-width="1.4"/>`;
    return `<rect x="32" y="62" width="56" height="13" fill="${C.metal}" ${S}/>${ticks}
      <rect x="16" y="14" width="17" height="70" rx="3" fill="${C.woodD}" ${S}/>
      <circle cx="24.5" cy="30" r="2.2" fill="${C.metalD}"/><circle cx="24.5" cy="52" r="2.2" fill="${C.metalD}"/>`;
  },
  zwinge() {
    return `<rect x="20" y="10" width="8" height="80" fill="${C.metal}" ${S}/>
      <rect x="20" y="10" width="56" height="11" rx="2" fill="${C.metalD}" ${S}/>
      <rect x="60" y="21" width="15" height="6" fill="${C.metalD}" ${S}/>
      <rect x="20" y="60" width="50" height="11" rx="2" fill="${C.metalD}" ${S}/>
      <rect x="58" y="40" width="5" height="20" fill="${C.metal}" ${S}/>
      <rect x="53" y="36" width="15" height="6" fill="${C.metalD}" ${S}/>
      <rect x="52" y="71" width="17" height="22" rx="6" fill="${C.red}" ${S}/>`;
  },
  saege() {
    let t = '';
    for (let x = 72; x > 8; x -= 4) t += ` L${x - 2} 68 L${x - 4} 64`;
    return `<path d="M8 46 L72 46 L72 64${t} Z" fill="${C.metal}" ${S}/>
      <rect x="6" y="40" width="68" height="8" rx="2" fill="${C.metalD}" ${S}/>
      <rect x="70" y="34" width="25" height="38" rx="11" fill="${C.red}" ${S}/>
      <rect x="77" y="44" width="11" height="17" rx="5.5" fill="#fbf6ec" ${S}/>`;
  },
  schleifpapier() {
    let dots = '';
    const pts = [[22, 28], [34, 24], [46, 34], [30, 40], [58, 28], [52, 44], [20, 46], [40, 50]];
    for (const [x, y] of pts) dots += `<circle cx="${x}" cy="${y}" r="1.4" fill="#a87a36"/>`;
    return `<g transform="rotate(-12 50 50)"><rect x="12" y="18" width="56" height="42" fill="${C.paper}" ${S}/>${dots}</g>
      <rect x="22" y="70" width="68" height="9" fill="${C.paper}" ${S}/>
      <rect x="24" y="48" width="64" height="24" rx="6" fill="${C.woodD}" ${S}/>`;
  },
  handbohrer() {
    return `<rect x="40" y="4" width="20" height="16" rx="8" fill="${C.woodD}" ${S}/>
      <rect x="47" y="20" width="6" height="48" fill="${C.metalD}" ${S}/>
      <rect x="22" y="38" width="22" height="10" rx="5" fill="${C.woodD}" ${S}/>
      <circle cx="66" cy="44" r="16" fill="${C.metal}" ${S}/>
      <circle cx="66" cy="44" r="10" fill="none" stroke="${C.metalD}" stroke-width="2"/>
      <line x1="66" y1="44" x2="82" y2="60" stroke="${C.line}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="84" cy="62" r="5.5" fill="${C.red}" ${S}/>
      <rect x="44" y="66" width="12" height="10" rx="2" fill="${C.dark}" ${S}/>
      <line x1="50" y1="76" x2="50" y2="96" stroke="${C.metalD}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M47.5 80 L52.5 83 M47.5 86 L52.5 89" stroke="${C.line}" stroke-width="1.2"/>`;
  },
  akkubohrer() {
    return `<path d="M34 46 L54 46 L58 80 L38 80 Z" fill="${C.blue}" ${S}/>
      <rect x="26" y="78" width="38" height="14" rx="3" fill="#4a4a4a" ${S}/>
      <rect x="12" y="22" width="60" height="27" rx="11" fill="${C.blue}" ${S}/>
      <path d="M24 30 L24 41 M30 30 L30 41" stroke="${C.line}" stroke-width="1.8" stroke-linecap="round"/>
      <rect x="53" y="50" width="6" height="11" rx="2" fill="${C.red}" ${S}/>
      <rect x="72" y="28" width="13" height="15" rx="3" fill="#555" ${S}/>
      <line x1="85" y1="35.5" x2="98" y2="35.5" stroke="${C.metalD}" stroke-width="3.5" stroke-linecap="round"/>`;
  },
  hammer() {
    return `<rect x="44" y="30" width="12" height="62" rx="5" fill="${C.woodD}" ${S}/>
      <path d="M74 14 Q92 16 95 34 Q86 26 74 30 Z" fill="${C.metalD}" ${S}/>
      <rect x="14" y="13" width="62" height="19" rx="3" fill="${C.metalD}" ${S}/>
      <rect x="8" y="15" width="8" height="15" rx="2" fill="${C.metal}" ${S}/>
      <line x1="22" y1="62" x2="22" y2="88" stroke="${C.metalD}" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="16" y1="61" x2="28" y2="61" stroke="${C.line}" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="78" y1="66" x2="78" y2="90" stroke="${C.metalD}" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="72" y1="65" x2="84" y2="65" stroke="${C.line}" stroke-width="3.2" stroke-linecap="round"/>`;
  },
  leim() {
    return `<polygon points="45,30 55,30 52,10 48,10" fill="#f08a3c" ${S}/>
      <path d="M34 40 Q50 22 66 40 Z" fill="#fff" ${S}/>
      <rect x="30" y="38" width="40" height="54" rx="10" fill="#fff" ${S}/>
      <rect x="30" y="54" width="40" height="20" fill="#f08a3c" ${S}/>
      <path d="M50 58 Q55 64 50 69 Q45 64 50 58 Z" fill="#fff"/>
      <path d="M62 10 Q66 16 62 20 Q58 16 62 10 Z" fill="#fff" ${S1}/>`;
  },
  // ---- Profi-Werkstatt ----
  kappsaege() {
    return `<rect x="6" y="80" width="88" height="12" rx="3" fill="${C.metalD}" ${S}/>
      <rect x="74" y="26" width="12" height="55" rx="2" fill="${C.metalD}" ${S}/>
      <path d="M80 32 L56 40" stroke="${C.line}" stroke-width="8" stroke-linecap="round"/>
      <path d="M80 32 L56 40" stroke="${C.metalD}" stroke-width="4.5" stroke-linecap="round"/>
      ${blade(44, 50, 21)}
      <rect x="12" y="72" width="64" height="9" rx="2" fill="${C.metal}" ${S}/>
      <path d="M18 50 A26 26 0 0 1 70 50 Z" fill="${C.red}" ${S}/>
      <circle cx="44" cy="50" r="4" fill="${C.metalD}" ${S1}/>
      <rect x="44" y="18" width="26" height="17" rx="5" fill="${C.blue}" ${S}/>
      <path d="M46 27 L28 20" stroke="${C.line}" stroke-width="7" stroke-linecap="round"/>
      <rect x="8" y="12" width="26" height="11" rx="5.5" fill="${C.dark}" ${S}/>`;
  },
  bohrmaschine() {
    return `<path d="M34 46 L54 46 L58 82 L38 82 Z" fill="${C.green}" ${S}/>
      <path d="M48 82 Q48 96 30 95 Q14 94 8 86" fill="none" stroke="${C.dark}" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="10" y="22" width="62" height="27" rx="11" fill="${C.green}" ${S}/>
      <path d="M22 30 L22 41 M28 30 L28 41" stroke="${C.line}" stroke-width="1.8" stroke-linecap="round"/>
      <rect x="53" y="50" width="6" height="11" rx="2" fill="${C.red}" ${S}/>
      <rect x="62" y="48" width="9" height="22" rx="4" fill="${C.dark}" ${S}/>
      <rect x="72" y="26" width="14" height="19" rx="3" fill="#555" ${S}/>
      <line x1="86" y1="35.5" x2="99" y2="35.5" stroke="${C.metalD}" stroke-width="3.5" stroke-linecap="round"/>`;
  },
  stichsaege() {
    let t = '';
    for (let y = 76; y < 94; y += 4) t += `<path d="M20 ${y} L16.5 ${y + 2} L20 ${y + 4}" fill="none" stroke="${C.line}" stroke-width="1.2"/>`;
    return `<rect x="20" y="72" width="6" height="24" fill="${C.metal}" ${S1}/>${t}
      <rect x="10" y="66" width="78" height="8" rx="2" fill="${C.metal}" ${S}/>
      <path d="M14 66 L14 46 Q14 36 26 36 L80 36 Q88 36 88 46 L88 66 Z" fill="${C.blue}" ${S}/>
      <path d="M34 36 L34 18 Q34 8 46 8 L72 8 Q84 8 84 20 L84 36 L74 36 L74 22 Q74 18 70 18 L48 18 Q44 18 44 22 L44 36 Z" fill="${C.blue}" ${S}/>
      <rect x="54" y="18" width="10" height="7" rx="2" fill="${C.red}" ${S1}/>
      <path d="M22 46 L22 58 M28 46 L28 58" stroke="${C.line}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M88 52 Q98 54 97 70" fill="none" stroke="${C.dark}" stroke-width="3.5" stroke-linecap="round"/>`;
  },
  schwingschleifer() {
    return `<rect x="10" y="72" width="80" height="8" rx="2" fill="${C.paper}" ${S}/>
      <rect x="10" y="62" width="80" height="12" rx="3" fill="#4a4a4a" ${S}/>
      <path d="M20 62 L26 38 Q50 28 74 38 L80 62 Z" fill="${C.yellow}" ${S}/>
      <ellipse cx="50" cy="31" rx="20" ry="9" fill="#4a4a4a" ${S}/>
      <rect x="80" y="44" width="16" height="12" rx="3" fill="#4a4a4a" ${S}/>
      <path d="M2 70 L6 66 M2 78 L6 82 M98 70 L94 66" stroke="${C.greenD}" stroke-width="2.4" stroke-linecap="round"/>`;
  },
  kantenfraese() {
    return `<rect x="34" y="10" width="32" height="52" rx="8" fill="${C.red}" ${S}/>
      <path d="M42 18 L42 34 M50 18 L50 34 M58 18 L58 34" stroke="${C.line}" stroke-width="1.8" stroke-linecap="round"/>
      <rect x="10" y="40" width="26" height="14" rx="7" fill="${C.dark}" ${S}/>
      <rect x="64" y="40" width="26" height="14" rx="7" fill="${C.dark}" ${S}/>
      <rect x="16" y="60" width="68" height="10" rx="3" fill="${C.metalD}" ${S}/>
      <rect x="22" y="70" width="56" height="6" fill="#d7eef7" ${S1}/>
      <rect x="46" y="76" width="8" height="8" fill="${C.metalD}" ${S1}/>
      <path d="M43 84 L57 84 Q58 94 50 96 Q42 94 43 84 Z" fill="${C.metal}" ${S1}/>`;
  },
  gewindebuchse() {
    let th = '';
    for (let y = 42; y <= 84; y += 7) th += `<path d="M31 ${y} L59 ${y - 5}" stroke="${C.line}" stroke-width="1.6" stroke-linecap="round"/>`;
    return `<rect x="30" y="32" width="30" height="56" rx="3" fill="${C.brass}" ${S}/>${th}
      <rect x="25" y="26" width="40" height="9" rx="2" fill="${C.brass}" ${S}/>
      <path d="M45 28 L45 8 L86 8" fill="none" stroke="${C.line}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M45 28 L45 8 L86 8" fill="none" stroke="${C.metalD}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  },
};

function tool(id, x, y, s, rot = 0) {
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${rot} 50 50)">${TOOL[id]()}</g>`;
}

// ---------- Hugo, der Holzwurm (120 × 120) ----------

function hugoInner({ withGoggles = false, withMuffs = false } = {}) {
  return `${board(8, 96, 104, 16)}
    <circle cx="23" cy="89" r="9" fill="${C.skin}" ${S}/>
    <circle cx="37" cy="87" r="11" fill="${C.skin}" ${S}/>
    <circle cx="53" cy="81" r="13" fill="${C.skin}" ${S}/>
    <circle cx="74" cy="56" r="26" fill="${C.skin}" ${S}/>
    <circle cx="61" cy="67" r="5" fill="#f19a8a" opacity="0.7"/>
    <circle cx="88" cy="67" r="5" fill="#f19a8a" opacity="0.7"/>
    <ellipse cx="65" cy="54" rx="7" ry="8" fill="#fff" ${S}/>
    <ellipse cx="84" cy="54" rx="7" ry="8" fill="#fff" ${S}/>
    <circle cx="66.5" cy="56" r="3.6" fill="${C.line}"/>
    <circle cx="85.5" cy="56" r="3.6" fill="${C.line}"/>
    <circle cx="67.8" cy="54.4" r="1.2" fill="#fff"/>
    <circle cx="86.8" cy="54.4" r="1.2" fill="#fff"/>
    <path d="M66 68 Q75 76 84 68" fill="none" ${S}/>
    <path d="M50 43 Q50 21 74 21 Q98 21 98 43 Z" fill="${C.yellow}" ${S}/>
    <rect x="45" y="39" width="58" height="8" rx="4" fill="${C.yellow}" ${S}/>
    <path d="M74 22 L74 39" stroke="${C.line}" stroke-width="2"/>
    ${withGoggles ? `<rect x="57" y="27" width="15" height="12" rx="5" fill="#bfe3f2" ${S}/><rect x="76" y="27" width="15" height="12" rx="5" fill="#bfe3f2" ${S}/>` : ''}
    ${withMuffs ? `<rect x="40" y="46" width="11" height="22" rx="5" fill="${C.red}" ${S}/><rect x="97" y="46" width="11" height="22" rx="5" fill="${C.red}" ${S}/>` : ''}`;
}

// ---------- wiederkehrende Motive ----------

function tableTop(y) {
  return `<rect x="-4" y="${y}" width="208" height="14" fill="${C.woodDD}" ${S}/>`;
}

// Tisch von der Seite mit überstehendem Brett und Schraubzwinge
function sideBase(cutX) {
  return `<rect x="12" y="94" width="14" height="50" fill="${C.woodD}" ${S}/>
    <rect x="-4" y="80" width="144" height="14" fill="${C.woodDD}" ${S}/>
    ${board(20, 66, 172, 14)}
    <rect x="88" y="42" width="8" height="82" fill="${C.metal}" ${S}/>
    <rect x="88" y="42" width="38" height="9" rx="2" fill="${C.metalD}" ${S}/>
    <rect x="112" y="51" width="14" height="15" fill="${C.metalD}" ${S}/>
    <rect x="88" y="108" width="36" height="9" rx="2" fill="${C.metalD}" ${S}/>
    <rect x="115" y="94" width="5" height="14" fill="${C.metal}" ${S}/>
    <rect x="110" y="94" width="15" height="4" fill="${C.metalD}" ${S}/>
    <rect x="110" y="117" width="16" height="20" rx="5" fill="${C.red}" ${S}/>
    ${cutX ? dashed(cutX, 58, cutX, 88, C.red) : ''}`;
}

// Bohrmaschine senkrecht nach unten, Bohrerspitze bei (tx, ty)
function drillDown(tx, ty, s = 0.6, id = 'akkubohrer') {
  return `<g transform="translate(${tx - 65 * s} ${ty - 98 * s}) scale(${s}) rotate(90 50 50)">${TOOL[id]()}</g>`;
}

// Bohrer zeigt nach oben, Spitze bei (tx, ty)
function drillUp(tx, ty, s = 0.5, id = 'akkubohrer') {
  return `<g transform="translate(${tx - 35.5 * s} ${ty - 2 * s}) scale(${s}) rotate(-90 50 50)">${TOOL[id]()}</g>`;
}

// Forstnerbohrer senkrecht in eine Platte, rechts oben das Loch in Groß
function forstner(text, r) {
  return `${tableTop(114)}
    <rect x="36" y="100" width="128" height="14" fill="${C.woodD}" ${S}/>
    ${ply(30, 86, 140, 14)}
    ${drillDown(100, 76, 0.8, 'bohrmaschine')}
    <rect x="92" y="74" width="16" height="12" rx="2" fill="${C.metalD}" ${S}/>
    ${goggles(4, 4, 0.8)}
    <circle cx="168" cy="38" r="24" fill="#fff" ${S}/>
    <circle cx="168" cy="38" r="${r}" fill="${C.dark}"/>
    ${label(168, 76, text)}`;
}

// Holzauto von der Seite, Front rechts. 7 px je cm, Boden bei y = 70.
function autoSide({ wheels = true, cabin = true, cabinLift = 0 } = {}) {
  const wheel = x => `<circle cx="${x}" cy="52.5" r="17.5" fill="${C.ply}" ${S}/><circle cx="${x}" cy="52.5" r="10" fill="none" stroke="#d8c08a" stroke-width="1.6"/><circle cx="${x}" cy="52.5" r="4" fill="${C.hard}" ${S1}/>`;
  return `${board(0, 31.5, 140, 31.5)}
    ${cabin ? `<g transform="translate(0 ${-cabinLift})"><polygon points="60,31.5 60,0 98,0 116,31.5" fill="${C.wood}" ${S}/>
      <polygon points="68,8 68,24 104,24 95,8" fill="#bfe3f2" ${S1}/><line x1="84" y1="8" x2="84" y2="24" stroke="${C.line}" stroke-width="2"/></g>` : ''}
    <circle cx="134" cy="40" r="3" fill="${C.yellow}" ${S1}/>
    ${wheels ? wheel(24.5) + wheel(115.5) : ''}`;
}

// Murmelbahn von vorne. s = px je cm, Ursprung oben links der Rückwand (40 × 60 cm).
const MURMEL = [
  { x1: 2, x2: 32, y: x => 8 + x / 10 },
  { x1: 8, x2: 38, y: x => 24 - x / 10 },
  { x1: 2, x2: 32, y: x => 32 + x / 10 },
  { x1: 8, x2: 38, y: x => 48 - x / 10 },
  { x1: 2, x2: 38, y: () => 56 },
];
function murmelBoard(ox, oy, s, { parts = true, lines = false, holes = false, marbles = true } = {}) {
  const X = v => ox + v * s;
  const Y = v => oy + v * s;
  let out = ply(X(0), Y(0), 40 * s, 60 * s);
  if (lines) {
    for (const b of MURMEL) out += dashed(X(0), Y(b.y(0)), X(40), Y(b.y(40)), C.red);
  }
  if (holes) {
    const hx = [[8, 26], [14, 32], [8, 26], [14, 32], [6, 20, 34]];
    MURMEL.forEach((b, i) => { for (const x of hx[i]) out += `<circle cx="${X(x)}" cy="${Y(b.y(x) + 1)}" r="2.2" fill="${C.dark}"/>`; });
    for (const y of [10, 30, 50]) out += `<circle cx="${X(1)}" cy="${Y(y)}" r="2.2" fill="${C.dark}"/><circle cx="${X(39)}" cy="${Y(y)}" r="2.2" fill="${C.dark}"/>`;
  }
  if (parts) {
    out += `<rect x="${X(0)}" y="${Y(0)}" width="${2 * s}" height="${60 * s}" fill="${C.wood}" ${S1}/><rect x="${X(38)}" y="${Y(0)}" width="${2 * s}" height="${60 * s}" fill="${C.wood}" ${S1}/>`;
    for (const b of MURMEL) {
      const a = b.y(b.x1);
      const c = b.y(b.x2);
      out += `<polygon points="${X(b.x1)},${Y(a)} ${X(b.x2)},${Y(c)} ${X(b.x2)},${Y(c + 2)} ${X(b.x1)},${Y(a + 2)}" fill="${C.wood}" ${S1}/>`;
      out += `<line x1="${X(b.x1) + 2}" y1="${Y(a - 0.5)}" x2="${X(b.x2) - 2}" y2="${Y(c - 0.5)}" stroke="${C.hard}" stroke-width="${s}" stroke-linecap="round"/>`;
    }
  }
  if (marbles) {
    out += `<circle cx="${X(5)}" cy="${Y(7.6)}" r="${0.8 * s}" fill="${C.blue}" ${S1}/><circle cx="${X(20)}" cy="${Y(55.2)}" r="${0.8 * s}" fill="${C.red}" ${S1}/><circle cx="${X(26)}" cy="${Y(55.2)}" r="${0.8 * s}" fill="${C.green}" ${S1}/>`;
  }
  return out;
}

// Werkzeugtrage von der langen Seite, Griff um dx verschoben
function trageSide(dx = 0, withTools = true) {
  return `${withTools ? `<rect x="96" y="50" width="8" height="40" fill="${C.yellow}" ${S1}/>
      <rect x="70" y="56" width="8" height="34" rx="3" fill="${C.woodD}" ${S1}/>
      <rect x="58" y="48" width="32" height="10" rx="2" fill="${C.metalD}" ${S1}/>
      <rect x="114" y="58" width="18" height="30" rx="7" fill="${C.red}" ${S1}/>
      <rect x="119" y="64" width="8" height="14" rx="4" fill="#fbf6ec" ${S1}/>` : ''}
    <path d="M30 88 L30 42 Q30 34 38 34 L38 88 Z" fill="${C.ply}" ${S}/>
    <path d="M162 88 L162 34 Q170 34 170 42 L170 88 Z" fill="${C.ply}" ${S}/>
    <rect x="${26 + dx}" y="44" width="148" height="10" rx="5" fill="${C.hard}" ${S}/>
    ${ply(30, 86, 140, 36)}`;
}

// Katapult von der Seite (hinten = links). Maßstab 3 px je cm, Tisch bei y = 122.
function katapultSide({ bands = true, cup = true, ball = false } = {}) {
  const arm = `<g transform="rotate(20 45 92)">
      <rect x="39" y="-4" width="12" height="105" rx="4" fill="${C.ply}" ${S}/>
      <circle cx="45" cy="35" r="2.2" fill="${C.dark}"/>
      ${cup ? `<path d="M39 -1 Q26 6 39 14 Z" fill="${C.metal}" ${S1}/>` : ''}
      ${ball ? pompom(31, 0, 6) : ''}
    </g>`;
  const hex = (x, y) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${C.metalD}" ${S1}/><circle cx="${x}" cy="${y}" r="1.8" fill="${C.dark}"/>`;
  return `${ply(30, 117, 120, 5)}
    ${board(128, 104, 15, 13)}
    <circle cx="135.5" cy="100" r="3.2" fill="none" stroke="${C.metalD}" stroke-width="2"/>
    ${arm}
    ${bands ? `<path d="M64.5 38.4 L134 99" stroke="${C.line}" stroke-width="4.5" stroke-linecap="round"/><path d="M64.5 38.4 L134 99" stroke="#c9a37c" stroke-width="2.4" stroke-linecap="round"/>` : ''}
    <polygon points="30,59 42,47 78,47 90,59 90,122 30,122" fill="${C.ply}" ${S}/>
    <path d="M40 70 Q60 66 82 72 M38 100 Q60 96 84 101" fill="none" stroke="#d8c08a" stroke-width="1.6"/>
    <circle cx="45" cy="92" r="4.2" fill="${C.hard}" ${S1}/>
    <circle cx="57" cy="59" r="4.2" fill="${C.hard}" ${S1}/>
    ${hex(45, 110)}${hex(75, 110)}`;
}

function boatTop() {
  return `<polygon points="16,40 137,40 184,70 137,100 16,100" fill="${C.wood}" ${S}/>${grain(16, 40, 150, 60)}`;
}

function boatSide(x, y) {
  return `<g transform="translate(${x} ${y})">
    <polygon points="62,-58 62,-72 76,-65" fill="${C.red}" ${S}/>
    <path d="M58 -60 Q86 -48 112 -60 L112 -12 Q86 -2 58 -12 Z" fill="#fff" ${S}/>
    <path d="M58 -40 Q86 -28 112 -40 L112 -30 Q86 -18 58 -30 Z" fill="${C.red}"/>
    <path d="M58 -60 Q86 -48 112 -60 L112 -12 Q86 -2 58 -12 Z" fill="none" ${S}/>
    <rect x="60" y="-72" width="6" height="72" rx="2" fill="${C.woodD}" ${S}/>
    <polygon points="0,0 150,0 132,22 12,22" fill="${C.wood}" ${S}/>
    ${grain(12, 0, 130, 22)}
  </g>`;
}

// Insektenhotel von vorne, Zeichenfläche 100 × 100
function hotelBox(x, y, s, filled = true) {
  let tubes = '';
  const tube = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="4.6" fill="${C.bamboo}" stroke="${C.line}" stroke-width="1.3"/><circle cx="${cx}" cy="${cy}" r="2.1" fill="${C.dark}"/>`;
  if (filled) {
    for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++) tubes += tube(55 + c * 10, 15 + r * 10);
    for (let c = 0; c < 4; c++) { tubes += tube(15 + c * 10, 15); tubes += tube(15 + c * 10, 25); }
  }
  let holes = '';
  if (filled) {
    const hs = [[18, 38, 2.6], [30, 40, 3.4], [42, 37, 2.2], [20, 52, 3.6], [33, 55, 2.4], [44, 51, 3], [18, 68, 2.4], [30, 70, 3.8], [42, 67, 2.6], [22, 82, 3], [37, 83, 2.2]];
    for (const [hx, hy, hr] of hs) holes += `<circle cx="${hx}" cy="${hy}" r="${hr}" fill="${C.dark}"/>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="10" y="10" width="80" height="80" fill="${filled ? C.dark : '#7a5232'}"/>
    ${filled ? `<rect x="10" y="30" width="40" height="60" fill="${C.hard}" ${S}/>${holes}${tubes}` : ''}
    ${board(0, 0, 100, 10)}${board(0, 90, 100, 10)}
    <rect x="0" y="10" width="10" height="80" fill="${C.wood}" ${S}/>
    <rect x="90" y="10" width="10" height="80" fill="${C.wood}" ${S}/>
  </g>`;
}

// Nistkasten von vorne, Zeichenfläche etwa 100 × 132 (Dach steht links 10 über)
function nestBox(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="0" y="12" width="80" height="120" fill="${C.wood}" ${S}/>
    ${grainV(0, 12, 80, 120)}
    <circle cx="40" cy="44" r="11" fill="${C.dark}" ${S}/>
    <rect x="-10" y="0" width="100" height="13" rx="2" fill="${C.woodDD}" ${S}/>
  </g>`;
}

function blueTit(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <polygon points="-11,2 -27,-3 -25,8" fill="${C.blue}" ${S1}/>
    <ellipse cx="0" cy="0" rx="14" ry="11" fill="${C.yellow}" ${S}/>
    <ellipse cx="-4" cy="-2" rx="9" ry="6" fill="${C.blue}" transform="rotate(-20 -4 -2)" ${S1}/>
    <circle cx="12" cy="-10" r="9" fill="#fff" ${S}/>
    <path d="M4 -13 Q12 -23 20 -13 Z" fill="${C.blue}" ${S1}/>
    <line x1="6" y1="-9" x2="19" y2="-9" stroke="${C.dark}" stroke-width="2.2"/>
    <circle cx="14" cy="-9" r="1.8" fill="${C.dark}"/>
    <polygon points="20,-10 26,-8 20,-6" fill="${C.dark}"/>
  </g>`;
}

function cat(x, y) {
  return `<g transform="translate(${x} ${y})" fill="#6b6b6b">
    <path d="M18 0 Q34 -4 30 -20" fill="none" stroke="#6b6b6b" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="0" cy="-8" rx="17" ry="10"/>
    <circle cx="-14" cy="-22" r="9"/>
    <polygon points="-22,-27 -21,-36 -15,-29"/>
    <polygon points="-12,-30 -7,-37 -6,-27"/>
    <circle cx="-16" cy="-23" r="1.6" fill="#f1c232"/>
    <circle cx="-10" cy="-24" r="1.6" fill="#f1c232"/>
  </g>`;
}

// Mühle-Brett von oben. s = px je cm, Ursprung oben links (30 × 30 cm).
const MUEHLE_P = [];
for (const d of [2, 6, 10]) {
  const a = d, b = 15, c = 30 - d;
  for (const p of [[a, a], [b, a], [c, a], [c, b], [c, c], [b, c], [a, c], [a, b]]) MUEHLE_P.push(p);
}
function stone(x, y, r, dark) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${dark ? C.blue : C.wood}" ${S1}/><circle cx="${x}" cy="${y}" r="${(r * 0.55).toFixed(1)}" fill="none" stroke="${dark ? '#3a6ea5' : C.woodD}" stroke-width="1.2"/>`;
}
function muehleBoard(ox, oy, s, { lines = 'ink', holes = true, stones = false, crosses = false } = {}) {
  const X = v => ox + v * s;
  const Y = v => oy + v * s;
  let out = `<rect x="${X(0)}" y="${Y(0)}" width="${30 * s}" height="${30 * s}" rx="${1.2 * s}" fill="${C.ply}" ${S}/>`;
  if (lines) {
    let d = '';
    for (const q of [2, 6, 10]) d += `M${X(q)} ${Y(q)} H${X(30 - q)} V${Y(30 - q)} H${X(q)} Z `;
    d += `M${X(15)} ${Y(2)} V${Y(10)} M${X(15)} ${Y(20)} V${Y(28)} M${X(2)} ${Y(15)} H${X(10)} M${X(20)} ${Y(15)} H${X(28)}`;
    out += lines === 'pencil'
      ? `<path d="${d}" fill="none" stroke="#9c8a70" stroke-width="1.4" stroke-dasharray="3 2"/>`
      : `<path d="${d}" fill="none" stroke="${C.dark}" stroke-width="2.2"/>`;
  }
  if (crosses) for (const [x, y] of MUEHLE_P) out += cross(X(x), Y(y), 3, C.red);
  if (holes) for (const [x, y] of MUEHLE_P) out += `<circle cx="${X(x)}" cy="${Y(y)}" r="${0.6 * s}" fill="${C.hard}" ${S1}/>`;
  if (stones) {
    for (const i of [0, 1, 13, 20, 6]) out += stone(X(MUEHLE_P[i][0]), Y(MUEHLE_P[i][1]), 1.25 * s, false);
    for (const i of [4, 10, 11, 17, 22]) out += stone(X(MUEHLE_P[i][0]), Y(MUEHLE_P[i][1]), 1.25 * s, true);
  }
  return out;
}

// Pflanzkasten von vorne (64 × 32 cm mit Füßen). Ursprung links am Boden.
function pflanzFront(ox, gy, s, plants = true) {
  const X = v => ox + v * s;
  const Y = h => gy - h * s;
  let out = '';
  if (plants) {
    for (const x of [8, 14, 20]) out += `<path d="M${X(x)} ${Y(32)} Q${X(x) - 6} ${Y(42)} ${X(x) - 4} ${Y(50)} M${X(x)} ${Y(32)} Q${X(x) + 1} ${Y(44)} ${X(x) + 2} ${Y(53)} M${X(x)} ${Y(32)} Q${X(x) + 6} ${Y(41)} ${X(x) + 8} ${Y(47)}" fill="none" stroke="${C.greenD}" stroke-width="2.6" stroke-linecap="round"/>`;
    for (const x of [30, 38]) {
      out += `<ellipse cx="${X(x) - 5}" cy="${Y(36)}" rx="7" ry="4" fill="${C.green}" transform="rotate(-25 ${X(x) - 5} ${Y(36)})" ${S1}/><ellipse cx="${X(x) + 5}" cy="${Y(37)}" rx="7" ry="4" fill="${C.green}" transform="rotate(25 ${X(x) + 5} ${Y(37)})" ${S1}/>`;
      out += `<path d="M${X(x) + 7} ${Y(34)} q4 6 0 9 q-4 -3 0 -9 Z" fill="${C.red}" ${S1}/>`;
    }
    out += flower(X(50), Y(32) - 26, C.pink) + flower(X(57), Y(32) - 20, C.yellow);
  }
  for (const x of [2, 57.5]) out += `<rect x="${X(x)}" y="${Y(3)}" width="${4.5 * s}" height="${3 * s}" fill="${C.woodD}" ${S1}/>`;
  out += board(X(2), Y(32), 60 * s, 14.5 * s) + board(X(2), Y(17.5), 60 * s, 14.5 * s);
  out += `<rect x="${X(0)}" y="${Y(32)}" width="${2 * s}" height="${29 * s}" fill="${C.woodD}" ${S}/><rect x="${X(62)}" y="${Y(32)}" width="${2 * s}" height="${29 * s}" fill="${C.woodD}" ${S}/>`;
  for (const x of [4.25, 59.75]) for (const h of [7.5, 13, 22, 28]) out += `<circle cx="${X(x)}" cy="${Y(h)}" r="1.8" fill="${C.metalD}"/>`;
  return out;
}

// Pflanzkasten von oben (64 × 25 cm). Ursprung oben links.
function pflanzTop(ox, oy, s, { leisten = false, boden = false } = {}) {
  const X = v => ox + v * s;
  const Y = v => oy + v * s;
  const r = (x, y, w, h, f, st = S) => `<rect x="${X(x)}" y="${Y(y)}" width="${w * s}" height="${h * s}" fill="${f}" ${st}/>`;
  let out = r(2, 2, 60, 21, '#b98a5a', S1);
  if (leisten) out += r(6.5, 2, 51, 2, C.hard, S1) + r(6.5, 21, 51, 2, C.hard, S1);
  if (boden) {
    for (const x of [8.4, 24.75, 41.1]) out += board(X(x), Y(2), 14.5 * s, 21 * s, C.wood, true);
    for (const x of [7.45, 23.8, 40.2, 56.6]) out += `<path d="M${X(x)} ${Y(10)} q3 5 0 7 q-3 -2 0 -7 Z" fill="${C.blue}" ${S1}/>`;
  }
  out += r(2, 0, 60, 2, C.wood) + r(2, 23, 60, 2, C.wood);
  for (const [x, y] of [[2, 2], [57.5, 2], [2, 18.5], [57.5, 18.5]]) out += r(x, y, 4.5, 4.5, C.woodD);
  out += r(0, 0, 2, 25, C.wood) + r(62, 0, 2, 25, C.wood);
  return out;
}

// Vogelfutterhaus von der langen Seite. Ursprung: Oberseite Boden links, s = px je cm.
function futterSide(ox, oy, s, { panes = true, roof = true, open = false, seeds = true, rings = false, rand = true } = {}) {
  const X = v => ox + v * s;
  const Y = h => oy - h * s;
  const r = (x1, h1, x2, h2, f, st = S) => `<rect x="${X(x1)}" y="${Y(h2)}" width="${(x2 - x1) * s}" height="${(h2 - h1) * s}" fill="${f}" ${st}/>`;
  let out = '';
  if (open) out += r(3, 11.5, 29, 22.6, C.woodDD);
  out += r(4, -4, 6, -2, C.woodD, S1) + r(26, -4, 28, -2, C.woodD, S1);
  out += board(X(0), Y(0), 32 * s, 2 * s);
  out += `<polygon points="${X(3)},${Y(0)} ${X(5)},${Y(0)} ${X(5)},${Y(22.2)} ${X(4)},${Y(22.4)} ${X(3)},${Y(22.2)}" fill="${C.wood}" ${S}/>`;
  out += `<polygon points="${X(27)},${Y(0)} ${X(29)},${Y(0)} ${X(29)},${Y(22.2)} ${X(28)},${Y(22.4)} ${X(27)},${Y(22.2)}" fill="${C.wood}" ${S}/>`;
  if (seeds) {
    let d = '';
    for (let row = 0; row < 7; row++) {
      for (let i = 0; i < 9; i++) {
        const x = 6.2 + i * 2.4 + (row % 2) * 1.2;
        const h = 0.7 + row * 1.25;
        if (row === 0 && (i === 0 || i === 8)) continue;
        d += `<ellipse cx="${X(x).toFixed(1)}" cy="${Y(h).toFixed(1)}" rx="${(0.75 * s).toFixed(1)}" ry="${(0.45 * s).toFixed(1)}" fill="${(i + row) % 3 ? '#4b4038' : '#e9dfcf'}" stroke="#2c241e" stroke-width="0.8" transform="rotate(${(i * 37 + row * 23) % 60 - 30} ${X(x).toFixed(1)} ${Y(h).toFixed(1)})"/>`;
      }
    }
    out += d;
  }
  if (panes) {
    out += `<rect x="${X(5)}" y="${Y(15)}" width="${22 * s}" height="${13 * s}" fill="#cfeaf5" opacity="0.55" stroke="${C.blue}" stroke-width="2"/>`;
    out += `<path d="M${X(7)} ${Y(13)} L${X(10)} ${Y(10)} M${X(8)} ${Y(14)} L${X(9.5)} ${Y(12.5)}" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`;
  }
  if (rand) out += board(X(0), Y(2), 32 * s, 2 * s);
  if (roof && !open) out += board(X(3), Y(22.8), 26 * s, 11.3 * s, C.woodD);
  if (open) {
    out += r(3, 22.2, 29, 23, C.woodD, S1);
    out += board(X(3), Y(34), 26 * s, 11 * s, C.wood);
    for (const x of [6, 23]) out += r(x, 22.4, x + 3, 23.6, C.metal, S1);
  }
  if (rings) {
    for (const x of [2.1, 29.9]) out += `<circle cx="${X(x)}" cy="${Y(18.5)}" r="${0.9 * s}" fill="none" stroke="${C.metalD}" stroke-width="2.2"/>`;
  }
  return out;
}

// Gartenbank. Seitenansicht von innen: vorne links, s = px je cm, gy = Boden.
const T15 = Math.tan(Math.PI / 12);
function bankSide(ox, gy, s, { seat = true, lehne = true, bolts = false } = {}) {
  const P = (y, h) => `${(ox + y * s).toFixed(1)},${(gy - h * s).toFixed(1)}`;
  const box = (y1, h1, y2, h2, f) => `<polygon points="${P(y1, h1)} ${P(y2, h1)} ${P(y2, h2)} ${P(y1, h2)}" fill="${f}" ${S}/>`;
  const front = h => 21.4 + h * T15;
  let out = `<polygon points="${P(21.4, 0)} ${P(26.06, 0)} ${P(26.06 + 67.6 * T15, 67.6)} ${P(front(67.6), 67.6)}" fill="${C.wood}" ${S}/>`;
  out += box(0, 0, 4.5, 32, C.wood);
  out += box(11.75, 10.5, 16.25, 15, C.woodD);
  out += box(0, 6, 28, 10.5, C.hard) + box(0, 27.5, 35, 32, C.hard);
  if (seat) for (const y of [0, 10, 20]) out += box(y, 32, y + 9.5, 34.7, C.wood);
  if (lehne) {
    const c = Math.cos(Math.PI / 12);
    const n = [-c, Math.sin(Math.PI / 12)];
    for (const top of [67.6, 55.5]) {
      const h1 = top - 9.2;
      const a = [front(h1), h1];
      const b = [front(top), top];
      out += `<polygon points="${P(a[0], a[1])} ${P(b[0], b[1])} ${P(b[0] + 2.7 * n[0], b[1] + 2.7 * n[1])} ${P(a[0] + 2.7 * n[0], a[1] + 2.7 * n[1])}" fill="${C.wood}" ${S}/>`;
    }
  }
  if (bolts) {
    for (const [y, h] of [[2.25, 29.75], [31.7, 29.75], [2.25, 8.25], [25.9, 8.25]]) {
      const [x, yy] = P(y, h).split(',').map(Number);
      out += `<circle cx="${x}" cy="${yy}" r="3.4" fill="${C.metalD}" ${S1}/>`;
    }
  }
  return out;
}

// Gartenbank von vorne. x = -5 … 85 cm, s = px je cm, gy = Boden.
function bankFront(ox, gy, s, { seat = true, lehne = true } = {}) {
  const X = v => ox + (v + 5) * s;
  const Y = h => gy - h * s;
  const r = (x1, h1, x2, h2, f, st = S) => `<rect x="${X(x1)}" y="${Y(h2)}" width="${(x2 - x1) * s}" height="${(h2 - h1) * s}" fill="${f}" ${st}/>`;
  let out = r(0, 0, 4.5, 67.6, C.woodD) + r(75.5, 0, 80, 67.6, C.woodD);
  if (lehne) out += board(X(-5), Y(67.6), 90 * s, 9.2 * s) + board(X(-5), Y(55.5), 90 * s, 9.2 * s);
  out += r(4.5, 10.5, 75.5, 15, C.woodD);
  for (const [x1, x2] of [[4.5, 9], [71, 75.5]]) out += r(x1, 6, x2, 10.5, C.hard, S1) + r(x1, 27.5, x2, 32, C.hard, S1);
  out += r(0, 0, 4.5, 32, C.wood) + r(75.5, 0, 80, 32, C.wood);
  if (seat) {
    const t = Y(34.7);
    out += `<polygon points="${X(-5)},${t} ${X(85)},${t} ${X(83.5)},${t - 10} ${X(-3.5)},${t - 10}" fill="${C.wood}" ${S}/>`;
    out += `<path d="M${X(-4.5)} ${t - 3.4} L${X(84.5)} ${t - 3.4} M${X(-4)} ${t - 6.8} L${X(84)} ${t - 6.8}" stroke="${C.woodDD}" stroke-width="1.4"/>`;
    out += r(-5, 32, 85, 34.7, C.woodD);
  }
  return out;
}

// Berg-Garderobe von vorne, Maße in cm (60 × 20), y von unten
const BERGE = [[0, 14], [9, 20], [17.5, 13.8], [30, 20], [41, 13.5], [50, 18.8], [60, 14.5]];
const HAKEN = [7.5, 22.5, 37.5, 52.5];
function bergForm(X, Y) {
  return `M${X(0)} ${Y(0)} ` + BERGE.map(([x, y]) => `L${X(x)} ${Y(y)}`).join(' ') + ` L${X(60)} ${Y(0)} Z`;
}
function garderobe(ox, top, s, { paint = true, hooks = true, holes = false, screws = true } = {}) {
  const X = v => ox + v * s;
  const Y = v => top + (20 - v) * s;
  let out = `<path d="${bergForm(X, Y)}" fill="${paint ? '#b5b0a6' : C.wood}" ${S}/>`;
  if (paint) {
    out += `<path d="M${X(0)} ${Y(0)} L${X(0)} ${Y(8)} Q${X(8)} ${Y(11)} ${X(16)} ${Y(8.5)} T${X(32)} ${Y(8.5)} T${X(48)} ${Y(8.5)} T${X(60)} ${Y(8)} L${X(60)} ${Y(0)} Z" fill="${C.grass}"/>`;
    // Schnee: von jedem Gipfel beide Hänge ein Stück hinunter
    for (const i of [1, 3, 5]) {
      const [px, py] = BERGE[i];
      const at = ([qx, qy], f) => [px + (qx - px) * f, py + (qy - py) * f];
      const l = at(BERGE[i - 1], 0.42);
      const r = at(BERGE[i + 1], 0.42);
      out += `<path d="M${X(px)} ${Y(py)} L${X(r[0])} ${Y(r[1])} L${X(px + 1.6)} ${Y(r[1] + 0.9)} L${X(px)} ${Y(r[1] - 0.6)} L${X(px - 1.6)} ${Y(l[1] + 0.9)} L${X(l[0])} ${Y(l[1])} Z" fill="#fff"/>`;
    }
    out += `<path d="${bergForm(X, Y)}" fill="none" ${S}/>`;
  }
  if (screws) for (const x of [15, 45]) out += `<circle cx="${X(x)}" cy="${Y(10)}" r="2.4" fill="${C.metalD}" ${S1}/>`;
  for (const x of HAKEN) {
    if (holes) out += `<circle cx="${X(x)}" cy="${Y(6)}" r="${1.1 * s}" fill="${C.dark}"/>`;
    if (hooks) out += `<path d="M${X(x) - 1.2 * s} ${Y(6)} L${X(x) - 1.2 * s} ${Y(4.6)} A${1.2 * s} ${1.2 * s} 0 0 0 ${X(x) + 1.2 * s} ${Y(4.6)} L${X(x) + 1.2 * s} ${Y(6)} Z" fill="${C.woodDD}" ${S1}/><circle cx="${X(x)}" cy="${Y(5.2)}" r="${1.2 * s}" fill="${C.hard}" ${S1}/>`;
  }
  return out;
}

// Ständer von vorne, Maße in cm: Platte 35 × 25, Ablage ab 3 cm Höhe
function pultFront(ox, top, s, { ablage = true, sheet = false, crosses = false } = {}) {
  const X = v => ox + v * s;
  const Y = v => top + (25 - v) * s;
  const r = 4;
  let out = `<path d="M${X(0)} ${Y(0)} L${X(0)} ${Y(25 - r)} A${r * s} ${r * s} 0 0 1 ${X(r)} ${Y(25)} L${X(35 - r)} ${Y(25)} A${r * s} ${r * s} 0 0 1 ${X(35)} ${Y(25 - r)} L${X(35)} ${Y(0)} Z" fill="${C.ply}" ${S}/>`;
  if (crosses) {
    for (const x of [8.75, 26.25]) {
      out += dashed(X(x), Y(0), X(x), Y(19), C.metalD);
      for (const y of [7, 11, 15]) out += cross(X(x), Y(y), 4);
    }
    for (const x of [3.5, 13.5, 21.5, 31.5]) out += cross(X(x), Y(3.75), 4);
  }
  if (sheet) {
    out += `<rect x="${X(6.5)}" y="${Y(23.5)}" width="${11 * s}" height="${19 * s}" fill="#fff" ${S1}/><rect x="${X(17.5)}" y="${Y(23.5)}" width="${11 * s}" height="${19 * s}" fill="#fff" ${S1}/>`;
    [8, 19].forEach((x0, k) => {
      for (let g = 0; g < 3; g++) {
        const y0 = Y(21.5 - g * 4.8);
        for (let i = 0; i < 5; i++) out += `<path d="M${X(x0)} ${y0 + i * 2.4} L${X(x0 + 8)} ${y0 + i * 2.4}" stroke="#a89a86" stroke-width="0.8"/>`;
        [1.4, 3.6, 6].forEach((dx, i) => {
          const nx = X(x0 + dx);
          const ny = y0 + 8 - ((i + g + k) % 3) * 2.4;
          out += `<ellipse cx="${nx}" cy="${ny}" rx="2.3" ry="1.7" fill="${C.line}"/><path d="M${nx + 2} ${ny} L${nx + 2} ${ny - 8}" stroke="${C.line}" stroke-width="1.2"/>`;
        });
      }
    });
  }
  if (ablage) {
    out += `<rect x="${X(0)}" y="${Y(4.5)}" width="${35 * s}" height="${1.5 * s}" fill="${C.woodD}" ${S1}/>
      ${board(X(0), Y(6), 16 * s, 3 * s)}${board(X(19), Y(6), 16 * s, 3 * s)}`;
  }
  return out;
}

// Ständer von der Seite, 20 Grad nach hinten gelehnt. u = Höhe entlang der Platte, n = Abstand nach vorne
function pultSide(ox, gy, s, { ablage = true } = {}) {
  const sn = Math.sin(Math.atan2(6.5, 18));
  const cs = Math.cos(Math.atan2(6.5, 18));
  const P = (u, n) => `${ox + (u * sn - n * cs) * s},${gy - (u * cs + n * sn) * s}`;
  const quad = (u1, u2, n1, n2, fill) => `<polygon points="${P(u1, n1)} ${P(u2, n1)} ${P(u2, n2)} ${P(u1, n2)}" fill="${fill}" ${S}/>`;
  return `<polygon points="${ox},${gy} ${ox + 16 * s},${gy} ${ox + 6.5 * s},${gy - 18 * s}" fill="${C.wood}" ${S}/>` +
    quad(0, 25, 0, 1.5, C.ply) + (ablage ? quad(3, 4.5, 1.5, 7.5, C.ply) + quad(3, 6, 7.5, 8.5, C.woodD) : '');
}

// Schreibtisch-Ordner von vorne, Maße in cm: Boden 34,5 breit, Fächer je 8
function ordnerFront(ox, gy, s) {
  const X = v => ox + v * s;
  const Y = v => gy - v * s;
  let out = `<rect x="${X(0)}" y="${Y(21.5)}" width="${30 * s}" height="${20 * s}" fill="${C.woodD}" ${S}/>`;
  const books = [[[1.8, 2.2, 29, C.red], [4.1, 1.6, 27, C.yellow], [5.8, 2.8, 30, C.blue]], [[11.3, 3, 26, C.green], [14.5, 2, 30, C.pink]], [[20.8, 1.6, 28, C.blue], [22.5, 2.6, 25, C.yellow], [25.2, 2.2, 29, C.green]]];
  for (const f of books) {
    for (const [x, w, h, c] of f) {
      out += `<rect x="${X(x)}" y="${Y(1.5 + h)}" width="${w * s}" height="${h * s}" rx="1.5" fill="${c}" ${S1}/>
        <rect x="${X(x + w * 0.2)}" y="${Y(h - 3)}" width="${w * 0.6 * s}" height="${3 * s}" fill="#fff" opacity="0.85"/>`;
    }
  }
  for (let i = 0; i < 4; i++) {
    const x = X(i * 9.5);
    out += `<rect x="${x}" y="${Y(21.5)}" width="${1.5 * s}" height="${20 * s}" fill="${C.wood}" ${S1}/><rect x="${x}" y="${Y(11.5)}" width="${1.5 * s}" height="${10 * s}" fill="${C.ply}" ${S1}/>`;
  }
  [[30.6, 14, C.red], [32, 17, C.blue], [33.3, 15, C.green]].forEach(([x, h, c]) => {
    out += `<polygon points="${X(x)},${Y(h)} ${X(x + 0.4)},${Y(h + 1.8)} ${X(x + 0.8)},${Y(h)}" fill="${C.wood}" ${S1}/><rect x="${X(x)}" y="${Y(h)}" width="${0.8 * s}" height="${(h - 6) * s}" fill="${c}" ${S1}/>`;
  });
  return out + `<rect x="${X(30)}" y="${Y(6)}" width="${4.5 * s}" height="${4.5 * s}" fill="${C.wood}" ${S}/>
    <rect x="${X(0)}" y="${Y(1.5)}" width="${34.5 * s}" height="${1.5 * s}" fill="${C.ply}" ${S}/>`;
}

// Zerlegbares Regal von vorne, Maße in cm (50 × 80). gap rückt die Seiten ab (Bild zum Zusammenbau)
const REGAL_B = [8, 40, 72];
function regalFront(ox, gy, s, { gap = 0, items = false, screws = true } = {}) {
  const X = v => ox + v * s;
  const Y = v => gy - v * s;
  const rect = (x, y, w, h, fill, st = S1) => `<rect x="${X(x)}" y="${Y(y + h)}" width="${w * s}" height="${h * s}" fill="${fill}" ${st}/>`;
  let out = rect(1.5, 52, 47, 20, C.woodD) + rect(1.5, 52, 3, 16, C.wood) + rect(45.5, 52, 3, 16, C.wood);
  for (const b of REGAL_B) out += rect(1.5, b - 3, 3, 3, C.wood) + rect(45.5, b - 3, 3, 3, C.wood) + rect(1.5, b, 47, 1.5, C.ply);
  out += rect(-gap, 0, 1.5, 80, C.ply, S) + rect(48.5 + gap, 0, 1.5, 80, C.ply, S);
  if (screws) {
    for (const y of [6.5, 38.5, 55, 65, 70.5]) out += rect(-gap - 1, y - 1, 1, 2, C.metalD) + rect(50 + gap, y - 1, 1, 2, C.metalD);
  }
  if (items) {
    const book = (x, y, w, h, c) => rect(x, y, w, h, c);
    out += book(5, 9.5, 4, 22, C.red) + book(9, 9.5, 3, 20, C.blue) + book(12, 9.5, 5, 24, C.green) + book(17, 9.5, 3, 21, C.yellow) + book(20, 9.5, 4, 23, C.pink) +
      rect(30, 9.5, 15, 12, C.paper) + `<path d="M${X(34)} ${Y(17)} L${X(41)} ${Y(17)}" stroke="${C.line}" stroke-width="2.4" stroke-linecap="round"/>` +
      `<circle cx="${X(12)}" cy="${Y(46.5)}" r="${5 * s}" fill="#fff" ${S1}/><path d="M${X(12)} ${Y(49)} L${X(14.3)} ${Y(47.2)} L${X(13.4)} ${Y(44.6)} L${X(10.6)} ${Y(44.6)} L${X(9.7)} ${Y(47.2)} Z" fill="${C.line}"/>` +
      book(27, 41.5, 4, 17, C.blue) + book(31, 41.5, 3, 19, C.red) + book(34, 41.5, 4, 16, C.yellow) +
      rect(21, 73.5, 8, 6, C.red) + `<path d="M${X(25)} ${Y(79.5)} L${X(25)} ${Y(88)} M${X(25)} ${Y(84)} Q${X(19)} ${Y(85)} ${X(18)} ${Y(90)} Q${X(24)} ${Y(90)} ${X(25)} ${Y(84)} Q${X(31)} ${Y(85)} ${X(32)} ${Y(90)} Q${X(26)} ${Y(90)} ${X(25)} ${Y(84)}" fill="${C.green}" ${S1}/>`;
  }
  return out;
}

const ARROW = `fill="none" stroke="${C.greenD}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`;
const dot = (x, y, r = 2.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.metalD}" ${S1}/>`;
function wasserwaage(x, y, w = 80) {
  return `<rect x="${x}" y="${y}" width="${w}" height="9" rx="2" fill="${C.yellow}" ${S1}/>
    <rect x="${x + w / 2 - 6}" y="${y + 1.5}" width="12" height="6" rx="3" fill="#cdeccf" stroke="${C.line}" stroke-width="1"/>
    <circle cx="${x + w / 2}" cy="${y + 4.5}" r="1.8" fill="#fff"/>`;
}

// ---------- Szenen (200 × 140) ----------

const SCENE = {
  messen() {
    let ticks = '';
    for (let i = 1; i < 24; i++) ticks += `<line x1="${16 + i * 5}" y1="30" x2="${16 + i * 5}" y2="${i % 2 ? 35 : 39}" stroke="${C.line}" stroke-width="1.3"/>`;
    return `${board(16, 48, 168, 56)}
      <rect x="16" y="30" width="118" height="15" fill="${C.yellow}" ${S}/>${ticks}
      ${dashed(116, 48, 116, 104)}
      <rect x="119" y="52" width="9" height="52" fill="${C.metal}" ${S}/>
      <rect x="112" y="104" width="44" height="12" rx="2" fill="${C.woodD}" ${S}/>
      ${pencil(116, 74, 150)}`;
  },
  spitze() {
    return `${board(16, 40, 168, 60)}
      <polygon points="137,40 184,40 184,70" fill="${C.line}" opacity="0.15"/>
      <polygon points="137,100 184,100 184,70" fill="${C.line}" opacity="0.15"/>
      ${dashed(137, 40, 184, 70, C.red)}${dashed(137, 100, 184, 70, C.red)}
      <circle cx="184" cy="70" r="3.5" fill="${C.red}"/>
      ${measure(137, 118, 184, 118, '7 cm', 160, 135)}
      ${pencil(160, 55, 200)}`;
  },
  einspannen() {
    return sideBase(158) + `<path d="M150 30 L158 22 L166 30 M150 40 L158 48 L166 40" fill="none" stroke="${C.greenD}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  },
  saegen() {
    return sideBase(158) + tool('saege', 112, 8, 0.82, -18) + goggles(4, 4, 0.8);
  },
  schleifen() {
    return `${board(16, 56, 168, 52)}
      <rect x="70" y="66" width="70" height="30" fill="${C.paper}" ${S}/>
      <rect x="74" y="62" width="62" height="38" rx="7" fill="${C.woodD}" ${S}/>
      <circle cx="62" cy="84" r="2" fill="#f3e1bd"/><circle cx="56" cy="78" r="1.6" fill="#f3e1bd"/><circle cx="150" cy="80" r="2" fill="#f3e1bd"/><circle cx="156" cy="88" r="1.6" fill="#f3e1bd"/>
      ${motion(60, 150, 40)}`;
  },
  mastpunkt() {
    return `${boatTop()}${dashed(20, 70, 180, 70, C.woodDD)}${cross(117, 70)}
      ${measure(117, 116, 184, 116, '10 cm', 150, 134)}`;
  },
  'bohren-hand'() {
    return `${tableTop(116)}${board(30, 102, 150, 14)}
      <rect x="36" y="84" width="6" height="56" fill="${C.metal}" ${S}/>
      <rect x="36" y="84" width="26" height="8" rx="2" fill="${C.metalD}" ${S}/>
      <rect x="50" y="92" width="10" height="10" fill="${C.metalD}" ${S}/>
      <rect x="36" y="130" width="26" height="8" rx="2" fill="${C.metalD}" ${S}/>
      ${tool('handbohrer', 70, 6, 1)}
      <rect x="121" y="88" width="14" height="7" fill="#7ec8e3" ${S1}/>
      <path d="M170 26 A30 30 0 0 1 172 78" fill="none" stroke="${C.greenD}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M165 72 L172 79 L177 70" fill="none" stroke="${C.greenD}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      `;
  },
  segel() {
    return `${tableTop(112)}${boatSide(20, 90)}
      <path d="M74 -50 L74 -44 M74 -22 L74 -16" transform="translate(20 90)" stroke="${C.line}" stroke-width="2.4"/>
      ${tool('leim', 136, 40, 0.55, 20)}`;
  },
  boot() {
    return `<rect x="0" y="0" width="200" height="140" fill="${C.sky}"/>
      ${sun(168, 30)}
      ${boatSide(22, 98)}
      <path d="M0 108 Q12 102 25 108 T50 108 T75 108 T100 108 T125 108 T150 108 T175 108 T200 108 L200 140 L0 140 Z" fill="${C.water}" ${S}/>
      <path d="M20 124 Q30 120 40 124 M120 128 Q130 124 140 128" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`;
  },
  nageln() {
    return `${tableTop(112)}
      ${board(84, 60, 16, 52, C.wood, true)}
      ${board(40, 44, 120, 16)}
      <line x1="92" y1="22" x2="92" y2="46" stroke="${C.metalD}" stroke-width="3.4" stroke-linecap="round"/>
      <line x1="85" y1="22" x2="99" y2="22" stroke="${C.line}" stroke-width="3.4" stroke-linecap="round"/>
      <g transform="rotate(-25 92 34)"><rect x="56" y="30" width="34" height="5" rx="2" fill="${C.green}" ${S1}/><rect x="56" y="36" width="34" height="5" rx="2" fill="${C.green}" ${S1}/><rect x="70" y="28" width="6" height="15" rx="2" fill="${C.metal}" ${S1}/></g>
      ${tool('hammer', 94, -14, 0.6, 35)}
      <path d="M104 14 L112 8 M106 22 L116 20" stroke="${C.greenD}" stroke-width="2.6" stroke-linecap="round"/>`;
  },
  rueckwand() {
    let nails = '';
    for (let i = 0; i <= 4; i++) {
      const p = 56 + i * 22;
      nails += `<circle cx="${p}" cy="22" r="2" fill="${C.metalD}"/><circle cx="${p}" cy="110" r="2" fill="${C.metalD}"/>`;
      if (i > 0 && i < 4) nails += `<circle cx="56" cy="${22 + i * 22}" r="2" fill="${C.metalD}"/><circle cx="144" cy="${22 + i * 22}" r="2" fill="${C.metalD}"/>`;
    }
    return `<rect x="48" y="14" width="104" height="104" fill="${C.wood}" ${S}/>
      <rect x="50" y="16" width="100" height="100" fill="${C.ply}" ${S}/>
      <path d="M70 40 Q90 34 110 42 T140 40 M62 80 Q86 72 108 82 T142 78" fill="none" stroke="#d8c08a" stroke-width="2"/>
      ${nails}${tool('hammer', 132, 52, 0.62, -30)}`;
  },
  'bohren-akku'() {
    return `${tableTop(120)}
      <rect x="66" y="80" width="68" height="40" rx="2" fill="${C.hard}" ${S}/>
      <path d="M72 92 Q100 88 128 92 M72 108 Q102 104 128 108" fill="none" stroke="#a9733f" stroke-width="1.8"/>
      <rect x="142" y="62" width="7" height="78" fill="${C.metal}" ${S}/>
      <rect x="124" y="62" width="25" height="8" rx="2" fill="${C.metalD}" ${S}/>
      <rect x="126" y="70" width="8" height="10" fill="${C.metalD}" ${S}/>
      ${drillDown(100, 80, 0.85)}
      ${goggles(4, 4, 0.8)}`;
  },
  loecher() {
    const hs = [[68, 36, 4], [92, 34, 5.5], [118, 37, 3.5], [140, 35, 4.5], [78, 60, 6], [104, 58, 3.6], [130, 62, 5], [66, 86, 3.4], [90, 84, 4.6], [116, 88, 6], [140, 86, 3.4], [78, 108, 4.4], [104, 108, 3], [130, 106, 4.8]];
    let holes = '';
    for (const [x, y, r] of hs) holes += `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.dark}"/>`;
    return `<rect x="52" y="18" width="100" height="106" rx="3" fill="${C.hard}" ${S}/>
      <path d="M58 48 Q100 44 146 48 M58 74 Q100 70 146 74 M58 98 Q100 94 146 98" fill="none" stroke="#a9733f" stroke-width="1.8"/>
      ${holes}
      <path d="M86 78 L84 74 M95 80 L98 76 M86 90 L83 92" stroke="${C.dark}" stroke-width="1.4" stroke-linecap="round"/>
      <g transform="rotate(14 172 100)"><rect x="156" y="78" width="34" height="44" fill="${C.paper}" ${S}/></g>`;
  },
  bambus() {
    let out = '';
    for (let i = 0; i < 3; i++) {
      const y = 22 + i * 30;
      out += `<rect x="20" y="${y}" width="164" height="18" rx="4" fill="${C.bamboo}" ${S}/>
        <ellipse cx="22" cy="${y + 9}" rx="3" ry="7" fill="${C.dark}"/>
        <rect x="56" y="${y}" width="5" height="18" fill="${C.bambooD}" ${S1}/>
        <rect x="120" y="${y}" width="5" height="18" fill="${C.bambooD}" ${S1}/>`;
    }
    return out + dashed(40, 14, 40, 112, C.red) + dashed(128, 14, 128, 112, C.red) + measure(40, 120, 128, 120, '11 cm', 84, 136) +
      `<path d="M128 104 L123 106" stroke="${C.line}"/>` + label(160, 10, 'Knoten', 11) +
      `<path d="M150 13 L126 22" stroke="${C.line}" stroke-width="1.6" stroke-linecap="round"/>`;
  },
  hotel() {
    return `${hotelBox(50, 14, 1)}${flower(26, 100, '#e56b9a')}${flower(172, 96, '#8f6bd6')}${flower(186, 108, '#f4f4f4')}${bee(170, 40)}`;
  },
  'aufhaengen-hotel'() {
    return `<rect x="0" y="0" width="200" height="140" fill="${C.sky}"/>
      ${sun(30, 30)}
      <rect x="0" y="120" width="200" height="20" fill="${C.green}" ${S}/>
      <rect x="92" y="62" width="16" height="64" fill="${C.woodD}" ${S}/>
      ${hotelBox(70, 8, 0.6)}
      ${flower(40, 98, '#e56b9a')}${flower(150, 100, '#8f6bd6')}${flower(172, 104, '#f1c232')}
      ${bee(150, 50)}`;
  },
  'loch-zeichnen'() {
    return `${board(70, 14, 60, 112, C.wood, true)}
      ${dashed(70, 38, 130, 38)}${dashed(100, 26, 100, 52)}${cross(100, 38)}
      ${measure(150, 14, 150, 38, '6 cm', 172, 31)}
      ${measure(70, 66, 100, 66, '8 cm', 85, 82)}`;
  },
  'loch-bohren'() {
    return `${tableTop(114)}
      <rect x="36" y="100" width="128" height="14" fill="${C.woodD}" ${S}/>
      ${board(30, 86, 140, 14)}
      ${drillDown(100, 76, 0.8)}
      <rect x="92" y="74" width="16" height="12" rx="2" fill="${C.metalD}" ${S}/>
      ${goggles(4, 4, 0.8)}
      <circle cx="168" cy="38" r="24" fill="#fff" ${S}/>
      <circle cx="168" cy="38" r="11" fill="${C.dark}"/>
      ${label(168, 76, '32 mm')}`;
  },
  'boden-loecher'() {
    return `${board(16, 26, 96, 96)}
      <circle cx="30" cy="40" r="5" fill="${C.dark}"/><circle cx="98" cy="40" r="5" fill="${C.dark}"/>
      <circle cx="30" cy="108" r="5" fill="${C.dark}"/><circle cx="98" cy="108" r="5" fill="${C.dark}"/>
      ${tool('handbohrer', 114, 22, 0.85)}`;
  },
  'kasten-nest'() {
    return `${tableTop(126)}
      <rect x="56" y="6" width="88" height="120" fill="${C.wood}" ${S}/>${grainV(66, 6, 68, 112)}
      <rect x="56" y="6" width="10" height="120" fill="${C.woodD}" ${S}/>
      <rect x="134" y="6" width="10" height="120" fill="${C.woodD}" ${S}/>
      <rect x="66" y="112" width="68" height="14" fill="${C.woodD}" ${S}/>
      <circle cx="61" cy="117" r="2" fill="${C.metalD}"/><circle cx="139" cy="117" r="2" fill="${C.metalD}"/>
      ${tool('hammer', 140, 30, 0.55, -20)}`;
  },
  dach() {
    const screw = x => `<circle cx="${x}" cy="27" r="4" fill="${C.metal}" ${S1}/><path d="M${x - 2.5} 27 L${x + 2.5} 27 M${x} 24.5 L${x} 29.5" stroke="${C.line}" stroke-width="1.4"/>`;
    return `${tableTop(130)}${nestBox(70, 21, 0.82)}${screw(78)}${screw(136)}
      <path d="M78 4 L78 18 M72 12 L78 18 L84 12 M136 4 L136 18 M130 12 L136 18 L142 12" fill="none" stroke="${C.greenD}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  },
  nest() {
    return `<circle cx="40" cy="20" r="30" fill="${C.green}" opacity="0.55"/><circle cx="170" cy="14" r="34" fill="${C.green}" opacity="0.55"/>
      <rect x="88" y="0" width="30" height="140" fill="${C.bark}" ${S}/>
      <path d="M96 20 Q100 34 96 48 M110 70 Q106 86 110 100 M98 110 Q102 124 98 136" fill="none" stroke="#6b4325" stroke-width="2"/>
      ${nestBox(68, 18, 0.78)}${blueTit(158, 74, 1.1)}`;
  },
  'aufhaengen-nest'() {
    return `<rect x="0" y="0" width="200" height="140" fill="${C.sky}"/>
      ${sun(28, 26)}
      <rect x="0" y="124" width="200" height="16" fill="${C.green}" ${S}/>
      <rect x="120" y="-4" width="26" height="130" fill="${C.bark}" ${S}/>
      ${nestBox(102, 22, 0.5)}
      ${measure(104, 88, 104, 122, '2–3 m', 80, 110)}
      ${cat(30, 124)}`;
  },

  // ---------- Profi-Werkstatt ----------
  kubb() {
    let k = '';
    for (const x of [14, 40, 142, 168]) k += board(x, 80, 18, 34, C.wood, true);
    return `<rect x="0" y="0" width="200" height="140" fill="${C.sky}"/>
      ${sun(28, 28, 12)}
      <rect x="-4" y="112" width="208" height="32" fill="${C.green}" ${S}/>
      ${k}
      ${board(88, 48, 24, 66, C.wood, true)}
      <path d="M88 48 L88 64 L112 64 L112 48 L106 56 L100 48 L94 56 Z" fill="${C.yellow}" ${S}/>
      <g transform="rotate(-40 150 38)"><rect x="130" y="33" width="40" height="10" rx="5" fill="${C.woodD}" ${S}/></g>
      <path d="M126 30 Q120 42 128 52 M172 26 Q180 36 174 48" fill="none" stroke="${C.greenD}" stroke-width="2.4" stroke-linecap="round"/>`;
  },
  kappen() {
    return `${tableTop(112)}
      ${tool('kappsaege', 46, 20, 1)}
      ${board(2, 80, 196, 12)}
      ${dashed(90, 72, 90, 100, C.red)}
      ${goggles(4, 4, 0.7)}${earmuffs(150, 4, 0.7)}`;
  },
  staebe() {
    const rod = y => `<rect x="14" y="${y}" width="164" height="20" rx="10" fill="${C.wood}" ${S}/><ellipse cx="18" cy="${y + 10}" rx="4" ry="9" fill="${C.woodD}" ${S1}/>`;
    const stake = y => `<path d="M14 ${y} L150 ${y} L176 ${y + 6} L150 ${y + 12} L14 ${y + 12} Z" fill="${C.wood}" ${S}/>`;
    return `${rod(10)}${rod(38)}${stake(68)}${stake(88)}
      ${dashed(134, 4, 134, 106, C.red)}
      ${measure(14, 118, 134, 118, '', 0, 0)}${label(74, 136, '30 cm')}`;
  },
  schwingschleifen() {
    return `${tableTop(118)}
      ${board(66, 74, 68, 44, C.wood, true)}
      <rect x="52" y="82" width="14" height="36" rx="2" fill="${C.metalD}" ${S}/>
      <rect x="134" y="82" width="14" height="36" rx="2" fill="${C.metalD}" ${S}/>
      ${tool('schwingschleifer', 60, 10, 0.8)}
      ${motion(56, 144, 8)}
      <circle cx="40" cy="70" r="2" fill="#f3e1bd"/><circle cx="34" cy="62" r="1.6" fill="#f3e1bd"/><circle cx="162" cy="66" r="2" fill="#f3e1bd"/><circle cx="168" cy="74" r="1.6" fill="#f3e1bd"/>`;
  },
  krone() {
    return `${tableTop(126)}
      ${board(20, 96, 30, 30, C.wood, true)}${board(150, 96, 30, 30, C.wood, true)}
      ${board(76, 22, 48, 104, C.wood, true)}
      <path d="M76 22 L76 52 L124 52 L124 22 L112 36 L100 22 L88 36 Z" fill="${C.yellow}" ${S}/>
      <circle cx="100" cy="43" r="4" fill="${C.red}" ${S1}/>
      <g transform="rotate(35 150 50)">
        <rect x="146" y="10" width="8" height="50" rx="3" fill="${C.red}" ${S}/>
        <rect x="146" y="60" width="8" height="8" fill="${C.metal}" ${S1}/>
        <path d="M146 68 L154 68 L152 80 L148 80 Z" fill="${C.yellow}" ${S1}/>
      </g>`;
  },
  oelen() {
    return `${tableTop(118)}
      ${board(20, 84, 34, 34, C.wood, true)}${board(60, 84, 34, 34, C.wood, true)}
      <rect x="140" y="56" width="42" height="62" rx="4" fill="${C.green}" ${S}/>
      <rect x="138" y="50" width="46" height="9" rx="3" fill="${C.metalD}" ${S}/>
      <rect x="146" y="72" width="30" height="24" rx="3" fill="#fff" ${S1}/>
      ${label(161, 89, 'Öl', 13)}
      <path d="M30 34 Q56 20 86 34 Q100 54 82 68 Q56 78 34 64 Q22 50 30 34 Z" fill="#f2e6cf" ${S}/>
      <path d="M40 44 Q58 38 76 46 M42 58 Q60 52 78 58" fill="none" stroke="#d9c7a3" stroke-width="2"/>
      <path d="M104 40 L112 34 M106 52 L116 52" stroke="${C.greenD}" stroke-width="2.4" stroke-linecap="round"/>`;
  },
  'kubb-feld'() {
    let k = '';
    for (let i = 0; i < 5; i++) {
      const y = 32 + i * 19;
      k += `<rect x="25" y="${y - 5}" width="10" height="10" fill="${C.wood}" ${S1}/><rect x="165" y="${y - 5}" width="10" height="10" fill="${C.wood}" ${S1}/>`;
    }
    let stakes = '';
    for (const [x, y] of [[20, 20], [100, 20], [180, 20], [20, 120], [100, 120], [180, 120]]) stakes += `<circle cx="${x}" cy="${y}" r="4" fill="${C.red}" ${S1}/>`;
    return `<rect x="0" y="0" width="200" height="140" fill="${C.grass}"/>
      <rect x="20" y="20" width="160" height="100" fill="none" stroke="#fff" stroke-width="2.4" stroke-dasharray="6 5"/>
      <line x1="100" y1="20" x2="100" y2="120" stroke="#fff" stroke-width="2.4" stroke-dasharray="6 5"/>
      ${stakes}${k}
      <rect x="93" y="63" width="14" height="14" fill="${C.wood}" ${S}/><circle cx="100" cy="70" r="3" fill="${C.yellow}" ${S1}/>
      <g transform="rotate(-30 66 64)"><rect x="54" y="60" width="24" height="8" rx="4" fill="${C.woodD}" ${S1}/></g>
      <path d="M48 52 Q44 64 52 74" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
      ${label(100, 136, '8 m', 12)}<g transform="rotate(-90 10 70)">${label(10, 74, '5 m', 11)}</g>`;
  },
  teile() {
    return `${ply(12, 14, 96, 60)}${ply(120, 14, 68, 84)}${ply(12, 86, 96, 20)}
      <g font-family="ui-rounded, system-ui, sans-serif" font-weight="700" font-size="16" fill="#8b7a62" text-anchor="middle">
        <text x="60" y="50">A</text><text x="154" y="62">B</text><text x="60" y="101">C</text></g>
      ${pencil(118, 122, 200)}`;
  },
  teller() {
    return `${ply(60, 24, 80, 100)}
      <circle cx="92" cy="56" r="32" fill="#fff" opacity="0.55" stroke="${C.metalD}" stroke-width="2"/>
      <path d="M60 56 A32 32 0 0 1 92 24" fill="none" stroke="${C.red}" stroke-width="2.4" stroke-dasharray="6 5"/>
      <path d="M108 24 A32 32 0 0 1 140 56" fill="none" stroke="${C.red}" stroke-width="2.4" stroke-dasharray="6 5"/>
      ${cross(100, 40, 5)}
      ${measure(156, 24, 156, 40, '', 0, 0)}${label(178, 37, '4 cm', 12)}
      ${pencil(60, 56, 210)}`;
  },
  stichsaegen() {
    return sideBase(0) + tool('stichsaege', 144, 21.6, 0.6) + goggles(4, 4, 0.7) + earmuffs(48, 4, 0.6);
  },
  griffloch() {
    return forstner('25 mm', 9);
  },
  'forstner-30'() {
    return forstner('30 mm', 11);
  },
  'wangen-bohren'() {
    return `${tableTop(118)}
      <rect x="36" y="104" width="128" height="14" fill="${C.woodD}" ${S}/>
      ${ply(30, 76, 140, 14)}${ply(30, 90, 140, 14)}
      <rect x="150" y="62" width="7" height="70" fill="${C.metal}" ${S}/>
      <rect x="132" y="62" width="25" height="8" rx="2" fill="${C.metalD}" ${S}/>
      <rect x="134" y="70" width="8" height="6" fill="${C.metalD}" ${S}/>
      ${drillDown(90, 76, 0.8, 'bohrmaschine')}
      ${goggles(4, 4, 0.8)}
      ${label(170, 30, '10 mm')}`;
  },
  schrauben() {
    return `${ply(30, 16, 12, 60)}${ply(158, 16, 12, 60)}
      <rect x="42" y="74" width="116" height="3" fill="#fff"/>
      ${ply(30, 76, 140, 14)}
      <line x1="36" y1="90" x2="36" y2="58" stroke="${C.metalD}" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="164" y1="90" x2="164" y2="58" stroke="${C.metalD}" stroke-width="3"/>
      <rect x="160" y="89" width="8" height="3" fill="${C.metalD}"/>
      ${drillUp(36, 92, 0.5)}
      <path d="M62 120 L62 100 M56 106 L62 100 L68 106" fill="none" stroke="${C.greenD}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      ${tool('leim', 140, 94, 0.42, 20)}`;
  },
  fraesen() {
    return `${tableTop(118)}
      <path d="M14 84 L152 84 Q164 84 164 96 L164 118 L14 118 Z" fill="${C.ply}" ${S}/>
      <path d="M20 94 L158 94 M20 104 L162 104" stroke="#cdb37a" stroke-width="1"/>
      ${tool('kantenfraese', 129, 31, 0.7)}
      <path d="M176 80 Q182 76 180 70 M184 92 Q190 90 192 84 M172 100 Q178 102 182 98" fill="none" stroke="${C.woodD}" stroke-width="2" stroke-linecap="round"/>
      ${goggles(4, 4, 0.7)}${earmuffs(48, 4, 0.6)}`;
  },
  griff() {
    return `${tableTop(122)}${trageSide(-34, false)}
      <path d="M150 30 L104 30 M112 23 L104 30 L112 37" fill="none" stroke="${C.greenD}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      ${tool('leim', 160, 2, 0.4, 25)}`;
  },
  trage() {
    return `${tableTop(122)}${trageSide(0, true)}`;
  },
  wangen() {
    return `${ply(60, 20, 80, 100)}
      <polygon points="60,20 76,20 60,36" fill="${C.line}" opacity="0.15"/>
      <polygon points="124,20 140,20 140,36" fill="${C.line}" opacity="0.15"/>
      ${dashed(60, 36, 76, 20, C.red)}${dashed(124, 20, 140, 36, C.red)}
      ${cross(80, 80, 5)}${cross(96, 36, 5)}${cross(80, 104, 4, C.blue)}${cross(120, 104, 4, C.blue)}
      ${label(166, 84, 'Achse', 11)}${label(170, 40, 'Anschlag', 11)}
      ${label(34, 116, 'hinten', 12)}
      <path d="M20 124 L58 124 M50 118 L58 124 L50 130" fill="none" stroke="${C.line}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
  },
  arm() {
    return `<path d="M16 50 L170 50 Q184 50 184 59.5 Q184 69 170 69 L16 69 Z" fill="${C.ply}" ${S}/>
      <circle cx="30.4" cy="59.5" r="5" fill="${C.dark}"/>
      <circle cx="121.6" cy="59.5" r="3" fill="${C.dark}"/>
      <circle cx="166" cy="59.5" r="14" fill="none" stroke="${C.metalD}" stroke-width="2" stroke-dasharray="4 3"/>
      ${measure(16, 36, 30.4, 36, '', 0, 0)}${label(23, 28, '3 cm', 11)}
      ${measure(16, 86, 121.6, 86, '', 0, 0)}${label(69, 104, '22 cm', 12)}
      ${label(166, 96, 'Becher', 11)}`;
  },
  leisten() {
    return `${ply(20, 30, 160, 80)}
      ${board(20, 30, 80, 18)}${board(20, 92, 80, 18)}
      ${board(150, 61, 20, 18)}
      <circle cx="40" cy="39" r="2.4" fill="${C.metalD}"/><circle cx="80" cy="39" r="2.4" fill="${C.metalD}"/>
      <circle cx="40" cy="101" r="2.4" fill="${C.metalD}"/><circle cx="80" cy="101" r="2.4" fill="${C.metalD}"/>
      <circle cx="160" cy="70" r="2.4" fill="${C.metalD}"/>
      ${measure(150, 122, 180, 122, '', 0, 0)}${label(165, 138, '5 cm', 11)}
      ${label(34, 20, 'hinten', 12)}`;
  },
  buchse() {
    return `${board(10, 56, 180, 60)}
      <circle cx="60" cy="86" r="9" fill="${C.dark}" ${S1}/>
      ${tool('gewindebuchse', 37, -4, 0.46)}
      <path d="M60 52 L60 64" stroke="${C.greenD}" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="140" cy="86" r="11" fill="${C.brass}" ${S}/>
      <polygon points="144.5,86 142.3,89.9 137.8,89.9 135.5,86 137.8,82.1 142.3,82.1" fill="${C.dark}"/>
      <path d="M140 86 L140 30 L176 30" fill="none" stroke="${C.line}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M140 86 L140 30 L176 30" fill="none" stroke="${C.metalD}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M118 104 A24 24 0 0 0 162 104" fill="none" stroke="${C.greenD}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M155 100 L162 104 L162 96" fill="none" stroke="${C.greenD}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  },
  katapult() {
    return `<rect x="0" y="0" width="200" height="140" fill="${C.sky}"/>
      ${tableTop(122)}<g transform="translate(12 15) scale(0.88)">${katapultSide({ bands: true, cup: true, ball: true })}</g>${cups(176, 122)}`;
  },
  'katapult-bau'() {
    return `${tableTop(122)}${katapultSide({ bands: false, cup: false })}
      <path d="M100 92 L170 92 M100 59 L170 59" stroke="${C.greenD}" stroke-width="2" stroke-dasharray="4 4"/>
      ${label(160, 86, 'Achse', 11)}${label(162, 53, 'Anschlag', 11)}`;
  },
  probeschuss() {
    return `<rect x="0" y="0" width="200" height="140" fill="${C.sky}"/>
      <rect x="-4" y="122" width="208" height="22" fill="#e8d3b0" ${S}/>
      <g transform="translate(0 49) scale(0.6)">${katapultSide({ bands: true, cup: true })}</g>
      <path d="M36 52 Q100 -14 166 70" fill="none" stroke="${C.pink}" stroke-width="2.2" stroke-dasharray="5 5"/>
      ${pompom(112, 22, 7)}
      ${cups(166, 122)}`;
  },
  // ---------- Etappe 2 ----------
  auto() {
    return `<rect x="0" y="0" width="200" height="140" fill="${C.sky}"/>
      <rect x="-4" y="118" width="208" height="26" fill="#d9c9a8" ${S}/>
      <g transform="translate(36 48)">${autoSide()}</g>
      <path d="M8 76 L28 76 M4 90 L26 90 M12 104 L30 104" stroke="${C.greenD}" stroke-width="2.6" stroke-linecap="round"/>`;
  },
  'auto-achsen'() {
    return `${board(20, 50, 160, 36)}
      ${cross(48, 74, 5)}${cross(152, 74, 5)}
      ${dashed(48, 50, 48, 86)}${dashed(152, 50, 152, 86)}
      ${measure(20, 104, 48, 104, '', 0, 0)}${label(34, 122, '3,5 cm', 11)}
      ${measure(152, 104, 180, 104, '', 0, 0)}${label(166, 122, '3,5 cm', 11)}
      ${measure(100, 74, 100, 86, '', 0, 0)}${label(100, 104, '1,5 cm', 11)}
      ${pencil(118, 40, 200)}`;
  },
  'auto-bohren'() {
    return `${tableTop(118)}
      <rect x="40" y="104" width="120" height="14" fill="${C.woodD}" ${S}/>
      ${board(56, 66, 88, 38, C.wood, true)}
      <rect x="150" y="52" width="7" height="80" fill="${C.metal}" ${S}/>
      <rect x="132" y="52" width="25" height="8" rx="2" fill="${C.metalD}" ${S}/>
      <rect x="134" y="60" width="8" height="6" fill="${C.metalD}" ${S}/>
      ${drillDown(88, 66, 0.8, 'bohrmaschine')}
      ${dashed(88, 70, 88, 102, C.red)}
      ${goggles(4, 4, 0.8)}
      ${label(172, 30, '10 mm')}`;
  },
  lochsaege() {
    let teeth = '';
    for (let x = 82; x < 118; x += 4) teeth += `L${x + 2} 94 L${x + 4} 90 `;
    return `${tableTop(118)}
      <rect x="36" y="104" width="128" height="14" fill="${C.woodD}" ${S}/>
      ${ply(30, 90, 140, 14)}
      ${drillDown(100, 58, 0.72, 'bohrmaschine')}
      <rect x="97" y="56" width="6" height="12" fill="${C.metalD}" ${S1}/>
      <rect x="82" y="66" width="36" height="24" fill="${C.metal}" ${S1}/>
      <path d="M82 90 ${teeth}" fill="none" stroke="${C.line}" stroke-width="1.4"/>
      ${goggles(4, 4, 0.8)}
      <circle cx="168" cy="40" r="20" fill="${C.ply}" ${S}/><circle cx="168" cy="40" r="3" fill="${C.dark}"/>
      <circle cx="150" cy="68" r="14" fill="${C.ply}" ${S1}/><circle cx="150" cy="68" r="2.4" fill="${C.dark}"/>`;
  },
  raeder() {
    let w = '';
    for (const [x, y] of [[36, 46], [84, 46], [36, 96], [84, 96]]) w += `<circle cx="${x}" cy="${y}" r="21" fill="${C.ply}" ${S}/><circle cx="${x}" cy="${y}" r="12" fill="none" stroke="#d8c08a" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="5" fill="${C.dark}"/>`;
    return `${w}
      <rect x="122" y="40" width="70" height="12" rx="6" fill="${C.hard}" ${S}/>
      <path d="M128 66 L172 66" stroke="${C.greenD}" stroke-width="2.4"/>
      ${label(158, 88, '8 mm', 14)}
      <circle cx="158" cy="114" r="12" fill="#fff" ${S}/><circle cx="158" cy="114" r="5" fill="${C.dark}"/>`;
  },
  'auto-kabine'() {
    return `${tableTop(118)}
      <g transform="translate(30 55)">${autoSide({ wheels: false, cabinLift: 22 })}</g>
      <path d="M92 86 L144 86" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M92 86 L144 86" stroke="#e8e2d0" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="3 3"/>
      <path d="M170 40 L170 76 M163 69 L170 76 L177 69" fill="none" stroke="${C.greenD}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      ${tool('leim', 4, 20, 0.45, -20)}`;
  },
  'auto-raeder'() {
    return `${tableTop(118)}
      <rect x="40" y="76" width="122" height="8" rx="4" fill="${C.hard}" ${S}/>
      ${board(65, 50, 70, 45, C.wood, true)}
      <rect x="47" y="55" width="15" height="50" rx="3" fill="${C.ply}" ${S}/>
      <rect x="135.5" y="56" width="3" height="48" fill="#bba98a" ${S1}/>
      <rect x="150" y="55" width="15" height="50" rx="3" fill="${C.ply}" ${S}/>
      <path d="M190 80 L172 80 M178 74 L172 80 L178 86" fill="none" stroke="${C.greenD}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      ${label(137, 40, 'Pappe', 11)}<path d="M137 44 L137 54" stroke="${C.line}" stroke-width="1.5"/>`;
  },
  murmelbahn() {
    return `${murmelBoard(58, 7, 2.1)}`;
  },
  'murmel-zeichnen'() {
    let t = '';
    const s = 2.1;
    for (const [l, r, y1, y2] of [['8', '12', 8, 12], ['24', '20', 24, 20], ['32', '36', 32, 36], ['48', '44', 48, 44], ['56', '56', 56, 56]]) {
      t += label(46, 7 + y1 * s + 4, l, 10) + label(154, 7 + y2 * s + 4, r, 10);
    }
    return `${murmelBoard(58, 7, 2.1, { parts: false, lines: true, marbles: false })}${t}${pencil(146, 112, 210)}`;
  },
  'murmel-bohren'() {
    return `${murmelBoard(58, 7, 2.1, { parts: false, lines: true, holes: true, marbles: false })}${tool('akkubohrer', 138, 60, 0.55, 0)}`;
  },
  lippe() {
    let tape = '';
    for (const x of [44, 94, 144]) tape += `<rect x="${x}" y="30" width="14" height="70" fill="#f4ecc8" opacity="0.9" ${S1}/>`;
    return `${board(20, 40, 160, 50)}
      <rect x="20" y="80" width="160" height="10" rx="5" fill="${C.hard}" ${S}/>
      ${tape}
      <rect x="30" y="118" width="40" height="18" fill="${C.wood}" ${S1}/>
      <circle cx="65" cy="113" r="5" fill="${C.hard}" ${S1}/>
      <circle cx="45" cy="111" r="6.5" fill="${C.blue}" ${S1}/>
      <rect x="22" y="100" width="6" height="36" fill="${C.ply}" ${S1}/>
      ${label(128, 124, 'Rinne für die Murmel', 11)}`;
  },
  wand() {
    return `<rect x="0" y="0" width="200" height="140" fill="#efe6d6"/>
      ${murmelBoard(66, 10, 1.9, { marbles: false })}
      <rect x="64" y="2" width="80" height="9" rx="2" fill="${C.yellow}" ${S1}/>
      <rect x="98" y="3.5" width="12" height="6" rx="3" fill="#cdeccf" stroke="${C.line}" stroke-width="1"/>
      <circle cx="104" cy="6.5" r="1.8" fill="#fff"/>
      <circle cx="80" cy="30" r="2.4" fill="${C.metalD}"/><circle cx="128" cy="30" r="2.4" fill="${C.metalD}"/>`;
  },
  schatzkiste() {
    return `${tableTop(118)}
      <polygon points="44,66 156,66 148,22 52,22" fill="#d9c08f" ${S}/>
      <path d="M60 30 Q100 26 140 30" fill="none" stroke="#c4a873" stroke-width="1.6"/>
      <circle cx="74" cy="66" r="9" fill="${C.yellow}" ${S1}/><circle cx="92" cy="62" r="9" fill="${C.yellow}" ${S1}/><circle cx="110" cy="66" r="9" fill="${C.yellow}" ${S1}/>
      <polygon points="126,56 134,62 126,70 118,62" fill="${C.red}" ${S1}/><polygon points="140,60 146,65 140,70 134,65" fill="${C.blue}" ${S1}/>
      ${ply(40, 66, 120, 52)}
      <rect x="92" y="74" width="16" height="12" rx="3" fill="${C.brass}" ${S1}/>
      <path d="M30 40 L36 34 M30 34 L36 40 M170 34 L176 28 M170 28 L176 34" stroke="${C.yellow}" stroke-width="2.6" stroke-linecap="round"/>`;
  },
  diagonale() {
    return `<rect x="40" y="26" width="120" height="84" fill="${C.ply}" ${S}/>
      <rect x="46" y="32" width="108" height="72" fill="#fff" ${S1}/>
      <line x1="46" y1="32" x2="154" y2="104" stroke="${C.greenD}" stroke-width="2.6" stroke-dasharray="6 4"/>
      <line x1="154" y1="32" x2="46" y2="104" stroke="${C.blue}" stroke-width="2.6" stroke-dasharray="6 4"/>
      ${label(100, 132, 'gleich lang? Dann ist sie rechtwinklig!', 11)}`;
  },
  scharnier() {
    let holes = '';
    for (let x = 42; x <= 158; x += 23) holes += `<circle cx="${x}" cy="77" r="2" fill="${C.dark}"/>`;
    let k = '';
    for (let x = 52; x < 168; x += 14) k += `<line x1="${x}" y1="84" x2="${x}" y2="90" stroke="${C.line}" stroke-width="1.2"/>`;
    return `${ply(20, 70, 160, 20)}
      ${ply(20, 90, 160, 44)}
      <rect x="33" y="71" width="134" height="13" fill="${C.metal}" ${S1}/>${holes}
      <rect x="33" y="84" width="134" height="6" rx="3" fill="${C.metalD}" ${S1}/>${k}
      ${measure(20, 56, 33, 56, '', 0, 0)}${label(26, 48, '2,5 cm', 10)}
      ${measure(167, 56, 180, 56, '', 0, 0)}${label(174, 48, '2,5 cm', 10)}
      ${label(100, 116, 'Rückwand', 12)}`;
  },
  deckel() {
    return `${tableTop(118)}
      ${ply(50, 82, 60, 36)}
      ${ply(110, 22, 5, 60)}
      <circle cx="112" cy="82" r="3" fill="${C.metalD}" ${S1}/>
      <rect x="106" y="58" width="4" height="22" fill="${C.metal}" ${S1}/>
      ${tool('akkubohrer', 52, 31, 0.55)}
      <path d="M150 40 Q160 70 130 88" fill="none" stroke="${C.greenD}" stroke-width="2.4" stroke-dasharray="5 4"/>
      <path d="M136 80 L130 88 L140 90" fill="none" stroke="${C.greenD}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  },
  kordel() {
    return `${tableTop(118)}
      ${ply(50, 82, 60, 36)}
      <g transform="rotate(100 110 82)">${ply(50, 77.5, 60, 4.5)}</g>
      <path d="M95 91 Q101 82 114.8 67.6" fill="none" stroke="${C.red}" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="95" cy="91" r="3" fill="${C.red}" ${S1}/><circle cx="114.8" cy="67.6" r="3" fill="${C.red}" ${S1}/>
      ${label(150, 104, '5 mm', 12)}`;
  },
  hocker() {
    return `${tableTop(126)}
      <path d="M44 26 L156 26 L156 126 L132 126 A40 40 0 0 0 68 126 L44 126 Z" fill="${C.ply}" ${S}/>
      <path d="M58 50 Q100 44 142 50 M56 80 Q100 74 144 80" fill="none" stroke="#d8c08a" stroke-width="1.6"/>
      <rect x="40" y="19" width="120" height="8" rx="3" fill="${C.ply}" ${S}/>
      <rect x="46" y="124" width="18" height="4" fill="${C.dark}"/><rect x="136" y="124" width="18" height="4" fill="${C.dark}"/>`;
  },
  bein() {
    return `${ply(44, 20, 112, 100)}
      <circle cx="100" cy="144" r="40" fill="#fff" opacity="0.6" stroke="${C.metalD}" stroke-width="2"/>
      <path d="M68 120 A40 40 0 0 1 132 120" fill="none" stroke="${C.red}" stroke-width="2.4" stroke-dasharray="6 5"/>
      <circle cx="68" cy="120" r="3.2" fill="${C.red}"/><circle cx="132" cy="120" r="3.2" fill="${C.red}"/>
      ${measure(44, 10, 68, 10, '', 0, 0)}${label(30, 14, '6 cm', 11)}
      ${measure(132, 10, 156, 10, '', 0, 0)}${label(172, 14, '6 cm', 11)}
      ${pencil(132, 120, 300)}`;
  },
  langloch() {
    return `${ply(20, 14, 160, 112)}
      ${dashed(20, 70, 180, 70, C.woodDD)}
      <circle cx="86" cy="70" r="12" fill="${C.dark}"/><circle cx="114" cy="70" r="12" fill="${C.dark}"/>
      ${dashed(86, 58, 114, 58, C.red)}${dashed(86, 82, 114, 82, C.red)}
      ${tool('stichsaege', 120, 8, 0.45)}`;
  },
  'hocker-brett'() {
    return `${tableTop(122)}
      <rect x="30" y="52" width="6" height="70" fill="${C.ply}" ${S}/>
      <rect x="164" y="52" width="6" height="70" fill="${C.ply}" ${S}/>
      ${ply(36, 52, 128, 22)}
      <path d="M32 52 L168 52" stroke="#fff" stroke-width="3"/>
      ${ply(30, 22, 140, 6)}
      <path d="M60 4 L60 18 M54 12 L60 18 L66 12 M140 4 L140 18 M134 12 L140 18 L146 12" fill="none" stroke="${C.greenD}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  },
  // ---------- Etappe 3 ----------
  muehle() {
    let side = '';
    for (let i = 0; i < 4; i++) side += stone(20, 30 + i * 22, 9, false) + stone(180, 30 + i * 22, 9, true);
    return `${muehleBoard(40, 10, 4, { stones: true })}${side}`;
  },
  'muehle-zeichnen'() {
    let t = '';
    for (const [d, txt] of [[2, '2 cm'], [6, '6 cm'], [10, '10 cm']]) {
      const y = 12 + d * 3.9;
      t += `<path d="M${50 + d * 3.9 - 3} ${y} L30 ${y}" stroke="${C.greenD}" stroke-width="1.6" stroke-dasharray="3 2"/>` + label(18, y + 4, txt, 10);
    }
    return `${muehleBoard(50, 12, 3.9, { lines: 'pencil', holes: false, crosses: true })}${t}${pencil(172, 132, 225)}`;
  },
  'muehle-bohren'() {
    return `${tableTop(118)}
      <rect x="36" y="104" width="128" height="14" fill="${C.woodD}" ${S}/>
      ${ply(30, 90, 140, 14)}
      ${drillDown(100, 92, 0.8, 'bohrmaschine')}
      <rect x="99" y="82" width="12" height="5" rx="1" fill="${C.yellow}" ${S1}/>
      ${goggles(4, 4, 0.8)}
      <circle cx="166" cy="40" r="26" fill="#fff" ${S}/>
      ${ply(146, 38, 40, 14)}
      <rect x="160" y="37" width="12" height="5" fill="${C.dark}"/>
      ${label(166, 82, '3 mm tief', 12)}`;
  },
  'muehle-linien'() {
    return `${muehleBoard(30, 10, 4, { lines: 'ink', holes: true })}
      <g transform="rotate(-35 156 110)">
        <rect x="156" y="104" width="40" height="12" rx="3" fill="${C.dark}" ${S1}/>
        <polygon points="156,107 147,110 156,113" fill="${C.dark}"/>
        <rect x="184" y="104" width="12" height="12" rx="3" fill="#fff" ${S1}/>
      </g>`;
  },
  'muehle-steine'() {
    let d = '';
    [[146, 30], [174, 30], [146, 58], [174, 58], [146, 86], [174, 86]].forEach(([x, y], i) => { d += stone(x, y, 11, i % 2 === 1); });
    return `${tableTop(118)}
      <rect x="8" y="78" width="118" height="26" fill="${C.woodD}" ${S}/>
      <rect x="84" y="78" width="4" height="26" fill="${C.dark}"/>
      <rect x="2" y="84" width="128" height="20" rx="10" fill="${C.wood}" ${S}/>
      <ellipse cx="126" cy="94" rx="4" ry="9" fill="${C.woodD}" ${S1}/>
      <rect x="8" y="104" width="118" height="14" fill="${C.woodDD}" ${S}/>
      ${tool('saege', 43.5, 29.5, 0.75, -18)}
      ${dashed(86, 70, 86, 104, C.red)}
      ${d}${label(160, 110, '1 cm dick', 11)}`;
  },
  pflanzkasten() {
    return `<rect x="0" y="0" width="200" height="140" fill="${C.sky}"/>
      ${sun(172, 26, 12)}
      <rect x="-4" y="122" width="208" height="22" fill="${C.green}" ${S}/>
      ${pflanzFront(23, 124, 2.4, true)}`;
  },
  'pflanz-seite'() {
    const s = 2.4;
    const ox = 28;
    const oy = 20;
    const post = x => `<rect x="${x}" y="${oy}" width="${4.5 * s}" height="${32 * s}" fill="${C.woodD}" ${S}/>`;
    const hidden = x => `<rect x="${x}" y="${oy}" width="${4.5 * s}" height="${29 * s}" fill="none" stroke="${C.line}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
    let screws = '';
    for (const x of [ox + 5.4, ox + 138.6]) for (const y of [oy + 9, oy + 26, oy + 44, oy + 61]) screws += `<circle cx="${x}" cy="${y}" r="2.4" fill="${C.metalD}"/>`;
    return `${post(ox)}${post(ox + 133.2)}
      ${board(ox, oy, 144, 34.8)}${board(ox, oy + 34.8, 144, 34.8)}
      ${hidden(ox)}${hidden(ox + 133.2)}${screws}
      ${measure(ox, 112, ox + 144, 112, '', 0, 0)}${label(100, 130, '60 cm', 12)}
      ${label(186, 110, '3 cm', 10)}<path d="M166 93 L178 101" stroke="${C.line}" stroke-width="1.4"/>`;
  },
  'pflanz-kasten'() {
    return `${pflanzTop(23, 34, 2.4)}
      ${tool('winkel', 14, 80, 0.5)}
      ${tool('akkubohrer', 146, 94, 0.42)}
      ${label(100, 24, 'Ecken rechtwinklig?', 12)}`;
  },
  'pflanz-boden'() {
    return `${pflanzTop(17, 34, 2.6, { leisten: true, boden: true })}
      ${label(100, 22, 'Lücken für das Wasser', 12)}
      ${label(100, 122, 'Leisten unten an den langen Seiten', 11)}`;
  },
  'pflanz-folie'() {
    let dots = '';
    for (let y = 44; y < 116; y += 8) for (let x = 30; x < 172; x += 8) dots += `<circle cx="${x + ((y / 8) % 2) * 4}" cy="${y}" r="2.2" fill="#6b6b6b"/>`;
    return `${board(20, 26, 160, 92)}
      <rect x="24" y="38" width="152" height="80" fill="#4a4a4a" ${S1}/>${dots}
      ${measure(186, 26, 186, 38, '', 0, 0)}${label(186, 18, '2 cm', 10)}
      <g transform="rotate(-12 120 40)">
        <rect x="96" y="22" width="56" height="16" rx="5" fill="${C.red}" ${S}/>
        <rect x="98" y="38" width="52" height="8" rx="2" fill="${C.metalD}" ${S1}/>
      </g>`;
  },
  futterhaus() {
    return `<rect x="0" y="0" width="200" height="140" fill="${C.sky}"/>
      <path d="M-4 10 Q60 4 120 12 T204 8" fill="none" stroke="${C.bark}" stroke-width="9" stroke-linecap="round"/>
      <path d="M44.4 48 L47 31 L100 10 L153 31 L155.6 48" fill="none" stroke="${C.metalD}" stroke-width="1.8"/>
      ${futterSide(36, 122, 4, { rings: true })}
      ${blueTit(166, 102, 0.8)}`;
  },
  giebel() {
    const s = 4.6;
    const ox = 66;
    const oy = 16;
    const w = 14.5 * s;
    const yp = oy + 8 * s;
    return `${board(ox, oy, w, 23 * s, C.wood, true)}
      <polygon points="${ox},${oy} ${ox + w / 2},${oy} ${ox},${yp}" fill="${C.line}" opacity="0.15"/>
      <polygon points="${ox + w / 2},${oy} ${ox + w},${oy} ${ox + w},${yp}" fill="${C.line}" opacity="0.15"/>
      ${dashed(ox, yp, ox + w / 2, oy, C.red)}${dashed(ox + w / 2, oy, ox + w, yp, C.red)}
      <circle cx="${ox}" cy="${yp}" r="3.2" fill="${C.red}"/><circle cx="${ox + w}" cy="${yp}" r="3.2" fill="${C.red}"/><circle cx="${ox + w / 2}" cy="${oy}" r="3.2" fill="${C.red}"/>
      ${measure(ox + w + 14, oy + 23 * s, ox + w + 14, yp, '', 0, 0)}${label(ox + w + 38, oy + 70, '15 cm', 12)}
      ${label(ox + w / 2, oy - 4, 'Mitte', 10)}
      ${pencil(ox - 4, yp + 2, 215)}`;
  },
  'futter-boden'() {
    const s = 3.8;
    const ox = 39;
    const oy = 12;
    const X = v => ox + v * s;
    const Y = v => oy + v * s;
    let screws = '';
    for (const x of [5, 27]) for (const y of [4, 10.5, 19, 25.5]) screws += `<circle cx="${X(x)}" cy="${Y(y)}" r="2.2" fill="${C.metalD}"/>`;
    return `${board(X(0), Y(0), 32 * s, 14.5 * s)}${board(X(0), Y(15), 32 * s, 14.5 * s)}
      <rect x="${X(4)}" y="${Y(0)}" width="${2 * s}" height="${29.5 * s}" fill="none" stroke="${C.line}" stroke-width="1.4" stroke-dasharray="4 3"/>
      <rect x="${X(26)}" y="${Y(0)}" width="${2 * s}" height="${29.5 * s}" fill="none" stroke="${C.line}" stroke-width="1.4" stroke-dasharray="4 3"/>
      <rect x="${X(0)}" y="${Y(0)}" width="${32 * s}" height="${2 * s}" fill="${C.hard}" ${S1}/>
      <rect x="${X(0)}" y="${Y(27.5)}" width="${32 * s}" height="${2 * s}" fill="${C.hard}" ${S1}/>
      ${screws}
      <path d="M${X(12)} ${Y(14.2)} q3 5 0 7 q-3 -2 0 -7 Z M${X(20)} ${Y(14.2)} q3 5 0 7 q-3 -2 0 -7 Z" fill="${C.blue}" ${S1}/>
      ${label(X(16), 134, 'Spalt für das Regenwasser', 11)}`;
  },
  schlitz() {
    const s = 5;
    const ox = 34;
    const oy = 128;
    const X = v => ox + v * s;
    const Y = h => oy - h * s;
    const leiste = x => `<rect x="${X(x)}" y="${Y(15)}" width="${s}" height="${15 * s}" fill="${C.hard}" ${S1}/>`;
    return `<polygon points="${X(0)},${Y(0)} ${X(14.5)},${Y(0)} ${X(14.5)},${Y(15)} ${X(7.25)},${Y(22.25)} ${X(0)},${Y(15)}" fill="${C.wood}" ${S}/>
      ${grainV(X(0), Y(15), 14.5 * s, 15 * s)}
      ${leiste(0)}${leiste(1.7)}${leiste(11.8)}${leiste(13.5)}
      <circle cx="${X(1.35)}" cy="${Y(2)}" r="2" fill="${C.metalD}"/><circle cx="${X(13.15)}" cy="${Y(2)}" r="2" fill="${C.metalD}"/>
      <rect x="${X(12.95)}" y="${Y(21)}" width="2" height="${9 * s}" fill="#cfeaf5" stroke="${C.blue}" stroke-width="1.6"/>
      ${measure(X(0) - 10, Y(0), X(0) - 10, Y(2), '', 0, 0)}${label(X(0) - 18, Y(1) + 18, '2 cm', 10)}
      ${tool('hammer', 120, 34, 0.6, -20)}`;
  },
  'futter-giebel'() {
    return `${futterSide(36, 112, 4, { panes: false, roof: false, seeds: false })}
      ${measure(56, 70, 144, 70, '', 0, 0)}${label(100, 64, '22 cm', 12)}
      <path d="M52 8 L52 18 M46 12 L52 18 L58 12 M148 8 L148 18 M142 12 L148 18 L154 12" fill="none" stroke="${C.greenD}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  },
  'futter-scheiben'() {
    return `${futterSide(36, 112, 4, { roof: false, seeds: false, rand: false })}
      ${measure(150, 112, 150, 104, '', 0, 0)}${label(176, 112, '2 cm', 11)}
      <path d="M100 6 L100 40 M93 33 L100 40 L107 33" fill="none" stroke="${C.greenD}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  },
  'futter-dach'() {
    return `${futterSide(36, 126, 3.4, { open: true })}
      <path d="M176 18 Q186 40 172 52" fill="none" stroke="${C.greenD}" stroke-width="2.4" stroke-dasharray="5 4"/>
      <path d="M180 48 L172 52 L172 43" fill="none" stroke="${C.greenD}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
`;
  },
  'futter-platz'() {
    return `<rect x="0" y="0" width="200" height="140" fill="${C.sky}"/>
      <rect x="0" y="124" width="200" height="16" fill="${C.green}" ${S}/>
      <rect x="12" y="-4" width="22" height="130" fill="${C.bark}" ${S}/>
      <path d="M30 22 Q90 14 150 22" fill="none" stroke="${C.bark}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="150" cy="16" r="16" fill="${C.green}" opacity="0.55"/><circle cx="60" cy="10" r="18" fill="${C.green}" opacity="0.55"/>
      <path d="M69.4 55.3 L71 46 L100 21 L129 46 L130.6 55.3" fill="none" stroke="${C.metalD}" stroke-width="1.6"/>
      ${futterSide(64.8, 96, 2.2, { rings: true })}
      ${blueTit(136, 86, 0.5)}
      ${measure(142, 106, 142, 124, '', 0, 0)}${label(170, 118, 'mind. 1,5 m', 10)}
      ${cat(66, 124)}`;
  },
  bank() {
    return `<rect x="0" y="0" width="200" height="140" fill="${C.sky}"/>
      <rect x="-4" y="122" width="208" height="22" fill="${C.green}" ${S}/>
      ${bankFront(21, 126, 1.75)}
      ${flower(8, 100, C.pink)}${flower(192, 98, C.yellow)}`;
  },
  'bank-schraeg'() {
    return `${tableTop(118)}
      ${tool('kappsaege', 56, 4, 0.7)}
      <polygon points="25,72 175,72 181.4,96 31.4,96" fill="${C.wood}" ${S}/>
      ${grain(30, 72, 145, 24)}
      ${dashed(22, 60, 34.6, 108, C.red)}${dashed(172, 60, 184.6, 108, C.red)}
      <line x1="175" y1="60" x2="175" y2="108" stroke="${C.metalD}" stroke-width="1.6" stroke-dasharray="3 3"/>
      <path d="M175 64 A10 10 0 0 1 178 63.5" fill="none" stroke="${C.line}" stroke-width="1.6"/>
      ${label(188, 56, '15°', 12)}
      ${goggles(4, 4, 0.6)}${earmuffs(160, 4, 0.55)}`;
  },
  'bank-seite'() {
    return `<rect x="-4" y="120" width="208" height="24" fill="#e8d3b0" ${S}/>${bankSide(62, 120, 1.7, { seat: false, lehne: false })}
      ${measure(62, 128, 106.3, 128, '', 0, 0)}${label(130, 134, '26 cm', 11)}
      ${measure(50, 120, 50, 109.8, '', 0, 0)}${label(32, 118, '6 cm', 11)}`;
  },
  'bank-bohren'() {
    return `<rect x="-4" y="120" width="208" height="24" fill="#e8d3b0" ${S}/>${bankSide(62, 120, 1.7, { seat: false, lehne: false, bolts: true })}
      ${tool('bohrmaschine', 120, 30, 0.7)}
      ${goggles(4, 4, 0.7)}`;
  },
  'bank-strebe'() {
    return `${bankFront(19, 132, 1.8, { seat: false, lehne: false })}
      <path d="M40 74 L40 98 M33 91 L40 98 L47 91 M160 74 L160 98 M153 91 L160 98 L167 91" fill="none" stroke="${C.greenD}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      ${label(100, 98, 'Längsstrebe', 11)}`;
  },
  'bank-sitz'() {
    const s = 1.8;
    const X = v => 19 + (v + 5) * s;
    let out = `<rect x="${X(0)}" y="20" width="${4.5 * s}" height="88" fill="none" stroke="${C.line}" stroke-width="1.4" stroke-dasharray="4 3"/>
      <rect x="${X(75.5)}" y="20" width="${4.5 * s}" height="88" fill="none" stroke="${C.line}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
    for (const y of [30, 51, 72]) {
      out += board(X(-5), y, 90 * s, 17);
      for (const x of [6.75, 73.25]) out += `<circle cx="${X(x)}" cy="${y + 5}" r="2" fill="${C.metalD}"/><circle cx="${X(x)}" cy="${y + 12}" r="2" fill="${C.metalD}"/>`;
    }
    return `${out}
      ${measure(X(-5), 104, X(0), 104, '', 0, 0)}${label(X(-2.5) + 4, 122, '5 cm', 11)}
      <path d="M130 48.5 L150 14" stroke="${C.line}" stroke-width="1.4"/>${label(164, 12, '0,5 cm', 11)}`;
  },
  'bank-lehne'() {
    return `<rect x="-4" y="120" width="208" height="24" fill="#e8d3b0" ${S}/>${bankSide(52, 124, 1.7)}
      <path d="M112 26 L136 20" stroke="${C.line}" stroke-width="1.4"/>${label(152, 22, '3 cm', 11)}
      ${tool('akkubohrer', 130, 50, 0.55)}`;
  },

  // ---- Etappe 4: Garderobe, Ständer, Ordner, Regal ----
  garderobe() {
    return `<rect x="0" y="0" width="200" height="140" fill="#efe6d6"/>
      ${garderobe(13, 14, 2.9)}
      <path d="M78 60 Q70 62 66 72 L58 112 L68 115 L72 96 L72 130 L102 130 L102 96 L106 115 L116 112 L108 72 Q104 62 96 60 Q87 68 78 60 Z" fill="${C.blue}" ${S}/>
      <path d="M87 65 L87 130" stroke="${C.line}" stroke-width="1.6"/>
      <circle cx="91" cy="80" r="1.6" fill="${C.yellow}"/><circle cx="91" cy="96" r="1.6" fill="${C.yellow}"/><circle cx="91" cy="112" r="1.6" fill="${C.yellow}"/>
      <path d="M156 74 Q165 52 174 74" fill="none" stroke="${C.line}" stroke-width="5"/><path d="M156 74 Q165 52 174 74" fill="none" stroke="${C.red}" stroke-width="2.4"/>
      <rect x="146" y="72" width="38" height="50" rx="12" fill="${C.red}" ${S}/>
      <rect x="152" y="96" width="26" height="20" rx="5" fill="#e57a66" ${S1}/><path d="M152 103 L178 103" stroke="${C.line}" stroke-width="1.5"/>`;
  },
  'garderobe-zeichnen'() {
    const X = v => 28 + v * 2.75;
    const Y = v => 34 + (20 - v) * 2.75;
    return `${board(X(0), Y(20), 165, 55)}
      ${dashed(X(0), Y(13), X(60), Y(13), C.metalD)}
      <path d="M${BERGE.map(([x, y]) => `${X(x)} ${Y(y)}`).join(' L')}" fill="none" stroke="${C.red}" stroke-width="2.6" stroke-dasharray="6 4" stroke-linejoin="round"/>
      ${measure(20, Y(0), 20, Y(13), '', 0, 0)}${label(22, 106, '13 cm', 12)}
      ${pencil(X(50), Y(18.8), -50)}`;
  },
  'garderobe-punkte'() {
    const s = 2.75;
    const X = v => 28 + v * s;
    const Y = v => 20 + (20 - v) * s;
    let t = '';
    for (const x of HAKEN) t += cross(X(x), Y(6), 4.5) + `<path d="M${X(x)} ${Y(0) + 4} L${X(x)} ${Y(0) + 12}" stroke="${C.greenD}" stroke-width="2"/>` + label(X(x), Y(0) + 24, String(x).replace('.', ','), 11);
    return `${board(X(0), Y(20), 60 * s, 20 * s)}
      <path d="M${BERGE.map(([x, y]) => `${X(x)} ${Y(y)}`).join(' L')}" fill="none" stroke="${C.metalD}" stroke-width="2" stroke-dasharray="5 4"/>
      ${dashed(X(0), Y(6), X(60), Y(6), C.metalD)}${t}
      ${cross(X(15), Y(10), 3, C.blue)}${cross(X(45), Y(10), 3, C.blue)}
      ${measure(20, Y(0), 20, Y(6), '', 0, 0)}${label(13, Y(8), '6 cm', 10)}
      ${label(110, 122, 'cm von links', 11)}`;
  },
  'forstner-20'() {
    return forstner('20 mm', 7.5);
  },
  'garderobe-wandloch'() {
    return `${tableTop(118)}
      <rect x="36" y="104" width="128" height="14" fill="${C.woodD}" ${S}/>
      <rect x="24" y="82" width="152" height="22" rx="2" fill="${C.wood}" ${S}/>${grain(24, 82, 152, 22)}
      <rect x="152" y="68" width="7" height="64" fill="${C.metal}" ${S}/>
      <rect x="134" y="68" width="25" height="8" rx="2" fill="${C.metalD}" ${S}/>
      <rect x="136" y="76" width="8" height="6" fill="${C.metalD}" ${S}/>
      ${drillDown(96, 84, 0.8, 'bohrmaschine')}
      ${goggles(4, 4, 0.8)}`;
  },
  'garderobe-malen'() {
    return `${garderobe(13, 20, 2.9, { hooks: false, holes: true })}
      <g transform="translate(118 74) rotate(40)"><rect x="18" y="-4" width="56" height="8" rx="4" fill="${C.yellow}" ${S}/><rect x="10" y="-5" width="10" height="10" fill="${C.metal}" ${S1}/><path d="M10 -5 Q-2 -3 -6 0 Q-2 3 10 5 Z" fill="#fff" ${S1}/></g>
      ${[['#fff', 24], ['#b5b0a6', 54], [C.grass, 84]].map(([c, x]) => `<ellipse cx="${x}" cy="112" rx="13" ry="5" fill="${c}" ${S1}/><path d="M${x - 13} 112 L${x - 11} 128 L${x + 11} 128 L${x + 13} 112" fill="${C.metal}" ${S1}/><path d="M${x - 13} 112 A13 5 0 0 0 ${x + 13} 112" fill="${c}" ${S1}/>`).join('')}`;
  },
  'garderobe-leimen'() {
    return `${tableTop(120)}
      <rect x="10" y="100" width="180" height="20" rx="2" fill="${C.wood}" ${S}/>${grain(10, 100, 180, 20)}
      <rect x="26" y="50" width="14" height="70" fill="${C.hard}" ${S}/>
      <rect x="93" y="36" width="14" height="70" fill="${C.hard}" ${S}/>
      <path d="M93 106 Q88 100 84 100 M107 106 Q112 100 116 100" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      <rect x="84" y="26" width="32" height="10" fill="${C.ply}" ${S}/>
      <rect x="86" y="8" width="28" height="18" rx="3" fill="${C.metalD}" ${S}/>
      <rect x="114" y="12" width="70" height="9" rx="4" fill="${C.woodDD}" ${S}/>
      <path d="M72 14 L72 34 M66 28 L72 34 L78 28" ${ARROW}/>
      ${tool('leim', 142, 44, 0.52, 0)}`;
  },
  'garderobe-wand'() {
    return `<rect x="0" y="0" width="200" height="140" fill="#efe6d6"/>
      ${garderobe(13, 44, 2.9)}${wasserwaage(60, 104)}
      ${label(100, 130, 'gerade?', 12)}`;
  },

  pult() {
    return `<rect x="-4" y="118" width="208" height="26" fill="#e8d3b0" ${S}/>
      ${pultFront(30, 14, 4, { sheet: true })}
      <path d="M100 95 Q98 108 110 118 Q130 130 176 126" fill="none" stroke="${C.line}" stroke-width="3" stroke-linecap="round"/>`;
  },
  'pult-stuetze'() {
    const s = 5.4;
    const X = v => 62 + v * s;
    const Y = v => 122 - v * s;
    return `${ply(X(0), Y(18), 16 * s, 18 * s)}
      <polygon points="${X(0)},${Y(0)} ${X(16)},${Y(0)} ${X(6.5)},${Y(18)}" fill="${C.wood}"/>
      ${dashed(X(0), Y(0), X(6.5), Y(18), C.red)}${dashed(X(6.5), Y(18), X(16), Y(0), C.red)}
      ${measure(X(0), 15, X(6.5), 15, '', 0, 0)}${label(X(3.25), 10, '6,5 cm', 11)}
      ${measure(50, Y(0), 50, Y(18), '18 cm', 26, 78)}
      ${label(X(8), 137, '16 cm', 11)}
      <text transform="translate(${X(4.6)} ${Y(6)}) rotate(-70)" font-size="12" font-weight="700" fill="${C.line}" font-family="ui-rounded, system-ui, sans-serif">vorne</text>
      ${pencil(X(6.5), Y(18), -25)}`;
  },
  'pult-platte'() {
    const s = 4.3;
    const cup = (cx, cy, hx) => `<path d="M${cx + hx * 15} ${cy - 7} Q${cx + hx * 30} ${cy} ${cx + hx * 15} ${cy + 7}" fill="none" stroke="${C.line}" stroke-width="8"/><path d="M${cx + hx * 15} ${cy - 7} Q${cx + hx * 30} ${cy} ${cx + hx * 15} ${cy + 7}" fill="none" stroke="${C.blue}" stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="17" fill="${C.blue}" ${S}/><circle cx="${cx}" cy="${cy}" r="12" fill="#fff" ${S1}/>`;
    return `${ply(25, 14, 35 * s, 25 * s)}
      ${cup(25 + 17, 14 + 17, 1)}
      <path d="M${25 + 35 * s - 17} 14 A17 17 0 0 1 ${25 + 35 * s} 31" fill="none" stroke="${C.red}" stroke-width="2.6" stroke-dasharray="5 4"/>
      ${pencil(25 + 35 * s - 5, 19, 125)}
      ${label(100, 112, 'unten', 12)}`;
  },
  'pult-rand'() {
    const s = 5;
    return `${tableTop(112)}
      <rect x="12" y="97" width="${35 * s}" height="15" fill="${C.woodD}" ${S1}/>
      <rect x="12" y="104.5" width="${35 * s}" height="7.5" fill="${C.ply}" ${S}/><rect x="93" y="96" width="13" height="8" fill="#fff"/>
      ${board(12, 97, 16 * s, 15)}${board(12 + 19 * s, 97, 16 * s, 15)}
      ${measure(92, 88, 107, 88, '', 0, 0)}${label(100, 80, '3 cm frei', 12)}
      ${tool('leim', 6, 18, 0.55, 0)}
      <g transform="translate(128 8)"><rect x="0" y="30" width="44" height="11" fill="${C.ply}" ${S}/><rect x="44" y="19" width="8" height="22" fill="${C.woodD}" ${S}/>
        <path d="M66 30 L56 30 M60 26 L56 30 L60 34" ${ARROW}/>${label(28, 12, 'von der Seite', 10)}</g>`;
  },
  'pult-loecher'() {
    const s = 4.4;
    const Y = v => 12 + (25 - v) * s;
    let t = '';
    for (const [y, txt] of [[3.75, '3,75'], [7, '7'], [11, '11'], [15, '15']]) t += `<path d="M36 ${Y(y)} L42 ${Y(y)}" stroke="${C.greenD}" stroke-width="2"/>` + label(19, Y(y) + 4, txt + ' cm', 10);
    return `${pultFront(42, 12, s, { ablage: false, crosses: true })}${t}
      ${goggles(2, 2, 0.7)}`;
  },
  'pult-stuetzen'() {
    return `${tableTop(122)}${pultSide(104, 122, 4.3, { ablage: false })}
      ${tool('akkubohrer', 42, 16, 0.6, 20)}
      ${goggles(4, 4, 0.7)}`;
  },
  'pult-ablage'() {
    return `${tableTop(122)}${pultSide(84, 122, 4.3)}
      <path d="M134 74 L112 82 M120 75 L112 82 L122 86" ${ARROW}/>${label(160, 72, 'von hinten', 12)}
      ${tool('leim', 2, 14, 0.5, 0)}`;
  },

  ordner() {
    return `${tableTop(130)}${ordnerFront(33, 130, 3.9)}`;
  },
  'ordner-wand'() {
    const s = 5.2;
    const X = v => 44 + v * s;
    const Y = v => 122 - v * s;
    return `${ply(X(0), Y(20), 23.5 * s, 20 * s)}
      <polygon points="${X(5)},${Y(20)} ${X(23.5)},${Y(20)} ${X(23.5)},${Y(10)}" fill="#fff" opacity="0.55"/>
      ${dashed(X(5), Y(20), X(23.5), Y(10), C.red)}
      ${measure(X(0), 13, X(5), 13, '', 0, 0)}${label(X(0) - 20, 17, '5 cm', 11)}
      ${measure(X(23.5) + 8, Y(0), X(23.5) + 8, Y(10), '', 0, 0)}${label(X(23.5) + 8, 136, '10 cm', 11)}
      ${label(X(4.5), Y(4), 'hinten', 11)}${label(X(20), Y(4), 'vorne', 11)}`;
  },
  'ordner-block'() {
    const s = 7;
    const X = v => 12 + v * s;
    let t = dashed(X(0), 104, X(25), 104, C.metalD);
    for (let i = 0; i < 8; i++) {
      const x = X(2 + 3 * i);
      t += i < 3 ? `<circle cx="${x}" cy="104" r="4.4" fill="${C.dark}"/>` : cross(x, 104, 3.6);
    }
    return `${board(X(0), 88, 25 * s, 32)}${t}
      ${drillDown(X(11), 102, 0.75, 'bohrmaschine')}
      <rect x="${X(11) - 5}" y="84" width="10" height="6" fill="${C.blue}" ${S1}/>
      <path d="M${X(11) + 8} 86 L122 70" stroke="${C.line}" stroke-width="1.4"/>${label(152, 68, 'Klebeband', 11)}
      ${measure(X(5), 128, X(8), 128, '', 0, 0)}${label(X(6.5), 139, '3 cm', 10)}
      ${goggles(4, 4, 0.8)}`;
  },
  'ordner-linien'() {
    const s = 5;
    const X = v => 25 + v * s;
    const Y = v => 126 - v * s;
    let t = '';
    [[0.75, '0,75'], [10.25, '10,25'], [19.75, '19,75'], [29.25, '29,25']].forEach(([x, txt]) => {
      t += dashed(X(x), Y(0), X(x), Y(20), C.metalD) + cross(X(x), Y(4), 4) + cross(X(x), Y(16), 4) + label(X(x), 18, txt, 11);
    });
    return `${ply(X(0), Y(20), 30 * s, 20 * s)}${t}
      ${label(100, 78, 'Rückwand', 13)}`;
  },
  'ordner-rueckwand'() {
    const s = 3.6;
    const X = v => 46 + v * s;
    let t = '';
    for (let i = 0; i < 4; i++) t += `<rect x="${X(i * 9.5)}" y="${122 - 23.5 * s}" width="${1.5 * s}" height="${23.5 * s}" fill="${C.ply}" ${S}/>`;
    for (let i = 0; i < 3; i++) t += label(X(5.5 + i * 9.5), 92, '8 cm', 10) + measure(X(1.9 + i * 9.5), 98, X(9.1 + i * 9.5), 98, '', 0, 0);
    return `${tableTop(122)}${t}
      ${ply(X(0), 122 - 25 * s, 30 * s, 1.5 * s)}
      ${drillDown(X(29.25), 32, 0.38)}
      ${goggles(4, 4, 0.8)}${label(84, 22, 'Rückwand', 12)}`;
  },
  'ordner-boden'() {
    const s = 4.4;
    const X = v => 24 + v * s;
    const Y = v => 20 + v * s; // von vorne (oben im Bild) nach hinten
    const ghost = (x, y, w, h) => `<rect x="${X(x)}" y="${Y(y)}" width="${w * s}" height="${h * s}" fill="none" stroke="${C.line}" stroke-width="1.3" stroke-dasharray="4 3"/>`;
    let t = ghost(0, 23.5, 30, 1.5) + ghost(30, 0, 4.5, 25);
    for (let i = 0; i < 4; i++) t += ghost(i * 9.5, 0, 1.5, 23.5) + dot(X(i * 9.5 + 0.75), Y(4)) + dot(X(i * 9.5 + 0.75), Y(18));
    t += dot(X(5.5), Y(24.25)) + dot(X(24.5), Y(24.25)) + dot(X(32.25), Y(6.5)) + dot(X(32.25), Y(18.5));
    return `${ply(X(0), Y(0), 34.5 * s, 25 * s)}${t}
      ${label(100, 14, 'vorne', 11)}${label(X(15), Y(12), 'von unten', 12)}`;
  },

  regal() {
    return `<rect x="0" y="0" width="200" height="140" fill="#efe6d6"/><rect x="-4" y="128" width="208" height="16" fill="${C.woodD}" ${S}/>
      ${regalFront(65, 134, 1.4, { items: true })}`;
  },
  'regal-seite'() {
    const s = 2.2;
    const X = v => 12 + v * s;
    const Y = v => 94 - v * s; // vorne ist unten im Bild
    let t = '';
    for (const [x, txt] of [[6.5, '6,5'], [38.5, '38,5'], [70.5, '70,5']]) {
      t += dashed(X(x), Y(0), X(x), Y(25), C.metalD) + cross(X(x), Y(5), 4) + cross(X(x), Y(19), 4) + label(X(x), 110, txt, 11);
    }
    for (const x of [55, 65]) t += cross(X(x), Y(22), 4, C.blue) + label(X(x), 32, String(x), 11);
    return `${ply(X(0), Y(25), 80 * s, 25 * s)}${t}
      ${label(X(22), Y(1.6), 'V vorne', 11)}${label(100, 128, 'cm von unten', 11)}
      <text transform="translate(8 82) rotate(-90)" font-size="11" font-weight="700" fill="${C.line}" font-family="ui-rounded, system-ui, sans-serif">unten</text>`;
  },
  'regal-bohren'() {
    return SCENE['wangen-bohren']().replace('10 mm', '7 mm');
  },
  'regal-leisten'() {
    const s = 3.3;
    const X = v => 22 + v * s;
    const Y = v => 106 - v * s; // vorne ist unten im Bild
    let t = '';
    for (const x of [0, 44]) {
      t += board(X(x), Y(23), 3 * s, 22 * s, C.wood, true);
      for (const y of [3, 12, 21]) t += dot(X(x + 1.5), Y(y));
    }
    return `${ply(X(0), Y(25), 47 * s, 25 * s)}${t}
      ${label(100, 60, 'Unterseite', 13)}${label(100, 98, 'V vorne', 11)}
      <path d="M36 ${Y(0.5)} L50 120" stroke="${C.line}" stroke-width="1.4"/>${label(72, 128, '1 cm frei', 11)}
      ${tool('akkubohrer', 148, 104, 0.38)}`;
  },
  'regal-ruecken'() {
    const s = 3.3;
    const X = v => 22 + v * s;
    const Y = v => 100 - v * s;
    let t = '';
    for (const x of [0, 44]) t += board(X(x), Y(16), 3 * s, 16 * s, C.wood, true) + dot(X(x + 1.5), Y(5.5)) + dot(X(x + 1.5), Y(10.5));
    return `${ply(X(0), Y(20), 47 * s, 20 * s)}${t}
      ${measure(X(6), Y(20), X(6), Y(16), '', 0, 0)}${label(X(6) + 30, Y(17), '4 cm frei', 11)}
      ${label(100, 82, 'Rückenbrett', 13)}${label(100, 116, 'unten', 11)}
      ${tool('leim', 150, 98, 0.4, 0)}`;
  },
  'regal-markieren'() {
    return `<rect x="96" y="52" width="60" height="60" fill="${C.wood}" ${S}/>${grain(96, 52, 60, 60)}
      <rect x="96" y="22" width="110" height="30" fill="${C.ply}" ${S}/>
      <rect x="66" y="6" width="30" height="130" fill="${C.ply}" ${S}/>
      <rect x="66" y="74" width="30" height="16" fill="${C.dark}"/>
      <path d="M12 75 L90 75 L97 82 L90 89 L12 89 Z" fill="${C.metal}" ${S}/>
      <path d="M24 75 L34 89 M40 75 L50 89 M56 75 L66 89 M72 75 L82 89" stroke="${C.metalD}" stroke-width="2"/>
      <circle cx="102" cy="82" r="3.4" fill="${C.red}"/>
      <path d="M24 62 A12 9 0 1 1 40 64 M34 60 L40 64 L42 57" ${ARROW}/>
      ${label(126, 100, 'Leiste', 12)}${label(150, 42, 'Boden', 12)}${label(40, 110, 'Seite', 12)}
      <path d="M54 106 L68 100" stroke="${C.line}" stroke-width="1.4"/>`;
  },
  'regal-bau'() {
    return `<rect x="0" y="0" width="200" height="140" fill="#e8d3b0"/>
      ${regalFront(65, 132, 1.5, { gap: 9, screws: false })}
      ${REGAL_B.map(b => { const y = 132 - (b - 1.5) * 1.5; return `<path d="M24 ${y} L42 ${y} M36 ${y - 5} L42 ${y} L36 ${y + 5} M182 ${y} L164 ${y} M170 ${y - 5} L164 ${y} L170 ${y + 5}" ${ARROW}/>`; }).join('')}`;
  },
  'regal-wand'() {
    return `<rect x="0" y="0" width="200" height="140" fill="#efe6d6"/><rect x="-4" y="130" width="208" height="14" fill="${C.woodD}" ${S}/>
      ${regalFront(65, 134, 1.42)}
      ${wasserwaage(66, 11, 68)}
      <rect x="76" y="22" width="7" height="8" fill="${C.metal}" ${S1}/><rect x="117" y="22" width="7" height="8" fill="${C.metal}" ${S1}/>
      <circle cx="32" cy="40" r="24" fill="#fff" ${S}/><path d="M24 24 L24 50 L46 50" fill="none" stroke="${C.line}" stroke-width="8" stroke-linejoin="round"/><path d="M24 24 L24 50 L46 50" fill="none" stroke="${C.metal}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="24" cy="32" r="1.6" fill="${C.line}"/><circle cx="38" cy="50" r="1.6" fill="${C.line}"/>
      <path d="M55 32 L78 26" stroke="${C.line}" stroke-width="1.4"/>${label(32, 78, 'Winkel', 11)}`;
  },
};

// ---------- Ausgabe ----------

export function art(id) {
  if (id === 'hugo') return svg('0 0 120 120', 'Hugo, der Holzwurm', hugoInner());
  if (id === 'hugo-check') return svg('0 0 120 120', 'Hugo mit Schutzbrille', hugoInner({ withGoggles: true }));
  if (id === 'hugo-profi') return svg('0 0 120 120', 'Hugo mit Schutzbrille und Gehörschutz', hugoInner({ withGoggles: true, withMuffs: true }));
  const f = SCENE[id];
  return f ? svg('0 0 200 140', '', f()) : '';
}

export function toolArt(id, name = '') {
  const f = TOOL[id];
  return f ? svg('0 0 100 100', name, f()) : '';
}
