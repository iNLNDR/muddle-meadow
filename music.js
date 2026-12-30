/* Original tunes, one for each island group, made by the browser. They use scales and instrument colours inspired by each place, over a light 8-bit bass.
   They are new melodies, not recordings and not copies of folk songs. Numbers are steps of the scale (0 is a rest), 16 steps to a line.
   sc: the scale in semitones (fractions give the gamelan tunings); v: main instrument; dr: drum pattern (D deep, t slap, k click); kot: fast interlocking notes; fl: a flute answers. */
const TUNES = {
  home: { bpm: 96, root: 60, sc: [0, 2.4, 4.8, 7.2, 9.6], v: 'metal', fl: 1, dr: 'D...k..tD..kt.k.', bs: [1, 1, 4, 3], mel: ['1030504030100030', '4050604050300000', '6050403040506000', '5040301030100000', '3050607060500050', '6080706050400000', '5060504030405030', '4030201010000000'] },
  w0: { bpm: 116, root: 62, sc: [0, 2, 4, 5, 7], v: 'chime', fl: 1, dr: 'D.tkD.t.D.tkD.tt', bs: [1, 1, 4, 5], mel: ['1032304350403020', '3054506543504030', '5060704050305040', '3020103020100000', '6070605060504050', '5040305040302030', '1030504030504060', '5043203010000000'] },
  w1: { bpm: 80, root: 58, sc: [0, 2.4, 4.8, 7.2, 9.6], v: 'metal', kot: 1, gong: 1, dr: 'D.......k...D.k.', bs: [1, 3, 2, 5], mel: ['5000300050006000', '5000300020001000', '3000500060008000', '6000500030005000', '8000600050006000', '5000300050002000', '3000200010002000', '3000500010000000'] },
  w2: { bpm: 104, root: 57, sc: [0, 2, 4, 7, 9], v: 'pluck', dr: 'D..k..D.D..k..t.', bs: [1, 5, 4, 1], mel: ['1034050430103050', '6053040350403010', '3056080650305060', '5034020310100000', '8065060850605030', '6054030450304010', '1030453040567050', '4030204310000000'] },
  w3: { bpm: 138, root: 61, sc: [0, 1.4, 2.8, 6.8, 8], v: 'metal', kot: 2, gong: 1, dr: 'D.ttD.t.DtD.tDtt', bs: [1, 1, 4, 2], mel: ['1020304050403020', '5000504030405000', '6050406050403050', '4030204030201000', '5060706050604050', '7000605040506000', '5432345654323456', '5040302010000000'] },
  w4: { bpm: 122, root: 60, sc: [0, 2, 4, 5, 7, 9, 11], v: 'wood', roll: 1, dr: 'D.k.t.k.D.kkt.k.', bs: [1, 4, 5, 1], mel: ['1030503060503000', '4060806050403020', '5070907080706050', '3050403020100000', '8070605060708090', '6080604050604000', '5040305070605040', '3020403010000000'] },
  w5: { bpm: 130, root: 62, sc: [0, 2, 4, 7, 9], v: 'chime', dr: 'D.tD.tD.D.tDt.tt', drum: 1.5, bs: [1, 4, 5, 1], mel: ['5030105030506000', '6050305030201000', '8060508060503050', '3010302030100000', '5060806050608000', '9080605060503000', '5030506080605030', '2030503010000000'] },
  w6: { bpm: 108, root: 55, sc: [0, 2, 5, 7, 9], v: 'flute', dr: 'D..DD.t.D..DDtDt', drum: 1.8, bs: [1, 1, 3, 4], mel: ['1000300040003010', '4000500060504000', '6000800060005040', '3000400030100000', '8000006050006000', '5000004030004000', '3040506050403010', '3000100010000000'] }
};
const music = { on: null, step: 0, at: 0, vol: null, timer: 0 };
const hz = (t, d, oct = 0) => { d--; const s = t.sc, n = s.length; return 440 * 2 ** ((t.root - 69 + s[((d % n) + n) % n] + 12 * (Math.floor(d / n) + oct)) / 12) };
function audio() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state !== 'running') AC.resume()?.catch?.(() => { }); return AC } catch { return null } }
/* Two volumes, 0 to 100, kept on this device. At the starting values the effects are clearly louder than the music. */
const VOLKEY = 'muddle-meadow-volume', LOUD = { m: 50, s: 80 }; try { const v = JSON.parse(localStorage.getItem(VOLKEY)); for (const k of ['m', 's']) if (v && v[k] >= 0 && v[k] <= 100) LOUD[k] = +v[k] } catch { }
const musicGain = () => .38 * (LOUD.m / 50) ** 1.6, soundGain = () => 1.15 * (LOUD.s / 80) ** 1.6; let outAC = null, outBus = null, outNode = null;
function outS() { // every effect goes through here, then through a limiter
  if (outAC !== AC) { outAC = AC; outNode = AC.createGain(); outNode.gain.value = soundGain(); const c = AC.createDynamicsCompressor(); c.threshold.value = -6; c.ratio.value = 16; c.attack.value = .002; c.release.value = .1; c.knee.value = 4; const t = AC.createGain(); t.gain.value = .8; outNode.connect(c).connect(t).connect(AC.destination) } return outNode;
}
function setLoud(k, v) { LOUD[k] = Math.max(0, Math.min(100, Math.round(+v) || 0)); try { localStorage.setItem(VOLKEY, JSON.stringify(LOUD)) } catch { } if (k === 's' && outNode) outNode.gain.setTargetAtTime(soundGain(), AC.currentTime, .03); if (k === 'm') duck(!$('ov').hidden && !document.querySelector('[data-vol]:active')) }
const waves = {}; // pulse waves: thin (.125), hollow (.25) and square (.5)
function pulse(d) { if (!waves[d]) { const n = 24, re = new Float32Array(n), im = new Float32Array(n); for (let i = 1; i < n; i++) im[i] = 2 / (i * Math.PI) * Math.sin(i * Math.PI * d); waves[d] = AC.createPeriodicWave(re, im) } return waves[d] }
// one voice. f may be a list, stepped through quickly the way old consoles faked chords and slides
function note(f, t, len, type, v, out, each = .035, hold = 0) {
  const o = AC.createOscillator(), g = AC.createGain(), fs = [].concat(f); g.gain.value = 0; if (typeof type === 'number') o.setPeriodicWave(pulse(type)); else o.type = type;
  if (fs.length > 1) for (let i = 0, a = t; a < t + len; i++, a += each) o.frequency.setValueAtTime(Math.max(30, fs[hold ? Math.min(i, fs.length - 1) : i % fs.length]), a); else o.frequency.setValueAtTime(fs[0], t);
  for (let i = 0; i < 6; i++) g.gain.setValueAtTime(v * (1 - i / 6), t + len * i / 6); g.gain.setValueAtTime(0, t + len); // volume falls in steps
  o.connect(g).connect(out); o.start(t); o.stop(t + len + .02);
}
const grit = {}; // crunchy noise: every value is held for a few samples
function tap(t, v, len, hold, out) { if (!grit[hold]) { const b = grit[hold] = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate), d = b.getChannelData(0); let x = 0; for (let i = 0; i < d.length; i++) { if (i % hold === 0) x = Math.random() < .5 ? -1 : 1; d[i] = x } } const s = AC.createBufferSource(), g = AC.createGain(); g.gain.value = 0; s.buffer = grit[hold]; for (let i = 0; i < 6; i++) g.gain.setValueAtTime(v * (1 - i / 6), t + len * i / 6); g.gain.setValueAtTime(0, t + len); s.connect(g).connect(out); s.start(t); s.stop(t + len + .02) }
/* ---- instruments ---- */
function ping(f, t, len, v, out, type = 'sine') { const o = AC.createOscillator(), g = AC.createGain(); g.gain.value = 0; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .004); g.gain.exponentialRampToValueAtTime(.0004, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len + .02); return o }
const VOICE = {
  metal(f, t, len, v, out) { ping(f, t, 1.5, v, out); ping(f * 1.006, t, 1.3, v * .5, out); ping(f * 2.76, t, .5, v * .28, out); ping(f * 5.4, t, .16, v * .14, out) }, // bronze keys, with a shimmer
  chime(f, t, len, v, out) { ping(f, t, .7, v, out); ping(f * 2.01, t, .35, v * .4, out); ping(f * 3.9, t, .12, v * .25, out) },   // small gongs
  wood(f, t, len, v, out) { ping(f, t, .32, v * 1.2, out, 'triangle'); ping(f * 3.93, t, .07, v * .4, out) },                    // wooden bars
  pluck(f, t, len, v, out) { const o = ping(f, t, .75, v * .55, out, 'sawtooth'); o.frequency.setValueAtTime(f * 1.018, t); o.frequency.exponentialRampToValueAtTime(f, t + .05); ping(f, t, .9, v * .6, out, 'triangle'); ping(f * 2, t, .25, v * .2, out) }, // lute strings
  flute(f, t, len, v, out) { const o = AC.createOscillator(), g = AC.createGain(), l = AC.createOscillator(), d = AC.createGain(), n = Math.max(.22, len); g.gain.value = 0; o.type = 'sine'; o.frequency.setValueAtTime(f * .97, t); o.frequency.linearRampToValueAtTime(f, t + .05); l.frequency.value = 5.2; d.gain.setValueAtTime(0, t); d.gain.linearRampToValueAtTime(f * .009, t + n * .6); l.connect(d).connect(o.frequency); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v * .8, t + .06); g.gain.setValueAtTime(v * .7, t + n * .7); g.gain.linearRampToValueAtTime(.0001, t + n); o.connect(g).connect(out); o.start(t); l.start(t); o.stop(t + n + .02); l.stop(t + n + .02); tap(t, v * .07, .06, 1, out) },
  gong(f, t, v, out) { ping(f, t, 3.4, v, out); ping(f * 1.013, t, 3, v * .7, out); ping(f * 2.4, t, 1.1, v * .22, out) },
  drum(k, t, v, out) { if (k === 'k') return tap(t, v * .07, .03, 2, out); const o = ping(k === 'D' ? 150 : 330, t, k === 'D' ? .26 : .1, v * (k === 'D' ? .75 : .34), out); o.frequency.setValueAtTime(k === 'D' ? 150 : 330, t); o.frequency.exponentialRampToValueAtTime(k === 'D' ? 62 : 190, t + .09); tap(t, v * (k === 'D' ? .05 : .12), k === 'D' ? .03 : .05, k === 'D' ? 6 : 2, out) } // hand drums
};
const mood = () => { const m = /^(\w+)([!~]?)$/.exec(music.on || ''); return m && TUNES[m[1]] ? [TUNES[m[1]], m[2]] : null }; // ! boss: faster, more drums. ~ pre-school: slower, no drums
function beat() {
  const md = mood(); if (!md || !AC || AC.state !== 'running') return; const [t, k] = md, e = 60 / (t.bpm * (k === '!' ? 1.24 : k === '~' ? .84 : 1)) / 4;
  if (music.at < AC.currentTime) music.at = AC.currentTime + .06;
  while (music.at < AC.currentTime + .35) { stepTune(t, k, music.step++, music.at, e, music.vol); music.at += e }
}
function stepTune(t, k, step, at, e, o) {
  const i = step % 256, bar = (i >> 4) % 8, s = i % 16, second = i > 127, n = +t.mel[bar][s], b = t.bs[bar % 4];
  if (n) { const long = /^0*/.exec(t.mel[bar].slice(s + 1))[0].length + 1; VOICE[second && t.fl && bar % 4 > 1 ? 'flute' : t.v](hz(t, n), at, long * e * .95, .15, o); if (t.roll && s % 8 === 0) for (const q of [1, 2]) VOICE[t.v](hz(t, n), at + e * q * .5, e, .07, o); if (second && t.v !== 'flute') VOICE.chime(hz(t, n, 1), at, e, .03, o) }
  if (t.kot && k !== '~') { const root = +t.mel[bar][s - s % 4] || b, up = [0, 1, 2, 1][s % 4]; if (t.kot > 1 || s % 2 === 0) VOICE.metal(hz(t, root + up, 1), at, e, t.kot > 1 ? .035 : .03, o) }
  if (s % 8 === 0) note(hz(t, b, -2), at, e * 6, 'triangle', .22, o); else if (s % 8 === 6) note(hz(t, b + 2, -2), at, e * 1.6, 'triangle', .13, o);
  if (s === 0 && (t.gong ? bar % 2 === 0 : bar === 0 || k === '!')) VOICE.gong(hz(t, 1, -2), at, .2, o);
  if (k !== '~') { const d = (k === '!' && s % 2 === 0 && t.dr[s] === '.') ? 't' : t.dr[s]; if (d !== '.') VOICE.drum(d, at, .34 * (t.drum || 1) * (k === '!' ? 1.15 : 1), o) }
}
function play(name) { // safe to call at any time; sound begins after the first tap
  if (name === 'boss') name = (music.on || 'w0').replace(/[!~]$/, '') + '!';
  if (P.lv === 0 && name && name !== 'home') name = name.replace(/[!~]$/, '') + '~'; // pre-school always gets the gentle version
  if (music.on !== name) { music.on = name; music.step = 0; music.at = 0 }
  if (!P.mus || !name || !music.live) return; if (!audio()) return;
  if (!music.vol) { music.vol = AC.createGain(); music.vol.gain.value = .0001; const c = AC.createDynamicsCompressor(); music.vol.connect(c).connect(AC.destination) }
  duck(!$('ov').hidden); if (!music.timer) music.timer = setInterval(beat, 90);
}
const duck = low => { if (music.vol) music.vol.gain.setTargetAtTime(P.mus ? musicGain() * (low ? .4 : 1) : 0, AC.currentTime, .15) };
function quiet() { clearInterval(music.timer); music.timer = 0; if (music.vol) duck(1) }
/* a short flourish in the style of the island: gong for a win, drums for a placement */
function flourish(w) { if (!P.snd || !audio()) return; try { const t = TUNES['w' + w] || TUNES.home, at = AC.currentTime + .02; [1, 3, 4, 5, 6, 8].forEach((n, i) => VOICE[t.v](hz(t, n), at + i * .1, .3, .16, outS())); VOICE.gong(hz(t, 1, -2), at + .6, .28, outS()); [0, .1, .2, .3, .6].forEach(x => VOICE.drum('D', at + x, .3, outS())) } catch { } }
const drumTap = () => { if (P.snd && audio()) try { VOICE.drum('D', AC.currentTime, .4, outS()); VOICE.drum('t', AC.currentTime + .09, .4, outS()) } catch { } };

