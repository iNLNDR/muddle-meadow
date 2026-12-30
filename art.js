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
function ground(B, C, R, w) {
  const d = B.d, W = Math.ceil(B.w * d) + 24, H = Math.ceil(B.h * d) + 24, key = [w, W, H, C, R, B.cw, B.y].join(); if (GROUND.key === key) return GROUND.c;
  const c = GROUND.c = document.createElement('canvas'); c.width = W; c.height = H; GROUND.key = key; const x = c.getContext('2d'), Q = WORLD[w], P = v => Math.round(v * d) + 12, r = (f, a, b, e = 1, g = 1) => { x.fillStyle = f; x.fillRect(a, b, e, g) }; x.imageSmoothingEnabled = false;
  let seed = 7 + w; const rnd = n => { seed = seed * 16807 % 2147483647; return seed % n }, by = P(B.y), sk = B.y + 14, i = SCENES[w], gr = Q.sky[5]; r(gr, 0, 0, W, H);
  if (i.naturalWidth && sk > B.h * .22) { const s = Math.max(B.w / 1200, sk / 690), iw = 1200 * s, ih = 750 * s; x.drawImage(i, P(Math.min(0, Math.max(B.w - iw, B.w / 2 - iw * .42))) - 12, P(sk - ih * .92), Math.ceil(iw * d) + 24, Math.round(ih * d)) }
  r(gr, 0, P(sk - 6), W, H);
  const px = P(B.x) + Math.round(3 * d), pt = Q.path; r(pt[0], 0, by, px, H); // the paved path beside the grass
  for (let y = by, n = 0; y < H; y += 9, n++) { r(pt[1], 0, y + 8, px, 1); for (let a = n % 2 ? 4 : -4; a < px; a += 15) { r(pt[1], a, y, 1, 8); r(tint(pt[0], 1.14), a + 1, y, 14, 1); r(tint(pt[0], .88), a + 1, y + 7, 14, 1); if (!rnd(4)) r(tint(pt[0], 1.1), a + 4, y + 3, 5, 2) } }
  r(gr, px, by, W, H); r(tint(pt[1], .7), px - 2, by, 2, H);
  const sand = Q.amb === 1;
  for (let a = 0; a < R; a++) for (let b = 0; b < C; b++) {
    const x0 = P(B.x + b * B.cw), y0 = P(B.y + a * B.ch), tw = P(B.x + (b + 1) * B.cw) - x0, th = P(B.y + (a + 1) * B.ch) - y0, t = Q.tile[(a + b) % 2], hi = tint(t, 1.13), lo = tint(t, .86), dk = tint(t, .7);
    r(t, x0, y0, tw, th); r(hi, x0, y0, tw, 1); r(hi, x0, y0, 1, th); r(lo, x0, y0 + th - 2, tw, 2); r(lo, x0 + tw - 1, y0, 1, th); r(dk, x0, y0 + th - 1, tw, 1);
    for (let n = Math.round(tw / 3); n--;) { const u = x0 + 2 + rnd(tw - 7), v = y0 + 3 + rnd(th - 9), k = rnd(3); if (sand) { r(k ? lo : hi, u, v, 2, 1); if (!k) r(lo, u + 1, v + 1, 2, 1) } else if (k) { r(lo, u, v + 1, 1, 2); r(lo, u + 2, v, 1, 3); r(lo, u + 4, v + 1, 1, 2); r(hi, u + 1, v + 2, 1, 1); r(hi, u + 3, v + 2, 1, 1) } else r(hi, u, v, 3, 1) }
    for (let u = x0 + rnd(4); u < x0 + tw - 2; u += 3 + rnd(5)) r(lo, u, y0 + th - 4, 1, 2); // ragged lower edge
    if ((a * 5 + b * 11) % 7 < 2) { const u = x0 + Math.round(tw * .14), v = y0 + Math.round(th * .78); r('#3a3444', u, v + 1, 9, 5); r('#3a3444', u + 1, v, 7, 7); r('#8d8896', u + 1, v + 1, 7, 5); r('#b8b4c0', u + 2, v + 1, 4, 2); r('#66606e', u + 1, v + 5, 7, 1) }
  }
  const fh = Math.round(Math.min(22, Math.max(12, B.y * .5)) * d), y = by - Math.round(3 * d); // the bamboo fence
  for (const q of [.32, .72]) { const v = y - Math.round(fh * q); r(K, 0, v - 2, W, 5); r('#c9a052', 0, v - 1, W, 3); r('#f0d080', 0, v - 1, W, 1); r('#8a6228', 0, v + 1, W, 1) }
  for (let n = 0, a = 5; a < W; a += 24, n++) { r(K, a, y - fh - 1, 8, fh + 6); r(K, a + 1, y - fh - 2, 6, 1); r(n % 2 ? '#d8b05e' : '#c49648', a + 1, y - fh - 1, 6, fh + 5); r('#f4dc98', a + 2, y - fh - 1, 1, fh + 5); r('#8a6228', a + 5, y - fh - 1, 2, fh + 5); r('#6a4418', a + 1, y - Math.round(fh * .5), 6, 1); }
  return c;
}
