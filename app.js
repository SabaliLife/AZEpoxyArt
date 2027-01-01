// AZ Epoxy Art studio. Plain JavaScript, no build step.
// Everything a visitor designs or uploads stays in their browser until they send it.

/* ===== QUOTE FORM: fill this in to turn it on =====
   form:    the ID from Formspree. In https://formspree.io/f/abcdwxyz it is abcdwxyz
   uploads: true only on a paid Formspree plan, which is what allows pictures in the email */
const QUOTE = { form: '', uploads: false };

{
const IG = 'https://ig.me/m/azepoxyart';
const $ = i => document.getElementById(i), all = (q, el = document) => [...el.querySelectorAll(q)];
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, phone = matchMedia('(max-width:760px)').matches;
if (phone) $('show').after($('studio'), $('mine')); // on phones his work comes first, then the studio

// Arizona colors: [solid color, shadow side, light color, what it looks like]
const COLORS = { Ember: ['#e0161f', '#3a0306', '#ff2a33', 'red, black and silver with gold veins'], Canyon: ['#cf5a2b', '#4c1508', '#ff7f45', 'copper, rust and bone'], Turquoise: ['#1ba69d', '#063c3e', '#35d6c8', 'turquoise with copper veins'], Monsoon: ['#3a67e0', '#0b1a4d', '#5b86ff', 'storm blue and white'], Obsidian: ['#a9b2ba', '#17191b', '#dbe6f2', 'black and silver'], Agave: ['#2c9a55', '#06321a', '#48cf7b', 'desert green'], 'Night bloom': ['#8450e0', '#250d57', '#9f72ff', 'deep purple'], 'Prickly pear': ['#d32a6d', '#530726', '#ff4f93', 'cactus fruit red'] };
// Lettering: [font family, weight, file in fonts/, real font name, thick enough to skip fattening]
const FONTS = {
  Heavy: ['Heavy', 400, 'heavy', 'Dela Gothic One', 1], Tag: ['TagHand', 400, 'tag', 'Sedgwick Ave Display'], Drip: ['L-drip', 400, 'l-drip', 'Rubik Wet Paint', 1], Block: ['BlockHand', 400, 'block', 'Anton', 1],
  'Old English': ['OldEnglish', 700, 'oldenglish', 'UnifrakturCook'], Marker: ['L-marker', 400, 'l-marker', 'Permanent Marker'], Lowrider: ['ScriptHand', 400, 'script', 'Yesteryear'],
  Metal: ['L-metal', 400, 'l-metal', 'Metal Mania'], Varsity: ['L-varsity', 400, 'l-varsity', 'Graduate'], Western: ['L-western', 400, 'l-western', 'Rye', 1], Comic: ['L-comic', 400, 'l-comic', 'Bangers', 1],
  Race: ['L-race', 400, 'l-race', 'Racing Sans One', 1], Stencil: ['L-stencil', 400, 'l-stencil', 'Black Ops One', 1], Gothic: ['L-gothic', 400, 'l-gothic', 'Pirata One'], Brush: ['L-brush', 400, 'l-brush', 'Knewave', 1],
  'Night drive': ['L-neon', 400, 'l-neon', 'Mr Dafoe'], Slab: ['L-slab', 400, 'l-slab', 'Alfa Slab One', 1], Rocker: ['L-rocker', 400, 'l-rocker', 'New Rocker'], Future: ['L-future', 900, 'l-future', 'Orbitron', 1],
  Diner: ['L-diner', 400, 'l-diner', 'Lobster'], Pixel: ['L-pixel', 400, 'l-pixel', 'Press Start 2P', 1], Saloon: ['L-saloon', 400, 'l-saloon', 'Sancreek'], Poster: ['L-poster', 400, 'l-poster', 'Bowlby One', 1], Speed: ['L-speed', 400, 'l-speed', 'Faster One', 1],
  Spray: ['L-spray', 400, 'l-spray', 'Rubik Spray Paint', 1],
  Bubble: ['L-bubble', 400, 'l-bubble', 'Titan One', 1],
  Riot: ['L-riot', 400, 'l-riot', 'Protest Guerrilla', 1],
  Tattoo: ['L-tattoo', 400, 'l-tattoo', 'Fruktur', 1],
  Cathedral: ['L-cathedral', 400, 'l-cathedral', 'Jacquard 24'],
  Crest: ['L-crest', 900, 'l-crest', 'Texturina', 1],
  Blade: ['L-blade', 400, 'l-blade', 'Blaka', 1],
  Slasher: ['L-slasher', 400, 'l-slasher', 'Butcherman', 1],
  Creep: ['L-creep', 400, 'l-creep', 'Creepster', 1],
  Blood: ['L-blood', 400, 'l-blood', 'Nosifer', 1],
  Cruiser: ['L-cruiser', 400, 'l-cruiser', 'Oleo Script Swash Caps'],
  Surf: ['L-surf', 400, 'l-surf', 'Pacifico'],
  Ink: ['L-ink', 400, 'l-ink', 'Kaushan Script'],
  Billboard: ['L-billboard', 400, 'l-billboard', 'Bungee', 1],
  Loud: ['L-loud', 400, 'l-loud', 'Luckiest Guy', 1],
  Retro: ['L-retro', 400, 'l-retro', 'Shrikhand', 1]
};
const KINDS = { All: null, Street: ['Tag', 'Drip', 'Spray', 'Marker', 'Brush', 'Bubble', 'Riot', 'Comic'], 'Old English': ['Old English', 'Gothic', 'Tattoo', 'Cathedral', 'Crest', 'Blade', 'Rocker'], Script: ['Lowrider', 'Night drive', 'Cruiser', 'Diner', 'Ink', 'Surf'], Dark: ['Metal', 'Slasher', 'Creep', 'Blood'], Bold: ['Heavy', 'Block', 'Slab', 'Billboard', 'Poster', 'Loud', 'Stencil', 'Race', 'Speed'], Retro: ['Varsity', 'Western', 'Saloon', 'Retro', 'Future', 'Pixel'] };
document.head.insertAdjacentHTML('beforeend', `<style>${Object.values(FONTS).filter(f => f[0].startsWith('L-')).map(f => `@font-face{font-family:${f[0]};font-weight:${f[1]};src:url(fonts/${f[2]}.woff2) format("woff2");font-display:swap}`).join('')}</style>`);
const DEF = 'Design your own'; // shown until someone types their own words
const OLD = { Chunky: 'Heavy', Script: 'Lowrider', White: 'Obsidian', Chrome: 'Obsidian', Red: 'Ember', Orange: 'Canyon', Gold: 'Canyon', Green: 'Agave', Blue: 'Monsoon', Purple: 'Night bloom', Pink: 'Prickly pear' }; // names used before the redesign
const FINISH = ['Poured', 'Solid'];
// One still pour per color, shared by every drawing on the page. Each is made the first time it is needed
const POUR = {}, slug = n => 'pour' + n.replace(/\W/g, '');
document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs id="pours"></defs></svg>');
function pourOf(n) {
  if (n in POUR) return POUR[n]; const u = LIVE.still(n, 720, 720, 2.3, n.length); if (!u) return POUR[n] = null;
  POUR[n] = { u, p: `<pattern id="${slug(n)}" width="1100" height="1100" x="-130" y="-130" patternUnits="userSpaceOnUse"><image href="${u}" width="1100" height="1100"/></pattern>` };
  $('pours').insertAdjacentHTML('beforeend', POUR[n].p); const b = $('color-' + n.replace(/\W/g, ''))?.nextElementSibling; if (b) b.style.background = `${COLORS[n][0]} url(${u}) 30% 40%/260%`; return POUR[n];
}
const idle = f => self.requestIdleCallback ? requestIdleCallback(f, { timeout: 1500 }) : setTimeout(f, 60);
const SHAPES = ['Cut to shape', 'Round', 'Poster'], EDGES = ['White', 'Black'], ROOMS = ['Garage', 'Living room', 'Shop', 'Desk', 'My wall'];

// cut: the piece lifted out of its photo. edge: the color of its sides. ask: an original people can order as is, with a hint for what to change. Pieces without it are ordered with the customer's own art. similar: someone else's logo, so it has no page and opens the studio instead
const WORK = [
  { f: 'cut-money.webp', r: 2.5, edge: '#d9d6cf', ask: 'Another word? Different colors?', t: 'Money', d: 'Graffiti lettering over a dollar bill, sealed with a thick white edge.', a: 'Long dollar bill resin piece with MONEY in yellow graffiti letters', make: { t: 'Money', font: 'Tag', shape: 'Poster', color: 'Agave', edge: 'White', size: 40 } },
  { f: 'cut-hundred.webp', r: 2.068, edge: '#e2e4e6', ask: 'Different colors? A name on it?', t: 'The hundred', d: 'Ben Franklin in full color, with rounded corners and a thick white edge.', a: 'Colorful hundred dollar bill resin piece with Benjamin Franklin', make: { mode: 'pic', shape: 'Cut to shape', color: 'Night bloom', edge: 'White', size: 44 } },
  { f: 'cut-drac.webp', r: 1.25, edge: '#d4d6d6', t: 'Drac', d: 'Cut to the exact shape of the art, with a clean white edge.', a: 'Resin cutout of a short rifle with orange wood panels', make: { mode: 'pic', shape: 'Cut to shape', color: 'Canyon', edge: 'White', size: 36 } },
  { f: 'cut-world.webp', r: 2, edge: '#17171b', t: 'The world is yours', d: 'A black-edged poster with pink spray lettering and cash flying everywhere.', a: 'Black-edged dollar bill poster with pink lettering reading The World Is Yours', make: { t: 'The world is mine', font: 'Tag', shape: 'Poster', color: 'Prickly pear', edge: 'Black', size: 40 } },
  { f: 'cut-sun.webp', r: 0.988, edge: '#0e0d0d', t: 'Sun', d: 'Every ray cut by shape, domed and finished in black.', a: 'Glossy cartoon sun with star eyes and a crown of thorns', make: { mode: 'pic', shape: 'Cut to shape', color: 'Canyon', edge: 'Black', size: 26 } },
  { f: 'cut-jacky.webp', r: 1.015, edge: '#d3127c', glow: '#ff2fae', similar: true, t: 'Crafts by Jacky', d: 'Made for a real shop, with lights all the way around the rim. Got a business? Put your logo on one.', a: 'Round pink resin sign reading Crafts by Jacky, with a light-up rim', make: { mode: 'pic', shape: 'Round', color: 'Prickly pear', edge: 'Black', size: 30, room: 'Shop' } }];
// One series, shown together
const LINEUP = [
  { f: 'cut-statue.webp', r: 0.723, edge: '#d9d6cf', t: 'Marble and plaid', d: 'A marble statue, torn plaid and a safety pin, all in one piece.', a: 'Marble and plaid resin piece', make: { mode: 'pic', shape: 'Cut to shape', color: 'Obsidian', edge: 'White', size: 24 } },
  { f: 'cut-blossom.webp', r: 0.783, edge: '#17151a', t: 'Cherry blossom', d: 'Pink blossoms over camo, with a thick black edge.', a: 'Cherry blossom resin piece', make: { mode: 'pic', shape: 'Cut to shape', color: 'Prickly pear', edge: 'Black', size: 24 } },
  { f: 'cut-stickers.webp', r: 0.793, edge: '#d9d6cf', t: 'Sticker collage', d: 'A whole collection of stickers in one piece.', a: 'Sticker collage resin piece', make: { mode: 'pic', shape: 'Cut to shape', color: 'Night bloom', edge: 'White', size: 24 } },
  { f: 'cut-heart.webp', r: 0.83, edge: '#d9d6cf', t: 'Torn heart', d: 'Torn polka dots, stitches, safety pins and a red heart.', a: 'Torn heart resin piece', make: { mode: 'pic', shape: 'Cut to shape', color: 'Ember', edge: 'White', size: 24 } },
  { f: 'cut-bandana.webp', r: .717, edge: '#d9d6cf', t: 'Bandana', d: 'Black and white bandana print from edge to edge.', a: 'Bandana resin piece', make: { mode: 'pic', shape: 'Cut to shape', color: 'Obsidian', edge: 'White', size: 24 } },
  { f: 'cut-camo.webp', r: 1.058, edge: '#d9d6cf', t: 'Camo hug', d: 'A gray figure, green camo and a pink burst, cut to shape.', a: 'Camo hug resin piece', make: { mode: 'pic', shape: 'Cut to shape', color: 'Agave', edge: 'White', size: 24 } }];
const PIECES = [...WORK, ...LINEUP].filter(w => !w.similar), slugOf = w => 'piece-' + w.f.slice(4, -5); // each piece has its own page at #piece-name

let D = { mode: 'words', t: DEF, font: 'Heavy', shape: 'Cut to shape', color: 'Ember', finish: 'Poured', edge: 'White', size: 36, led: true, room: 'Garage' };
let pic = null, wall = null, tab = 'design', poured = 1, touched = false, night = true, off = { x: 0, y: 0 }, geo = null;
const ready = () => D.mode === 'words' ? D.t.trim() && D.t !== DEF : pic;

/* ---------- Pictures: clear a plain background, then grow an outline ---------- */
const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
async function open(file, max) {
  const u = URL.createObjectURL(file);
  try {
    const i = new Image(); i.src = u; await i.decode();
    const k = max / Math.max(i.naturalWidth, i.naturalHeight), c = canvas(Math.max(8, Math.round(i.naturalWidth * k)), Math.max(8, Math.round(i.naturalHeight * k)));
    c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); return c;
  } finally { URL.revokeObjectURL(u) }
}
function cutout(full) {
  const w = full.width, h = full.height, n = w * h, c = canvas(w, h), g = c.getContext('2d'); g.drawImage(full, 0, 0);
  const I = g.getImageData(0, 0, w, h), d = I.data; let clear = 0, back = '#fff';
  for (let i = 3; i < d.length; i += 4) if (d[i] < 20) clear++;
  if (clear < n * .02) {
    const at = (x, y) => { const i = (y * w + x) * 4; return [d[i], d[i + 1], d[i + 2]] }, far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    const k = [at(2, 2), at(w - 3, 2), at(2, h - 3), at(w - 3, h - 3)], bg = k.find(a => k.filter(b => far(a, b) < 40).length > 2);
    if (!bg) return null;
    back = `rgb(${bg})`;
    const seen = new Uint8Array(n), st = [];
    for (let x = 0; x < w; x++) st.push(x, (h - 1) * w + x);
    for (let y = 0; y < h; y++) st.push(y * w, y * w + w - 1);
    while (st.length) {
      const p = st.pop(); if (seen[p]) continue; const i = p * 4;
      if (Math.hypot(d[i] - bg[0], d[i + 1] - bg[1], d[i + 2] - bg[2]) > 52) continue;
      seen[p] = 1; d[i + 3] = 0; clear++; const x = p % w;
      x && st.push(p - 1); x < w - 1 && st.push(p + 1); p >= w && st.push(p - w); p < n - w && st.push(p + w);
    }
    if (clear < n * .03 || clear > n * .97) return null;
    g.putImageData(I, 0, 0);
  }
  let a = w, b = h, e = 0, f = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 20) { a = Math.min(a, x); b = Math.min(b, y); e = Math.max(e, x); f = Math.max(f, y) }
  if (e <= a || f <= b) return null;
  const o = canvas(e - a + 1, f - b + 1); o.getContext('2d').drawImage(c, -a, -b); o.back = back; return o;
}
function ring(src, r, pad, color) {
  const c = canvas(src.width + 2 * pad, src.height + 2 * pad), g = c.getContext('2d');
  for (const q of [1, .75, .5, .25]) for (let k = 0; k < 90; k += q === 1 ? 1 : 3) g.drawImage(src, pad + Math.cos(k * Math.PI / 45) * r * q, pad + Math.sin(k * Math.PI / 45) * r * q);
  g.globalCompositeOperation = 'source-in'; g.fillStyle = color; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'source-over'; return c;
}
function picArt(edge, glow) { // cached, since outlines take a moment to grow
  const key = edge + glow + $('bg').checked; if (pic.key === key) return pic.art;
  const src = $('bg').checked && pic.cut || pic.full, k = Math.max(src.width, src.height) / 640, pad = Math.ceil(44 * k), out = ring(src, 34 * k, pad, edge), g = out.getContext('2d');
  if (edge !== '#000') g.drawImage(ring(src, 15 * k, pad, '#000'), 0, 0);
  g.drawImage(src, pad, pad);
  const flat = c => ring(src, 34 * k, pad, c).toDataURL();
  pic.key = key; return pic.art = { w: out.width / k, h: out.height / k, img: out.toDataURL(), side: flat(edge === '#000' ? '#3a3a3a' : '#bdb8b2'), glow: flat(glow) };
}

