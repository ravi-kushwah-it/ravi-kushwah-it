// Profile cards banane wali script. Ye ../profile-assets/*.svg banati hai.
//
// Text kaise badlein:
//   GitHub par: is file ko kholo, pencil icon dabao, neeche CONTENT hissa badlo,
//               "Commit changes" dabao. 1-2 minute mein GitHub Action cards
//               khud dobara bana dega (Actions tab mein progress dikhega).
//   Computer par: CONTENT badlo, phir chalao:  node build.mjs
//
// Photo badalni ho: isi folder mein photo.jpg replace karo (square photo).
// Naya tech icon: icons/ folder mein https://skillicons.dev/icons?i=NAAM&theme=dark
//   ko sk_NAAM.svg naam se save karo, phir ICON_SRC aur STACK mein jodo.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, '..', 'profile-assets');
const CACHE = path.join(HERE, 'cache');
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(CACHE, { recursive: true });

/* ───────────────────────────── CONTENT ───────────────────────────── */

const PROFILE = {
  first: 'Ravi',
  last: 'Kushwah',
  roles: ['Full Stack Developer', 'AI SaaS Developer', 'Software Automation Engineer'],
  tagline: 'Building intelligent software, creating digital products.',
  pills: [
    { icon: 'dot', label: 'Open to work' },
    { icon: 'shield', label: 'Learning cyber security' },
    { icon: 'sparkle', label: '16 products shipped' },
  ],
  motto: 'Code. Create. Innovate. Repeat.',
};

const ABOUT = {
  lines: [
    'I build full stack web apps and',
    'AI-powered SaaS products, from the',
    'database schema to the last pixel.',
    'Right now I am learning ethical',
    'hacking, so what I ship stays secure.',
  ],
  build: [
    { icon: 'code', label: 'Full stack web applications' },
    { icon: 'sparkle', label: 'AI SaaS products & automation' },
    { icon: 'server', label: 'REST APIs & secure backends' },
    { icon: 'cube', label: 'Canvas, WebGL & 3D experiences' },
    { icon: 'shield', label: 'Cyber security & ethical hacking' },
  ],
};

// Rows of the tech stack panel. Each row holds two groups.
const STACK = [
  [{ t: 'Languages', i: ['php', 'js', 'ts', 'py'] }, { t: 'Backend', i: ['node', 'express', 'ci'] }],
  [{ t: 'Frontend', i: ['html', 'css', 'react', 'next', 'bootstrap', 'tailwind', 'jquery'] }, { t: 'Databases', i: ['mysql', 'mongo'] }],
  [{ t: 'Tools', i: ['git', 'github', 'vscode', 'linux', 'apache'] }, { t: 'AI & automation', i: ['openai', 'gemini'] }],
  [{ t: 'Graphics & 3D', i: ['three', 'webgl'] }, { t: 'CMS & e-commerce', i: ['wp', 'woo'] }],
];

const PROJECT_GROUPS = [
  {
    title: 'AI & SaaS platforms',
    items: [
      ['AI Video Studio', 'AI video creation and', 'content generation', 'play', 0],
      ['AI Baby Podcast', 'AI-generated podcasts,', 'voices and audio', 'mic', 1],
      ['AIFunnels', 'AI marketing funnels', 'and automation', 'funnel', 2],
      ['Gumets AI', 'AI-focused digital', 'solutions platform', 'sparkle', 3],
      ['Smart AI Manager', 'Manage and automate', 'AI workflows', 'gear', 4],
      ['PLR Funnels', 'Marketing funnels with', 'PLR content', 'package', 5],
      ['SelfCloude', 'Cloud-based digital', 'platform', 'cloud', 0],
      ['PixaGuru', 'Creative and visual', 'content studio', 'palette', 3],
    ],
  },
  {
    title: 'Web apps & digital products',
    items: [
      ['BooklyProCo', 'Booking and business', 'management', 'calendar', 2],
      ['ChristmasSuite', 'Seasonal marketing', 'and creative suite', 'gift', 1],
      ['eAcademy', 'Online courses and', 'learning platform', 'cap', 0],
      ['WebWise', 'Web-based digital', 'solutions', 'globe', 4],
      ['PixelArmore', 'Digital design and', 'creative platform', 'grid', 3],
      ['ReelHire', 'Recruitment and hiring', 'management platform', 'briefcase', 5],
      ['eBook2Video', 'Turn eBooks into', 'video courses', 'book', 2],
      ['SWASTIK AI', 'Virtual AI workforce', 'for businesses', 'bot', 1, 'Own venture'],
    ],
  },
];