/* spooky sounds, all 8-bit. Never used for pre-school, or when switched off */
const slide = (a, b, n) => Array.from({ length: n }, (_, i) => a * (b / a) ** (i / (n - 1)));
const scary = () => P.snd && P.spook && P.lv > 0 && audio();
const EERIE = {
  howl: t => note([...slide(220, 520, 9), ...Array.from({ length: 14 }, (_, i) => 520 + (i % 2) * 14), ...slide(510, 250, 12)], t, 2.1, .25, .045, outS(), .06, 1),
  bell: t => { for (const i of [0, 1.1, 2.2]) { note(147, t + i, 1, 'triangle', .16, outS()); note(352, t + i, .6, .125, .025, outS()) } },
  wind: t => { for (let i = 0; i < 6; i++) tap(t + i * .3, .012 + .012 * Math.sin(i / 5 * Math.PI), .34, 14 - i, outS()) },
  steps: t => { for (let i = 0; i < 5; i++) { tap(t + i * .42, .05, .07, 26, outS()); note([90, 60], t + i * .42, .08, 'triangle', .18, outS()) } },
  hoot: t => { for (const [i, l] of [[0, .16], [.3, .16], [.52, .5]]) note([330, 310], t + i, l, 'triangle', .13, outS(), .08) },
  moan: t => note([...slide(190, 130, 10), ...slide(130, 165, 6), ...slide(165, 95, 12)], t, 1.8, .5, .03, outS(), .065, 1),
  creak: t => note(Array.from({ length: 22 }, (_, i) => 70 + i * 5 + (i % 3) * 30), t, .9, .125, .035, outS(), .04, 1),
  thunder: t => { tap(t, .16, .5, 18, outS()); tap(t + .35, .09, 1.3, 44, outS()) },
  scream: t => note(Array.from({ length: 16 }, (_, i) => 900 + (i % 2) * 220 - i * 28), t, .6, .25, .035, outS(), .035, 1),
  laugh: t => { for (let i = 0; i < 6; i++) note([300 - i * 22, 230 - i * 20], t + i * .15, .11, .25, .05, outS(), .05) }
};
function eerie(k) { if (scary()) try { EERIE[k](AC.currentTime + .02) } catch { } }
addEventListener('click', () => { if (!music.live) { music.live = 1; play(music.on) } else if (AC && AC.state === 'suspended' && !document.hidden) AC.resume() }, true);
document.addEventListener('visibilitychange', () => { if (document.hidden) quiet(); else play(music.on) });