/* ---------- Draw one piece as SVG ---------- */
const cx = canvas(1, 1).getContext('2d');
// Script lettering stays joined; everything else gets a little air so outlines do not close the gaps
const JOINED = ['Lowrider', 'Night drive', 'Diner', 'Cruiser', 'Surf', 'Ink'], AIR = { Drip: .05, Speed: .06, Future: .05, Saloon: .05, Western: .04, Metal: .04, Tattoo: .05, Slasher: .07, Cathedral: .05, Blade: .05, Creep: .05, Blood: .05 };
// Tries every way to break the words into up to four lines and keeps the one that reads biggest
function lines(d) {
  const ws = (d.t.trim() || DEF).replace(/[–—]/g, '-').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').split(/\s+/), [f, wt] = FONTS[d.font], ls = JOINED.includes(d.font) ? 0 : AIR[d.font] ?? .025, seen = {};
  cx.font = `${wt} 100px ${f}, sans-serif`;
  const size = t => seen[t] ||= (m => ({ w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight + ls * 100 * ([...t].length - 1), c: (m.actualBoundingBoxRight - m.actualBoundingBoxLeft - m.width) / 2, a: m.actualBoundingBoxAscent, b: m.actualBoundingBoxDescent }))(cx.measureText(t));
  const lay = L => { let y = 0, W = 0, lo = 999, hi = 0; const o = L.map(t => { const m = size(t), fs = Math.min(300, 640 / m.w * 100), w = m.w * fs / 100; y += m.a * fs / 100; const l = { t, fs, y, w, ls: ls * fs, dx: ls * fs / 2 - m.c * fs / 100 }; y += m.b * fs / 100; l.b = y; y += 30; W = Math.max(W, w); lo = Math.min(lo, fs); hi = Math.max(hi, fs); return l }); return { o, lo, score: lo / Math.max(W, (y - 30) * .9) * (hi / lo > 2.2 ? .8 : 1) * (1 - .04 * L.length) } };
  let best = null; const split = (i, L) => { if (i === ws.length) { const r = lay(L); if (!best || r.score > best.score) best = r; return } for (let j = L.length === 3 ? ws.length : i + 1; j <= ws.length; j++) split(j, [...L, ws.slice(i, j).join(' ')]) };
  split(0, []); best.o.q = Math.max(.42, Math.min(1, best.lo / 185)); return best.o;
}
function build(d, id) {
  const [c, dk, gl = c] = COLORS[d.color], wet = d.finish !== 'Solid' && pourOf(d.color), face = wet ? `url(#${id}fx)` : d.color === 'Obsidian' ? `url(#${id}chr)` : c, black = d.edge === 'Black', edge = black ? '#000' : '#fff', side = black ? '#3a3a3a' : '#bdb8b2';
  const U = n => `url(#${id}${n})`; let box, body, sil, clip = '';
  const im = (u, w, h, a = '') => `<image href="${u}" width="${w}" height="${h}" ${a}/>`;
  if (d.mode === 'pic' && pic) {
    if (d.shape === 'Cut to shape') {
      const p = picArt(edge, gl); box = [0, 0, p.w, p.h];
      body = g => im(p.side, p.w, p.h, 'transform="translate(8 10)"') + im(p.img, p.w, p.h, g ? `filter="${U('dome')}"` : ''); sil = () => im(p.glow, p.w, p.h);
    } else {
      const q = pic.full.width / pic.full.height, r = d.shape === 'Round', w = r ? 600 : q > 1 ? 680 : 680 * q, h = r ? 600 : w / q; box = [-14, -14, w + 28, h + 28];
      const S = a => r ? `<circle cx="300" cy="300" r="300" ${a}/>` : `<rect width="${w}" height="${h}" rx="18" ${a}/>`;
      const src = pic.url ||= { full: pic.full.toDataURL(), cut: pic.cut?.toDataURL() }; clip = `<clipPath id="${id}in">${S('')}</clipPath>`;
      body = g => S(`fill="${side}" stroke="${side}" stroke-width="24" transform="translate(8 10)"`) + `<g ${g ? `filter="${U('dome')}"` : ''}>${S(`fill="${pic.cut ? pic.cut.back : '#fff'}"`)}${r && pic.cut ? im(src.cut, 430, 430, 'x="85" y="85"') : im(src.full, w, h, `preserveAspectRatio="xMidYMid slice" clip-path="${U('in')}"`)}${S(`fill="none" stroke="${edge}" stroke-width="26"`)}</g>`;
      sil = () => S(`fill="${gl}" stroke="${gl}" stroke-width="40"`);
    }
  } else {
    const L = lines(d), [f, wt] = FONTS[d.font], W = Math.max(...L.map(l => l.w)), H = L[L.length - 1].b, m = W / 2, cut = d.shape === 'Cut to shape', thin = !FONTS[d.font][4], q = L.q, n = v => +(v * q).toFixed(1);
    const T = a => `<g ${a} stroke-linejoin="round" stroke-linecap="round" font-family="${f}, sans-serif" font-weight="${wt}" text-anchor="middle">${L.map(l => `<text x="${m}" y="${l.y}" font-size="${l.fs}" dx="${l.dx}"${l.ls ? ` letter-spacing="${l.ls}"` : ''}>${esc(l.t)}</text>`).join('')}</g>`;
    if (cut) {
      const o = n(33); box = [-o, -o, W + 2 * o, H + 2 * o];
      body = g => T(`fill="${side}" stroke="${side}" stroke-width="${n(66)}" transform="translate(${n(8)} ${n(10)})"`) + `<g ${g ? `filter="${U('dome')}"` : ''}>${T(`fill="${edge}" stroke="${edge}" stroke-width="${n(66)}"`)}${black ? '' : T(`fill="#000" stroke="#000" stroke-width="${n(30)}"`)}</g>` + T(`fill="${dk}" stroke="${dk}" stroke-width="${n(thin ? 10 : 7)}" transform="translate(${n(4)} ${n(5)})"`) + `<g ${g ? `filter="${U('puff')}"` : ''}>${T(`fill="${face}" stroke="${face}" stroke-width="${thin ? n(6) : 0}"`)}</g>`;
      sil = () => T(`fill="${gl}" stroke="${gl}" stroke-width="${n(80)}"`);
    } else {
      const r = Math.max(...L.map(l => Math.max(Math.hypot(l.w / 2, l.y - l.fs * .72 - H / 2), Math.hypot(l.w / 2, l.b - H / 2)))) + 48, R = d.shape === 'Round';
      const S = a => R ? `<circle cx="${m}" cy="${H / 2}" r="${r}" ${a}/>` : `<rect x="-76" y="-66" width="${W + 152}" height="${H + 132}" rx="18" ${a}/>`;
      const bx = R ? [m - r, H / 2 - r, 2 * r, 2 * r] : [-76, -66, W + 152, H + 132]; box = [bx[0] - 10, bx[1] - 10, bx[2] + 20, bx[3] + 20]; clip = `<clipPath id="${id}in">${S('')}</clipPath>`;
      const sw = Array.from({ length: 9 }, (_, i) => { const y = bx[1] + bx[3] * (i - .2) / 8, w = bx[2] / 4, a = 30 + i * 17 % 50; return `<path d="M${bx[0]} ${y}c${w} ${-a} ${w * 1.2} ${a} ${w * 2} ${a * .3}s${w} ${-a} ${w * 2} ${a * .4}" fill="none" stroke="${i % 2 ? '#fff' : dk}" stroke-width="${10 + i * 13 % 34}" opacity="${i % 2 ? .28 : .42}"/>` }).join('');
      body = g => S(`fill="${side}" stroke="${side}" stroke-width="18" transform="translate(8 10)"`) + `<g ${g ? `filter="${U('dome')}"` : ''}><g clip-path="${U('in')}">${S(`fill="${face}"`)}${wet ? '' : sw}</g>${S(`fill="none" stroke="${edge}" stroke-width="20"`)}</g>` + T(`fill="#000" stroke="#000" stroke-width="${n(32)}"`) + `<g ${g ? `filter="${U('puff')}"` : ''}>${T('fill="#fff"')}</g>`;
      sil = () => S(`fill="${gl}" stroke="${gl}" stroke-width="40"`);
    }
  }
  const [x, y, w, h] = box, area = p => `filterUnits="userSpaceOnUse" x="${x - p}" y="${y - p}" width="${w + 2 * p}" height="${h + 2 * p}" color-interpolation-filters="sRGB"`;
  const spec = (n, b, k, e) => `<filter id="${id}${n}" ${area(30)}><feGaussianBlur in="SourceAlpha" stdDeviation="${b}" result="b"/><feSpecularLighting in="b" surfaceScale="${k}" specularConstant="1" specularExponent="${e}" lighting-color="#fff" result="s"><fePointLight x="${x + w * .28}" y="${y - 50}" z="320"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="g"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="g"/></feMerge></filter>`;
  const fx = Math.max(1000, w + 60, h + 60);
  return { box, body, sil, color: gl, defs: (wet ? `<pattern id="${id}fx" width="${fx}" height="${fx}" x="${x + w / 2 - fx / 2}" y="${y + h / 2 - fx / 2}" patternUnits="userSpaceOnUse"><image href="${wet.u}" width="${fx}" height="${fx}"/></pattern>` : '') + `<linearGradient id="${id}chr" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".3" stop-color="#c4d0da"/><stop offset=".49" stop-color="#7f8d99"/><stop offset=".52" stop-color="#333d46"/><stop offset=".68" stop-color="#8f9ca8"/><stop offset="1" stop-color="#f6f9fb"/></linearGradient>` + spec('dome', 10, 7, 34) + spec('puff', 7, 8, 22) + `<filter id="${id}glow" ${area(330)}><feGaussianBlur stdDeviation="26" result="a"/><feGaussianBlur in="SourceGraphic" stdDeviation="85" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="a"/></feMerge></filter><filter id="${id}sh" ${area(90)}><feGaussianBlur stdDeviation="12"/></filter>` + clip };
}
// A finished piece on its own, for cards and the order summary
function card(d, id, glow = true) {
  const p = build(d, id), [x, y, w, h] = p.box, m = Math.max(w, h) * .16;
  return `<svg viewBox="${x - m} ${y - m} ${w + 2 * m} ${h + 2 * m}" aria-hidden="true"><defs>${p.defs}</defs>${glow ? `<g filter="url(#${id}glow)" opacity=".85">${p.sil()}</g>` : ''}${p.body(true)}</svg>`;
}