const SECURITY = {
  intro: 'Learning how attacks work, so I can build stronger defenses.',
  areas: [
    ['Web application security', 'OWASP Top 10', 80],
    ['Secure coding', 'Input validation & auth', 70],
    ['Network security', 'Protocols & firewalls', 50],
    ['Vulnerability assessment', 'Scanning & analysis', 40],
    ['Ethical hacking', 'Fundamentals & tools', 30],
    ['Cryptography', 'Encryption & hashing', 30],
    ['OSINT', 'Open source intelligence', 20],
  ],
  tools: [
    ['Kali Linux', 'i:kali'], ['Burp Suite', 'i:burp'],
    ['Nmap', 'g:radar'], ['Wireshark', 'i:wireshark'],
    ['Metasploit', 'g:terminal'], ['OWASP ZAP', 'i:owasp'],
    ['SQLMap', 'g:database'], ['Gobuster', 'g:search'],
    ['Hashcat', 'g:key'], ['John the Ripper', 'g:key'],
    ['Recon-ng', 'g:search'], ['Python scripts', 'i:py'],
  ],
};

const JOURNEY = [
  ['2020', 'Started', 'coding'],
  ['2021', 'Full stack', 'foundations'],
  ['2022', 'AI and', 'automation'],
  ['2023', 'Shipped SaaS', 'products'],
  ['2024', 'AI platforms &', 'automation'],
  ['2025', 'Started cyber', 'security'],
  ['2026', 'Building secure', 'AI products'],
];

/* ───────────────────────────── DESIGN TOKENS ───────────────────────────── */

const W = 1000;
const C = {
  void: '#030515', deep: '#060b26', panel: '#0a1336', card: '#0c1745',
  blue: '#2f7bff', cyan: '#22d3ee', sky: '#38bdf8', violet: '#8b5cf6', purple: '#a855f7',
  ink: '#eef3ff', soft: '#c5d1f2', muted: '#8f9dc6', green: '#34d399', track: '#16224f',
};
// Gradient pairs for the round project icons.
const DUOS = [
  [C.cyan, C.blue], [C.violet, C.blue], [C.blue, C.cyan],
  [C.purple, '#6366f1'], [C.cyan, C.violet], [C.blue, C.violet],
];
const FONT = "Manrope, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
const SCRIPT = "Caveat, 'Segoe Script', 'Comic Sans MS', cursive";

/* ───────────────────────────── GLYPHS (24×24, stroked) ───────────────────────────── */

const G = {
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17" cy="9" r="2.8"/><path d="M16.2 14.2c3 .3 5.3 2.5 5.3 5.8"/>',
  code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  sparkle: '<path d="M12 3l1.9 5.6 5.6 1.9-5.6 1.9L12 18l-1.9-5.6-5.6-1.9 5.6-1.9z"/><path d="M19 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6"/>',
  cube: '<path d="M12 2.5l8.5 4.8v9.4L12 21.5l-8.5-4.8V7.3z"/><path d="M3.5 7.3L12 12l8.5-4.7M12 12v9.5"/>',
  shield: '<path d="M12 2.8l7.5 2.9v5.6c0 4.8-3.2 8.6-7.5 9.9-4.3-1.3-7.5-5.1-7.5-9.9V5.7z"/><path d="M8.8 12l2.2 2.2 4.3-4.4"/>',
  play: '<path d="M8.5 5.5v13l10-6.5z"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
  funnel: '<path d="M3.5 4.5h17l-6.5 7.5v6l-4 2.5v-8.5z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  package: '<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9M7.8 5.2l8.5 4.6"/>',
  cloud: '<path d="M7 18.5h10.5a4 4 0 0 0 .4-8 6 6 0 0 0-11.6 1.2A3.5 3.5 0 0 0 7 18.5z"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2 0-1.4-1.3-1.6-1.3-2.9 0-1 .8-1.6 1.8-1.6H17a4 4 0 0 0 4-4C21 6.4 17 3 12 3z"/><path d="M7.5 11h.01M10 7h.01M15 7.5h.01"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M14 14h2M8 17.5h2"/>',
  gift: '<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8.5h14V12M12 8v12.5M12 8C10.5 4.5 6.5 4 6.5 6.5S10 8 12 8zm0 0c1.5-3.5 5.5-4 5.5-1.5S14 8 12 8z"/>',
  cap: '<path d="M2 9.5 12 5l10 4.5L12 14z"/><path d="M6 11.5V16c3.3 2.4 8.7 2.4 12 0v-4.5M22 9.5v5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18"/>',
  book: '<path d="M5 4.5h11a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11M10.5 7.5v3.5l3-1.75z"/>',
  bot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V5M9 13.5h.01M15 13.5h.01M9.5 17h5"/><circle cx="12" cy="4" r="1"/>',
  terminal: '<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M7 9.5l3 2.5-3 2.5M12.5 15H17"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8.5-8.5M16 7l2.5 2.5M14 9l2 2"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  database: '<ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>',
  radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12l6-6"/>',
  route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
};
const FILLED = new Set(['play']);

function glyph(name, x, y, size, stroke = '#fff', sw = 1.9) {
  const s = size / 24;
  const fill = FILLED.has(name) ? stroke : 'none';
  return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r3(s)})" fill="${fill}" stroke="${stroke}" stroke-width="${r3(sw / s)}" stroke-linecap="round" stroke-linejoin="round">${G[name]}</g>`;
}

/* ───────────────────────────── ICON TILES ───────────────────────────── */

