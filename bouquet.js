{
const $ = id => document.getElementById(id);
const main = $('bouquet'), box = $('flowers'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const N = MEMORIES.length;

/* ── 1. Where each flower sits ─────────────────────────────
   All positions are fractions of the bouquet's width.
   Ten flowers circle the words; the rest stack in rows above.
   The first memory in the list goes at the top, and the bouquet
   grows taller when you add more. */
const ring = Math.min(N, 10), above = N - ring;
const rows = Math.ceil(above / 4), extra = Math.max(0, rows - 2) * .215;
const CY = .93 + extra, TALL = 1.88 + extra;
main.style.setProperty('--tall', TALL);
main.style.setProperty('--cy', `calc(var(--b)*${CY})`);

const spots = [];
for (let i = 0; i < above; i++) {
  const r = above > 1 && i ? Math.floor((above - 1 - i) / 4) : rows - 1, k = (above - 1 - i) % 4, y = CY - .505 - r * .215;
  if (i === 0 && above % 4 === 1) spots.push({ x: .5, y: y + .005, d: .29 });
  else spots.push({ x: .5 + (k % 2 ? 1 : -1) * (k < 2 ? .13 : .35), y: k < 2 ? y : y + .135, d: .25 });
}
for (let i = 0; i < ring; i++) {
  const a = -Math.PI / 2 + (i + .5) / ring * 2 * Math.PI;
  spots.push({ x: .5 + .365 * Math.cos(a), y: CY + .295 * Math.sin(a), d: i % 2 ? .24 : .255 });
}

/* ── 2. Petal shapes ───────────────────────────────────────*/
const petals = (n, deep) => {
  let p = [];
  for (let i = 0; i < 180; i++) {
    const t = i / 180 * 2 * Math.PI, r = 50 * (1 - deep + deep * Math.pow(Math.abs(Math.cos(n * t / 2)), .65));
    p.push(`${(50 + r * Math.sin(t)).toFixed(2)}% ${(50 - r * Math.cos(t)).toFixed(2)}%`);
  }
  return `polygon(${p.join()})`;
};
const COLOURS = [['#ff5b36', '#ffc23d'], ['#fff4e4', '#ff7f9c'], ['#8b4dff', '#d9b8ff'], ['#ffc23d', '#fff4e4'], ['#e3263f', '#ff8a6b'], ['#ff9ab0', '#e3263f']];

/* ── 3. Leaves, stems, paper and ribbon ────────────────────*/
const W = 100, H = TALL * 100, cy = CY * 100;
const leaf = (x, y, len, deg, c) => `<g transform="translate(${x} ${y}) rotate(${deg})"><path d="M0 0C${len * .3} ${-len * .3} ${len * .28} ${-len * .75} 0 ${-len}C${-len * .28} ${-len * .75} ${-len * .3} ${-len * .3} 0 0" fill="${c}"/><path d="M0 0V${-len * .86}" stroke="#ffffff30" stroke-width=".5"/></g>`;
let g = '';
const topR = 72 + extra * 100;
for (let i = 0; i < 26; i++) {
  const a = Math.PI * (.86 + 1.28 * i / 25), up = Math.max(0, -Math.sin(a));
  g += leaf(50 + 33 * Math.cos(a), cy + (26 + (topR - 28) * up) * Math.sin(a), 21 + (i % 3) * 3, a * 180 / Math.PI + 90 + (i % 2 ? 12 : -12), ['#2f6b4a', '#1d4a35', '#4a8a5c'][i % 3]);
}
g += `<path d="M9 ${cy}C9 ${cy - topR - 10} 91 ${cy - topR - 10} 91 ${cy}C91 ${cy + 22} 70 ${cy + 44} 50 ${cy + 50}C30 ${cy + 44} 9 ${cy + 22} 9 ${cy}" fill="#1d4a35"/>`;
const by = H - 27; // where the ribbon ties
g += `<path d="M4 ${cy + 17}L43 ${by}H57L96 ${cy + 17}L78 ${cy + 26}L50 ${cy + 20}L22 ${cy + 26}Z" fill="#f2d9bd"/>`;
$('back').setAttribute('viewBox', `0 0 ${W} ${H}`); $('back').innerHTML = g;

let f = [-9, -5, -1.5, 2, 5.5, 9].map(x => `<path d="M${50 + x * .5} ${by}L${50 + x * 1.15} ${H - 4 - Math.abs(x) * .5}" stroke="${x % 2 ? '#2f6b4a' : '#4a8a5c'}" stroke-width="2.200" stroke-linecap="round"/>`).join('');
f += `<path d="M5 ${cy + 27}C20 ${cy + 43} 36 ${cy + 47} 50 ${cy + 43}L57 ${by + 1}H43Z" fill="#fff4e4"/>
<path d="M95 ${cy + 25}C80 ${cy + 40} 58 ${cy + 50} 33 ${cy + 45}L43 ${by + 1}H57Z" fill="#fbe5cb"/>
<path d="M95 ${cy + 25}L57 ${by + 1}H53L82 ${cy + 36}Z" fill="#eccdaa"/>
<path d="M50 ${by}C40 ${by - 10} 27 ${by - 9} 28 ${by - 1}C28 ${by + 7} 41 ${by + 6} 50 ${by}C60 ${by - 10} 73 ${by - 9} 72 ${by - 1}C72 ${by + 7} 59 ${by + 6} 50 ${by}" fill="#cf2138"/>
<path d="M50 ${by}C42 ${by - 5} 34 ${by - 5} 33 ${by - 1}C35 ${by + 3} 43 ${by + 3} 50 ${by}C58 ${by - 5} 66 ${by - 5} 67 ${by - 1}C65 ${by + 3} 57 ${by + 3} 50 ${by}" fill="#99142a"/>
<path d="M48 ${by}C44 ${by + 9} 40 ${by + 13} 35 ${by + 19}L41 ${by + 18}L43 ${by + 22}C47 ${by + 15} 50 ${by + 8} 51 ${by}M52 ${by}C55 ${by + 9} 60 ${by + 12} 65 ${by + 17}L59 ${by + 17}L58 ${by + 21}C53 ${by + 15} 50 ${by + 8} 49 ${by}" fill="#cf2138"/>
<rect x="45.500" y="${by - 4}" width="9" height="8" rx="3" fill="#e8354c"/>`;
$('front').setAttribute('viewBox', `0 0 ${W} ${H}`); $('front').innerHTML = f;

/* ── 4. Build the flowers and buds ─────────────────────────*/
const budArt = (c1, c2) => `<svg viewBox="0 0 40 66"><path d="M20 66V44" stroke="#4a8a5c" stroke-width="4" stroke-linecap="round"/><path d="M20 2C36 14 37 36 20 48C3 36 4 14 20 2" fill="${c1}"/><path d="M20 2C28 16 27 36 20 48C10 38 10 16 20 2" fill="${c2}"/><path d="M4 30C8 42 13 45 20 46C27 45 32 42 36 30C38 44 31 54 20 54C9 54 2 44 4 30" fill="#4a8a5c"/></svg>`;
const make = (tag, cls, css) => { const e = document.createElement(tag); e.className = cls; for (const k in css) k.startsWith('--') ? e.style.setProperty(k, css[k]) : e.style[k] = css[k]; return e; };
const pct = s => ({ left: s.x * 100 + '%', top: s.y / TALL * 100 + '%' });

for (let i = 0; i < BUDS; i++) {
  const t = BUDS === 1 ? .5 : i / (BUDS - 1), b = make('button', 'bud', { ...pct({ x: .17 + .66 * t, y: .30 - .23 * Math.sin(Math.PI * t) }), '--r': (t - .5) * 50 + 'deg' });
  b.type = 'button'; b.setAttribute('aria-label', WORDS.bud); b.innerHTML = budArt('#ff7f9c', '#ffb3c3');
  b.onclick = () => { $('budnote').textContent = WORDS.bud; $('budnote').classList.add('show'); clearTimeout(b.t); b.t = setTimeout(() => $('budnote').classList.remove('show'), 3500); };
  box.append(b);
}
const loops = [];
MEMORIES.forEach((m, i) => {
  const s = spots[i], [c1, c2] = COLOURS[i % 6], n = [7, 8, 6, 9][i % 4], wait = i * .09 + 's';
  const tight = make('span', 'bud tight', { ...pct(s), '--r': (s.x - .5) * 90 + 'deg', '--wait': wait }); tight.innerHTML = budArt(c1, c2);
  const b = make('button', 'flower', { ...pct(s), '--d': s.d, '--wait': wait, '--half': 180 / n + 'deg', '--c1': c1, '--c2': c2, '--shape': petals(n, n === 6 ? .22 : .17) });
  b.type = 'button'; b.setAttribute('aria-label', 'Souvenir ' + (i + 1));
  for (const c of ['shade', 'outer', 'inner', 'face']) b.append(make('i', c, {}));
  const face = b.lastChild, img = new Image(); img.src = m.flower; img.alt = ''; face.append(img);
  if (m.loop) {
    const v = document.createElement('video');
    Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'none', src: m.loop });
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.addEventListener('playing', () => v.classList.add('live'));
    face.append(v); loops.push(v);
  }
  b.onclick = () => show(i);
  box.append(tight, b);
});