/* ---------- The room. One inch is ten units; the floor is y = 0 ---------- */
// Painted brick, drawn once: 8 x 2 1/4 inch bricks with mortar, 2 pixels per unit
let bricked = false;
function brick() {
  if (bricked) return; bricked = true;
  const bw = 85, bh = 27, nx = 10, ny = 24, k = 2, c = canvas(bw * nx * k, bh * ny * k), g = c.getContext('2d'); let sd = 7; const R = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  g.fillStyle = '#6f6d6a'; g.fillRect(0, 0, c.width, c.height); g.scale(k, k);
  for (let y = 0; y < ny; y++) for (let x = -1; x <= nx; x++) {
    const wrap = (x + nx) % nx; sd = 1 + (y * 131 + wrap * 7919) * 37; R(); R();
    const X = x * bw + (y % 2 ? bw / 2 : 0) + 2.5, Y = y * bh + 2.5, w = bw - 5, h = bh - 5, v = 128 + R() * 34 | 0;
    g.fillStyle = `rgb(${v},${v - 2},${v - 5})`; g.beginPath(); g.roundRect(X, Y, w, h, 2); g.fill();
    for (let i = 0; i < 46; i++) { g.fillStyle = R() > .5 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.1)'; g.fillRect(X + R() * (w - 5), Y + R() * (h - 2), 1 + R() * 5, .6 + R() * 1.4) }
    g.fillStyle = 'rgba(255,255,255,.26)'; g.fillRect(X, Y, w, 1.3); g.fillStyle = 'rgba(0,0,0,.42)'; g.fillRect(X, Y + h - 1.5, w, 1.8);
  }
  $('pours').insertAdjacentHTML('beforeend', `<pattern id="brick" width="${bw * nx}" height="${bh * ny}" patternUnits="userSpaceOnUse"><image href="${c.toDataURL('image/jpeg', .86)}" width="${bw * nx}" height="${bh * ny}" preserveAspectRatio="none"/></pattern>`);
}
const cactus = (x, s = 1) => `<g transform="translate(${x} 0) scale(${s})"><path d="M0-130V-520M0-250H-75V-380M0-310H75V-430" fill="none" stroke="#3f7d4e" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/><path d="M-12-150V-520M12-150V-520" stroke="#2f6340" stroke-width="5"/><path d="M-80-150H80L60 0H-60Z" fill="#c4633a"/><path d="M-90-165H90V-130H-90Z" fill="#a94f2b"/></g>`;
const FURN = {
  Garage: `<g fill="#17181a"><circle cx="-250" cy="-24" r="24"/><circle cx="250" cy="-24" r="24"/></g><rect x="-300" y="-400" width="600" height="362" rx="6" fill="#7d1713"/>${[[-385, 44], [-333, 44], [-281, 60], [-213, 60], [-145, 96]].map(([y, h]) => `<rect x="-286" y="${y}" width="572" height="${h}" rx="3" fill="#951d18"/><rect x="-250" y="${y + 9}" width="500" height="8" rx="4" fill="#c9ced2"/>`).join('')}<rect x="-310" y="-414" width="620" height="18" rx="3" fill="#2a2c2f"/><path d="M-210-414v-70h120v70zM-180-484v-22h60v22" fill="#3a3e42"/><path d="M90-414v-54h34v-22h22v22h34v54z" fill="#b9bfc4"/>${[0, 1, 2].map(i => `<rect x="400" y="${-92 * (i + 1)}" width="270" height="90" rx="30" fill="#1b1c1e"/><path d="M${Array.from({ length: 12 }, (_, n) => `${420 + n * 21} ${-92 * (i + 1) + 12}l8 66`).join('M')}" stroke="#303235" stroke-width="5"/>`).join('')}`,
  'Living room': `<path d="M-400-60h40V0h-40zM360-60h40V0h-40z" fill="#111"/><rect x="-400" y="-340" width="800" height="230" rx="50" fill="#2c2d2f"/><path d="M0-330V-170" stroke="#1b1c1d" stroke-width="8"/><rect x="-370" y="-190" width="740" height="140" rx="30" fill="#37393b"/><path d="M0-190V-50" stroke="#222325" stroke-width="8"/><rect x="-440" y="-250" width="110" height="215" rx="46" fill="#303234"/><rect x="330" y="-250" width="110" height="215" rx="46" fill="#303234"/><rect x="-310" y="-290" width="130" height="120" rx="22" fill="#8b1a16" transform="rotate(-9 -245 -230)"/>${cactus(570)}`,
  Shop: `<rect x="-450" y="-400" width="900" height="400" fill="#4b5560"/><path d="${Array.from({ length: 17 }, (_, i) => `M${-400 + i * 50}-370V-30`).join('')}" stroke="#3b444d" stroke-width="7"/><rect x="-475" y="-425" width="950" height="38" rx="8" fill="#d8b48a"/><path d="M215-500h130v60H215zM265-440h30v16h-30z" fill="#22262b"/><rect x="-400" y="-500" width="58" height="75" rx="8" fill="#b9d8d4"/><path d="M-371-500c-50-60-45-90-20-130 5 50 15 70 20 90 10-40 30-60 45-70 0 50-20 80-45 110z" fill="#4f9560"/>${cactus(640, .9)}`,
  Desk: `<path d="M-300-290h22V0h-22zM278-290h22V0h-22z" fill="#2b2b2f"/><rect x="-330" y="-310" width="660" height="26" rx="6" fill="#d8b48a"/><path d="M-20-345h40v36h-40zM-60-318h120v9H-60z" fill="#1d1d20"/><rect x="-170" y="-500" width="340" height="165" rx="10" fill="#1d1d20"/><rect x="-158" y="-488" width="316" height="141" rx="4" fill="#47618c"/><path d="M-158-347l90-75 60 40 70-60 96 95z" fill="#f08a5d"/><path d="M215-310v-70h45v70z" fill="#efe9df"/><path d="M-70-230h140v110H-70zM-90-130H90v32H-90zM-9-98H9v66H-9zM-75-34H75v14H-75z" fill="#55505c"/>${cactus(470, .7)}`
};
function paint() {
  brick();
  const p = build(D, 'm'), [x, y, w, h] = p.box, k = D.size * 10 / Math.max(w, h), px = off.x, py = -680 + off.y;
  geo = { k, x, y, w, h, px, py, W: w * k, H: h * k };
  const mine = D.room === 'My wall' && wall, R = Math.max(geo.W, geo.H) * 1.35;
  $('scene').innerHTML = `<defs>${p.defs}<radialGradient id="hg"><stop stop-color="#fff"/><stop offset=".45" stop-color="#777"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="halo" maskUnits="userSpaceOnUse" x="${px - R}" y="${py - R}" width="${2 * R}" height="${2 * R}"><circle cx="${px}" cy="${py}" r="${R}" fill="url(#hg)"/></mask><clipPath id="lvl"><path id="lvlp"/></clipPath><radialGradient id="amb"><stop stop-color="${p.color}" stop-opacity=".5"/><stop offset=".55" stop-color="${p.color}" stop-opacity=".14"/><stop offset="1" stop-color="${p.color}" stop-opacity="0"/></radialGradient></defs>`
    + `<rect class="wall" x="-9010" y="-9720" width="18020" height="9720" fill="url(#brick)"/>`
    + (mine ? `<image class="dim" href="${wall.url}" x="-650" y="${-650 - 650 * wall.r}" width="1300" height="${1300 * wall.r}"/>` : `<rect class="lit" x="-9010" y="-9720" width="18020" height="9720" fill="url(#brick)" mask="url(#halo)"/><g class="dim"><rect x="-60000" y="0" width="120000" height="60000" fill="#8d8a85"/><path d="M-60000 0H60000" stroke="#3d3b38" stroke-width="10"/></g>`)
    + `<circle class="lit tint" cx="${px}" cy="${py}" r="${R}" fill="url(#amb)"/>`
    + (mine ? '' : `<g class="dim furn">${FURN[D.room] || FURN.Garage}</g>`)
    + `<g id="piece" transform="translate(${px} ${py}) scale(${k}) translate(${-x - w / 2} ${-y - h / 2})"><g class="day" filter="url(#msh)" opacity=".4" transform="translate(18 26)" style="--b:0"><g class="ink">${p.sil()}</g></g><g class="lit" filter="url(#mglow)">${p.sil()}</g><g class="flat">${p.body(false)}</g><g clip-path="url(#lvl)">${p.body(true)}</g><path id="wave" fill="none" stroke="${POUR[D.color] ? `url(#${slug(D.color)})` : '#fff'}" stroke-width="26" stroke-linecap="round" opacity="0"/><path id="stream" fill="${POUR[D.color] ? `url(#${slug(D.color)})` : '#fff'}" opacity="0"/></g>`;
  level(poured || 1); document.documentElement.style.setProperty('--c', COLORS[D.color][0]);
}
function level(q, t = 0) { // how far down the resin has run
  const { x, y, w, h } = geo, a = x - 8, b = x + w + 8, Y = y - 40 + (h + 90) * q, n = 8, s = (b - a) / n; let d = `M${a} ${Y}`;
  for (let i = 1; i <= n; i++) { const j = Math.sin(i * 1.7 + t * 9) * 22 * (q < 1); d += `Q${a + s * (i - .5)} ${Y + j * 1.8} ${a + s * i} ${Y}` }
  $('lvlp').setAttribute('d', q >= 1 ? `M${x - 99} ${y - 99}h${w + 198}v${h + 198}H${x - 99}z` : d + `V${y - 90}H${a}Z`);
  const on = q > 0 && q < 1; $('wave').setAttribute('opacity', on ? 1 : 0); $('wave').setAttribute('d', d);
  const mx = x + w / 2 + Math.sin(t * 5) * w * .32; $('stream').setAttribute('opacity', q > 0 && q < .92 ? 1 : 0); $('stream').setAttribute('d', `M${mx - 13} ${y - 1500}h26L${mx + 18} ${Y}h-36z`);
}

/* ---------- Camera: close on the piece, or back to see the room at true scale ---------- */
let view = null, raf = 0;
function target() {
  const s = $('scene'), W = s.clientWidth || 800, H = s.clientHeight || 500, wide = innerWidth > 900, L = wide ? $('panel').getBoundingClientRect().right - s.getBoundingClientRect().left + 10 : 0, top = wide ? 74 : Math.min(84, H * .2);
  const r = tab === 'wall' ? (D.room === 'My wall' && wall ? [0, -650, 1300, 1300 * wall.r] : [20, -470, 1180, 1080]) : [geo.px, geo.py, geo.W * 1.34, geo.H * 1.34];
  const fw = W - L, fh = (wide && tab !== 'wall' ? Math.min(H, innerHeight - 84) : H) - top, k = Math.min(fw / r[2], fh / r[3]);
  return [r[0] - (L + fw / 2) / k, r[1] - (top + fh / 2) / k, W / k, H / k];
}
function look(ms = 700) {
  const to = target(), from = view || to, t0 = performance.now(); cancelAnimationFrame(raf); if (calm) ms = 0;
  const f = now => { const q = ms ? Math.min(1, Math.max(0, now - t0) / ms) : 1, e = 1 - (1 - q) ** 3; view = from.map((v, i) => v + (to[i] - v) * e); $('scene').setAttribute('viewBox', view.join(' ')); if (q < 1) raf = requestAnimationFrame(f) };
  f(t0);
}

/* ---------- Panel ---------- */
// Lettering samples download as they scroll into view, not all at once
let sample = 'Design'; const loaded = new Set();
new IntersectionObserver(e => $('panel').classList.toggle('in', e[0].isIntersecting), { rootMargin: '0px 0px -55% 0px' }).observe($('panel'));
const fit = () => all('#o-font em').forEach((e, i) => { const f = Object.values(FONTS)[i]; if (!loaded.has(f[0])) return; if (e.textContent === sample && e.dataset.ok) return; cx.font = `${f[1]} 22px '${f[0]}'`; e.textContent = sample; e.dataset.ok = 1; e.style.cssText = `font-family:'${f[0]}';font-weight:${f[1]};font-size:${Math.max(9, Math.min(22, 22 * 98 / cx.measureText(sample).width))}px` });
const need = async f => { if (loaded.has(f[0])) return; try { await document.fonts.load(`${f[1]} 100px ${f[0]}`); loaded.add(f[0]); fit() } catch { } };
const opts = (id, list, key, draw) => { $(id).innerHTML = list.map(v => `<label><input type="radio" name="${key}" id="${key}-${v.replace(/\W/g, '')}" value="${v}"${key === 'color' ? ` aria-label="${v}"` : ''}><span${draw ? draw(v) : `>${v}`}</span></label>`).join('') };
opts('o-shape', SHAPES, 'shape'); opts('o-edge', EDGES, 'edge'); opts('o-finish', FINISH, 'finish'); opts('o-room', ROOMS, 'room');
opts('o-font', Object.keys(FONTS), 'font', v => ` title="${v}"><em></em><small>${v}</small>`);
{ const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); need(FONTS[e.target.querySelector('input').value]) } }), { rootMargin: '120px' }); all('#o-font label').forEach(l => io.observe(l)) }
$('kind').innerHTML = Object.keys(KINDS).map((k, i) => `<button type="button" aria-pressed="${!i}">${k}</button>`).join('');
$('kind').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const k = KINDS[b.textContent]; for (const x of $('kind').children) x.setAttribute('aria-pressed', x === b); all('#o-font label').forEach(l => l.hidden = k && !k.includes(l.firstChild.value)); $('o-font').scrollTo(0, 0) });
opts('o-color', Object.keys(COLORS), 'color', v => ` class="dot" title="${v}" style="background:${COLORS[v][0]}">`);
function rows() {
  const w = D.mode === 'words';
  return [w ? ['Words', D.t.trim()] : ['Picture', 'customer picture'], w && ['Lettering', `${D.font} (font: ${FONTS[D.font][3]})`], ['Shape', D.shape], w && ['Color', `${D.color} (${COLORS[D.color][3]}), ${D.finish === 'Solid' ? 'solid' : 'poured'}`], ['Edge', D.edge], ['Size', `about ${D.size} in`], ['Light behind it', D.led ? w ? 'yes' : D.color.toLowerCase() : 'no']].filter(Boolean);
}
const val = i => $(i).value.trim();
const message = () => ['Hi! I designed this on your site and I want it made.', '', ...rows().map(([k, v]) => k === 'Picture' ? "Picture: I'll send it here" : `${k}: ${v}`), val('city') && `City: ${val('city')}`, val('when') && `Needed by: ${val('when')}`, val('more') && `Notes: ${val('more')}`, '', "What's the price and the deposit?"].filter(x => x === '' || x).join('\n').replace(/\n{3,}/g, '\n\n');
const label = d => d.mode === 'pic' ? 'Your picture' : `“${d.t.trim() || DEF}”`;
const TOOLS = { design: [['words', 'Words', () => D.mode === 'pic' ? 'Picture' : D.t === DEF ? 'Add yours' : D.t], ['font', 'Lettering', () => D.font], ['color', 'Color', () => D.color], ['shape', 'Shape', () => D.shape], ['edge', 'Edge', () => D.edge]], wall: [['room', 'Room', () => D.room], ['size', 'Size', () => `${D.size} in`], ['light', 'Light', () => D.led ? 'On' : 'Off']] };
const tool = { design: 'words', wall: 'room' };
function tools() {
  const T = TOOLS[tab]; $('tools').hidden = !T; if (!T) return;
  $('tools').innerHTML = T.filter(t => t[0] !== 'font' || D.mode === 'words').map(([k, n, f]) => `<button type="button" data-tool-go="${k}" aria-pressed="${tool[tab] === k}"><b>${n}</b><span>${esc(f())}</span></button>`).join('');
  all('[data-tool]').forEach(e => e.classList.toggle('on', e.dataset.tool === tool[e.closest('[role=tabpanel]').id.slice(2)]));
}
function sync() {
  const w = D.mode === 'words';
  for (const k of ['mode', 'shape', 'edge', 'finish', 'room', 'font', 'color']) all(`[name=${k}]`).forEach(e => e.checked = e.value === D[k]);
  { const t = D.t === DEF ? '' : D.t; if ($('words').value !== t) $('words').value = t; const show = (D.t.trim() || DEF).split(/\s+/)[0].slice(0, 12); sample = show; fit() } $('size').value = D.size; $('led').checked = D.led; $('sz').textContent = `${D.size} in`;
  $('w-words').hidden = !w; $('w-pic').hidden = w; $('g-font').hidden = !w; $('up').textContent = pic ? 'Change picture' : 'Choose a picture'; $('bgrow').hidden = !(pic?.cut && D.shape === 'Cut to shape'); $('l-color').textContent = `${w ? 'Color' : 'Light color'}: ${D.color}`; $('g-finish').hidden = !w || !pourOf(D.color);
  $('w-wall').hidden = D.room !== 'My wall'; $('upw').textContent = wall ? 'Change wall photo' : 'Add a photo of your wall';
  all('[role=tab]').forEach(b => { const on = b.dataset.tab === tab; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; $('p-' + b.dataset.tab).hidden = !on });
  const go = $('go'); go.hidden = tab === 'order'; go.disabled = false; go.textContent = poured >= 1 && touched && ready() ? 'Get a quote' : 'Pour the resin';
  $('scene').classList.toggle('noled', !D.led); $('scene').classList.toggle('close', tab !== 'wall'); document.body.classList.toggle('night', night); $('light').setAttribute('aria-pressed', !night); $('lt').textContent = night ? 'Lights on' : 'Lights off';
  $('scene').setAttribute('aria-label', `${label(D)} as a ${D.color.toLowerCase()} resin piece, ${D.size} inches, on a wall`);
  $('msg').textContent = touched && ready() ? message() : 'Start on the Design tab. Type a name or add a picture, and your message writes itself.'; $('ask').hidden = !(touched && ready()); tools(); $('b-name').textContent = label(D); $('t-go').textContent = touched && ready() ? 'Get a quote' : 'Start designing'; $('t-p').textContent = touched && ready() ? `${label(D)} is one message away from being real.` : 'Give it a name, a logo or a wild idea. It takes about a minute.'; $('b-info').textContent = `${D.shape}, ${D.size} in`;
  $('note').textContent = '';
}
let turn = 0;
function edit(ch, flat = true, go) { const me = go || ++turn, ft = ch.font && FONTS[ch.font]; if (ft && !go && !loaded.has(ft[0])) return void Promise.race([need(ft), new Promise(r => setTimeout(r, 2500))]).then(() => me === turn && edit(ch, flat, me)); Object.assign(D, ch); if (flat) { poured = 0; touched = true; cancelAnimationFrame(pr) } paint(); sync(); look(tab === 'wall' ? 0 : 250); if (D.mode === 'words' && !loaded.has(FONTS[D.font][0])) need(FONTS[D.font]).then(() => { paint(); look(150) }); if (tab === 'design') $('bar').classList.toggle('mine', touched && !!ready()) }
// On phones the studio fills the screen, so line it up before each step
function rise() { if (innerWidth <= 900 && Math.abs($('studio').getBoundingClientRect().top) > 30) toStudio() }
function goTab(t) { tab = t; sync(); look(); rise() }
let pr = 0;
function pour() {
  if (!ready()) { tab = 'design'; sync(); look(); $('err').textContent = D.mode === 'words' ? 'Type your words first, then pour it.' : 'Add a picture first, then pour it.'; tool.design = 'words'; tools(); if (D.mode === 'words') $('words').focus(); return } touched = true; tab = 'design'; sync(); look(300); $('go').disabled = true; $('go').textContent = 'Pouring…';
  const t0 = performance.now(), ms = calm ? 1 : 2100;
  const f = now => {
    const q = Math.min(1, Math.max(0, now - t0) / ms); poured = q; level(q, (now - t0) / 1000);
    if (q < 1) return pr = requestAnimationFrame(f);
    save(); pr = setTimeout(() => { night = true; tab = 'wall'; sync(); look(1400); rise(); navigator.vibrate?.(14); $('said').textContent = `${label(D)} is done. This is how ${D.size} inches looks on the wall.` }, calm ? 0 : 450);
  }; pr = requestAnimationFrame(f);
}
const toStudio = () => $('studio').scrollIntoView({ behavior: calm || Math.abs($('studio').getBoundingClientRect().top) > innerHeight * 2 ? 'instant' : 'smooth' });
function start(d) { D = { ...D, mode: 'words', ...d }; off = { x: 0, y: 0 }; tab = 'design'; tool.design = 'words'; $('said').textContent = ''; toStudio(); edit({}); if (D.mode === 'words') setTimeout(pour, calm ? 0 : 900) }