const ICON_SRC = {
  php: 'sk_php', js: 'sk_js', ts: 'sk_ts', py: 'sk_py', html: 'sk_html', css: 'sk_css',
  react: 'sk_react', next: 'sk_nextjs', bootstrap: 'sk_bootstrap', tailwind: 'sk_tailwind',
  jquery: 'sk_jquery', node: 'sk_nodejs', express: 'sk_express', mysql: 'sk_mysql',
  mongo: 'sk_mongodb', three: 'sk_threejs', git: 'sk_git', github: 'sk_github',
  vscode: 'sk_vscode', linux: 'sk_linux', wp: 'sk_wordpress',
  ci: ['si_codeigniter', '#EF4223'], openai: ['si_openai_v9', '#FFFFFF'],
  gemini: ['si_googlegemini', '#A78BFA'], webgl: ['si_webgl', '#FFFFFF', 8.6],
  apache: ['si_apache', '#E8484F', 7], woo: ['si_woocommerce', '#C38BBB', 8.6],
  kali: ['si_kalilinux', '#6CC3FF', 7.4], burp: ['si_burpsuite', '#FF6633'],
  wireshark: ['si_wireshark', '#3FA9F5'], owasp: ['si_owasp', '#FFFFFF'],
};
const iconCache = {};
function iconData(key) {
  if (iconCache[key]) return iconCache[key];
  const src = ICON_SRC[key];
  if (!src) throw new Error('No icon for ' + key);
  let svg;
  if (typeof src === 'string') {
    const raw = fs.readFileSync(path.join(HERE, 'icons', src + '.svg'), 'utf8');
    const start = raw.indexOf('<svg', raw.indexOf('<g transform'));
    const end = raw.lastIndexOf('</g>');
    svg = raw.slice(start, end).trim();
  } else {
    const raw = fs.readFileSync(path.join(HERE, 'icons', src[0] + '.svg'), 'utf8');
    const ds = [...raw.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((m) => m[1]);
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><rect width="256" height="256" rx="60" fill="#242938"/><g transform="translate(${(256 - 24 * (src[2] || 6.1667)) / 2} ${(256 - 24 * (src[2] || 6.1667)) / 2}) scale(${src[2] || 6.1667})" fill="${src[1]}">${ds.map((d) => `<path d="${d}"/>`).join('')}</g></svg>`;
  }
  iconCache[key] = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
  return iconCache[key];
}
const icon = (key, x, y, size) => `<image href="${iconData(key)}" x="${r1(x)}" y="${r1(y)}" width="${size}" height="${size}"/>`;

/* ───────────────────────────── HELPERS ───────────────────────────── */

const r1 = (n) => Math.round(n * 10) / 10;
const r3 = (n) => Math.round(n * 1000) / 1000;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Every character drawn with a web font is recorded so the font can be subset to it.
const fontChars = new Map(); // "Family:weight" -> Set
let svgFonts = null; // fonts used by the SVG being built
function useFont(fam, w, s) {
  const k = `${fam}:${w}`;
  if (!fontChars.has(k)) fontChars.set(k, new Set());
  for (const ch of s) fontChars.get(k).add(ch);
  svgFonts.add(k);
}

/** Text. runs = string or [{s, fill, w}] */
function T(x, y, runs, o = {}) {
  const { size = 16, w = 400, fill = C.ink, anchor, ls, italic, fam = 'Manrope', extra = '' } = o;
  const list = typeof runs === 'string' ? [{ s: runs }] : runs;
  const famCss = fam === 'Caveat' ? SCRIPT : FONT;
  let inner = '';
  for (const r of list) {
    const rw = r.w ?? w;
    useFont(fam, rw, r.s);
    if (list.length === 1 && !r.fill && r.w == null && !r.dx) inner += esc(r.s);
    else inner += `<tspan${r.dx ? ` dx="${r.dx}"` : ''}${r.fill ? ` fill="${r.fill}"` : ''}${r.w != null ? ` font-weight="${r.w}"` : ''}>${esc(r.s)}</tspan>`;
  }
  return `<text x="${r1(x)}" y="${r1(y)}" font-family="${famCss}" font-size="${size}" font-weight="${w}" fill="${fill}"` +
    `${anchor ? ` text-anchor="${anchor}"` : ''}${ls != null ? ` letter-spacing="${ls}"` : ''}${italic ? ' font-style="italic"' : ''}${extra ? ' ' + extra : ''}>${inner}</text>`;
}
// Rough Manrope advance width, used only to size pills and cards.
const est = (s, size, w = 600) => s.length * size * (w >= 700 ? 0.53 : 0.5);

function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function mix(a, b, t) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
function ramp(cols, t) {
  if (cols.length === 1) return cols[0];
  const seg = Math.min(cols.length - 2, Math.floor(t * (cols.length - 1)));
  return mix(cols[seg], cols[seg + 1], t * (cols.length - 1) - seg);
}

/* ───────────────────────────── SHARED PIECES ───────────────────────────── */

let uid = 0;
let keyframes = [];

/** Glowing silk ribbon made of many thin sine lines; optionally drifts sideways forever. */
function ribbon({ x0 = 0, x1 = W, y, amp, L, n = 11, spread = 1.4, cols, sw = 1, op = 0.6, dur = 0, dir = 1, seed = 0, fade = [0.12, 0.88], H }) {
  const id = ++uid;
  const xa = dur && dir < 0 ? x0 - L : x0 - 10;
  const xb = dur && dir > 0 ? x1 + L : x1 + 10;
  let paths = '';
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0.5 : i / (n - 1);
    const a = amp * (0.55 + 0.45 * Math.sin(t * Math.PI));
    const ph = seed + t * spread;
    let d = '';
    for (let x = xa; x <= xb + 0.1; x += 8) {
      const yy = y + a * Math.sin((2 * Math.PI * x) / L + ph) + amp * 0.32 * Math.sin((4 * Math.PI * x) / L + seed * 1.3 + t * 0.7);
      d += (d ? 'L' : 'M') + r1(x) + ' ' + r1(yy);
    }
    const o = op * (0.3 + 0.7 * Math.sin(t * Math.PI));
    paths += `<path d="${d}" stroke="${ramp(cols, t)}" stroke-opacity="${r3(o)}"/>`;
  }
  let moving = `<g fill="none" stroke-width="${sw}">${paths}</g>`;
  if (dur) {
    keyframes.push(`@keyframes d${id}{from{transform:translateX(0)}to{transform:translateX(${dir > 0 ? -L : L}px)}}`);
    moving = `<g class="drift" style="animation:d${id} ${dur}s linear infinite">${moving}</g>`;
  }
  const defs = `<linearGradient id="rf${id}" gradientUnits="userSpaceOnUse" x1="${x0}" y1="0" x2="${x1}" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="${fade[0]}" stop-color="#fff"/><stop offset="${fade[1]}" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>` +
    `<mask id="rm${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect x="${x0}" y="0" width="${x1 - x0}" height="${H}" fill="url(#rf${id})"/></mask>`;
  return `<defs>${defs}</defs><g mask="url(#rm${id})" filter="url(#silk)">${moving}</g>`;
}

function stars(H, n, seed) {
  const rand = rng(seed);
  let s = '';
  for (let i = 0; i < n; i++) {
    const r = rand() < 0.12 ? 1.4 : 0.5 + rand() * 0.7;
    s += `<circle cx="${r1(rand() * W)}" cy="${r1(rand() * H)}" r="${r1(r)}" fill="${rand() < 0.3 ? '#a5c8ff' : '#fff'}" opacity="${r3(0.15 + rand() * 0.6)}"/>`;
  }
  return `<g>${s}</g>`;
}

const SHARED_DEFS = `
<linearGradient id="gBorder" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.cyan}"/><stop offset=".5" stop-color="${C.blue}"/><stop offset="1" stop-color="${C.violet}"/></linearGradient>
<linearGradient id="gIcon" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="24" y2="24"><stop offset="0" stop-color="${C.cyan}"/><stop offset="1" stop-color="${C.blue}"/></linearGradient>
<linearGradient id="gBar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.cyan}"/><stop offset=".55" stop-color="${C.blue}"/><stop offset="1" stop-color="${C.violet}"/></linearGradient>
<linearGradient id="gPanel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1a4d" stop-opacity=".82"/><stop offset="1" stop-color="#070e30" stop-opacity=".9"/></linearGradient>
<radialGradient id="gSpace" cx=".62" cy=".3" r=".85"><stop offset="0" stop-color="#0b1a52"/><stop offset=".5" stop-color="#060c2c"/><stop offset="1" stop-color="${C.void}"/></radialGradient>
<radialGradient id="gViolet"><stop offset="0" stop-color="#7c3aed" stop-opacity=".45"/><stop offset="1" stop-color="#7c3aed" stop-opacity="0"/></radialGradient>
<radialGradient id="gBlue"><stop offset="0" stop-color="${C.blue}" stop-opacity=".35"/><stop offset="1" stop-color="${C.blue}" stop-opacity="0"/></radialGradient>
<filter id="silk" x="-5%" y="-40%" width="110%" height="180%"><feGaussianBlur stdDeviation="1.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="blur8" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>
<filter id="shade" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur in="SourceAlpha" stdDeviation="6"/><feComponentTransfer><feFuncA type="linear" slope=".9"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;

function space(H, { seed = 1, nStars = 70, blobs = [] } = {}) {
  let b = '';
  for (const [cx, cy, r, g] of blobs) b += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${g})"/>`;
  return `<rect width="${W}" height="${H}" fill="url(#gSpace)"/>${b}${stars(H, nStars, seed)}`;
}

/** Glassy panel with a glowing gradient edge. */
function panel(x, y, w, h, r = 18) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="${C.blue}" stroke-width="3" opacity=".45" filter="url(#blur8)"/>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#gPanel)" stroke="url(#gBorder)" stroke-opacity=".75" stroke-width="1.3"/>`;
}
function card(x, y, w, h, r = 14) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${C.card}" fill-opacity=".85" stroke="${C.blue}" stroke-opacity=".35" stroke-width="1"/>`;
}
function heading(x, y, g, text, size = 24) {
  return glyph(g, x, y - size + 1, size + 4, 'url(#gIcon)', 2.1) + T(x + size + 14, y, text, { size, w: 800, ls: -0.3 });
}

