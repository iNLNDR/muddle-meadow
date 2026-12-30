/* Battle sounds, all made by the browser, no sound files. Every hero, every enemy shot and every hit has its own short sound.
   They are soft on purpose: pops, whooshes and bonks for children, nothing harsh. Change the numbers to change a sound. */
let sfxOut = null, sfxAC = null; const sfxLast = {}; let sfxBusy = [];
function sfxBus() { // all effects share one volume and a limiter, so twenty shots at once are not louder than a few
  if (sfxAC !== AC) { sfxAC = AC; sfxOut = AC.createGain(); sfxOut.gain.value = 2.6; const c = AC.createDynamicsCompressor(); c.threshold.value = -16; c.ratio.value = 8; c.attack.value = .002; c.release.value = .12; sfxOut.connect(c).connect(outS()) } return sfxOut;
}
function swoop(f1, f2, len, vol = .15, type = 'triangle', at = 0) { // a note that slides from f1 to f2
  const t = AC.currentTime + .005 + at, o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + len);
  g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.012, len / 4)); g.gain.exponentialRampToValueAtTime(.0008, t + len); o.connect(g).connect(sfxBus()); o.start(t); o.stop(t + len + .02);
}
let hissBuf = null;
function hiss(f1, f2, len, vol = .15, kind = 'bandpass', at = 0, q = 1) { // wind, water, paper and blades
  if (!hissBuf || hissBuf.sampleRate !== AC.sampleRate) { hissBuf = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate); const d = hissBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1 }
  const t = AC.currentTime + .005 + at, s = AC.createBufferSource(), b = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = hissBuf; b.type = kind; b.Q.value = q; b.frequency.setValueAtTime(f1, t); b.frequency.exponentialRampToValueAtTime(f2, t + len);
  g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.03, len / 3)); g.gain.exponentialRampToValueAtTime(.0008, t + len); s.connect(b).connect(g).connect(sfxBus()); s.start(t, Math.random()); s.stop(t + len + .02);
}
const tune = (notes, len, gap, vol = .1, type = 'triangle', at = 0) => notes.forEach((n, i) => swoop(n, n * .995, len, vol, type, at + i * gap));
const SOUND = {
  /* heroes */
  frog: () => { hiss(700, 1500, .12, .16); swoop(430, 820, .14, .24) }, // the throw
  penguin: () => { swoop(1500, 1100, .05, .1, 'square'); hiss(2600, 1600, .1, .3) }, // chalk
  bunny: () => [0, .11].forEach(a => { hiss(1900, 350, .13, .4, 'lowpass', a); swoop(210, 75, .12, .28, 'triangle', a) }), // two soft pops
  parrot: () => { hiss(1600, 3600, .15, .2, 'bandpass', 0, 2); swoop(1250, 1800, .12, .1) },
  squirrel: () => { hiss(500, 1100, .16, .15); swoop(330, 700, .22, .13, 'sine') },
  heron: () => { hiss(1300, 500, .22, .26, 'bandpass', 0, 1.500); swoop(300, 190, .16, .18) },
  owl: () => [0, .06, .12].forEach(a => hiss(3200, 2200, .06, .16, 'highpass', a)), // newspaper
  queen: () => { swoop(196, 190, .34, .15, 'sawtooth'); swoop(294, 288, .34, .08, 'sawtooth'); hiss(500, 900, .3, .1) }, // ship's horn
  crab: () => { hiss(900, 3200, .13, .24, 'bandpass', 0, 1.500); swoop(1900, 1500, .12, .1, 'triangle', .05) },
  octopus: () => { hiss(700, 3000, .2, .26, 'bandpass', 0, 1.200); hiss(2600, 900, .18, .24, 'bandpass', .1); swoop(1700, 1200, .14, .09, 'triangle', .06) },
  fox: () => { hiss(1200, 4200, .14, .24, 'bandpass', 0, 2); swoop(1500, 2300, .12, .1, 'triangle', .04) },
  kangaroo: () => { hiss(1200, 500, .16, .22); swoop(170, 80, .16, .26) },
  gajah: () => { swoop(150, 52, .28, .4, 'sine'); hiss(500, 160, .2, .28, 'lowpass') },
  bear: () => { swoop(130, 45, .36, .42, 'sine'); hiss(400, 120, .28, .3, 'lowpass') },
  dragon: () => { swoop(120, 42, .34, .4, 'sine'); hiss(1500, 200, .4, .34, 'lowpass'); hiss(900, 1900, .5, .1, 'bandpass', .08) },
  elephant: () => hiss(700, 2100, .42, .24, 'bandpass', 0, .8),
  whale: () => { hiss(260, 1300, .5, .34, 'lowpass'); hiss(1300, 300, .6, .24, 'lowpass', .4) },
  spice: () => [0, .08, .16, .24].forEach((a, i) => hiss(5200, 4200, .07, i % 2 ? .1 : .16, 'highpass', a)),
  sultan: () => { swoop(330, 560, .16, .13, 'sawtooth'); swoop(560, 420, .3, .13, 'sawtooth', .15) }, // elephant call
  lion: () => { hiss(500, 300, .3, .12); tune([392, 523], .22, .13, .09, 'sawtooth') },
  bat: () => tune([330, 392, 330, 440], .09, .08, .1, 'square'),
  raven: () => tune([523, 466], .12, .09, .08),
  cat: () => tune([659, 784, 988, 784], .2, .13, .1, 'sawtooth'), // violin
  firefly: () => tune([1047, 1319, 1568], .2, .07, .07, 'sine'),
  dove: () => tune([880, 1175], .2, .09, .08, 'sine'),
  panda: () => tune([523, 659, 784, 1047], .28, .08, .1, 'sine'),
  brave: () => tune([392, 523, 659], .22, .1, .1),
  nurse: () => { hiss(2400, 1400, .1, .1); tune([988, 1319, 1175], .1, .06, .08) },
  /* enemies attack */
  cork: () => { swoop(300, 900, .06, .26, 'sine'); hiss(1400, 500, .08, .2) }, scone: () => { hiss(600, 1100, .18, .18); swoop(500, 380, .14, .16) }, news: () => [0, .05, .1].forEach(a => hiss(2800, 3600, .05, .16, 'highpass', a)),
  spell: () => { swoop(500, 1500, .28, .1, 'sine'); swoop(760, 1900, .28, .06, 'sine', .05) }, venom: () => hiss(5200, 2400, .22, .2, 'highpass'), nut: () => { hiss(500, 900, .2, .16); swoop(240, 420, .2, .13, 'sine') }, thump: () => { swoop(140, 55, .24, .34, 'sine'); hiss(700, 200, .16, .22, 'lowpass') }, sneeze: () => { hiss(1200, 3000, .12, .1); hiss(3200, 900, .2, .24, 'bandpass', .14) },
  bite: () => { swoop(210, 95, .1, .24, 'triangle'); hiss(900, 300, .07, .16, 'lowpass') }, knock: () => { swoop(330, 170, .09, .24, 'triangle') }, splat: () => { hiss(900, 220, .16, .3, 'lowpass'); swoop(260, 110, .12, .16) },
  block: () => { swoop(520, 430, .12, .22, 'triangle'); swoop(870, 760, .09, .1) }, bounce: () => swoop(260, 780, .24, .2, 'sine'), fall: () => tune([392, 311, 247], .22, .12, .12), revive: () => tune([330, 440], .1, .07, .08), grow: () => swoop(130, 260, .4, .14, 'sine'), warp: () => swoop(1200, 240, .3, .1, 'sine'),
  /* a hit on an enemy */
  soft: () => { swoop(250, 130, .09, .17, 'sine'); hiss(700, 260, .07, .14, 'lowpass') }, bonk: () => swoop(480, 260, .08, .2, 'triangle'), clang: () => { swoop(1180, 1120, .16, .09, 'triangle'); swoop(1770, 1700, .12, .05); hiss(2400, 1200, .05, .1) },
  retreat: () => { swoop(880, 330, .34, .13, 'triangle'); [0, .08, .16, .24].forEach(a => hiss(900, 500, .04, .14, 'bandpass', .1 + a)) }, // runs home
  poof: () => { hiss(600, 2400, .2, .18); tune([660, 990], .12, .07, .09, 'sine', .05) },
  boss: () => { swoop(160, 34, .8, .26, 'sine'); hiss(900, 120, .7, .2, 'lowpass'); tune([523, 659, 784, 1047, 1319], .34, .1, .13, 'triangle', .35) },
  /* menus: a wooden tick, a turning page, a door closing */
  tap: () => { swoop(700, 480, .05, .12, 'triangle'); hiss(1800, 900, .025, .08) }, tab: () => { swoop(560, 840, .07, .11, 'triangle'); hiss(2400, 3400, .06, .09, 'highpass') }, back: () => swoop(520, 300, .09, .12, 'triangle'),
  go: () => tune([523, 784], .12, .07, .13), on: () => tune([660, 990], .08, .06, .1), off: () => tune([660, 440], .08, .06, .1), no: () => swoop(220, 170, .1, .12, 'triangle'),
  /* the player */
  pick: () => swoop(620, 760, .06, .09, 'triangle'), coin: () => tune([1319, 1760], .12, .06, .09, 'sine'), star1: () => tune([784, 1175], .4, .07, .09), star2: () => tune([988, 1319], .4, .07, .09), star3: () => tune([1175, 1568, 2093], .5, .07, .09),
  win: () => { // a real victory tune: drum roll, fanfare, gong and applause
    for (let i = 0; i < 10; i++) hiss(300, 180, .07, (.12 + i * .018) * .5, 'lowpass', i * .05);
    [[523, 0], [523, .16], [523, .32], [659, .48], [587, .8], [659, .96], [784, 1.120], [1047, 1.440]].forEach(([n, a], i) => { const l = i === 7 ? 1.100 : .28; swoop(n, n * .998, l, .11, 'triangle', .5 + a); swoop(n / 2, n / 2, l, .055, 'sawtooth', .5 + a); if (i > 2) swoop(n * .75, n * .75, l, .045, 'triangle', .5 + a) });
    swoop(98, 94, 2.200, .17, 'sine', 1.940); swoop(147, 143, 1.600, .07, 'sine', 1.940); for (let i = 0; i < 46; i++) hiss(1700 + Math.random() * 1400, 1200, .05, (.05 + Math.random() * .08) * .8, 'bandpass', 1.700 + Math.random() * 1.700);
    tune([1568, 2093, 2637, 3136], .3, .09, .04, 'sine', 2.050);
  },
  lose: () => { tune([392, 370, 349, 294], .36, .24, .09); swoop(98, 82, .9, .13, 'sine', .96) }
};
const METAL = ['tank', 'plane', 'miner', 'boxy', 'cyclist', 'logger', 'governor', 'hoax'];
function sfx(k, gap = .07) { // one sound at a time of each kind, and never more than eight together
  if (!P.snd || !SOUND[k] || !audio()) return; const t = AC.currentTime; if (t - (sfxLast[k] ?? -9) < gap && t >= (sfxLast[k] ?? 0)) return; sfxBusy = sfxBusy.filter(x => x > t && x < t + 9); if (sfxBusy.length > 7 && !['win', 'lose', 'boss', 'fall'].includes(k)) return;
  sfxLast[k] = t; sfxBusy.push(t + .16); try { SOUND[k]() } catch { }
}
const sfxHit = e => sfx(METAL.includes(e.k) ? 'clang' : MUD[e.k].who ? 'bonk' : 'soft', .09);

/* Every button in the menus answers a tap. Answers, heroes in the tray and squares on the field already have sounds of their own. */
const uiSound = b => {
  const d = b.dataset, a = d.do; if (d.o !== undefined || d.q !== undefined || d.lore !== undefined || d.k && !d.story || d.read || d.vol) return '';
  if (['x', 'close', 'back1', 'map', 'cancel', 'storyx', 'gdone', 'home'].includes(a)) return 'back'; if (d.tab || d.stab || d.mtab || d.lv || d.sub || d.w || d.isle !== undefined) return 'tab';
  if (['mus', 'snd', 'spook', 'anim', 'music', 'auto2', 'easy', 'snd2', 'voice'].includes(a) || d.gon) return b.getAttribute('aria-pressed') === 'true' ? 'off' : 'on';
  if (['next1', 'cont', 'nextst', 'again', 'makep', 'next'].includes(a) || b.id === 'gogo' || d.hard || b.classList.contains('pgo')) return 'go'; return 'tap'
};
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('button,[data-isle]'); if (!b) return; if (b.disabled) return; const k = uiSound(b); if (k) sfx(k, .03) }, true);