document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'words') { $('err').textContent = ''; edit({ t: t.value.trim() ? t.value : DEF }) }
  else if (t.id === 'size') { D.size = +t.value; paint(); sync(); look(0) }
  else if (t.id === 'led') { D.led = t.checked; sync() }
  else if (t.id === 'bg') edit({});
  else if (['city', 'when', 'more'].includes(t.id)) $('msg').textContent = message();
  else if (t.name === 'room') { off = { x: 0, y: 0 }; edit({ room: t.value }, false) }
  else if (['mode', 'shape', 'edge', 'finish', 'font', 'color'].includes(t.name)) edit({ [t.name]: t.value });
});
async function usePic(f) {
  if (!f) return; $('err').textContent = '';
  try { const full = await open(f, 720); pic = { full, cut: cutout(full), file: f }; $('bg').checked = true; tab = 'design'; edit({ mode: 'pic' }) } catch { $('err').textContent = "That file didn't open. Try a JPG or PNG." }
}
$('pic').addEventListener('change', e => { usePic(e.target.files[0]); e.target.value = '' });
$('wallpic').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return; $('err').textContent = '';
  try { const c = await open(f, 1400); wall = { url: c.toDataURL('image/jpeg', .88), r: c.height / c.width }; night = false; off = { x: 0, y: 0 }; edit({ room: 'My wall' }, false); look() } catch { $('err').textContent = "That photo didn't open. Try a JPG or PNG." }
});
addEventListener('dragover', e => e.preventDefault()); addEventListener('drop', e => { e.preventDefault(); usePic(e.dataTransfer.files[0]) });
all('[role=tab]').forEach((b, i, a) => { b.addEventListener('click', () => goTab(b.dataset.tab)); b.addEventListener('keydown', e => { const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (n) { const x = a[(i + n + a.length) % a.length]; x.focus(); goTab(x.dataset.tab) } }) });
$('go').addEventListener('click', () => poured >= 1 && touched && ready() ? goTab('order') : pour());
$('tools').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { tool[tab] = b.dataset.toolGo; tools(); look(200) } });
$('light').addEventListener('click', () => { night = !night; sync() });
$('back').addEventListener('click', () => goTab('design'));