function svgDoc(H, title, body, label) {
  const fonts = [...svgFonts];
  const style = `%%FONTS:${fonts.join(',')}%%
.drift{will-change:transform}
${keyframes.join('\n')}
@media (prefers-reduced-motion: reduce){.drift{animation:none!important}}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t">
<title id="t">${esc(title)}</title>
<style>${style}</style>
<defs>${SHARED_DEFS}
<clipPath id="frame"><rect width="${W}" height="${H}" rx="20"/></clipPath></defs>
<g clip-path="url(#frame)">${body}</g>
</svg>`;
}

function begin() { svgFonts = new Set(); keyframes = []; uid = 0; }

/* ───────────────────────────── 1. HEADER ───────────────────────────── */

function header() {
  begin();
  const H = 400;
  const photo = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(HERE, 'photo.jpg')).toString('base64');
  const px = 168, py = 196, pr = 116;
  let b = space(H, { seed: 7, nStars: 90, blobs: [[px, py, 250, 'gViolet'], [700, 120, 360, 'gBlue']] });

  // ribbons
  b += ribbon({ H, x0: 330, x1: W, y: 44, amp: 26, L: 560, n: 12, spread: 1.6, cols: [C.cyan, C.blue, C.sky], op: 0.7, dur: 34, seed: 0.4, fade: [0.25, 0.95] });
  b += ribbon({ H, x0: 0, x1: 470, y: 268, amp: 44, L: 430, n: 11, spread: 1.8, cols: [C.violet, C.blue, C.purple], op: 0.55, dur: 28, dir: -1, seed: 2.1, fade: [0.05, 0.7] });
  b += ribbon({ H, x0: 0, x1: W, y: 362, amp: 20, L: 620, n: 14, spread: 1.5, cols: [C.violet, C.blue, C.cyan, C.blue], op: 0.8, dur: 40, seed: 1.2, fade: [0.04, 0.96] });

  // photo + glowing ring
  b += `<defs><clipPath id="pc"><circle cx="${px}" cy="${py}" r="${pr}"/></clipPath>
<linearGradient id="gRing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.cyan}"/><stop offset=".55" stop-color="${C.blue}"/><stop offset="1" stop-color="${C.purple}"/></linearGradient>
<linearGradient id="gName" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.cyan}"/><stop offset="1" stop-color="${C.sky}"/></linearGradient></defs>`;
  b += `<circle cx="${px}" cy="${py}" r="${pr + 8}" fill="#050a24"/>`;
  b += `<image href="${photo}" x="${px - pr}" y="${py - pr}" width="${pr * 2}" height="${pr * 2}" clip-path="url(#pc)" preserveAspectRatio="xMidYMid slice"/>`;
  b += `<circle cx="${px}" cy="${py}" r="${pr + 6}" fill="none" stroke="url(#gRing)" stroke-width="12" opacity=".55" filter="url(#blur8)"/>`;
  b += `<circle cx="${px}" cy="${py}" r="${pr + 6}" fill="none" stroke="url(#gRing)" stroke-width="3.5"/>`;
  b += `<circle cx="${px}" cy="${py}" r="${pr + 18}" fill="none" stroke="url(#gRing)" stroke-width="1.2" stroke-opacity=".45" stroke-dasharray="70 14 6 14" transform="rotate(-30 ${px} ${py})"/>`;

  // text
  const tx = 330;
  b += T(tx, 148, [{ s: PROFILE.first + ' ' }, { s: PROFILE.last, fill: 'url(#gName)' }], { size: 66, w: 800, ls: -2 });
  const roleRuns = [];
  PROFILE.roles.forEach((r, i) => { if (i) roleRuns.push({ s: '|', fill: C.cyan, dx: 11 }); roleRuns.push({ s: r, dx: i ? 11 : 0 }); });
  b += T(tx + 2, 192, roleRuns, { size: 16.5, w: 700, fill: C.ink });
  b += T(tx + 2, 228, PROFILE.tagline, { size: 17, w: 500, italic: true, fill: C.soft });

  // pills
  let x = tx;
  for (const p of PROFILE.pills) {
    const w = Math.round(est(p.label, 14.5, 600) + 54);
    b += `<rect x="${x}" y="254" width="${w}" height="38" rx="19" fill="#0a1440" fill-opacity=".85" stroke="url(#gBorder)" stroke-width="1.3"/>`;
    if (p.icon === 'dot') b += `<circle cx="${x + 21}" cy="273" r="6" fill="${C.green}" filter="url(#glow)"/>`;
    else b += glyph(p.icon, x + 11, 263, 20, 'url(#gIcon)', 2);
    b += T(x + 38, 278, p.label, { size: 14.5, w: 600 });
    x += w + 12;
  }

  // </> mark
  b += `<g transform="translate(940 58)" fill="none" stroke="url(#gRing)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow)"><path d="M-16-15-31 0l15 15M16-15 31 0 16 15M7-20-7 20"/></g>`;

  // motto, signed over the bottom wave
  b += T(972, 350, PROFILE.motto, { fam: 'Caveat', size: 36, w: 700, anchor: 'end', fill: '#f4f7ff', extra: 'transform="rotate(-4 972 350)" filter="url(#shade)"' });

  return svgDoc(H, `${PROFILE.first} ${PROFILE.last}: ${PROFILE.roles.join(', ')}`, b);
}

