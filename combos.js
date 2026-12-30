/* Combos between heroes.
   1. Power shots: a shot that flies past one of these heroes picks up that hero's power. Two different powers make a fusion.
   2. Friends: two heroes from the same group, side by side, work faster. */
const ELEM = { firefly: 'fire', dragon: 'fire', elephant: 'water', whale: 'water', bat: 'thunder', cat: 'thunder', lion: 'gold', brave: 'gold', spice: 'spice', squirrel: 'acid' };
const SHOOT = ['frog', 'penguin', 'bunny', 'owl', 'parrot', 'heron', 'queen'];
const POWER = { // name, colour, light colour, what it does
  fire: ['Fire shot', '#ff6a2a', '#ffe27a', 'keeps burning after it hits'], water: ['Water shot', '#3aa8e8', '#d8f4ff', 'slows and pushes back'], thunder: ['Thunder shot', '#b48aff', '#fff6b0', 'jumps to two more enemies'],
  gold: ['Brave shot', '#ffc23a', '#fffbe0', 'hits half as hard again'], spice: ['Spice shot', '#d8502a', '#8be06a', 'bursts over everyone close by'], acid: ['Science shot', '#7ee05a', '#f0ffd0', 'makes the enemy take double damage for a moment']
};
const FUSE = { 'fire+water': 'Steam blast', 'fire+thunder': 'Firestorm', 'fire+spice': 'Chilli bomb', 'fire+gold': 'Blazing courage', 'acid+fire': 'Hot reaction', 'thunder+water': 'Electric rain', 'gold+thunder': 'Lightning speech', 'gold+water': 'Brave tide', 'spice+water': 'Spice soup', 'spice+thunder': 'Thunder pepper', 'acid+water': 'Bubble mix', 'acid+thunder': 'Battery shot', 'acid+gold': 'Bright idea', 'acid+spice': 'Kitchen lab', 'gold+spice': 'Golden nutmeg' };
const PALS = {
  maluku: ['Maluku friends', ['frog', 'wolf', 'whale', 'spice']], aceh: ['Aceh friends', ['fox', 'parrot', 'sultan']], teach: ['The teachers', ['firefly', 'penguin', 'panda', 'owl', 'deer', 'dove']],
  free: ['Independence friends', ['crab', 'bunny', 'bat', 'squirrel', 'raven', 'cat', 'lion', 'nurse']], royal: ['Sultans, kings and queens', ['tortoise', 'elephant', 'dragon', 'octopus', 'kangaroo', 'bear', 'queen', 'gajah', 'sultan']], sulawesi: ['Sulawesi friends', ['panda', 'heron', 'dragon', 'brave']]
};
const HATES = { wildfire: 'water', tank: 'water', smog: 'water', palm: 'fire', trash: 'fire', mudlet: 'fire', logger: 'thunder', miner: 'thunder', hoax: 'thunder', plane: 'thunder', corruptor: 'gold', baron: 'gold', governor: 'gold', galleon: 'fire', snail: 'acid', boxy: 'acid', cyclist: 'spice', redcoat: 'spice', kompeni: 'spice' };
const palsOf = (a, b) => a !== b && Object.keys(PALS).find(g => PALS[g][1].includes(a) && PALS[g][1].includes(b));
const pal = d => { const o = G.def.find(o => o !== d && Math.abs(o.r - d.r) + Math.abs(o.c - d.c) === 1 && palsOf(d.k, o.k)); return o && palsOf(d.k, o.k) };
const fuseName = els => els.length > 1 ? FUSE[els.slice().sort().join('+')] : POWER[els[0]][0];
function found(id, name, x, r) { // the first time a combo works, it pays coins
  if (P.combo.includes(id)) return; P.combo.push(id); P.coins += 10; if (G) G.found = (G.found || 0) + 1; save(); tip(`New combo: ${name}! +10 coins`); SFX.good(); word(x, r, name, '#ffe27a')
}
function charge(s) { // does this shot pass a hero with a power?
  const c = Math.floor(s.x), r = Math.round(s.y); if (s.at === c + '/' + r) return; s.at = c + '/' + r; const d = at(r, c), z = d && !(d.stun > 0) && ELEM[d.k]; if (!z) return;
  s.els = s.els || []; if (s.els.includes(z) || s.els.length > 1) return; s.els.push(z); d.bump = Math.max(d.bump || 0, .5); puff(s.x, s.y, POWER[z][1], 4); const id = s.els.slice().sort().join('+'); found(id, fuseName(s.els), d.c + .5, d.r)
}
function zap(s, e, n) { // what a power shot does when it hits
  if (!s.els) return; for (const z of s.els) {
    puff(e.x, e.r, POWER[z][1], 4);
    if (z === 'fire') e.burn = Math.max(e.burn || 0, 1); if (z === 'water') { e.slow = Math.max(e.slow || 0, 2); e.x = Math.min(G.cols + .4, e.x + (MUD[e.k].big ? .02 : .1)) } if (z === 'gold') hurt(e, n * .5, 1); if (z === 'acid') e.mark = Math.max(e.mark || 0, 1.4);
    if (z === 'thunder') G.en.filter(o => o !== e && ok(o) && Math.abs(o.x - e.x) < 2.2 && Math.abs(o.r - e.r) < 2).slice(0, 2).forEach(o => { hurt(o, n * .5); G.fx.push({ link: 1, x: e.x, y: e.r, x2: o.x, y2: o.r, l: .25 }) });
    if (z === 'spice') { G.en.filter(o => o !== e && ok(o) && Math.abs(o.x - e.x) < 1 && Math.abs(o.r - e.r) < 2).forEach(o => hurt(o, n * .5)); G.fx.push({ ring: .8, x: e.x, y: e.r, l: .3, c: '#d8502a' }) }
    if (HATES[e.k] === z && !e.gone) { hurt(e, n * .6, 1); if (!(e.told > G.t)) { e.told = G.t + 3; word(e.x, e.r, 'Weak to this!', POWER[z][2]) } }
  }
}
/* which combos can this team make? */
function teamCombos(t) {
  const a = t.filter(k => SHOOT.includes(k)), b = t.filter(k => ELEM[k]), out = [];
  if (a.length) b.forEach(k => out.push([POWER[ELEM[k]][1], POWER[ELEM[k]][0], `${DEF[a.find(x => x !== k)]?.n || DEF[a[0]].n} behind ${DEF[k].n}`]));
  for (const g in PALS) { const m = t.filter(k => PALS[g][1].includes(k)); if (m.length > 1) out.push(['#8be06a', PALS[g][0], `${m.slice(0, 3).map(k => DEF[k].n).join(', ')} side by side`]) } return out;
}
const comboNote = k => (ELEM[k] ? `Shots that fly past become ${POWER[ELEM[k]][0].toLowerCase()}s. ` : SHOOT.includes(k) ? 'Place a power hero in front for a power shot. ' : '') + Object.keys(PALS).filter(g => PALS[g][1].includes(k)).map(g => `Works faster beside: ${PALS[g][1].filter(x => x !== k).map(x => DEF[x].n).join(', ')}.`).join(' ');
function comboBook() {
  const have = P.combo, row = (id, c, n, t, art) => `<div class="emp ${have.includes(id) ? 'got' : ''}">${art}<p class="read"><b><i class="gem" style="background:${c}"></i>${n}${have.includes(id) ? ' ✓' : ''}</b><br>${t}</p></div>`;
  panel(`<div class="end left book cbk"><h2>Hero combos</h2><p>Found ${have.length} of ${Object.keys(POWER).length + Object.keys(FUSE).length + Object.keys(PALS).length}. Each new one pays 10 coins.</p><button class="go" data-do="close">Close</button>
  <h3>Power shots</h3><p>Put a shooter behind a power hero in the same row. The shot flies past and picks up the power. Shooters: ${SHOOT.map(k => DEF[k].n).join(', ')}.</p>${Object.entries(POWER).map(([id, [n, c, , t]]) => row(id, c, n, `It ${t}. Power heroes: ${Object.keys(ELEM).filter(k => ELEM[k] === id).map(k => DEF[k].n).join(' or ')}.`, svg(Object.keys(ELEM).find(k => ELEM[k] === id), 64))).join('')}
  <h3>Fusions</h3><p>Let one shot fly past two different power heroes. It gets both powers.</p>${Object.entries(FUSE).map(([id, n]) => { const [a, b] = id.split('+'); return row(id, `linear-gradient(90deg,${POWER[a][1]} 50%,${POWER[b][1]} 50%)`, n, `${POWER[a][0]} and ${POWER[b][0].toLowerCase()}`, '') }).join('')}
  <h3>Friends</h3><p>Put two friends next to each other. A gold line joins them and they work a quarter faster.</p>${Object.entries(PALS).map(([id, [n, m]]) => row(id, '#8be06a', n, m.map(k => DEF[k].n).join(', '), svg(m[0], 64))).join('')}
  <h3>Weak points</h3><p>Some enemies hate one power: ${Object.entries(POWER).map(([z, [n]]) => { const w = Object.keys(HATES).filter(k => HATES[k] === z).map(k => MUD[k].n); return w.length ? `<b>${n}</b> beats ${w.join(', ')}` : '' }).filter(Boolean).join('. ')}.</p></div>`);
}