// Shine follows the pointer; on the wall, drag moves the piece
let drag = null, tick = 0, pinch = null; const touch = new Map(), gap = () => { const [a, b] = [...touch.values()]; return Math.hypot(a.x - b.x, a.y - b.y) }; const pt = e => new DOMPoint(e.clientX, e.clientY).matrixTransform($('scene').getScreenCTM().inverse());
$('scene').addEventListener('pointerdown', e => { touch.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (touch.size === 2 && tab === 'wall') { drag = null; pinch = { d: gap(), s: D.size }; return } if (tab !== 'wall' || !e.target.closest('#piece')) return; const p = pt(e); drag = { x: p.x - off.x, y: p.y - off.y }; $('scene').setPointerCapture(e.pointerId) });
$('scene').addEventListener('pointermove', e => {
  if (touch.has(e.pointerId)) touch.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinch && touch.size === 2) { const n = Math.max(12, Math.min(48, Math.round(pinch.s * gap() / pinch.d / 2) * 2)); if (n !== D.size) { D.size = n; paint(); sync() } return }
  if (tick) return; tick = requestAnimationFrame(() => {
    tick = 0; const p = pt(e), c = (v, m) => Math.max(-m, Math.min(m, v));
    if (drag) { off = { x: c(p.x - drag.x, 560), y: c(p.y - drag.y, 420) }; return paint() }
    const g = geo, lx = (p.x - g.px) / g.k + g.x + g.w / 2, ly = (p.y - g.py) / g.k + g.y + g.h / 2; all('fePointLight', $('scene')).forEach(l => { l.setAttribute('x', lx); l.setAttribute('y', ly) });
  })
});
for (const n of ['pointerup', 'pointercancel']) $('scene').addEventListener(n, e => { touch.delete(e.pointerId); drag = pinch = null });