/* ───────────────────────────── 2. ABOUT + STACK ───────────────────────────── */

function about() {
  begin();
  const H = 560;
  let b = space(H, { seed: 11, nStars: 60, blobs: [[120, 480, 260, 'gViolet'], [820, 80, 300, 'gBlue']] });
  b += ribbon({ H, x0: 0, x1: W, y: 548, amp: 14, L: 700, n: 10, cols: [C.blue, C.violet, C.cyan], op: 0.55, seed: 3 });

  // About me
  const lx = 20, ly = 20, lw = 392, lh = 520;
  b += panel(lx, ly, lw, lh);
  b += heading(lx + 26, ly + 50, 'users', 'About me');
  ABOUT.lines.forEach((l, i) => { b += T(lx + 26, ly + 96 + i * 25, l, { size: 15.5, w: 500, fill: C.soft }); });
  b += `<rect x="${lx + 26}" y="${ly + 236}" width="${lw - 52}" height="1.2" fill="url(#gBar)" opacity=".6"/>`;
  b += T(lx + 26, ly + 276, 'What I work on', { size: 15, w: 700, fill: C.cyan });
  ABOUT.build.forEach((it, i) => {
    const cy = ly + 314 + i * 42;
    b += `<circle cx="${lx + 42}" cy="${cy}" r="15" fill="#0d1d5a" stroke="url(#gBorder)" stroke-width="1.2"/>`;
    b += glyph(it.icon, lx + 33, cy - 9, 18, C.cyan, 2);
    b += T(lx + 70, cy + 5, it.label, { size: 15, w: 600 });
  });

  // Tech stack
  const rx = 428, ry = 20, rw = 552, rh = 520;
  b += panel(rx, ry, rw, rh);
  b += heading(rx + 26, ry + 50, 'code', 'Tech stack');
  const inner = rw - 52, gap = 14, size = 36, step = 44, ch = 92;
  STACK.forEach((row, ri) => {
    const y = ry + 76 + ri * (ch + gap);
    const need = row.map((g) => Math.max(32 + g.i.length * step - (step - size), est(g.t, 14, 700) + 34));
    const extra = (inner - gap * (row.length - 1) - need.reduce((a, c) => a + c, 0)) / row.length;
    let x = rx + 26;
    row.forEach((g, gi) => {
      const w = need[gi] + extra;
      b += card(x, y, w, ch);
      b += T(x + 16, y + 27, g.t, { size: 14, w: 700, fill: C.soft });
      g.i.forEach((k, ii) => { b += icon(k, x + 16 + ii * step, y + 40, size); });
      x += w + gap;
    });
  });

  return svgDoc(H, 'About me and tech stack', b);
}

