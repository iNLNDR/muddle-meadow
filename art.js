/* Draws the 16-bit pixel art from sprites.js, on the page and on the battlefield. */
const K = '#120f1f';
const ART = PXS;
let WEAR = {}; // hero: cloth
const url = b => 'data:image/png;base64,' + b;
// sharp pixels when there is room for them, smooth when a picture is shown very small
const pxi = (b, w, h, x = 0, y = 0, sharp = 1) => `<image href="${url(b)}" x="${x}" y="${y}" width="${w}" height="${h}"${sharp ? ' style="image-rendering:pixelated"' : ''}/>`;
const drape = id => pxi(PXC.octopus[id], 118, 118, -9, -17); // a cloth on its own, for the shop
const crisp = (size, n) => size * (window.devicePixelRatio || 1) >= n * 1.5 ? 1 : 0;
const clothOf = k => WEAR[k] && PXC[k] && PXC[k][WEAR[k]];
const svg = (k, size = 100) => { const c = clothOf(k), s = crisp(size, 84); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 84 84" width="${size}" height="${size}" aria-hidden="true">${pxi(PXS[k], 84, 84, 0, 0, s)}${c ? pxi(c, 84, 84, 0, 0, s) : ''}</svg>` };
/* [sky top, sky low, moon, far hills, near hills, ground]; amb: 0 leaves, 1 sea bubbles, 2 fireflies */
const WORLD = [
  { n: 'Sumatra', amb: 0, sky: ['#3a2a5e', '#e8835a', '#ffe2a0', '#6b4468', '#3f3a56', '#3d5a41'], tile: ['#5a7f50', '#688f5d'], path: ['#5b4a3f', '#463830'] },
  { n: 'Java', amb: 2, sky: ['#43305f', '#f0a35c', '#ffe9b0', '#7a4f63', '#4a5a48', '#55703f'], tile: ['#7d9248', '#8da356'], path: ['#6b523c', '#553f2e'] },
  { n: 'Kalimantan', amb: 2, sky: ['#0f2a33', '#3f8f74', '#e8f5d8', '#1f5a52', '#184640', '#23503a'], tile: ['#41755a', '#4d8567'], path: ['#2c5f70', '#234d5c'] },
  { n: 'Bali and Nusa Tenggara', amb: 0, sky: ['#5a2348', '#ff9a5a', '#fff0b8', '#8a4058', '#5a3a4a', '#7a6a3a'], tile: ['#a08a4a', '#b09a58'], path: ['#7a4a38', '#613828'] },
  { n: 'Sulawesi', amb: 2, sky: ['#2a2458', '#c0708a', '#ffe6c0', '#5a4078', '#3a3460', '#4a5f4a'], tile: ['#6a8060', '#78906c'], path: ['#5f4438', '#4a342a'] },
  { n: 'Maluku', amb: 1, sky: ['#12304a', '#4f9a9c', '#fbe9c0', '#2a5a6e', '#1f4658', '#857f62'], tile: ['#a39a74', '#b3aa84'], path: ['#2f7f94', '#266a7c'] },
  { n: 'Papua', amb: 0, sky: ['#1d3557', '#8fb8d8', '#fdfcff', '#5f83a8', '#486a90', '#4f7560'], tile: ['#66927a', '#75a288'], path: ['#5c5a4c', '#4a483c'] }];
const sceneSVG = (a, w = 0, v = 0) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" ${a} aria-hidden="true">${pxi(PXV[w][v], 800, 500)}</svg>`;
/* battlefield sprites, each kept at its own pixel size: SPR[hero] = { size: [eyes open, eyes shut] } */
const SPR = {}, pic = b => new Promise(f => { const i = new Image(); i.onload = () => f(i); i.onerror = () => f(null); i.src = url(b) });
const layer = (n, ...is) => { const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'); is.forEach(i => i && x.drawImage(i, 0, 0)); return c };
const dress = async k => { const c = clothOf(k), [a, b, d] = await Promise.all([pic(PXS[k]), PXB[k] ? pic(PXB[k]) : null, c ? pic(c) : null]), s = SPR[k] = SPR[k] || {}; if (c === clothOf(k)) s[84] = [layer(84, a, d), layer(84, a, d, b)] };
for (const k in PXS) { dress(k); if (PXN[k]) { const [n, a, b] = PXN[k]; Promise.all([pic(a), b ? pic(b) : null]).then(([a, b]) => { (SPR[k] = SPR[k] || {})[n] = [layer(n, a), layer(n, a, b)] }) } }
const SCENES = WORLD.map((_, w) => { const i = new Image(); i.onload = () => { GROUND.key = '' }; i.src = url(PXV[w][0]); return i });
/* the still part of the battlefield: sky, path, grass and fence, painted once in whole pixels */
const GROUND = { key: '', c: null };
const tint = (h, f) => '#' + [1, 3, 5].map(i => Math.max(0, Math.min(255, Math.round(parseInt(h.slice(i, i + 2), 16) * f))).toString(16).padStart(2, '0')).join('');
function ground(B, C, R, w, off = 0) {
  const d = B.d, W = Math.ceil(B.w * d) + 24, H = Math.ceil(B.h * d) + 24, key = [w, W, H, C, R, B.cw0, B.y].join(); if (GROUND.key === key) return GROUND.c;
  const c = GROUND.c = document.createElement('canvas'); c.width = W; c.height = H; GROUND.key = key; const x = c.getContext('2d'), Q = WORLD[w], P = v => Math.round(v * d) + 12, r = (f, a, b, e = 1, g = 1) => { x.fillStyle = f; x.fillRect(Math.round(a), Math.round(b), Math.round(e), Math.round(g)) }; x.imageSmoothingEnabled = false;
  let seed = 7 + w; const rnd = n => { seed = seed * 16807 % 2147483647; return seed % Math.max(1, Math.round(n)) }, by = P(B.y), pic = SCENES[w], gr = Q.sky[5], sand = Q.amb === 1, pt = Q.path, soil = SOIL[w]; r(gr, 0, 0, W, H);
  if (pic.naturalWidth) { // the island behind the field is always there; on wide screens it repeats like a small village
    const s = Math.max((B.y + 14) / 470, Math.min(B.w / 1900, (B.y + 14) / 420)), iw = Math.round(1200 * s * d), ih = Math.round(750 * s * d), y0 = by + Math.round(14 * d - ih * .92), x0 = Math.round(iw >= W ? (W - iw) * .42 : iw * 1.500 > W ? W * .1 : (W - iw) / 2);
    r(Q.sky[0], 0, 0, W, Math.max(0, y0) + 1); for (let n = -5; n <= 5; n++) { const a = x0 + n * iw; if (a > W || a + iw < 0) continue; x.save(); if (n % 2) { x.translate(a + iw, 0); x.scale(-1, 1); x.drawImage(pic, 0, y0, iw, ih) } else x.drawImage(pic, a, y0, iw, ih); x.restore() }
  }
  const YV = v => P(B.y + B.ch0 * down(v)), XV = (q, v) => P(B.mid + (q - C / 2) * B.cw0 * depth(v)), y5 = YV(5), live = v => v >= off && v < off + R;
  r(gr, 0, by - 6, W, H);
  for (let y = by; y < y5; y++) { // line by line, so the squares lean together towards the back
    const v = upTo(((y - 12) / d - B.y) / B.ch0), row = Math.max(0, Math.min(4, Math.floor(v))), f = v - row, a0 = XV(0, v), aC = XV(C, v); r(pt[0], 0, y, a0 - 1, 1);
    if (live(row)) for (let q = 0; q < C; q++) { const a = XV(q, v), b = XV(q + 1, v), t = Q.tile[(row + q) % 2], k = (f < .04 ? 1.18 : f > .95 ? .7 : f > .89 ? .85 : f < .12 ? 1.06 : 1) * (.95 + (row - off) * .025) * (q % 2 ? .97 : 1.03); r(tint(t, k), a, y, b - a, 1); r(tint(t, k * 1.1), a, y); r(tint(t, k * .85), b - 1, y) }
    else { r(tint(soil, f < .06 ? .72 : f > .93 ? .8 : 1), a0, y, aC - a0, 1); for (let q = 0; q < 3; q++) if (Math.abs(f - .25 - q * .25) < .04) r(tint(soil, .84), a0 + 3, y, aC - a0 - 6, 1); else if (Math.abs(f - .32 - q * .25) < .02) r(tint(soil, 1.14), a0 + 3, y, aC - a0 - 6, 1) } // a ploughed lane that is still closed
  }
  for (let row = 0; row < 10; row++) { // paving stones beside the field
    const a = YV(row / 2), b = YV((row + 1) / 2), e = XV(0, row / 2 + .25) - 2, st = Math.max(8, 26 * d * depth(row / 2)); r(tint(pt[1], .85), 0, b - 1, e, 1);
    for (let u = e - (row % 2 ? st * .5 : st), n = 0; u > -st && n < 40; u -= st, n++) { r(tint(pt[1], .85), u, a, 1, b - a); r(tint(pt[0], 1.18), u + 1, a, st - 1, 1); if (!rnd(3)) r(tint(pt[0], rnd(2) ? 1.1 : .9), u + 2, a + 1, st - 3, b - a - 2) }
  }
  for (let row = off; row < off + R; row++) for (let q = 0; q < C; q++) { // grass and small stones, tighter at the back
    const t = Q.tile[(row + q) % 2], hi = tint(t, 1.14), lo = tint(t, .84), a = XV(q, row + .5), tw = B.cw0 * depth(row + .5) * d, y0 = YV(row), th = YV(row + 1) - y0;
    for (let n = Math.round(tw / 4); n--;) { const u = a + 3 + rnd(Math.max(4, tw - 9)), v = y0 + 4 + rnd(Math.max(4, th - 12)), k = rnd(3); if (sand) { r(k ? lo : hi, u, v, 2, 1); if (!k) r(lo, u + 1, v + 1, 2, 1) } else if (k) { r(lo, u, v + 1, 1, 2); r(lo, u + 2, v, 1, 3); r(lo, u + 4, v + 1, 1, 2); r(hi, u + 1, v + 2); r(hi, u + 3, v + 2) } else r(hi, u, v, 3, 1) }
    if ((row * 5 + q * 11) % 13 === 2) { const u = a + tw * .14, v = y0 + th * .72; r('#3a3444', u, v + 1, 9, 5); r('#3a3444', u + 1, v, 7, 7); r('#8d8896', u + 1, v + 1, 7, 5); r('#b8b4c0', u + 2, v + 1, 4, 2); r('#66606e', u + 1, v + 5, 7, 1) }
  }
  for (let row = 0; row < 5; row++) if (!live(row)) for (let n = 0; n < C * 1.6; n++) { const u = XV(rnd(C * 10 - 3) / 10, row + .5), v = YV(row) + 5 + rnd(Math.max(3, YV(row + 1) - YV(row) - 14)), big = rnd(3); r(tint(soil, .5), u, v + 1, 7 + big, 4); r(tint(soil, .5), u + 1, v, 5 + big, 6); r(tint(soil, 1.5), u + 1, v + 1, 5 + big, 3); r(tint(soil, 1.9), u + 2, v + 1, 2, 1) }
  const fringe = (v, up) => { const y = YV(v), a = XV(0, v), b = XV(C, v); for (let u = a; u < b; u += 2) { const h = 2 + rnd(4); r(tint(Q.tile[rnd(2)], sand ? .92 : rnd(2) ? 1.05 : .8), u, up ? y - h : y, 2, h) } }; // ragged grass along the open edges
  if (off) { fringe(off, 1); fringe(off + R, 0) }
  { // the front of the field: a step of earth, then the road
    const a = XV(0, 5), b = XV(C, 5), lip = Math.max(5, Math.round(B.lip * d * .55)), end = off + R >= 5; r(tint(pt[0], .8), 0, y5, W, H); r(K, a - 1, y5, b - a + 2, lip + 2); r(tint(soil, .85), a, y5, b - a, lip); for (let u = a + 3; u < b - 8; u += 7 + rnd(12)) r(tint(soil, rnd(2) ? 1.25 : .6), u, y5 + 3 + rnd(lip - 4), 3, 2);
    if (end) for (let u = a; u < b; u += 2) r(tint(Q.tile[rnd(2)], .88), u, y5, 2, 1 + rnd(4)); else r(tint(soil, .6), a, y5, b - a, 2);
    const top = y5 + lip + 2; for (let v = top, n = 0, st = 13; v < H; v += st, st += 3, n++) { r(tint(pt[1], .72), 0, v, W, 1); r(tint(pt[0], .95), 0, v + 1, W, 1); for (let u = n % 2 ? -20 : 0; u < W; u += st * 2.600) { r(tint(pt[1], .72), u, v, 1, st); if (!rnd(4)) r(tint(pt[0], rnd(2) ? .9 : .74), u + 2, v + 2, st * 2.600 - 3, st - 3) } }
  }
  for (let v = -.05; v < 5.1; v += .4) { // bushes at the right, where the enemies come out
    const n = B.sz0 * .27 * depth(v) * d, u0 = XV(C, v) + n * .75, y = YV(v) + n * .3, g = sand ? '#4f7a58' : gr; for (let m = 0; m < 8; m++) { const a = u0 + m * n * 1.200 + rnd(5), b = y + rnd(n * .4); if (a - n > W) break; const z = n * (.85 + rnd(5) * .07); blob(r, a, b, z, tint(g, .42)); blob(r, a, b - 1, z - 1.500, tint(g, .8)); blob(r, a - z * .1, b - z * .3, z * .68, tint(g, 1)); for (let k = Math.round(z * z * .22); k--;) { const p = rnd(628) / 100, l = Math.sqrt(rnd(100) / 100) * z, u = a + Math.cos(p) * l, v2 = b + Math.sin(p) * l * .95, up = (b - v2) / z, f = tint(g, up > .35 ? 1.75 : up > -.1 ? 1.35 : up > -.5 ? .95 : .62); r(f, u, v2, 3, 1); r(f, u + 1, v2 - 1, 1, 3) } }
  }
  const fh = Math.round(Math.min(26, Math.max(11, B.y * .3)) * d), y = by - Math.round(2 * d); // the bamboo fence
  for (const q of [.32, .72]) { const v = y - Math.round(fh * q); r(K, 0, v - 2, W, 5); r('#c9a052', 0, v - 1, W, 3); r('#f0d080', 0, v - 1, W, 1); r('#8a6228', 0, v + 1, W, 1) }
  for (let n = 0, a = 5; a < W; a += 24, n++) { r(K, a, y - fh - 1, 8, fh + 6); r(K, a + 1, y - fh - 2, 6, 1); r(n % 2 ? '#d8b05e' : '#c49648', a + 1, y - fh - 1, 6, fh + 5); r('#f4dc98', a + 2, y - fh - 1, 1, fh + 5); r('#8a6228', a + 5, y - fh - 1, 2, fh + 5); r('#6a4418', a + 1, y - Math.round(fh * .5), 6, 1) }
  return c;
}
const SOIL = ['#6e4a34', '#75503a', '#5a4436', '#8a5a3c', '#6a4838', '#a08a62', '#5e5042']; // bare earth of each island
const blob = (r, x, y, n, f) => { for (let v = -Math.floor(n); v <= n; v++) { const h = Math.sqrt(Math.max(0, n * n - v * v)); r(f, x - h, y + v, h * 2, 1) } }; // a round bush made of pixels