/* ---------- Order: one tap copies the message and opens the DM ---------- */
$('dm').addEventListener('click', () => {
  const done = ok => $('note').textContent = ok ? `Copied. Paste it in the chat${D.mode === 'pic' ? ' and attach your picture' : ''}.` : 'Copy the message above, then paste it in the chat.';
  try { navigator.clipboard.writeText(message()).then(() => done(1), () => { getSelection().selectAllChildren($('msg')); done(0) }) } catch { done(0) }
});
/* ---------- Quote: emails the design through Formspree ---------- */
// A link that reopens this exact design, so the maker can see it with one tap
const pack = () => '#d=' + btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify([D.t.trim(), D.font, D.shape, D.color, D.edge, D.finish, D.size, D.led ? 1 : 0])))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
function unpack() {
  try {
    const a = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(location.hash.slice(3).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)))), [t, font, shape, color, edge, finish, size, led] = a;
    if (typeof t === 'string' && t.length <= 26 && FONTS[font] && SHAPES.includes(shape) && COLORS[color] && EDGES.includes(edge) && FINISH.includes(finish) && size >= 12 && size <= 48) return { mode: 'words', t, font, shape, color, edge, finish, size: +size, led: !!led };
  } catch { } return null;
}
const post = async f => { const a = await fetch(`https://formspree.io/f/${QUOTE.form}`, { method: 'POST', body: f, headers: { Accept: 'application/json' } }); if (!a.ok) throw Error(a.status) };
const copyOut = (t, done) => { try { navigator.clipboard.writeText(t).then(() => done(true), () => done(false)) } catch { done(false) } };
$('quote').addEventListener('submit', async e => {
  e.preventDefault(); const b = $('send'), say = (t, good) => { $('note').textContent = t; $('note').classList.toggle('good', !!good); $('note').scrollIntoView({ block: 'nearest' }) };
  if (framed) return say('This is a preview, so nothing was sent. On the live site, this goes to his email.');
  const f = new FormData(), put = (k, v) => v && f.append(k, v), isPic = D.mode === 'pic';
  put('name', val('q-name')); put('email', val('q-email')); put('Phone or Instagram', val('q-other')); put('City', val('city')); put('Needed by', val('when')); put('Notes', val('more'));
  rows().forEach(([k, v]) => put(k, k === 'Picture' ? QUOTE.uploads ? 'attached' : 'customer will send it by DM' : v)); if (!isPic) put('See this design', location.origin + location.pathname + pack());
  put('_subject', `Quote request: ${isPic ? 'custom picture' : D.t.trim()}, ${D.size} in`); put('_gotcha', $('q-trap').value);
  b.disabled = true; b.textContent = 'Sending…'; say('');
  try {
    if (QUOTE.uploads) { try { f.append('design', await png()) } catch { } if (isPic && pic.file.size < 20e6) f.append('picture', pic.file) }
    await post(f); say(isPic && !QUOTE.uploads ? 'Sent. One more step: tap DM below and attach your picture.' : "Sent. You'll get a price back by email.", 1); navigator.vibrate?.(14);
  } catch { say("That didn't send. Try again, or tap DM below and your design comes with it.") }
  b.disabled = false; b.textContent = 'Get my quote';
});
const framed = (() => { try { return self !== top } catch { return true } })();
async function png() {
  const fam = D.mode === 'words' ? FONTS[D.font] : null; let css = '';
  if (fam) { const b = await (await fetch(`fonts/${fam[2]}.woff2`)).blob(), u = await new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b) }); css = `<style>@font-face{font-family:${fam[0]};font-weight:${fam[1]};src:url(${u})}</style>` }
  const box = document.createElement('div'); box.innerHTML = card(D, 'x', D.led); const s = box.firstChild, [X, Y, W, H] = s.getAttribute('viewBox').split(' ').map(Number), Z = Math.max(W, H) * 1.12, c = canvas(1080, 1080), g = c.getContext('2d');
  s.setAttribute('viewBox', `${X + W / 2 - Z / 2} ${Y + H / 2 - Z / 2} ${Z} ${Z}`); s.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); s.setAttribute('width', 1080); s.setAttribute('height', 1080); s.insertAdjacentHTML('afterbegin', css + (POUR[D.color] ? `<defs>${POUR[D.color].p}</defs>` : ''));
  const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(s)); await i.decode(); await new Promise(r => setTimeout(r, 120));
  g.fillStyle = D.led ? '#131313' : '#cfccc6'; g.fillRect(0, 0, 1080, 1080); g.drawImage(i, 0, 0);
  return new File([await new Promise(r => c.toBlob(r, 'image/png'))], 'my-resin-piece.png', { type: 'image/png' });
}
$('quote').hidden = !framed && !QUOTE.form; if ($('quote').hidden) $('dm').className = 'btn';
if (!framed) { // saving and sharing only work on the real site, not inside a preview frame
  $('pics').hidden = false;
  $('pics').addEventListener('click', async () => {
    try {
      const f = await png();
      if (navigator.canShare?.({ files: [f] }) && matchMedia('(pointer:coarse)').matches) await navigator.share({ files: [f], text: message() });
      else { const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(f), download: f.name }); a.click(); $('note').textContent = 'Picture saved. Attach it in the chat.' }
    } catch (e) { if (e.name !== 'AbortError') $('note').textContent = "The picture didn't save. A screenshot works too." }
  });
}