/* ───────────────────────────── 3. PROJECTS ───────────────────────────── */

function projects() {
  begin();
  const cols = 4, gap = 14, pad = 24, cw = (W - pad * 2 - gap * (cols - 1)) / cols, chh = 104;
  let y = 92;
  const rows = PROJECT_GROUPS.reduce((a, g) => a + Math.ceil(g.items.length / cols), 0);
  const H = y + PROJECT_GROUPS.length * 40 + rows * (chh + gap) + 18;
  let b = space(H, { seed: 23, nStars: 70, blobs: [[880, 120, 320, 'gViolet'], [140, H - 80, 300, 'gBlue']] });
  b += ribbon({ H, x0: 380, x1: W, y: 40, amp: 18, L: 520, n: 10, cols: [C.cyan, C.blue, C.violet], op: 0.55, seed: 1.7, fade: [0.3, 0.95] });

  b += heading(pad, 58, 'code', 'Featured projects', 26);
  b += T(W - pad, 56, 'Built, shipped and running', { size: 14, w: 500, fill: C.muted, anchor: 'end' });

  for (const g of PROJECT_GROUPS) {
    b += `<rect x="${pad}" y="${y + 6}" width="4" height="18" rx="2" fill="url(#gBar)"/>`;
    b += T(pad + 14, y + 21, g.title, { size: 15.5, w: 700, fill: C.soft });
    y += 40;
    g.items.forEach((p, i) => {
      const [name, d1, d2, gl, duo, badge] = p;
      const cx = pad + (i % cols) * (cw + gap);
      const cy = y + Math.floor(i / cols) * (chh + gap);
      const [c1, c2] = DUOS[duo];
      const gid = `pg${g.title.length}_${i}`;
      b += `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>`;
      b += `<rect x="${r1(cx)}" y="${cy}" width="${r1(cw)}" height="${chh}" rx="16" fill="url(#gPanel)" stroke="${badge ? C.violet : C.blue}" stroke-opacity="${badge ? 0.9 : 0.45}" stroke-width="1.2"/>`;
      b += `<circle cx="${r1(cx + 36)}" cy="${cy + 54}" r="22" fill="${c2}" opacity=".45" filter="url(#blur8)"/>`;
      b += `<circle cx="${r1(cx + 36)}" cy="${cy + 54}" r="21" fill="url(#${gid})"/>`;
      b += glyph(gl, cx + 26, cy + 44, 20, '#fff', 2);
      const live = !badge;
      const st = badge || 'Live';
      b += `<circle cx="${r1(cx + cw - 16 - est(st, 11, 600) - 9)}" cy="${cy + 20}" r="3.5" fill="${live ? C.green : C.purple}"/>`;
      b += T(cx + cw - 14, cy + 24, st, { size: 11, w: 600, fill: live ? '#7ee8bd' : '#c9a7ff', anchor: 'end' });
      b += T(cx + 68, cy + 46, name, { size: 15.5, w: 800, ls: -0.2 });
      b += T(cx + 68, cy + 67, d1, { size: 12.5, w: 500, fill: C.muted });
      b += T(cx + 68, cy + 84, d2, { size: 12.5, w: 500, fill: C.muted });
    });
    y += Math.ceil(g.items.length / cols) * (chh + gap) + 8;
  }
  return svgDoc(H, 'Featured projects', b);
}