/* ── 5. Opening ────────────────────────────────────────────*/
const words = $('words'); let opened = false;
words.textContent = WORDS.opening; $('open').textContent = WORDS.button; main.classList.add('closed');
$('open').onclick = () => {
  opened = true; words.classList.add('swap');
  setTimeout(() => { main.classList.remove('closed'); words.textContent = WORDS.middle; words.classList.remove('swap'); turn(); }, 380);
};

/* Phones struggle with many videos at once, so eight play at a
   time and they take turns. A resting flower holds its last frame. */
const LIMIT = 8; let from = 0;
const rest = () => loops.forEach(v => v.pause());
function turn() {
  if (!opened || calm || $('viewer').open || document.hidden) return;
  const on = new Set(); for (let k = 0; k < Math.min(LIMIT, loops.length); k++) on.add(loops[(from + k) % loops.length]);
  loops.forEach(v => on.has(v) ? v.play().catch(() => {}) : v.pause());
  from = (from + 3) % Math.max(1, loops.length);
}
setInterval(turn, 4000);
document.addEventListener('visibilitychange', () => document.hidden ? rest() : turn());

/* ── 6. Watching one memory on its own ─────────────────────*/
const viewer = $('viewer'), media = $('media'), sound = $('sound'); let now = 0, muted = false;
function show(i) {
  now = (i + N) % N; const m = MEMORIES[now], film = /\.(mp4|mov|webm)$/i.test(m.full);
  rest(); media.querySelector('video')?.pause();
  const e = document.createElement(film ? 'video' : 'img');
  if (film) { Object.assign(e, { playsInline: true, loop: true, muted, poster: m.flower }); e.setAttribute('playsinline', ''); e.onclick = () => e.paused ? e.play() : e.pause(); }
  else e.alt = m.note || 'Souvenir ' + (now + 1);
  e.src = m.full; media.replaceChildren(e); $('note').textContent = m.note || ''; sound.hidden = !film;
  if (!viewer.open) viewer.showModal();
  if (film) e.play().catch(() => {});
}
$('prev').onclick = () => show(now - 1); $('next').onclick = () => show(now + 1); $('close').onclick = () => viewer.close();
sound.onclick = () => { muted = !muted; sound.classList.toggle('muted', muted); sound.setAttribute('aria-label', muted ? 'Activer le son' : 'Couper le son'); const v = media.querySelector('video'); if (v) v.muted = muted; };
viewer.addEventListener('close', () => { media.replaceChildren(); turn(); });
viewer.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(now - 1); if (e.key === 'ArrowRight') show(now + 1); });
}