/* ---------- Saved pieces, kept in this browser ---------- */
const KEY = 'azepoxy-pieces-2', GONE = ['Built not bought', 'Los Morales', 'Fresh Cuts', 'Low & Slow', '520', 'GG EZ', 'No Skips', 'Sweet Crumb', 'Your Name'];
let mine = []; try { mine = JSON.parse(localStorage.getItem(KEY)) || (JSON.parse(localStorage.getItem('azepoxy-pieces')) || []).filter(d => !GONE.includes(d?.t)) } catch { } // older saves carry over, minus the retired samples
mine = mine.map(d => d && ({ ...d, font: OLD[d.font] || d.font, color: OLD[d.color] || d.color })).filter(d => d && typeof d.t === 'string' && COLORS[d.color] && FONTS[d.font]);
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(mine)) } catch { } };
function save() { if (D.mode !== 'words') return; const s = d => [d.t, d.font, d.shape, d.color, d.edge, d.finish].join(); mine = [{ ...D, room: D.room === 'My wall' ? 'Living room' : D.room }, ...mine.filter(d => s(d) !== s(D))].slice(0, 8); keep(); shelf() }
function shelf() { $('mine').hidden = !mine.length; $('shelf').innerHTML = mine.map((d, i) => `<li><button type="button" data-i="${i}" style="--c:${COLORS[d.color][0]}">${card(d, 'h' + i)}<b>${esc(d.t)}</b><span>${d.size} in, ${d.shape.toLowerCase()}</span></button></li>`).join('') }
$('shelf').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; D = { ...D, ...mine[b.dataset.i], mode: 'words' }; poured = 1; touched = true; night = true; tab = 'wall'; off = { x: 0, y: 0 }; paint(); sync(); look(0); toStudio() });
$('clear').addEventListener('click', () => { mine = []; keep(); shelf() });

/* ---------- Gallery and ideas ---------- */
// Each piece hangs in 3D: a stack of slices makes the thickness, and a sheen slides over the face as it turns
const dir = phone ? 'img/phone/' : 'img/', cuts = phone ? 5 : 9;
const slab = (f, alt) => `<span class="spin" data-m="${dir + f}"><i class="cast"><i></i></i>${Array.from({ length: cuts }, (_, n) => `<i class="side" style="transform:translateZ(${-22 + n * 20.8 / (cuts - 1)}px)"></i>`).join('')}<img src="${dir + f}" alt="${esc(alt)}" loading="lazy" decoding="async"><i class="sheen"></i></span>`;
$('hang').innerHTML = WORK.map((w, i) => `<li${w.glow ? ' class="glows"' : ''} style="--r:${w.r};--e:${w.edge};--k:${w.glow || '#000'}"><button type="button" class="obj" data-i="${i}" aria-label="${w.similar ? 'Design something similar to' : 'See'} ${esc(w.t)}">${slab(w.f, w.a)}</button><div><h3>${esc(w.t)}</h3><p>${esc(w.d)}</p><button type="button" class="btn" data-i="${i}">${w.similar ? 'Buy something similar' : phone ? 'I want one' : 'I want one like this'}</button></div></li>`).join('');
$('line-l').innerHTML = LINEUP.map((d, i) => `<li style="--r:${d.r};--e:${d.edge};--k:#000"><button type="button" class="obj" data-i="${i}" aria-label="See ${d.t}">${slab(d.f, d.a)}<b>${d.t}</b></button></li>`).join('');
for (const [id, list] of [['hang', WORK], ['line-l', LINEUP]]) $(id).addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { const w = list[b.dataset.i]; w.similar ? start(w.make) : goPiece(w) } });