/* ───────────────────────────── 4. SECURITY ───────────────────────────── */

function security() {
  begin();
  const H = 478;
  let b = space(H, { seed: 31, nStars: 60, blobs: [[160, 120, 280, 'gBlue'], [860, 400, 300, 'gViolet']] });
  b += ribbon({ H, x0: 0, x1: W, y: 466, amp: 12, L: 640, n: 9, cols: [C.cyan, C.blue, C.violet], op: 0.5, seed: 0.8 });

  b += heading(24, 56, 'shield', 'Cyber security lab', 26);
  b += T(24, 88, SECURITY.intro, { size: 15, w: 500, fill: C.soft });
  // status pill
  const st = 'Currently learning', sw = Math.round(est(st, 13, 600) + 40);
  b += `<rect x="${W - 24 - sw}" y="32" width="${sw}" height="32" rx="16" fill="#0a1440" stroke="${C.green}" stroke-opacity=".7" stroke-width="1.2"/>`;
  b += `<circle cx="${W - 24 - sw + 18}" cy="48" r="5" fill="${C.green}" filter="url(#glow)"/>`;
  b += T(W - 24 - sw + 30, 52.5, st, { size: 13, w: 600, fill: '#b8f5dc' });

  // progress
  const lx = 20, ly = 110, lw = 556, lh = 348;
  b += panel(lx, ly, lw, lh);
  SECURITY.areas.forEach(([label, topic, pct], i) => {
    const y = ly + 42 + i * 45;
    const bx = lx + 24, bw = lw - 48;
    b += T(bx, y, label, { size: 14.5, w: 700 });
    b += T(bx + bw - 46, y, topic, { size: 12.5, w: 500, fill: C.muted, anchor: 'end' });
    b += T(bx + bw, y, pct + '%', { size: 14, w: 800, fill: C.cyan, anchor: 'end' });
    b += `<rect x="${bx}" y="${y + 10}" width="${bw}" height="7" rx="3.5" fill="${C.track}"/>`;
    b += `<rect x="${bx}" y="${y + 10}" width="${r1((bw * pct) / 100)}" height="7" rx="3.5" fill="url(#gBar)" filter="url(#glow)"/>`;
  });

  // tools
  const rx = 592, rw = 388;
  b += panel(rx, ly, rw, lh);
  b += T(rx + 24, ly + 40, 'Tools I practice with', { size: 15.5, w: 700, fill: C.soft });
  const cgap = 12, cw = (rw - 48 - cgap) / 2, chh = 38;
  SECURITY.tools.forEach(([name, ic], i) => {
    const x = rx + 24 + (i % 2) * (cw + cgap);
    const y = ly + 60 + Math.floor(i / 2) * 46;
    b += card(x, y, cw, chh, 11);
    const [kind, key] = ic.split(':');
    if (kind === 'i') b += icon(key, x + 8, y + 7, 24);
    else b += `<rect x="${x + 8}" y="${y + 7}" width="24" height="24" rx="6" fill="#242938"/>` + glyph(key, x + 12, y + 11, 16, C.cyan, 2.1);
    b += T(x + 42, y + 24, name, { size: 13.5, w: 600 });
  });

  return svgDoc(H, 'Cyber security lab', b);
}

/* ───────────────────────────── 5. JOURNEY ───────────────────────────── */