/* ---------- A page for every piece. The address picks it, so each one can be linked and Back works ---------- */
const MAKE = { '#make-name': { mode: 'words' }, '#make-logo': { mode: 'pic', shape: 'Round' } }; // other pages link here to open the studio ready to go
let wanted = null, came = false, twirl = () => { };
opts('w-size', ['24 in', '36 in', '48 in', 'Not sure'], 'wsize');
function goPiece(w) { came = true; location.hash = slugOf(w) }
function route() {
  const go = MAKE[location.hash]; if (go) { D = { ...D, ...go }; tab = 'design'; tool.design = 'words'; plain(); edit({}); setTimeout(() => $('studio').scrollIntoView({ behavior: 'instant' }), 60); return }
  const w = PIECES.find(p => '#' + slugOf(p) === location.hash), d = $('want'); if (!w) { if (d.open) d.close(); return }
  wanted = w; const own = !!w.ask, pour = pourOf(w.make.color);
  $('w-t').textContent = w.t; $('w-d').textContent = w.d; $('w-l').textContent = own ? "Anything you'd change?" : 'What should yours have on it?'; $('w-note').value = ''; $('w-note').placeholder = own ? w.ask : 'Your logo, your art, your idea'; $('w-note').required = !own; $('w-why').hidden = own;
  $('w-art').innerHTML = `<div class="${w.glow ? 'glows' : ''}" style="--r:${w.r};--e:${w.edge};--k:${w.glow || '#000'}"><div class="obj">${slab(w.f, w.a).replace('loading="lazy"', '')}</div></div>`; const sp = $('w-art').querySelector('.spin'); sp.style.setProperty('--m', `url(${sp.dataset.m})`); sp.classList.add('in'); twirl($('w-art').firstChild);
  $('w-art').style.backgroundImage = `radial-gradient(circle,#0000 20%,#000b 95%)${pour ? `,url(${pour.u})` : ''}`;
  $('w-more').innerHTML = PIECES.filter(p => p !== w).map(p => `<a href="#${slugOf(p)}"><img src="img/phone/${p.f}" alt="" loading="lazy"><span>${p.t}</span></a>`).join('');
  $('w-said').textContent = ''; $('w-said').classList.remove('good'); $('wsize-36in').checked = true; if ($('w-send')) { $('w-send').hidden = false; $('w-name').value ||= $('q-name').value; $('w-email').value ||= $('q-email').value } // these are gone when the form is off
  if (!d.open) d.showModal(); document.documentElement.classList.add('paged'); d.scrollTop = 0; $('w-t').focus({ preventScroll: true });
}
const plain = () => { try { history.replaceState(null, '', location.pathname + location.search) } catch { location.hash = 'show' } };
const leave = () => { if (came) { came = false; history.back() } else { plain(); route() } };
addEventListener('hashchange', route);
$('want').addEventListener('close', () => { document.documentElement.classList.remove('paged'); $('w-art').innerHTML = ''; live?.go() });
$('want').addEventListener('cancel', e => { e.preventDefault(); leave() });
$('w-x').addEventListener('click', leave);
$('w-own').addEventListener('click', () => { came = false; plain(); $('want').close(); start(wanted.make) });
const wantRows = () => [['Piece', wanted.ask ? `One like "${wanted.t}"` : `My own art, in the style of "${wanted.t}"`], ['Size', document.querySelector('[name=wsize]:checked').value], [wanted.ask ? 'Changes' : 'What goes on it', val('w-note') || (wanted.ask ? 'none, as shown' : 'not sure yet')]];
const wantText = () => ['Hi! I saw this on your site and I want one like it.', '', ...wantRows().map(([k, v]) => `${k}: ${v}`), '', "What's the price and the deposit?"].join('\n');
$('w-form').addEventListener('submit', async e => {
  e.preventDefault(); const b = $('w-send'), say = (t, good) => { $('w-said').textContent = t; $('w-said').classList.toggle('good', !!good) };
  if (framed) return say('This is a preview, so nothing was sent. On the live site, this goes to his email.');
  if (!QUOTE.form) return $('w-dm').click();
  const f = new FormData(); f.append('name', val('w-name')); f.append('email', val('w-email')); wantRows().forEach(r => f.append(...r)); f.append('See it', location.origin + location.pathname + '#' + slugOf(wanted)); f.append('_subject', `Quote request: one like ${wanted.t}`); f.append('_gotcha', $('w-trap').value);
  $('q-name').value = val('w-name'); $('q-email').value = val('w-email'); b.disabled = true; b.textContent = 'Sending…'; say('');
  try { await post(f); b.hidden = true; say("Sent. You'll get a price back by email.", 1); navigator.vibrate?.(14) } catch { say("That didn't send. Try again, or tap DM below.") }
  b.disabled = false; b.textContent = 'Get my quote';
});
$('w-dm').addEventListener('click', () => copyOut(wantText(), ok => $('w-said').textContent = ok ? 'Copied. Paste it in the chat.' : `Send this in the chat: ${wantRows().map(r => r[1]).join(', ')}`));
$('w-share').hidden = framed; $('w-share').addEventListener('click', () => { const url = location.href; if (phone && navigator.share) navigator.share({ title: `${wanted.t}, AZ Epoxy Art`, url }).catch(() => { }); else copyOut(url, ok => $('w-said').textContent = ok ? 'Link copied.' : url) });
if (!framed && !QUOTE.form) { ['w-name', 'w-email', 'w-send'].forEach(i => $(i).remove()); $('w-dm').className = 'btn' }
{ // the 3D sides wait until a piece is about to come on screen
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); const p = e.target; p.style.setProperty('--m', `url(${p.dataset.m})`); p.classList.add('in') } }), { rootMargin: '500px' }); all('.spin').forEach(p => io.observe(p));
}
{
  let gx = 0, gy = 0; // tilting an Android phone turns the pieces
  if (phone && !calm && self.DeviceOrientationEvent && !DeviceOrientationEvent.requestPermission) addEventListener('deviceorientation', e => { const c = v => Math.max(-22, Math.min(22, v || 0)); gx = c(e.gamma) * .8; gy = c((e.beta || 45) - 45) * .5 }, { passive: true });
  const near = new Set(), io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? near.add(e.target) : near.delete(e.target)); if (near.size && !run) turn(0) }, { rootMargin: '80px' }); let run = 0, mx = -1, my = -1;
  const put = (li, x, y) => { const s = li.querySelector('.spin'); li.X = (li.X || 0) + (x - (li.X || 0)) * .09; li.Y = (li.Y || 0) + (y - (li.Y || 0)) * .09; s.style.transform = `rotateX(${li.X}deg) rotateY(${li.Y}deg)`; s.style.setProperty('--g', `${50 - li.Y * 2.6 + li.X * 1.6}%`) };
  const turn = now => { near.forEach(li => { if (!li.isConnected) return near.delete(li); if (li.closest('dialog') === null && $('want').open) return; const b = li.firstChild.getBoundingClientRect(), i = [...li.parentNode.children].indexOf(li), on = mx > b.left - 60 && mx < b.right + 60 && my > b.top - 60 && my < b.bottom + 60, off = (b.top + b.height / 2 - innerHeight / 2) / innerHeight; on ? put(li, -((my - b.top) / b.height - .5) * 26, ((mx - b.left) / b.width - .5) * 42) : put(li, off * 22 - gy + Math.sin(now / 1900 + i) * 3, gx + (i % 2 ? -1 : 1) * 21 * Math.cos(now / 2600 + i * 1.3) + off * (i % 2 ? 16 : -16)) }); run = near.size ? requestAnimationFrame(turn) : 0 };
  if (!calm) { twirl = el => { near.forEach(n => n.isConnected || near.delete(n)); io.observe(el) }; all('#hang>li,#line-l>li').forEach(li => io.observe(li)); addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX; my = e.clientY } }, { passive: true }); addEventListener('scroll', () => mx = -1, { passive: true }) }
}
all('[data-go]').forEach(b => b.addEventListener('click', () => { if (b.dataset.go === 'order' && touched && ready()) { if (poured < 1) { toStudio(); setTimeout(pour, 600) } else { tab = 'order'; sync(); toStudio() } } else { toStudio(); goTab('design') } }));
{ // the order bar: up whenever the opening, the studio and the last screen are all out of view
  const seen = { top: true, studio: false, turn: false }, io = new IntersectionObserver(es => { es.forEach(e => seen[e.target.id] = e.isIntersecting); $('bar').classList.toggle('up', !seen.top && !seen.studio && !seen.turn) }, { threshold: .12 }); for (const k in seen) io.observe($(k)) }
const sizer = new ResizeObserver(() => geo && look(0)); sizer.observe($('scene')); sizer.observe($('panel'));

/* ---------- The living resin ---------- */
// The resin runs through an Arizona day as you scroll. It starts in the hero's red and black
const DAY = ['Dawn', 'Midday', 'Sunset', 'Night'], now0 = 'Night';
const later = n => () => DAY[(DAY.indexOf(now0) + n) % 4];
const mineNow = () => touched && D.mode === 'words' && ready() ? D.t : 'Your turn';
let live = null;
try {
  live = LIVE.sheet($('resin'), all('[data-live]'), [
    { el: $('band'), text: () => 'AZ', sky: () => now0, quiet: 1 },
    { el: $('w-work'), text: () => 'The work', sky: later(1) }, { el: $('w-line'), text: () => 'The lineup', sky: later(1) },
    { el: $('w-first'), text: () => 'Arizona did it first', sky: later(2) }, { el: $('w-turn'), text: mineNow, sky: later(3) }], () => document.body.classList.add('live'))
} catch (e) { console.warn('Living resin unavailable', e) }
if (!live) document.body.classList.add('nogl');
$('hello').addEventListener('submit', e => { e.preventDefault(); const t = $('say1').value.trim(); $('say1').blur(); if (t) { D = { ...D, mode: 'words', t }; off = { x: 0, y: 0 }; tab = 'design'; $('said').textContent = ''; edit({}); toStudio(); setTimeout(pour, calm ? 0 : 1300) } else { toStudio(); goTab('design') } });
/* ---------- Start ---------- */
const hot = self.claude?.hot, QF = ['q-name', 'q-email', 'q-other', 'city', 'when', 'more'];
hot?.snapshot?.(() => ({ v: 2, D, tab, poured: poured >= 1 ? 1 : 0, touched, night, q: QF.map(i => $(i).value) }));
function boot(s) {
  if (s?.D && s.v === 2) { ({ tab, poured, touched, night } = s); D = { ...D, ...s.D, mode: 'words' }; D.font = OLD[D.font] || D.font; D.color = OLD[D.color] || D.color; if (D.room === 'My wall') D.room = 'Living room'; QF.forEach((i, n) => $(i).value = s.q?.[n] || '') }
  const sent = !framed && location.hash.startsWith('#d=') && unpack(); // opened from a quote email
  if (sent) { D = { ...D, ...sent }; touched = true; tab = 'wall' }
  sync(); const draw = () => { paint(); sync(); look(0); shelf() };
  // The opening comes first. The studio and the other colors are made in the gaps
  document.fonts.load('100px TagHand').then(() => live?.refit()); need(FONTS.Heavy);
  const ready2 = Promise.all([need(FONTS.Heavy), need(FONTS[D.font])]); idle(() => ready2.then(() => { draw(); if (sent) toStudio(); const left = Object.keys(COLORS), next = () => { const n = left.shift(); if (n) { pourOf(n); idle(next) } }; idle(next) }));
}
hot?.ready ? hot.ready(boot) : boot(hot?.data);
route(); // opened straight to a piece's page
}