function journey() {
  begin();
  const H = 250;
  let b = space(H, { seed: 41, nStars: 50, blobs: [[500, 160, 380, 'gBlue']] });
  b += ribbon({ H, x0: 0, x1: W, y: 240, amp: 10, L: 640, n: 9, cols: [C.cyan, C.blue, C.violet], op: 0.45, seed: 1.9 });
  b += heading(24, 56, 'route', 'My journey so far', 26);
  const y = 146, x0 = 90, x1 = 910, step = (x1 - x0) / (JOURNEY.length - 1);
  b += `<rect x="${x0 - 40}" y="${y - 1.5}" width="${x1 - x0 + 80}" height="3" rx="1.5" fill="url(#gBar)" filter="url(#glow)"/>`;
  JOURNEY.forEach(([yr, a, c], i) => {
    const x = x0 + i * step;
    const last = i === JOURNEY.length - 1;
    b += `<circle cx="${r1(x)}" cy="${y}" r="${last ? 11 : 8}" fill="${C.void}" stroke="url(#gBorder)" stroke-width="2.5"/>`;
    b += `<circle cx="${r1(x)}" cy="${y}" r="${last ? 5 : 3.5}" fill="${last ? C.cyan : '#fff'}" filter="url(#glow)"/>`;
    b += T(x, y - 22, yr, { size: 17, w: 800, fill: last ? C.cyan : C.ink, anchor: 'middle' });
    b += T(x, y + 36, a, { size: 13.5, w: 600, fill: C.soft, anchor: 'middle' });
    b += T(x, y + 54, c, { size: 13.5, w: 600, fill: C.soft, anchor: 'middle' });
  });
  return svgDoc(H, 'My journey from 2020 to 2026', b);
}

/* ───────────────────────────── 6. FOOTER ───────────────────────────── */

function footer() {
  begin();
  const H = 210;
  let b = space(H, { seed: 53, nStars: 60, blobs: [[500, 120, 420, 'gViolet']] });
  b += ribbon({ H, x0: 0, x1: W, y: 176, amp: 20, L: 600, n: 14, spread: 1.5, cols: [C.violet, C.blue, C.cyan, C.blue], op: 0.8, dur: 40, dir: -1, seed: 2.4 });
  b += ribbon({ H, x0: 0, x1: W, y: 26, amp: 14, L: 520, n: 9, cols: [C.cyan, C.blue], op: 0.45, seed: 0.3, fade: [0.2, 0.8] });
  b += T(W / 2, 100, PROFILE.motto, { fam: 'Caveat', size: 50, w: 700, anchor: 'middle', fill: '#f4f7ff', extra: 'filter="url(#shade)"' });
  b += T(W / 2, 134, 'Thanks for visiting. Stay curious, stay secure.', { size: 15, w: 500, fill: C.soft, anchor: 'middle' });
  return svgDoc(H, PROFILE.motto, b);
}

/* ───────────────────────────── 7. SECTION TITLES ───────────────────────────── */

function titleBar(g, text, note) {
  return () => {
    begin();
    const H = 72;
    let b = space(H, { seed: text.length * 7, nStars: 25, blobs: [[860, 36, 260, 'gViolet']] });
    b += ribbon({ H, x0: 420, x1: W, y: 36, amp: 12, L: 480, n: 8, cols: [C.cyan, C.blue, C.violet], op: 0.5, seed: text.length / 3, fade: [0.35, 0.95] });
    b += heading(24, 46, g, text, 24);
    if (note) b += T(W - 24, 45, note, { size: 14, w: 500, fill: C.muted, anchor: 'end' });
    return svgDoc(H, text, b);
  };
}

/* ───────────────────────────── FONTS + WRITE ───────────────────────────── */

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
async function fontFace(key) {
  const [fam, w] = key.split(':');
  const chars = [...fontChars.get(key)].sort().join('');
  const cacheFile = path.join(CACHE, `${fam}-${w}-${Buffer.from(chars).toString('base64url').slice(0, 40)}-${chars.length}.woff2`);
  if (!fs.existsSync(cacheFile)) {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${fam}:wght@${w}&text=${encodeURIComponent(chars)}`, { headers: { 'User-Agent': UA } })).text();
    const url = css.match(/url\((https:[^)]+)\)/)?.[1];
    if (!url) throw new Error('Font fetch failed for ' + key + ':\n' + css);
    fs.writeFileSync(cacheFile, Buffer.from(await (await fetch(url, { headers: { 'User-Agent': UA } })).arrayBuffer()));
  }
  const b64 = fs.readFileSync(cacheFile).toString('base64');
  return `@font-face{font-family:'${fam}';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${b64}) format('woff2')}`;
}

const files = {
  header, about, projects, security, journey, footer,
  'title-activity': titleBar('chart', 'GitHub activity', 'Live numbers from GitHub'),
  'title-connect': titleBar('users', "Let's build something together", 'AI, SaaS, web or security'),
};
const built = {};
for (const [name, fn] of Object.entries(files)) built[name] = fn();

const faces = {};
for (const k of fontChars.keys()) faces[k] = await fontFace(k);

for (const [name, svg] of Object.entries(built)) {
  const out = svg.replace(/%%FONTS:([^%]*)%%/, (_, list) => list.split(',').filter(Boolean).map((k) => faces[k]).join('\n'));
  fs.writeFileSync(path.join(OUT, name + '.svg'), out);
  console.log(name.padEnd(9), (out.length / 1024).toFixed(1) + ' KB');
}
