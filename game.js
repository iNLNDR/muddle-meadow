const $ = i => document.getElementById(i);
const DEF = { // cost = 1 to 3: sets the spark price, and the right answers needed to recruit it once, cd = rest time in seconds, at = level that unlocks it, v = voice pitch
  frog: { cost: 1, cd: 5, hp: 7, at: 1, every: 2.2, v: 330, hit: 1.95, fly: 2.5 },
  tortoise: { cost: 1, cd: 9, hp: 34, at: 1, v: 130 },
  firefly: { cost: 1, cd: 8, hp: 6, at: 1, every: 10, v: 700 },
  crab: { cost: 1, cd: 7, hp: 14, at: 3, every: 1.2, v: 190, hit: 3.83 },
  penguin: { cost: 2, cd: 8, hp: 8, at: 2, every: 2.1, v: 520, hit: 1.29, fly: 2.4 },
  hedgehog: { cost: 1, cd: 9, hp: 6, at: 3, every: .3, v: 440, hit: 12.77 },
  fox: { cost: 2, cd: 9, hp: 8, at: 4, every: 2.6, v: 600, hit: 4.95 },
  wolf: { cost: 2, cd: 10, hp: 26, at: 5, v: 150, hit: 3.15 },
  bunny: { cost: 2, cd: 8, hp: 7, at: 5, every: 2.1, v: 620, hit: 1.34, fly: 3.6 },
  bat: { cost: 2, cd: 10, hp: 8, at: 7, every: 2.3, v: 880, hit: 1.57 },
  squirrel: { cost: 2, cd: 9, hp: 7, at: 6, every: 2.7, v: 560, hit: 2.96 },
  elephant: { cost: 2, cd: 10, hp: 14, at: 8, every: 2, v: 140, hit: 2.09 },
  raven: { cost: 2, cd: 11, hp: 8, at: 9, every: 4, v: 290, hit: 0.43 },
  panda: { cost: 2, cd: 11, hp: 14, at: 9, every: 3.5, v: 240, hit: 2.61 },
  owl: { cost: 3, cd: 12, hp: 8, at: 10, every: 2.3, v: 300, hit: 1.31, fly: 2.2 },
  kangaroo: { cost: 2, cd: 10, hp: 14, at: 11, every: 3, v: 260, hit: 2.78 },
  bear: { cost: 3, cd: 12, hp: 22, at: 11, every: 3.6, v: 110, hit: 3.1 },
  parrot: { cost: 2, cd: 10, hp: 7, at: 12, every: 2, v: 760, hit: 1.48, fly: 3.2 },
  puffer: { cost: 2, cd: 13, hp: 10, at: 13, every: .3, v: 380, hit: 18.03 },
  cat: { cost: 2, cd: 11, hp: 8, at: 14, every: 4.5, v: 520 },
  dragon: { cost: 3, cd: 13, hp: 12, at: 15, every: 3.2, v: 170, hit: 2.94 },
  octopus: { cost: 3, cd: 12, hp: 14, at: 16, every: 2.2, v: 220, hit: 2.35 },
  lion: { cost: 2, cd: 12, hp: 12, at: 17, every: 4, v: 120 },
  whale: { cost: 3, cd: 14, hp: 16, at: 18, every: 6, v: 90, hit: 4.2 },
  deer: { cost: 2, cd: 10, hp: 14, at: 6, v: 230 },
  heron: { cost: 2, cd: 9, hp: 8, at: 8, every: 2.6, v: 200, hit: 2.61, fly: 3.4 },
  dove: { cost: 2, cd: 11, hp: 12, at: 12, every: 5, v: 270 },
  /* only in the shop, so no level unlocks them */
  gajah: { cost: 3, cd: 14, hp: 42, at: 99, every: 2.6, v: 100, hit: 4.67 }, queen: { cost: 3, cd: 13, hp: 12, at: 99, every: 2.8, v: 390, hit: 1.26, fly: 2.8 }, sultan: { cost: 3, cd: 14, hp: 18, at: 99, every: 8, v: 120, hit: 7.69 },
  spice: { cost: 2, cd: 11, hp: 12, at: 99, every: 3, v: 210, hit: 1.18 }, brave: { cost: 2, cd: 11, hp: 16, at: 99, every: 3.6, v: 420, hit: 3.1 }, nurse: { cost: 2, cd: 10, hp: 9, at: 99, every: 2.2, v: 280, hit: 2.17 }
};
/* THE POWER RULE FOR HEROES. A hero with a later level and a higher price is stronger, from 1 to 10.
   hit is the strength of the hero's job, every is the pace in seconds, fly is how fast a shot travels. */
const powerOf = k => PREMIUM[k] ? Math.round(7 + (PREMIUM[k] - 350) / 550 * 3) : Math.round(1 + (20 * DEF[k].cost + 5 * DEF[k].at - 25) / 125 * 8), hitOf = k => DEF[k].hit * (.8 + .07 * powerOf(k));
const paceOf = k => ['hedgehog', 'puffer'].includes(k) ? 'One use' : !DEF[k].every ? 'Always on' : DEF[k].every <= 1.8 ? 'Fast' : DEF[k].every <= 2.4 ? 'Steady' : DEF[k].every <= 4 ? 'Slow' : 'Very slow';
const statBar = (n, pace, foe) => `<span class="stat ${foe ? 'fs' : ''}"><i>Power ${n}</i><u aria-hidden="true">${'<s></s>'.repeat(n)}${'<s class="e"></s>'.repeat(10 - n)}</u><i>${pace}</i></span>`, heroStat = k => statBar(powerOf(k), paceOf(k));
for (const k in DEF) Object.assign(DEF[k], { n: HERO[k].n, job: JOB[k][0], t: JOB[k][1] });
const PROP = { puffer: 'keg', hedgehog: 'cannon' }; // these two heroes send a machine into battle, not themselves
const TEAM = 6, price = k => k === 'firefly' ? 4 : [0, 5, 8, 12][DEF[k].cost], coinPrice = k => 20 * DEF[k].cost + 5 * DEF[k].at, STARTERS = ['frog', 'tortoise', 'firefly'];
const bill = k => price(k) + G.def.filter(d => d.k === k).length; // every copy on the field makes the next one cost 1 more
const HARD = [{ n: 'Easy', hp: .75, inc: 1.2, many: .9, el: 0, pay: .8 }, { n: 'Normal', hp: 1, inc: 1, many: 1, el: 0, pay: 1 }, { n: 'Hard', hp: 1.3, inc: .9, many: 1.2, el: .06, pay: 1.3 }]; // many: how many Muddles come; el: extra elites; pay: coins
/* The stars of a stage on all three difficulties sit in one number, two bits each */
const dig = (v, h) => (v || 0) >> 2 * h & 3, sum3 = v => dig(v, 0) + dig(v, 1) + dig(v, 2), best3 = (a, b) => [0, 1, 2].reduce((t, h) => t + (Math.max(dig(a, h), dig(b, h)) << 2 * h), 0), total = d => Object.values(d).reduce((a, b) => a + sum3(b), 0);
/* the Tower: 50 floors, a boss on every fifth, and a twist on most of the others */
const FLOORS = 50, TWIST = [
  { n: 'Thick hides', t: 'Every Muddle has more life', hp: 1.25 }, { n: 'Night rush', t: 'Muddles move faster', sp: 1.2 }, { n: 'Dry air', t: 'Sparks refill slowly', inc: .7 },
  { n: 'No lamp carts', t: 'Nothing behind you. Do not let one through', nocart: 1 }, { n: 'Elite guard', t: 'Many red-ringed elites', elite: .25 }, { n: 'Storm season', t: 'Storm orbs come twice as often', storm: .5 }];
const twist = f => f % 5 === 0 ? { n: 'Boss floor', t: 'A boss waits at the end' } : f < 4 ? { n: 'Quiet floor', t: 'No twist' } : TWIST[(f * 7) % TWIST.length];
const floorTier = f => Math.min(20, 1 + Math.floor(f * .55)), floorBoss = f => f === FLOORS ? ['clutter', 'dread'] : f % 5 ? [] : [['boss', 'governor', 'clutter', 'galleon', 'dread'][(f / 5 - 1) % 5]];
const MUD = {
  mudlet: { n: 'Bogling', hp: 6, sp: .17, at: 1, t: 'A swamp lurker. Claws at the first thing it meets' },
  zippy: { n: 'Skitter', hp: 4, sp: .32, at: 2, t: 'A giant spider. Very fast, and its web slows a hero it bites' },
  kompeni: { lv: 1, n: 'Kompeni Popper', hp: 9, sp: .15, at: 2, who: 'nl', t: 'Dutch Company soldier. His popgun shoots corks down the row' },
  boxy: { n: 'Rustguard', hp: 15, sp: .14, at: 3, t: 'Empty armour that walks. Slow and tough' },
  ghost: { n: 'Phantom', hp: 7, sp: .17, at: 3, t: 'Fades out. While faded, nothing can touch it' },
  cyclist: { lv: 3, n: 'Bicycle Trooper', hp: 7, sp: .32, at: 3, who: 'jp', t: 'Japanese army cyclist. Very fast, until he gets a flat tyre' },
  redcoat: { lv: 5, n: 'Teatime Redcoat', hp: 12, sp: .16, at: 4, who: 'uk', t: 'British soldier. Throws scones, then stops for tea and feels better. Hit him while he sips' },
  trash: { lv: 2, n: 'Plastic Blob', hp: 11, sp: .13, at: 4, eco: 1, t: 'Rubbish that came alive. Its sticky bags slow the hero it touches' },
  boss: { n: 'Murk King', hp: 60, sp: .085, at: 4, big: 1, t: 'Crushes heroes in seconds and shrugs off pushes' },
  twoble: { n: 'Twinshade', hp: 10, sp: .15, at: 5, t: 'Two heads. Splits into two Boglings' },
  mimic: { n: 'Mimic', hp: 16, sp: .11, at: 5, t: 'A slow old chest, until you hurt it. Then it charges' },
  galleon: { n: 'Captain Galleon', hp: 80, sp: .07, at: 6, big: 1, who: 'pt', t: 'Portuguese ship on wheels, looking for spices. Fires two cannonballs at a time' },
  palm: { lv: 4, n: 'Palm Grabber', hp: 11, sp: .12, at: 5, eco: 1, t: 'Throws coconuts, and grows bigger and tougher. Beat it early' },
  baron: { lv: 10, n: 'Baron Tax', hp: 15, sp: .1, at: 6, who: 'nl', t: 'Dutch tax man. Takes 2 of your sparks again and again. Stop him first' },
  governor: { n: 'Governor Grabby', hp: 72, sp: .078, at: 4, big: 1, who: 'nl', t: 'Dutch governor. Wants every island on his map and keeps calling soldiers' },
  balloon: { n: 'Duskwing', hp: 6, sp: .2, at: 6, t: 'Flies straight over your heroes' },
  springy: { n: 'Pouncer', hp: 9, sp: .22, at: 7, t: 'Leaps over the first hero it meets' },
  burrower: { n: 'Gnawer', hp: 12, sp: .2, at: 7, t: 'Tunnels under your front line, then bursts out' },
  clutter: { n: 'Captain Dredge', hp: 70, sp: .075, at: 8, big: 1, t: 'A drowned captain who keeps calling his crew' },
  wildfire: { lv: 6, n: 'Forest Fire', hp: 9, sp: .15, at: 7, eco: 1, t: 'Burns heroes quickly and jumps to the next row. Put it out fast' },
  logger: { lv: 8, n: 'Chainsaw Beaver', hp: 13, sp: .13, at: 8, eco: 1, t: 'Cuts forests that are not his. He revs up and rushes forward' },
  corruptor: { lv: 11, n: 'Count Corruptor', hp: 11, sp: .13, at: 9, eco: 1, t: 'A greedy rat in a suit. His envelopes make a hero stop working for a moment' },
  sneezy: { n: 'Venomfang', hp: 9, sp: .13, at: 9, t: 'Spits venom down the row' },
  hexer: { n: 'Bog Witch', hp: 10, sp: .13, at: 9, t: 'Her spells slow heroes, and she heals the Muddles around her. Stop her first' },
  brolly: { n: 'Bonewarden', hp: 7, sp: .16, at: 10, t: 'His shield stops shots. Lob, spray, strike or push' },
  piper: { lv: 17, n: 'Bagpipe Major', hp: 10, sp: .14, at: 9, who: 'uk', t: 'British army piper. His noisy tune makes everyone near him march faster' },
  hoax: { lv: 13, n: 'Hoax Phone', hp: 11, sp: .15, at: 10, eco: 1, t: 'Throws fake news that slows a hero, then pops up in another row' },
  miner: { lv: 19, n: 'Mine Muncher', hp: 26, sp: .08, at: 11, eco: 1, t: 'A digging machine that is never full. Its drill breaks heroes fast' },
  tank: { lv: 15, n: 'Grumpy Tank', hp: 32, sp: .07, at: 10, who: 'jp', t: 'Rattles along slowly and lobs mud pies at your heroes' },
  snail: { n: 'Gravestone Golem', hp: 32, sp: .075, at: 11, t: 'Solid rock. Slow and very hard to break' },
  drain: { n: 'Count Vermilion', hp: 14, sp: .15, at: 11, t: 'Heals himself with every bite' },
  smog: { lv: 21, n: 'Smog Cloud', hp: 9, sp: .15, at: 12, eco: 1, t: 'Floats over your heroes. Its smoke makes them work slowly' },
  plane: { lv: 23, n: 'Sneezy Plane', hp: 8, sp: .2, at: 12, who: 'jp', t: 'Flies over your heroes and sneezes mud pies on them' },
  bomber: { n: 'Jack Cinder', hp: 11, sp: .12, at: 13, t: 'Throws burning pumpkins that hit a whole group' },
  banshee: { n: 'Banshee', hp: 10, sp: .15, at: 14, t: 'Her scream freezes heroes in fear' },
  dread: { n: 'The Hollow', hp: 95, sp: .08, at: 20, big: 1, t: 'Slips from row to row and raises Phantoms' }
};
/* THE POWER RULE FOR ENEMIES. The later you meet one, the harder it bites and throws, from 1 to 10. Bosses start at 8.
   Each kind also has its own pace: how often it bites, in seconds. Quick ones nibble, heavy ones are slow. */
const foePower = k => { const m = MUD[k], at = meetAt(k); return m.big ? Math.min(10, 8 + Math.floor(m.at / 8)) : Math.min(m.at > 13 ? 9 : 8, Math.round(1 + 8 * (Math.min(at, 72) / 72) ** .65)) };
const biteEvery = k => MUD[k].big ? 1 : MUD[k].sp > .25 ? .6 : MUD[k].sp > .17 ? .8 : MUD[k].sp > .125 ? 1.1 : 1.6, biteOf = k => biteEvery(k) * (MUD[k].big ? 2.8 + .13 * foePower(k) : (.8 + .07 * foePower(k)) * (['drain', 'miner', 'wildfire', 'logger'].includes(k) ? 1.4 : 1));
const throwOf = k => .8 + .05 * foePower(k), foePace = k => MUD[k].sp > .25 ? 'Very fast' : MUD[k].sp > .17 ? 'Fast' : MUD[k].sp > .125 ? 'Steady' : MUD[k].sp > .09 ? 'Slow' : 'Very slow', foeStat = k => statBar(foePower(k), foePace(k), 1);
/* ENEMY TYPES AND THE HEROES WHO BEAT THEM. Every type has heroes who do 40% more to it.
   Shield heroes also halve anything that is thrown at them, and Pattimura's shield bounces it back. */
const TYPES = {
  close: ['Close up', '#c8643a', 'They must touch a hero to hurt them.', ['crab', 'kangaroo', 'elephant', 'octopus', 'bear', 'gajah', 'spice']],
  range: ['Ranged', '#3a78c8', 'They throw or shoot from far away.', ['fox', 'squirrel', 'heron', 'parrot', 'owl']],
  air: ['Flying', '#6a58c0', 'They fly over heroes who stand in front.', ['bunny', 'bat', 'nurse']],
  trick: ['Trickster', '#8a3f8a', 'They make trouble for a whole group.', ['penguin', 'raven', 'cat']],
  boss: ['Boss', '#a02838', 'Very strong and very tough.', ['hedgehog', 'puffer', 'dragon', 'whale', 'queen', 'sultan']]
}, SHIELD = ['tortoise', 'wolf', 'deer', 'gajah'], RANGED = ['kompeni', 'redcoat', 'palm', 'hoax', 'sneezy', 'hexer', 'tank', 'bomber'];
const typeOf = k => MUD[k].big ? 'boss' : ['balloon', 'plane', 'smog'].includes(k) ? 'air' : RANGED.includes(k) ? 'range' : ['baron', 'piper', 'corruptor', 'banshee', 'ghost'].includes(k) ? 'trick' : 'close', bestOf = k => Object.keys(TYPES).find(t => TYPES[t][3].includes(k)), typeTag = t => `<em class="ty" style="--c:${TYPES[t][1]}">${TYPES[t][0]}</em>`;
const goodAt = k => { const b = bestOf(k), s = SHIELD.includes(k); return (b ? `Best against ${b === 'boss' ? 'bosses' : b === 'air' ? 'flying enemies' : b === 'trick' ? 'tricksters' : b === 'range' ? 'ranged enemies' : 'close up enemies'}. ` : '') + (s ? k === 'wolf' ? 'His shield halves shots and bounces them back. ' : 'Shots do only half damage. ' : '') };
/* The old empires. The soldiers stand for the armies of that time, not for people today. */
const EMPIRE = {
  nl: ['Dutch', 'The Dutch trading company, the VOC, was founded in 1602. It wanted spices such as nutmeg and cloves. The Dutch later ruled much of Indonesia and made people pay taxes and grow crops for them.'],
  pt: ['Portuguese', 'Portuguese ships came to Maluku in 1512 to buy cloves and nutmeg. Sultan Baabullah of Ternate later drove them out of their fort.'],
  uk: ['British', 'Britain ruled Java for a short time, from 1811 to 1816. In November 1945, British troops fought the people of Surabaya. 10 November is now Heroes\' Day.'],
  jp: ['Japanese', 'The Japanese army took over from 1942 to 1945. Food was hard to find and many people were forced to work. Indonesia declared independence on 17 August 1945.']
};
const ARMY = Object.keys(MUD).filter(k => MUD[k].who && !MUD[k].big), HARM = Object.keys(MUD).filter(k => MUD[k].eco);
/* What harms the land and its people today */
const LANDCARE = { logger: ['Illegal logging', 'Some people cut down trees in forests that are protected. Without tree roots, heavy rain can cause floods and landslides.'], smog: ['Air pollution', 'Smoke from cars, factories and burning makes the air dirty and is bad for our lungs.'], hoax: ['Fake news', 'A hoax is a false story that is made to look true. Check before you share.'], wildfire: ['Forest fires', 'Many forest fires are started by people clearing land. The smoke makes it hard to breathe, and animals lose their homes.'], palm: ['Too many palm farms', 'Palm oil is used in food and soap, and many families earn money from it. But cutting down rainforest for new farms leaves orangutans and tigers without a home.'], miner: ['Careless mining', 'We need metals and coal, but careless mining leaves deep holes and dirty rivers.'], corruptor: ['Corruption', 'Corruption is when people in charge secretly take money that belongs to everyone. Being honest beats it.'], trash: ['Plastic rubbish', 'Plastic that is thrown away can end up in rivers and the sea, where turtles and fish eat it.'] };
/* THE FIELD. It looks the same for every age: 9 squares long and 5 lanes. The first levels use only the 3 lanes in the middle. */
const COLS = 9, LANES = 5, EASY_UNTIL = 5, lanesOf = (mode, n) => mode === 'story' && n <= EASY_UNTIL ? 3 : LANES;
const LV = [
  { n: 'Pre-school', a: 'Ages 3 to 6',  sp: .78, base: 9, more: 3, gap: 8.2 },
  { n: 'Primary 1 and 2', a: 'Ages 6 to 8',  sp: 1, base: 13, more: 6, gap: 5.4 },
  { n: 'Primary 3 and 4', a: 'Ages 8 to 10',  sp: 1.15, base: 19, more: 9, gap: 3.8 },
  { n: 'Primary 5 and 6', a: 'Ages 10 to 12',  sp: 1.25, base: 20, more: 10, gap: 3.4 }
];
const LAST = PLACE.length, ALL = LAST * 9, worldOf = n => PLACE[n - 1][2], climb = n => ((n - 1) / (LAST - 1)) ** .8 * 19, tierOf = n => 1 + Math.floor(climb(n) + 1e-9), firstLevel = at => { let n = 1; while (tierOf(n) < at && n < LAST) n++; return n };
const bossAt = n => n === LAST ? ['boss', 'dread'] : n === SPAN[worldOf(n)][1] ? [worldOf(n) % 2 ? 'clutter' : 'boss'] : n === (SPAN[worldOf(n)][0] + SPAN[worldOf(n)][1] - 1) / 2 + (SPAN[worldOf(n)][0] + SPAN[worldOf(n)][1] - 1) % 2 / 2 ? [['governor', 'galleon', 'clutter'][worldOf(n) % 3]] : []; // a boss at the end of each island, and one halfway
const NEED = 14; // Muddles banished to charge the Moonbeam

/* ---------- saved progress (this browser only) ---------- */
const fresh = (o = {}) => ({ id: Date.now().toString(36) + R(1e6).toString(36), name: 'Player 1', av: 'frog', lv: 0, done: [{}, {}, {}, {}], floor: [0, 0, 0, 0], best: [0, 0, 0, 0], run: null, coins: 0, hard: 1, tab: 'story', subs: { e: 1, m: 1, s: 1 }, snd: 1, mus: 1, voice: 1, team: [], own: STARTERS.slice(), streak: 0, spook: 1, auto: 0, easy: 0, lore: [], combo: [], has: [], wear: {}, glow: {}, pet: '', bag: {}, star: '', claims: [], redo: [0, 0, 0, 0], ver: 3, log: {}, miss: [], ts: 0, ...o });
const KEY = 'muddle-meadow-players', num = (v, a, b, d = 0) => Number.isFinite(+v) ? Math.max(a, Math.min(b, +v)) : d, esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
function tidy(o) { // make any saved player safe to use, whatever version wrote it
  const p = fresh(), q = { ...p, ...o }, four = f => [0, 1, 2, 3].map(f); q.id = String(q.id).replace(/[^a-z0-9]/gi, '').slice(0, 40) || p.id; q.name = String(q.name).slice(0, 16) || 'Player'; q.av = DEF[q.av] ? q.av : 'frog'; q.lv = num(q.lv, 0, 3); q.hard = num(q.hard, 0, 2, 1); q.coins = Math.floor(num(q.coins, 0, 1e6)); q.ts = num(q.ts, 0, 9e15);
  if (!Array.isArray(o.own)) { let n = 1; for (const d of Array.isArray(o.done) ? o.done : []) while (d && d[n] && n < 20) n++; q.own = [...STARTERS, ...(o.team || []), ...(n > 1 ? Object.keys(DEF).filter(k => DEF[k].at < n) : [])] } // very old saves had no list of heroes
  if (o.ver !== 3) { q.old = o.done || null; q.done = [{}, {}, {}, {}]; q.ver = 3 } // the province map: every age group starts at level 1. The old stars stay in "old"
  q.redo = four(i => num(q.redo?.[i], 0, 9e15)); q.guess = four(i => Math.floor(num(q.guess?.[i], 0, 1e6)));
  q.done = four(i => Object.fromEntries(Object.entries(q.done?.[i] || {}).filter(([k]) => +k >= 1 && +k <= LAST).map(([k, v]) => [k, num(v, 0, 63)]))); q.floor = four(i => num(q.floor?.[i], 0, FLOORS)); q.best = four(i => num(q.best?.[i], 0, 9999));
  q.own = [...new Set([...STARTERS, ...q.own])].filter(k => DEF[k]); q.team = (Array.isArray(q.team) ? q.team : []).filter(k => q.own.includes(k)); if (!Array.isArray(q.miss)) q.miss = [];
  const map1 = (v, good) => Object.fromEntries(Object.entries(v && typeof v === 'object' ? v : {}).filter(([k, x]) => DEF[k] && good[x])); q.has = (Array.isArray(q.has) ? q.has : []).filter(k => CLOTHS[k] || AURAS[k] || PETS[k]); q.wear = map1(q.wear, CLOTHS); q.glow = map1(q.glow, AURAS); q.pet = PETS[q.pet] ? q.pet : ''; q.star = DEF[q.star] ? q.star : ''; q.bg = /^[0-6]-[0-2]$/.test(q.bg) ? q.bg : '';
  q.combo = (Array.isArray(q.combo) ? q.combo : []).filter(k => POWER[k] || FUSE[k] || PALS[k]);
  q.bag = Object.fromEntries(Object.keys(ITEMS).map(k => [k, Math.floor(num(q.bag?.[k], 0, 9))])); q.claims = (Array.isArray(q.claims) ? q.claims : []).filter(c => c && c.id).slice(0, 60).map(c => ({ id: String(c.id).replace(/[^a-z0-9]/gi, '').slice(0, 24), g: String(c.g || '').replace(/[^a-z0-9]/gi, '').slice(0, 20), n: String(c.n || '').slice(0, 40), c: Math.floor(num(c.c, 0, 99999)), i: ICON[c.i] ? c.i : 'gift', at: num(c.at, 0, 9e15), st: ['asked', 'ok', 'no', 'done'].includes(c.st) ? c.st : 'asked', back: c.back ? 1 : 0 })); q.lore = (Array.isArray(q.lore) ? q.lore : []).filter(k => DEF[k]); if (!q.log || typeof q.log !== 'object') q.log = {}; if (!q.subs || !Object.values(q.subs).some(Boolean)) q.subs = p.subs; if (!['story', 'tower', 'endless'].includes(q.tab)) q.tab = 'story'; return q;
}
let ALLP = [], P = null; // every player, and the one playing now
try { const d = JSON.parse(localStorage.getItem(KEY)); if (d) { ALLP = d.players.map(tidy); P = ALLP.find(p => p.id === d.cur) || ALLP[0] } else { const old = JSON.parse(localStorage.getItem('muddle-meadow')); if (old) ALLP = [P = tidy({ ...old, id: 'first', ts: Date.now() })] } } catch { }
if (!P) ALLP = [P = fresh()];
const played = p => p.ts > 0, local = () => { try { localStorage.setItem(KEY, JSON.stringify({ cur: P.id, players: ALLP })) } catch { } };
function save() { P.ts = Date.now(); local(); cloud.push(P) }
/* Account save: each player is one private document, readable only by the signed-in person. Works without it too. */
const cloud = {
  col: null, state: 'Looking for your account save…', wait: new Map(), timer: 0, busy: 0,
  say(t) { this.state = t; if ($('cloud')) $('cloud').textContent = t },
  push(p) { this.pushAs('player-' + p.id, p) },
  pushAs(id, p) { if (!this.col) return; this.wait.set(id, p); clearTimeout(this.timer); this.timer = setTimeout(() => this.flush(), 1500) },
  async flush() {
    if (this.busy || !this.col) return; this.busy = 1;
    try { while (this.wait.size) { const [id, p] = this.wait.entries().next().value; this.wait.delete(id); const ref = this.col.doc(id);
      if (p.claims) { const cur = ref.get && await ref.get(); if (cur && cur.exists) p.claims = joinClaims(p.claims, tidy(cur.data()).claims) } // a grown-up may have answered on another device
      const d = JSON.parse(JSON.stringify(p)); delete d.miss; await ref.set(d) } this.say('Saved to your Claude account') }
    catch { this.say('Saved on this device. Account save is not available right now') } this.busy = 0;
  },
  async start() {
    try {
      const [db, user] = await Promise.all([window.claude?.use?.('db'), window.claude?.use?.('user')]), id = user && await user.id(); if (!db || !id) return this.say('Saved on this device');
      const col = db.collection('data/users/' + id), snap = await col.get(); if (snap.metadata?.fromCache) return this.say('Saved on this device. Offline for now');
      const fam = snap.docs.find(d => d.id === 'family'); const all = snap.docs.filter(d => d.id.startsWith('player-')).map(d => d.data()).filter(Boolean), gone = goneList(), was = P.id; this.col = col; for (const d of all) if (d.gone) gone[d.id] = Math.max(gone[d.id] || 0, +d.gone || 0); const mine = all.filter(d => !d.gone && !(gone[d.id] >= (d.ts || 0))).map(tidy); { const left = ALLP.filter(p => !(gone[p.id] >= p.ts && played(p))); if (left.length < ALLP.length) { ALLP = left.length ? left : [fresh()]; if (!ALLP.includes(P)) P = ALLP[0] } } for (const d of all) if (!d.gone && gone[d.id] >= (d.ts || 0)) this.pushAs('player-' + d.id, { id: d.id, gone: gone[d.id] }); if (fam) { const f = tidyFam(fam.data()); if (f.ts > FAM.ts) { FAM = f; try { localStorage.setItem(FKEY, JSON.stringify(FAM)) } catch { } } else if (FAM.ts > f.ts) this.pushAs('family', FAM) } else if (FAM.ts) this.pushAs('family', FAM);
      if (mine.length) ALLP = ALLP.filter(p => played(p) || mine.some(m => m.id === p.id));
      for (const c of mine) { const i = ALLP.findIndex(p => p.id === c.id); if (i < 0) ALLP.push(c); else { const m = blend(ALLP[i], c); if (ALLP[i] === P) { Object.assign(P, m); } else ALLP[i] = m } }
      if (!ALLP.includes(P)) P = ALLP.slice().sort((a, b) => b.ts - a.ts)[0]; local(); this.say('Saved to your Claude account');
      ALLP.filter(played).forEach(p => { const c = mine.find(m => m.id === p.id); if (!c || c.ts < p.ts) this.push(p) });
      if (!G && $('ov').hidden) { if (P.id !== was && played(P)) map(); else if (screen_ === 'home') home(); else if (screen_ === 'map') map() }
    } catch { this.say('Saved on this device') }
  }
};
function blend(a, b) { // the same player on two devices: newest wins, but nothing earned is lost
  const [n, o] = a.ts >= b.ts ? [a, b] : [b, a], z = { ...n, miss: a.miss }; if ((n.wiped || 0) > o.ts) return z;
  z.done = n.done.map((d, i) => { const m = { ...d }; if (n.redo[i] > o.ts) return m; for (const k in o.done[i]) m[k] = best3(m[k], o.done[i][k]); return m }); z.floor = n.floor.map((v, i) => Math.max(v, o.floor[i])); z.best = n.best.map((v, i) => Math.max(v, o.best[i])); z.own = [...new Set([...n.own, ...o.own])]; z.combo = [...new Set([...n.combo, ...o.combo])]; z.lore = [...new Set([...n.lore, ...o.lore])]; z.has = [...new Set([...n.has, ...o.has])]; z.claims = joinClaims(n.claims, o.claims); return z;
}

/* ---------- sound ---------- */
let AC; const calm = matchMedia('(prefers-reduced-motion:reduce)');
function beep(notes, type = .25, vol = .08, step = .07) { // short 8-bit sounds
  if (!P.snd || !audio()) return;
  try { notes.forEach((f, i) => note(f, AC.currentTime + i * step, step * 1.15, type, vol, outS())) } catch { }
}
const crunch = (len = .2, hold = 12, v = .09) => { if (P.snd && audio()) try { tap(AC.currentTime, v, len, hold, outS()) } catch { } };
const SFX = { gong: () => flourish(G ? G.w : 0), pop: () => { beep([520, 390, 260, 150], .125, .05, .03); crunch(.1, 6, .03) }, good: () => beep([523, 659, 784, 1047], .25, .09), bad: () => beep([196, 185, 147], .5, .06, .12), star: () => beep([988, 1319], .5, .05, .06), place: () => drumTap(), cart: () => { beep([110, 165, 220, 330, 440, 660], .25, .07, .05); crunch(.35, 8, .05) }, rain: () => beep([392, 494, 587, 784, 988, 1175, 1568], .125, .08, .06), win: () => flourish(G ? G.w : 0), lose: () => beep([330, 311, 294, 277, 220, 208, 110], .25, .08, .16) };
const chirp = k => { const v = DEF[k].v; beep([v, v * 1.5, v * 1.19], v < 250 ? .5 : .25, .06, .05) };
const canTalk = 'speechSynthesis' in window;
/* Which voice reads. Kept for this device, because every device has its own voices */
const VKEY = 'muddle-meadow-voice', VOX = { claude: '', phone: '', pace: 1 };
try { const v = JSON.parse(localStorage.getItem(VKEY)); if (v) { VOX.claude = ['airy', 'glassy', 'rounded', 'buttery'].includes(v.claude) ? v.claude : ''; VOX.phone = String(v.phone || ''); VOX.pace = num(v.pace, .7, 1.4, 1) } } catch { }
const DULL = /eloquence|^(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|jester|junior|kathy|organ|ralph|superstar|trinoids|whisper|wobble|zarvox|hysterical|deranged|pipe organ)\b|espeak/i;
const dull = v => DULL.test(v.name) || /eloquence|speech\.synthesis\.voice/i.test(v.voiceURI);
const grade5 = v => (dull(v) ? -20 : 0) + (/premium|natural|neural/i.test(v.name + v.voiceURI) ? 9 : /enhanced|siri|online/i.test(v.name + v.voiceURI) ? 7 : /google/i.test(v.name) ? 4 : /^(samantha|daniel|karen|moira|tessa|rishi|serena|kate|martha|arthur|ava|zoe|evan|nathan|joelle|noelle|aaron|nicky)\b/i.test(v.name) ? 3 : 0) + (/en[-_]GB/.test(v.lang) ? 1 : 0);
const phoneVoices = () => { if (!canTalk) return []; const seen = new Set(); return speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang) && !seen.has(v.voiceURI) && seen.add(v.voiceURI)).sort((a, b) => grade5(b) - grade5(a)) };
const phoneVoice = () => { const l = phoneVoices(); return l.find(v => v.voiceURI === VOX.phone) || l[0] };
/* Reading aloud. Uses the Claude voice where the page has it, or else the voice built into the phone. The words being read light up. */
const READ = {
  tts: null, busy: 0, id: 0, els: [],
  get ok() { return !this.off && (!!this.tts || canTalk) },
  clean: t => t.replace(/_{2,}/g, ' blank ').replace(/→/g, ', then ').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/−/g, ' minus ').replace(/(\d) r (\d)/g, '$1 remainder $2').replace(/(\d)\/(\d+)/g, '$1 over $2').replace(/cm²/g, 'square centimetres').replace(/cm³/g, 'cubic centimetres').replace(/km\/h/g, 'kilometres per hour').replace(/\bcm\b/g, 'centimetres').replace(/ = \?/g, ' equals what?').replace(/ = /g, ' equals ').replace(/[\p{Extended_Pictographic}\uFE0F]/gu, '').replace(/\s+/g, ' ').trim(),
  light(n) { this.els.forEach((e, i) => e && e.classList.toggle('reading', i === n)) },
  stop() { this.id++; this.light(-1); this.els = []; const was = this.busy; this.busy = 0; document.body.classList.remove('talking'); try { if (was && this.tts) this.tts.stop() } catch { } try { if (canTalk) speechSynthesis.cancel() } catch { } if (was && music.vol) duck(!$('ov').hidden || !!(G && G.quick)) },
  say(lines) { // [[text, element to light up], ...]
    this.stop(); lines = lines.map(([t, e]) => [this.clean(String(t)), e]).filter(l => l[0]); if (!lines.length || !this.ok) return; const id = this.id; this.busy = 1; this.els = lines.map(l => l[1]); document.body.classList.add('talking'); if (music.vol) music.vol.gain.setTargetAtTime(P.mus ? .05 : 0, AC.currentTime, .1);
    const rate = (P.easy || P.lv === 0 ? .72 : .8) * VOX.pace, done = () => { if (id === this.id) this.stop() };
    if (this.tts && !VOX.phone) { this.onLine = n => { if (id === this.id) this.light(n) }; this.light(0); this.tts.speak(lines.map(([text], n) => ({ text, id: String(n), ...(n ? { gapBeforeMs: 500 } : {}) })), { rate, language: 'en', ...(VOX.claude ? { voice: VOX.claude } : {}) }).then(done, e => { if (id !== this.id) return; if (e && e.code === 'not_granted') { this.tts = null; this.off = 1; return done() } if (e && e.code === 'stopped') return done(); /* turned off or stopped by the listener */ canTalk ? this.phone(lines, 0, id, rate, done) : done() }); return }
    this.phone(lines, 0, id, rate, done);
  },
  phone(lines, n, id, rate, done) {
    if (id !== this.id) return; if (n >= lines.length) return done(); this.light(n);
    try { const u = new SpeechSynthesisUtterance(lines[n][0]), en = phoneVoice(); u.lang = en ? en.lang.replace('_', '-') : 'en-GB'; if (en) u.voice = en; u.rate = rate; u.onend = () => { if (this.keep === u) { this.keep = 0; setTimeout(() => this.phone(lines, n + 1, id, rate, done), n + 1 < lines.length ? 500 : 0) } }; u.onerror = done; this.keep = u; speechSynthesis.speak(u); const len = 4000 + lines[n][0].length * 220; setTimeout(() => { if (id === this.id && this.keep === u) this.phone(lines, n + 1, id, rate, done) }, len) } catch { done() }
  },
  async start() { try { const t = await window.claude?.use?.('tts'); if (t) { this.tts = t; t.onLine?.(({ id }) => this.onLine && this.onLine(+id)) } } catch { } }
};
const HELLO = 'Hello! I will read the stories and the questions to you.';
function voices() { // pick who reads, and hear each one
  const all = phoneVoices(), good = all.filter(v => !dull(v)), list = (good.length ? good : all).slice(0, 10), now = phoneVoice(), c = READ.tts, own = !c || !!VOX.phone, row = (k, id, n, t, on) => `<button class="alt vo" data-${k}="${esc(id)}" aria-pressed="${on}"><b>${esc(n)}</b><small>${t}</small></button>`;
  panel(`<div class="end left vox"><h2>Choose a voice</h2><p>Tap a voice to hear it. The last one you tap will read the game.</p>${c ? '<h3>Claude voices</h3><p>These sound the most natural. If a sound button appears on the page, turn it on.</p><div class="vl">' + [['airy', 'Airy'], ['buttery', 'Buttery'], ['glassy', 'Glassy'], ['rounded', 'Rounded']].map(([k, n]) => row('cv', k, n, 'Natural', !own && (VOX.claude || '') === k)).join('') + '</div>' : ''}${list.length ? `<h3>Voices on this device</h3>${good.length ? '' : '<p>This device gives web pages only simple voices, so they all sound a little robotic.</p>'}<div class="vl">` + list.map(v => row('pv', v.voiceURI, v.name.replace(/\s*\(.*$/, '').replace(/^Microsoft |^Google /, ''), { GB: 'British', US: 'American', AU: 'Australian', IE: 'Irish', IN: 'Indian', ZA: 'South African', SG: 'Singapore' }[v.lang.slice(3, 5).toUpperCase()] || 'English', own && now === v)).join('') + '</div>' : c ? '' : '<p>This device has no English voice for web pages.</p>'}<h3>Speed</h3><div class="vl">${[[.8, 'Slower'], [1, 'Normal'], [1.25, 'Faster']].map(([r, n]) => `<button class="alt vo" data-pace="${r}" aria-pressed="${VOX.pace === r}"><b>${n}</b></button>`).join('')}</div><button class="go" data-do="close">Done</button></div>`);
}
function setVoice(o) { Object.assign(VOX, o); try { localStorage.setItem(VKEY, JSON.stringify(VOX)) } catch { } const y = $('box').scrollTop; voices(); $('box').scrollTop = y; talk(HELLO) }
if (canTalk && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', () => { if (document.querySelector('.vox') && !READ.busy) { const y = $('box').scrollTop; voices(); $('box').scrollTop = y } });
const talk = t => READ.say([[t, null]]), hush = () => READ.stop(), autoRead = () => P.auto || (P.voice && P.lv === 0);
const EAR = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="M16 8.500q3 3.500 0 7M18.500 5.500q6 6.500 0 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const listen = (what, label = 'Listen') => READ.ok ? `<button class="listen" data-read="${what}">${EAR}<span>${label}</span></button>` : '';
const applyEasy = () => document.body.classList.toggle('easy', !!P.easy);
function readOut(what) { // each button reads what is beside it; tapping again stops
  if (READ.busy && READ.what === what) return READ.stop();
  const b = $('box'), q = $('quick'), opt = (l, i) => [isPic(l[1]) ? '' : `Answer ${i + 1}. ${l[1]}.`, l[0]];
  if (what === 'q') READ.say([[Q.q.say || Q.q.q, $('qt')], ...[...b.querySelectorAll('[data-o]')].map((e, i) => opt([e, Q.opts[i]], i))]);
  else if (what === 'quick') { const z = G.quick; READ.say([[(z.q.say || z.q.q) + (z.claim ? '. ' + z.claim + '. True, or false?' : ''), $('qq')], ...(z.claim ? [] : [...q.querySelectorAll('[data-q]')].map((e, i) => opt([e, z.opts[i]], i)))]) }
  else if (what === 'fb') { const e = b.querySelector('.fb'); READ.say([[e.textContent, e]]) }
  else if (what === 'qf') { const e = $('qf').firstChild; READ.say([[e.textContent, e]]) }
  else if (what === 'story') READ.say([...b.querySelectorAll('.read')].map(e => [e.textContent, e]));
  else if (what === 'lore') READ.say([[b.querySelector('.loreq').textContent, b.querySelector('.loreq')], ...[...b.querySelectorAll('[data-lore]')].map((e, i) => opt([e, e.textContent], i))]);
  else if (what === 'isle') READ.say([[$('iname').textContent, $('iname')], [$('ifact').textContent, $('ifact')]]);
  else if (what.startsWith('o')) { const i = +what.slice(1), e = b.querySelectorAll('[data-o]')[i]; READ.say([[Q.opts[i], e]]) }
  READ.what = what;
}

/* ---------- screens ---------- */
let G = null, screen_ = 'home';
function show(id) { screen_ = id; for (const s of ['home', 'map', 'me', 'isles', 'isle', 'modes', 'shop', 'gifts', 'pick', 'play']) $(s).hidden = s !== id; if (id !== 'play') { G = null; $('quick').hidden = true; play('home') } hush(); scrollTo(0, 0) }
const stars = n => [1, 2, 3].map(i => `<svg viewBox="0 0 100 100" width="20" height="20"><path d="M50 6l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 38l31-4z" fill="${i <= n ? '#ffd23f' : 'none'}" stroke="currentColor" stroke-width="7" stroke-linejoin="round"/></svg>`).join('');
function home() {
  show('home'); live();
  $('players').innerHTML = ALLP.map(p => `<button data-pl="${p.id}" aria-pressed="${p === P}">${svg(p.av, 56)}<b>${esc(p.name)}</b></button>`).join('') + (ALLP.length < 6 ? '<button data-do="newp" class="add"><i>+</i><b>New player</b></button>' : '');
  $('ages').innerHTML = LV.map((l, i) => { const s = total(P.done[i]); return `<button data-lv="${i}" class="${played(P) && P.lv === i ? 'on' : ''}">${svg(['firefly', 'fox', 'deer', 'octopus'][i], 62)}<span><b>${l.n}</b>${l.a}</span><em>${s} of ${ALL} stars</em></button>` }).join('');
  $('subs').innerHTML = Object.entries(SUBJ).map(([k, n]) => `<button data-sub="${k}" aria-pressed="${!!P.subs[k]}">${n}</button>`).join('');
  $('volbox').innerHTML = vols(); $('auto2').setAttribute('aria-pressed', !!P.auto); $('easy').setAttribute('aria-pressed', !!P.easy); applyEasy();
  $('cloud').textContent = cloud.state; $('editp').textContent = `Change ${P.name}'s name or picture`; musBtns();
}
const musBtns = () => document.querySelectorAll('[data-do=music]').forEach(b => { b.setAttribute('aria-pressed', !!P.mus); b.setAttribute('aria-label', `Music: ${P.mus ? 'on' : 'off'}`); const t = b.querySelector('b'); if (t) t.textContent = `Music: ${P.mus ? 'on' : 'off'}` });
let draft = null; // a player being made
function newPlayer(d = { name: '', av: 'firefly' }) {
  draft = d; panel(`<div class="end"><h2>${d.id ? 'Change player' : 'New player'}</h2><label for="pname">Name or nickname</label><input id="pname" maxlength="16" autocomplete="off"><div class="avs">${[...new Set(['firefly', 'fox', 'lion', 'bat', 'raven', 'parrot', 'wolf', 'cat', d.av])].map(k => `<button data-av="${k}" aria-pressed="${k === d.av}" aria-label="${DEF[k].n}">${svg(k, 56)}</button>`).join('')}</div><button class="go" data-do="makep">${d.id ? 'Save' : 'Create player'}</button><button class="alt" data-do="close">Cancel</button></div>`);
  $('pname').value = d.name; $('pname').oninput = e => { draft.name = e.target.value };
}
function askDelete() { // two steps and a short wait, so a child does not do this by accident
  draft = null; panel(`<div class="end adm">${svg(P.av, 90)}<h2>Delete ${esc(P.name)}?</h2><p>${esc(moveSum(P))}</p><p>Stars, coins, heroes and waiting rewards of ${esc(P.name)} will be gone from this device${cloud.col ? ' and from your account save' : ''}. This cannot be undone. The other players stay.</p><button class="go" data-do="adults">Keep ${esc(P.name)}</button><button class="alt" data-do="move">Save a code first</button><button class="alt danger" data-do="delyes" id="delyes" disabled>Delete for ever</button></div>`);
  const b = $('delyes'); b.classList.add('fill'); b.style.setProperty('--w', '3000ms'); setTimeout(() => { b.disabled = false; b.classList.remove('fill') }, 3000);
}
const GKEY = 'muddle-meadow-gone', goneList = () => { try { const o = JSON.parse(localStorage.getItem(GKEY)); return o && typeof o === 'object' ? o : {} } catch { return {} } }; // deleted players, so another device does not bring them back
function deletePlayer() {
  const id = P.id, o = goneList(); o[id] = Date.now(); try { localStorage.setItem(GKEY, JSON.stringify(o)); localStorage.removeItem('mm-asked-' + id) } catch { } delete memo['mm-asked-' + id];
  ALLP = ALLP.filter(p => p.id !== id); if (!ALLP.length) ALLP = [fresh()]; P = ALLP.slice().sort((a, b) => b.ts - a.ts)[0]; local(); cloud.wait.delete('player-' + id); cloud.pushAs('player-' + id, { id, gone: o[id] }); applyEasy(); closePanel(); home(); sfx('back');
}
const reach = () => { let n = 1; while (P.done[P.lv][n] && n < LAST) n++; return n };
const xp = () => P.done.reduce((t, d) => t + total(d), 0) * 10 + P.floor.reduce((a, b) => a + b, 0) * 8 + P.lore.length * 6, starsNow = () => total(P.done[P.lv]);
const leader = () => P.own.includes(P.star) ? P.star : P.team[0] || 'frog';
const RANKS = ['Beginner', 'Scout', 'Guardian', 'Defender', 'Captain', 'Champion', 'Commander', 'Legend'];
function map() { // the lobby
  show('map'); applyEasy(); dressAll(); musBtns(); const back = settle(), r = reach(), all = r === LAST && P.done[P.lv][LAST], x = xp(), rank = 1 + Math.floor(x / 80), k = leader(), w = worldOf(r), [vi, vj] = viewNow();
  $('lart').innerHTML = viewSVG('preserveAspectRatio="xMidYMax slice"', vi, vj); if (innerHeight > innerWidth) $('lart').firstChild.setAttribute('viewBox', '70 20 440 480'); $('lav').innerHTML = svg(P.av, 46); $('lname').textContent = P.name; $('lrank').textContent = `Rank ${rank}, ${RANKS[Math.min(RANKS.length - 1, Math.floor((rank - 1) / 3))]}`; $('lxp').style.width = x % 80 / 80 * 100 + '%';
  purse(); $('lstars').innerHTML = ic('star', 24) + `<b>${starsNow()}</b>`;
  $('lhero').innerHTML = (P.glow[k] ? `<span class="glow" style="--g:${AURAS[P.glow[k]][3]}"></span>` : '') + liveTag(k); live(); $('lhero').setAttribute('aria-label', `${DEF[k].n}. Change your leader`); $('lpet').innerHTML = P.pet ? liveTag(P.pet) : ''; $('lrib').innerHTML = `<b>${DEF[k].n}</b><small>${HERO[k].r}</small>`;
  $('next').innerHTML = `<b>${all ? 'Play again' : 'Play'}</b><span>Level ${r}: ${PLACE[r - 1][0]}</span>`;
  const f = P.floor[P.lv]; $('tw1').textContent = f >= FLOORS ? 'All cleared' : `Floor ${f + 1}`; $('en1').textContent = P.run && P.run.lv === P.lv ? `Wave ${P.run.wave}` : `Best ${P.best[P.lv]}`; $('is1').textContent = `${ISLE[w].n}`;
  const can = FAM.gifts.some(g => g.on && g.c <= P.coins && lately(P, g.id) < g.w), yes = P.claims.some(c => c.st === 'ok'), news = Object.keys(DEF).some(k => !P.own.includes(k) && DEF[k].at <= tierOf(r) && coinPrice(k) <= P.coins);
  $('dotg').hidden = !(can || yes); $('dott').hidden = !news; $('lnote').textContent = back ? `${back} coins came back from a reward.` : yes ? 'A reward was approved! Look in Rewards.' : '';
}
const shapes = (i, c) => LANDS[ISLE[i].id].map(r => `<path d="${ring(r)}" fill="${c}"/>`).join('');
const waves2 = Array.from({ length: 26 }, (_, i) => `<path d="M${(i * 137) % 940} ${(i * 83) % 370}q7-6 14 0t14 0"/>`).join('');
function isles() { // the whole country: tap an island
  show('isles'); purse(); const r = reach(), now = worldOf(r); $('allstars').textContent = `${starsNow()} of ${ALL} stars`;
  $('sea').innerHTML = `<svg viewBox="0 0 960 380" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="2" opacity=".16">${waves2}</g><g fill="#3f6a7c">${NEAR.map(x => `<path d="${ring(x)}"/>`).join('')}</g>${ISLE.map((s, i) => { const lock = i > now; return `<g transform="translate(0 7)" fill="#0c1f2e" opacity=".55">${shapes(i, '#0c1f2e')}</g><g data-isle="${lock ? '' : i}" class="${lock ? 'lock' : i === now ? 'here' : ''}" stroke="#120f1f" stroke-width="3" stroke-linejoin="round">${shapes(i, lock ? '#6a6f8a' : s.c)}</g>` }).join('')}</svg>` +
    ISLE.map((s, i) => { const [x, y] = LL(...s.at), got = starsIn(...SPAN[i]), lock = i > now; return `<button class="tag ${lock ? 'lock' : ''} ${i === now ? 'here' : ''}" data-isle="${i}" ${lock ? 'disabled' : ''} style="left:${x / 9.6}%;top:${y / 3.8}%" aria-label="${s.n}, ${lock ? 'locked' : got + ' stars'}">${lock ? ic('lock', 20) : ''}<b>${s.n === 'Bali and Nusa Tenggara' ? 'Bali, Nusa' : s.n}</b>${lock ? '' : `<span>${ic('star', 16)}${got}</span>`}</button>` }).join('');
  const box = $('seabox'); box.scrollLeft = LL(...ISLE[now].at)[0] / 960 * $('sea').offsetWidth - box.offsetWidth / 2;
}
let island = 0; const starsIn = (a, b) => { let t = 0; for (let n = a; n <= b; n++) t += sum3(P.done[P.lv][n]); return t };
function isle(i) { // one island, with its provinces where they really are
  show('isle'); play('w' + i); island = i; const s = ISLE[i]; $('isle').className = 'w' + i; $('iname').textContent = s.n; $('ifact').textContent = s.f; $('imus').textContent = `Music: ${s.m}. Plants to spot: ${FLORAN[i]}.`; $('ilisten').innerHTML = listen('isle'); pins();
}
function pins() {
  const e = $('zoom'), w = e.clientWidth, h = Math.max(e.clientHeight, island ? 0 : 430); if (!w || !e.clientHeight) return; const s = ISLE[island], [x0, y0] = LL(s.box[0], s.box[1]), [x1, y1] = LL(s.box[2], s.box[3]), k = Math.min(w / (x1 - x0), h / (y1 - y0)), ox = (w - (x1 - x0) * k) / 2, oy = (h - (y1 - y0) * k) / 2, r = reach(), big = innerWidth >= 700 && innerHeight >= 600, SX = big ? 150 : island === 3 ? 128 : 116, SY = big ? 92 : 70, mx = SX / 2 + 2, top = 36, low = big ? 62 : 46;
  const ps = PROV.filter(v => v.i === island).map((v, j) => { const [px, py] = LL(v.x, v.y), tx = (px - x0) * k + ox, ty = (py - y0) * k + oy; return { v, n: v.n, j, tx, ty, x: tx, y: ty } });
  for (let t = 0; t < 260; t++) { // keep buttons apart, but near their real place
    for (const p of ps) { p.x += (p.tx - p.x) * .03; p.y += (p.ty - p.y) * .03 }
    for (const p of ps) for (const q of ps) if (p.j < q.j) { const dx = q.x - p.x, dy = q.y - p.y, ax = SX - Math.abs(dx), ay = SY - Math.abs(dy); if (ax > 0 && ay > 0) { if (ax / SX < ay / SY) { const m = ax / 2 * (dx < 0 ? -1 : 1); p.x -= m; q.x += m } else { const m = ay / 2 * (dy < 0 ? -1 : 1); p.y -= m; q.y += m } } }
    for (const p of ps) { p.x = Math.max(mx, Math.min(w - mx, p.x)); p.y = Math.max(top, Math.min(h - low, p.y)) }
  }
  e.innerHTML = `<svg width="${w}" height="${h}" aria-hidden="true"><g transform="translate(${ox} ${oy}) scale(${k}) translate(${-x0} ${-y0})"><g fill="#3f6a7c">${NEAR.map(x => `<path d="${ring(x)}"/>`).join('')}</g>${ISLE.map((o, i) => i === island ? '' : `<g opacity=".4">${shapes(i, '#6a86a0')}</g>`).join('')}<g transform="translate(0 ${6 / k})">${shapes(island, 'rgba(8,20,34,.6)')}</g><g stroke="#120f1f" stroke-width="${3 / k}" stroke-linejoin="round">${shapes(island, s.c)}</g></g><path d="${ps.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join('')}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round" opacity=".75"/>${ps.map(p => `<path d="M${p.tx} ${p.ty}L${p.x} ${p.y}" stroke="#120f1f" stroke-width="2"/><circle cx="${p.tx}" cy="${p.ty}" r="4" fill="#fff" stroke="#120f1f" stroke-width="2"/>`).join('')}</svg>` +
    ps.map(p => { const v = p.v, size = v.to - v.from + 1, lock = v.from > r, now = r >= v.from && r <= v.to && !P.done[P.lv][r], won = lock ? 0 : now ? r - v.from : size, got = starsIn(v.from, v.to); return `<button class="pin ${now ? 'now' : won === size ? 'won' : ''}" data-prov="${v.id}" ${lock ? 'disabled' : ''} style="left:${p.x}px;top:${p.y}px" aria-label="${p.n}, ${lock ? 'locked' : `${won} of ${size} stages won, ${got} stars`}"><i>${lock ? ic('lock', 20) : `${won}/${size}`}</i><b>${p.n}</b>${got ? `<span>★${got}</span>` : ''}</button>` }).join(''); const o = e.querySelector('.now'); e.scrollTop = o ? o.offsetTop - e.clientHeight / 2 : 0;
}
let onHard = null;
function askHard(title, f, s) { // how hard? asked just before a battle, never kept as a hidden setting
  onHard = f; panel(`<div class="end hq"><h2>${title}</h2><p>How hard should it be?</p>${HARD.map((h, k) => `<button class="h${k}" data-hard="${k}"><b>${h.n}</b><small>${['Weaker Muddles and more sparks', 'The usual challenge', 'More and stronger Muddles'][k]}</small>${s === undefined ? '' : `<em aria-label="${dig(s, k)} of 3 stars">${[1, 2, 3].map(x => `<u class="${x <= dig(s, k) ? 'on' : ''}">★</u>`).join('')}</em>`}</button>`).join('')}<button class="alt" data-do="close">Back</button></div>`);
}
const askLevel = (n, f) => askHard(`Level ${n}: ${PLACE[n - 1][0]}`, f, P.done[P.lv][n] || 0);
function prov(id) { // the stages of one province, each on three difficulties
  const v = PROV[id], r = reach(); panel(`<div class="end stg"><h2>${v.n}</h2><p>Pick a stage and how hard it is. Hard pays more coins. Each one has its own 3 stars.</p>${PLACE.slice(v.from - 1, v.to).map(([t], j) => { const n = v.from + j, lock = n > r, b = bossAt(n), s = P.done[P.lv][n]; return `<div class="sr ${lock ? 'lock' : n === r && !s ? 'now' : ''}"><i>${lock ? ic('lock', 20) : b.length ? svg(b[0], 38) : n}</i><b>${t}${b.length ? '<small>Boss</small>' : ''}</b><span>${HARD.map((h, k) => `<button class="h${k}" data-stage="${n}" data-h="${k}" ${lock ? 'disabled' : ''} aria-label="Level ${n}, ${t}, ${h.n}, ${lock ? 'locked' : dig(s, k) + ' of 3 stars'}">${h.n}<em aria-hidden="true">${[1, 2, 3].map(x => `<u class="${x <= dig(s, k) ? 'on' : ''}">★</u>`).join('')}</em></button>`).join('')}</span></div>` }).join('')}<button class="alt" data-do="close">Back to the map</button></div>`);
  const e = $('box').querySelector('.now'); if (e) e.scrollIntoView({ block: 'nearest' });
}
function modes() { // the Tower and the Endless night
  show('modes'); purse(); const f = P.floor[P.lv] + 1, run = P.run && P.run.lv === P.lv ? P.run : null, t = P.tab === 'tower'; $('mname').textContent = t ? 'The Tower' : 'Endless night'; $('modes').className = t ? 'mt' : 'me';
  $('cont').textContent = t ? f > FLOORS ? 'Climb the top floor again' : `Climb floor ${f}` : run ? `Continue from wave ${run.wave}` : 'Start endless night';
  if (t) { const top = Math.min(FLOORS, Math.max(8, f + 4)); $('path').innerHTML = `<p>${FLOORS} floors, each harder than the last. A boss guards every fifth floor. If you lose, you stay on your floor and try again.</p><div class="floors">${Array.from({ length: 8 }, (_, i) => top - i).filter(n => n > 0).map(n => { const t = twist(n), b = floorBoss(n); return `<div class="${n === f ? 'now' : n < f ? 'won' : ''}"><i>${n}</i><span><b>${t.n}</b>${t.t}</span>${b.map(k => svg(k, 44)).join('')}${n < f ? '<em>Cleared</em>' : ''}</div>` }).join('')}</div>`; return }
  $('path').innerHTML = `<p>Waves never stop, and each one is stronger. Your heroes stay on the field. Every third wave you can win a boon, and a boss comes every fifth wave. You travel to a new island every five waves.</p><div class="record"><div><b>${P.best[P.lv]}</b>best wave</div>${LV.map((l, i) => i !== P.lv && P.best[i] ? `<div><b>${P.best[i]}</b>${l.n}</div>` : '').join('')}</div>${run ? '<button class="alt" data-do="newrun">Give up this run and start again</button>' : ''}`;
}
const ABOUT = () => panel(`<div class="end abt"><div class="endart">${['frog', 'octopus', 'fox'].map(k => svg(k, 92)).join('')}</div><h2>Muddle Meadow</h2><p class="by">Created by <b>inlndr</b><br>Made in 2026</p><p class="read">A learning game about the heroes of Indonesia. Travel from Aceh to Papua, place your heroes and stop the Muddles and the soldiers of the old empires. Answer English, Maths and Science questions to grow stronger.</p><p><small>All drawings, music and characters were made for this game. The heroes were real people, and their stories are short and simple. The soldiers stand for armies of the past, not for people today. This is an independent game.</small></p><button class="go" data-do="close">Close</button></div>`);
function book() { // all heroes from west to east, then the Muddles
  const r = tierOf(reach());
  panel(`<div class="end left book"><h2>Heroes of Indonesia</h2><p>From Aceh in the west to Papua in the east. Tap a hero to read or hear the true story.</p><button class="go" data-do="close">Close the book</button><button class="alt" data-do="combos">Hero combos</button><div class="hs">${Object.keys(HERO).sort((a, b) => HERO[a].lon - HERO[b].lon).map(k => `<button data-story="${k}" data-from="book">${svg(k, 78)}<span><b>${HERO[k].f}</b>${HERO[k].r}${P.lore.includes(k) ? '<em>Story known</em>' : ''}</span></button>`).join('')}</div><h3>Soldiers of the old empires</h3><p>The Muddles woke up toy soldiers from the past. These funny soldiers are made up, but the empires were real. They stand for the armies of that time, not for people today.</p>${Object.entries(EMPIRE).map(([w, [n, t]]) => `<div class="emp">${svg({ nl: 'governor', pt: 'galleon', uk: 'redcoat', jp: 'tank' }[w], 74)}<p class="read"><b>${n}.</b> ${t}</p></div>`).join('')}<h3>Harm to our land</h3><p>Some monsters show real problems. These are small ways to understand them.</p>${Object.entries(LANDCARE).map(([k, [n, t]]) => `<div class="emp">${svg(k, 74)}<p class="read"><b>${n}.</b> ${t}</p></div>`).join('')}<h3>Enemies</h3><p>The Muddles are made up too. They make people forget their stories, so the heroes stop them.</p><p><b>Power rule:</b> the later you meet an enemy, the stronger it is. Quick ones nibble, slow ones hit harder. Heroes follow a rule too: a later level and a higher price mean more power.</p><h3>Who beats who</h3><p>Each hero below does 40% more to that type.</p>${Object.entries(TYPES).map(([t, [, , x, l]]) => `<div class="vs"><p>${typeTag(t)} ${x}${t === 'range' ? ' Badaruddin, Pattimura, Ki Hajar and Gajah Mada halve every shot.' : t === 'close' ? ' Badaruddin\'s wall holds them back.' : ''}</p><div>${l.map(k => `<button data-story="${k}" data-from="book">${svg(k, 46)}<small>${DEF[k].n}</small></button>`).join('')}</div></div>`).join('')}<h3>All enemies</h3><ul>${Object.entries(MUD).map(([k, d]) => `<li class="${(d.big ? d.at > r : meetAt(k) > reach()) ? 'off' : ''}">${svg(k, 74)}<div><b>${(d.big ? d.at > r : meetAt(k) > reach()) ? '???' : d.n}</b>${(d.big ? d.at > r : meetAt(k) > reach()) ? 'Meet it at level ' + meetAt(k) : foeStat(k) + typeTag(typeOf(k)) + ' ' + d.t}</div></li>`).join('')}</ul></div>`);
}

/* ---------- hero stories ---------- */
let after = null; // what to do when a story closes
function story(k, then) {
  const h = HERO[k], d = DEF[k], got = P.lore.includes(k); after = then || null;
  panel(`<div class="end left story"><div class="sh">${liveBox(k, 130)}<div><h2>${h.f}</h2><p>${h.r}${P.lv ? '<br>' + h.y : ''}</p>${listen('story', 'Read me the story')}</div></div>
  <div class="line" aria-label="${h.r}, seen from west to east"><span>Aceh</span><i><b style="left:${(h.lon - 95) / 46 * 100}%"></b></i><span>Papua</span></div>
  ${(P.lv < 2 ? [SHORT[k][P.lv]] : h.s).map(t => `<p class="read ${P.lv < 2 ? 'big1' : ''}">${t}</p>`).join('')}
  <div class="lore">${got ? '<p><b>You answered the question about this story.</b></p>' : `<p class="loreq">${h.q}</p><div class="opts" style="--n:3">${shuf([h.a, ...h.w]).map(o => `<button data-lore="${o}" data-k="">${o}</button>`).join('')}</div><p id="lf" role="status">A right answer earns 10 coins. ${listen('lore', 'Read the question')}</p>`}</div>
  <p class="ing">${heroStat(k)}${P.lv ? `<b>In the game:</b> ${d.t}. ${P.lv > 1 ? `${goodAt(k)} Costs ${price(k)} sparks. ${comboNote(k)}` : ''}` : ''}</p><button class="go" data-do="storyx">Close</button></div>`);
  $('box').dataset.hero = k; if (autoRead()) { READ.what = ''; readOut('story') }
}
function loreAnswer(b) {
  const k = $('box').dataset.hero, h = HERO[k], ok = b.dataset.lore === h.a; READ.stop();
  if (ok) { b.classList.add('yes'); document.querySelectorAll('[data-lore]').forEach(x => { x.disabled = true }); SFX.good(); confetti(b); if (!P.lore.includes(k)) { P.lore.push(k); P.coins += 10; save() } $('lf').textContent = 'Correct! You earned 10 coins.'; if ($('purse')) $('purse').textContent = `${P.coins} coins`; purse() }
  else { b.classList.add('no'); b.disabled = true; SFX.bad(); $('lf').textContent = 'Not that one. Look in the story again.' }
}

/* ---------- choosing a team ---------- */
let S = null; // { st, team }
const avail = () => Object.keys(DEF).filter(k => P.own.includes(k) || DEF[k].at <= tierOf(reach()));
/* Soldiers and land monsters arrive one by one in the first 23 levels (lv). The older Muddles still follow the tiers (at). */
let stageN = 0; const meetAt = k => MUD[k].lv || firstLevel(MUD[k].at);
function kindsFor(st, n = 0) {
  const here = n || firstLevel(st) + st, m = Object.keys(MUD).filter(k => !MUD[k].big && !MUD[k].lv && MUD[k].at <= st && k !== 'mudlet'), a = ARMY.filter(k => MUD[k].lv <= here), h = HARM.filter(k => MUD[k].lv <= here), at2 = (l, i) => l.length ? [l[i % l.length]] : [];
  const fresh = [...a, ...h].filter(k => n && MUD[k].lv >= n - 1), z = [...at2(a, here), ...(here > 5 ? at2(a, here + 2) : []), ...at2(h, here), ...(here > 9 ? at2(h, here + 2) : [])], o = st < 5 ? [...at2(m, here), ...at2(m, here + 1)] : [m[here % 3], ...(st > 14 ? [m[3 + here % 5]] : []), ...m.slice(-2)];
  return [...new Set(['mudlet', ...[...o, ...z].filter(k => !fresh.includes(k)), ...fresh])]
}
const label = (m, n) => m === 'tower' ? `Floor ${n}` : m === 'endless' ? `Wave ${n}` : `Level ${n}`;
const plot = (m, n) => m === 'tower' ? { st: floorTier(n), mode: m, n, team: [] } : m === 'endless' ? { st: 1, mode: m, n: 1, team: [] } : { st: tierOf(n), mode: 'story', n, team: [] };
function quickStart(m, n) { // straight to the briefing with the last team
  S = plot(m, n); S.team = P.team.filter(k => P.own.includes(k)).slice(0, TEAM); fillTeam(); P.team = S.team.slice(); if (m === 'endless' && P.run && P.run.lv === P.lv) { S.run = P.run; P.hard = num(P.run.hard, 0, 2, P.hard); S.team = P.run.team.slice(); return begin(1, 'endless', P.run.wave) }
  Q = { kind: 'brief', got: 0, need: 3, n: 0 }; showQ();
}
function choose(st, mode = 'story', n = st) {
  const foes = [...kindsFor(st, mode === 'story' ? n : 0), ...(mode === 'tower' ? floorBoss(n) : mode === 'endless' ? [] : bossAt(n))];
  S = { st, mode, n, team: [], foes }; const a = avail(); S.team = P.team.filter(k => a.includes(k) && P.own.includes(k)).slice(0, TEAM); fillTeam(); const s = S; show('pick'); S = s;
  const news = a.filter(k => DEF[k].at === st && st > 1), fresh = news[0]; if (mode === 'story' && !P.done[P.lv][n]) news.filter(k => P.own.includes(k)).forEach((k, i) => { if (!S.team.includes(k)) S.team[TEAM - 1 - i] = k });
  $('pickname').textContent = mode === 'tower' ? `Floor ${n}: ${twist(n).n}` : mode === 'endless' ? 'Endless night' : `Level ${n}: ${PLACE[n - 1][0]}`; $('purse').textContent = `${P.coins} coins`;
  $('coming').innerHTML = foes.map(k => `<span title="${MUD[k].n}, ${TYPES[typeOf(k)][0]}" style="--c:${TYPES[typeOf(k)][1]}">${svg(k, 46)}</span>`).join('');
  say(fresh ? fresh : null); pickDraw();
}
const canHelp = t => [...(t === 'range' ? ['tortoise', 'wolf'] : []), ...TYPES[t][3], ...(t === 'close' ? ['tortoise'] : [])];
function helpDraw() { // one line for each type of enemy in this level: do we have a hero for it?
  const types = [...new Set((S.foes || []).map(typeOf))]; $('help').innerHTML = types.map(t => { const on = S.team.find(k => canHelp(t).includes(k)), own = canHelp(t).filter(k => P.own.includes(k)), get = canHelp(t).filter(k => avail().includes(k)), k = on || own[0] || get[0]; return k ? `<button ${on ? 'disabled' : `data-help="${k}"`} class="${on ? 'ok' : ''}" aria-label="${TYPES[t][0]} enemies: ${on ? DEF[k].n + ' is ready' : 'try ' + DEF[k].n}">${typeTag(t)}${svg(k, 30)}<b>${on ? 'Ready' : 'Add ' + DEF[k].n}</b></button>` : '' }).join('')
}
function helpAdd(k) { if (!P.own.includes(k)) return toggle(k); if (S.team.length >= TEAM) { const need = [...new Set(S.foes.map(typeOf))], keep = x => x === 'firefly' || need.some(t => canHelp(t).includes(x) && S.team.filter(y => canHelp(t).includes(y)).length === 1), out = S.team.slice().reverse().find(x => !keep(x)) || S.team[TEAM - 1]; S.team.splice(S.team.indexOf(out), 1) } toggle(k) }
const mine = () => avail().filter(k => P.own.includes(k));
function fillTeam() { const a = mine(), help = [...new Set((S.foes || []).map(typeOf))].map(t => canHelp(t).find(k => a.includes(k))).filter(Boolean); for (const k of ['frog', 'firefly', ...help, 'tortoise', 'penguin', 'fox', 'wolf', ...a]) if (S.team.length < TEAM && a.includes(k) && !S.team.includes(k)) S.team.push(k) }
function say(k) { $('about').innerHTML = k ? `<b>${HERO[k].f}</b>, ${HERO[k].r}. ${DEF[k].t}. ${P.lv > 1 ? `${goodAt(k)} Costs ${price(k)} sparks. <i>${comboNote(k)}</i>` : ''}` : `Pick ${TEAM} heroes. Tap one to add it or send it back.` }
function pickDraw() {
  const a = avail();
  $('slots').innerHTML = Array.from({ length: TEAM }, (_, i) => { const k = S.team[i]; return k ? `<button data-pick="${k}" aria-label="Take ${DEF[k].n} out">${liveTag(k)}</button>` : '<i></i>' }).join('');
  $('crew').innerHTML = Object.entries(DEF).filter(([k, d]) => d.at < 99 || P.own.includes(k)).sort(([p], [q]) => (a.includes(q) && !P.own.includes(q)) - (a.includes(p) && !P.own.includes(p)) || (P.own.includes(q) - P.own.includes(p)) || DEF[p].at - DEF[q].at).map(([k, d]) => { const lock = !a.includes(k), on = S.team.includes(k); return `<div class="hc c${d.at === 99 ? 4 : d.cost}"><button data-pick="${k}" ${lock ? 'disabled' : ''} class="${lock || P.own.includes(k) ? '' : 'new'}" aria-pressed="${on}">${lock ? svg(k, 64) : liveBox(k, 64)}<b>${lock ? 'Level ' + firstLevel(d.at) : d.n}</b><small>${lock ? '' : P.own.includes(k) ? d.job : 'Recruit me'}</small>${lock ? '' : `<span class="pw">Power ${powerOf(k)}<br>${DEF[k].every && paceOf(k) !== 'One use' ? paceOf(k) + ' pace' : paceOf(k)}</span>`}<span class="cost">${P.own.includes(k) ? '✦ ' + price(k) : coinPrice(k) + ' coins'}</span></button><button class="sb" data-story="${k}" data-from="pick" aria-label="Story of ${HERO[k].f}">Story</button></div>` }).join('');
  const tc = teamCombos(S.team); $('tcombo').innerHTML = `<button data-do="combos">Combos: ${tc.length || 'none yet'}</button>` + tc.map(([c, n, t]) => `<span><i class="gem" style="background:${c}"></i><b>${n}</b> ${t}</span>`).join('');
  helpDraw(); live(); $('gogo').disabled = !S.team.length; $('gogo').textContent = S.team.length < TEAM ? `Start with ${S.team.length}` : 'Start!';
}
function toggle(k) {
  if (!P.own.includes(k) && P.coins < coinPrice(k)) { say(k); $('about').append(` Recruiting costs ${coinPrice(k)} coins and you have ${P.coins}. Win battles to earn more.`); SFX.bad(); return }
  if (!P.own.includes(k)) { Q = { kind: 'trial', who: k, got: 0, need: DEF[k].cost, n: 0 }; showQ(); return }
  const i = S.team.indexOf(k); if (i >= 0) { S.team.splice(i, 1); say(k); SFX.pop() } else if (S.team.length >= TEAM) { $('about').textContent = 'Your team is full. Tap a hero in the team to send it back first.'; SFX.bad(); return } else { S.team.push(k); say(k); chirp(k) } pickDraw() }

/* ---------- pop-up panel ---------- */
function panel(html) { $('ov').hidden = false; duck(1); $('box').innerHTML = `<div class="xw"><button class="xb" data-do="x" aria-label="Close">${XI}</button></div>` + html; $('box').scrollTop = 0; const f = $('box').querySelector('button:not(.xb)'); if (f) f.focus({ preventScroll: true }) }
const XI = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="4.500" stroke-linecap="round"/></svg>';
function closeX() { // the X does the gentle thing for each pop-up
  const b = $('box'), g = s => b.querySelector(s);
  if (Q) { if (Q.kind === 'boon') return; Q = null; closePanel(); return } if (g('[data-boon]')) return g('[data-boon]').click(); // a boon is never lost: the first one is taken
  const c = g('[data-do=storyx]') || g('[data-do=gdone]') || g('[data-do=close]'); if (c) return c.click(); if (G && G.over) { closePanel(); map(); return } draft = null; closePanel()
}
function closePanel() {
  const a = $('box').querySelector('.adm'); if (a) { a.classList.remove('adm'); gateOpen = 0; if (!G && (screen_ === 'home' || screen_ === 'map')) setTimeout(() => { if (!G && $('ov').hidden) screen_ === 'home' ? home() : screen_ === 'map' && map() }) } // leaving the grown-ups page locks it
  $('ov').hidden = true; duck(0); hush() }

/* ---------- questions ---------- */
let Q = null, order = [];
/* RANDOM TAPPING. Guessing never pays, and thinking is never punished:
   1. answers open after a short reading time   2. a wrong answer shows why, and that question must then be answered again
   3. very quick wrong answers in a row make the wait longer, and the question is read aloud   4. a child who is slow but stuck gets an easier question next
   5. only a right answer on the first try earns a bonus   6. grown-ups see the number of quick guesses in the report */
const GUESS = { row: 0, slow: 0, from: 0, ms: 0, id: 0 };
function readFirst(root, text) { // the answers wait until there was time to read
  const ms = Math.min(9000, (P.lv ? Math.min(3200, 900 + text.length * 18) : 1300) + Math.max(0, GUESS.row - 1) * 2200), id = ++GUESS.id; GUESS.from = performance.now(); GUESS.ms = ms; root.classList.add('wait'); root.style.setProperty('--w', ms + 'ms');
  setTimeout(() => { if (GUESS.id === id) root.classList.remove('wait') }, ms);
}
const tooSoon = () => performance.now() - GUESS.from < GUESS.ms;
function judge(ok, first) { // was that a guess?
  const quick = performance.now() - GUESS.from < GUESS.ms + 900; if (ok) { GUESS.row = Math.max(0, GUESS.row - 1); if (first) GUESS.slow = 0 } else if (quick) { GUESS.row++; P.guess = P.guess || [0, 0, 0, 0]; P.guess[P.lv]++ } else { GUESS.row = 0; GUESS.slow++ }
}
const calmDown = () => GUESS.row >= 2 ? '<p class="slowly"><b>Slow down.</b> Listen or read first. The answers will open soon.</p>' : '';
function holdGo(b) { const ms = P.lv ? 2600 : 1600; b.disabled = true; b.classList.add('fill'); b.style.setProperty('--w', ms + 'ms'); setTimeout(() => { b.disabled = false; b.classList.remove('fill'); if (b.isConnected) b.focus({ preventScroll: true }) }, ms) }
function nextQ(fit, lv = P.lv) {
  const on = Object.keys(SUBJ).filter(k => P.subs[k]);
  const i = P.miss.findIndex(m => m.lv === P.lv && P.subs[m.sub] && (!fit || fit(m)) && m.wait-- <= 0);
  if (i >= 0) { const q = P.miss.splice(i, 1)[0]; q.again = 1; return q }
  order = order.filter(k => on.includes(k)); if (!order.length) order = shuf(on);
  const sub = order.pop(); let q = draw(sub, lv); for (let n = 0; fit && !fit(q) && n < 25; n++) q = draw(sub, lv); asked(q); return q;
}
const isPic = t => t.startsWith('<svg') || !/[a-z0-9]/i.test(t) && /\p{Extended_Pictographic}/u.test(t);
const sayQ = () => { READ.stop(); READ.what = ''; readOut('q') };
function showQ() {
  const back = Q.redo, q = Q.q = back || nextQ(null, GUESS.slow >= 2 && P.lv ? P.lv - 1 : P.lv); if (!back && GUESS.slow >= 2) GUESS.slow = 0; Q.redo = null; Q.isRedo = !!back; Q.tries = 0; Q.opts = shuf([q.a, ...q.w]);
  const brief = Q.kind === 'brief', boon = Q.kind === 'boon', pic = q.v ? (/</.test(q.v) ? q.v : `<span class="${/[a-z]/i.test(q.v) ? 'big' : 'em'}">${q.v}</span>`) : '';
  panel(`<header class="qh s-${q.sub}">${svg(brief ? 'deer' : boon ? 'gift' : Q.who, 54)}<div><b>${brief ? `Briefing: question ${Q.n + 1} of ${Q.need}` : boon ? 'Bonus question: win a boon' : `Recruit ${DEF[Q.who].n}`}</b><span>${SUBJ[q.sub]}, ${q.k.toLowerCase()}${back ? ' (now you answer it)' : q.again ? ' (try again)' : ''}${P.streak > 1 ? `, ${P.streak} in a row!` : ''}</span></div><div class="dots" aria-label="${Q.got} of ${Q.need} done">${Array.from({ length: Q.need }, (_, i) => `<i class="${i < Q.got ? 'on' : ''}"></i>`).join('')}</div></header>
  <div class="qb"><div class="qa"><h2 id="qt" data-read="q"></h2>${pic ? `<div class="pic">${pic}</div>` : ''}</div><div class="qo"><div class="opts ${Q.opts.some(o => o.length > 16 && !isPic(o)) ? 'long' : ''}" style="--n:${P.lv ? 2 : Q.opts.length}">${Q.opts.map((o, i) => `<div class="opt"><button data-o="${i}" class="${isPic(o) ? 'pico' : ''}"></button>${READ.ok && !isPic(o) ? `<button class="ear" data-read="o${i}" aria-label="Hear answer ${i + 1}">${EAR}</button>` : ''}</div>`).join('')}</div><div id="fb" aria-live="polite">${calmDown()}</div></div></div>
  <footer class="qf">${listen('q', 'Read to me')}${boon ? '' : `<button data-do="cancel">${brief ? 'Back to the map' : 'Not now'}</button>`}</footer>`);
  if (boon) $('box').querySelector('.xw').remove(); // a bonus question must be answered
  $('qt').textContent = q.q;
  $('box').querySelectorAll('[data-o]').forEach((b, i) => { const o = Q.opts[i]; if (o.startsWith('<svg')) b.innerHTML = o; else b.textContent = o });
  readFirst($('box').querySelector('.opts'), q.q + Q.opts.filter(o => !isPic(o)).join(' ')); if (autoRead() || GUESS.row >= 2 && READ.ok) sayQ();
}
function grade(q, ok) { // first try only: report, streak, and bring missed questions back later
  const key = P.lv + q.sub + q.k, r = P.log[key] = P.log[key] || [0, 0]; r[1]++; if (ok) r[0]++; if (G) { G.asked++; if (ok) G.right++ }
  P.streak = ok ? P.streak + 1 : 0; if (!ok) { P.miss.push({ ...q, wait: 4 }); P.miss = P.miss.slice(-20) } save();
}
function answer(i, b) {
  const q = Q.q, ok = Q.opts[i] === q.a; if (Q.over || b.disabled) return; if (tooSoon()) { b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); return } READ.stop(); judge(ok, !Q.tries && !Q.isRedo);
  if (!Q.tries && !Q.isRedo) grade(q, ok);
  Q.tries++;
  const bs = [...$('box').querySelectorAll('[data-o]')];
  if (ok) {
    b.classList.add('yes'); confetti(b); bs.forEach(x => x.disabled = true); if (Q.tries === 1 && !Q.isRedo) Q.clean = (Q.clean || 0) + 1; Q.got++; Q.over = 1; SFX.good();
    $('box').querySelectorAll('.dots i').forEach((d, n) => d.classList.toggle('on', n < Q.got));
    fb(`<b>${pick(['Correct!', 'Yes, that is right!', 'Great thinking!', 'Sharp!'])}</b> `, q.x, Q.kind === 'boon' ? Q.clean ? 'Choose your boon' : 'Back to battle' : Q.kind === 'brief' ? Q.got < Q.need ? 'Next question' : 'To battle!' : Q.got >= Q.need ? `Welcome ${DEF[Q.who].n}` : 'Next question');
  } else {
    b.classList.add('no'); b.disabled = true; SFX.bad();
    if (P.lv === 0 && bs.filter(x => !x.disabled).length > 1) { $('fb').innerHTML = '<p class="fb"><b>Good try.</b> Pick another one.</p>' + calmDown(); talk('Good try. Pick another one.'); readFirst($('box').querySelector('.opts'), '') }
    else { bs.forEach((x, n) => { x.disabled = true; if (Q.opts[n] === q.a) x.classList.add('yes') }); Q.over = 1; Q.redo = q; fb('<b>Not quite. Look at the answer.</b> ', q.x, 'Now you answer it'); holdGo($('fb').querySelector('.go')) }
  }
  save();
}
function fb(h, x, btn) { $('box').querySelector('.qb').classList.add('over'); $('box').querySelector('.qf').hidden = true; $('fb').innerHTML = `<p class="fb">${h}<span></span></p>${listen('fb', 'Read this')}<button class="go" data-do="next">${btn}</button>`; $('fb').querySelector('span').textContent = x; const g = $('fb').querySelector('.go'); g.focus({ preventScroll: true }); g.scrollIntoView({ block: 'nearest' }); if (autoRead()) { READ.what = ''; readOut('fb') } }
function afterQ() {
  Q.over = 0; if (Q.redo) return showQ(); Q.n++; // a missed question comes straight back, so nobody gets past it by tapping
  if (Q.kind === 'brief') return Q.got < Q.need ? showQ() : leaveBrief();
  if (Q.kind === 'boon') { const won = Q.clean; Q = null; if (won) return boons(); closePanel(); G.en$ = Math.min(60, G.en$ + 5); return tip('You got it in the end: 5 sparks') }
  if (Q.got < Q.need) return showQ();
  const k = Q.who; Q = null; closePanel(); P.own.push(k); P.coins = Math.max(0, P.coins - coinPrice(k)); $('purse').textContent = `${P.coins} coins`; if (S.team.length >= TEAM) S.team.pop(); S.team.push(k); save(); chirp(k); pickDraw(); say(k); story(k);
}
function leaveBrief() { if (!Q || Q.got < Q.need) return; const got = Q.clean || 0; Q = null; closePanel(); begin(S.st, S.mode, S.n); G.en$ += got * 3; G.goldNext = got === 3; if (got) tip(got === 3 ? 'Perfect briefing! Extra sparks, and your first hero turns golden' : `Good briefing: ${got * 3} extra sparks`); cool() }

/* ---------- boons in the endless night ---------- */
const BOON = {
  dmg: ['fox', 'Sharper blades', 'All heroes hit 15% harder', () => { G.dmg += .15 }], inc: ['firefly', 'Brighter lamps', 'Sparks refill 15% faster', () => { G.inc += .15 }],
  heal: ['panda', 'Time to rest', 'Heal every hero and gain 12 sparks', () => { G.def.forEach(d => { d.hp = d.max }); G.en$ = Math.min(60, G.en$ + 12) }], cart: ['cart', 'New lamp carts', 'Bring back every used cart', () => { for (let r = 0; r < G.rows; r++) if (!G.carts.some(c => c.r === r)) G.carts.push({ r, x: -.42, on: 0 }) }],
  moon: ['star', 'Full moon', 'Charge the Moonbeam at once', () => { G.meter = NEED }], hide: ['tortoise', 'Strong hearts', 'Heroes on the field gain 30% life', () => { G.def.forEach(d => { d.max *= 1.3; d.hp *= 1.3 }) }]
};
function boons() { panel(`<div class="end boons"><h2>Choose a boon</h2>${shuf(Object.keys(BOON)).slice(0, 3).map(k => `<button class="alt" data-boon="${k}">${svg(BOON[k][0], 58)}<span><b>${BOON[k][1]}</b>${BOON[k][2]}</span></button>`).join('')}</div>`) }
function nextWave() { // the field stays as it is; stronger Muddles come
  const done = G.wave++; P.best[P.lv] = Math.max(P.best[P.lv], done); G.gain += 6 + done; P.coins += 6 + done; G.en$ = Math.min(60, G.en$ + 5); wave(); word(G.cols / 2, 0, `Wave ${G.wave}`, '#ffe25a'); SFX.win(); tip(`Wave ${done} cleared. Wave ${G.wave} is coming`);
  if (done % 3 === 0) { Q = { kind: 'boon', got: 0, need: 1, n: 0 }; showQ() }
}
function wave() {
  const w = G.wave, u = Math.floor((w - 1) / 5) % 7; G.st = Math.min(20, 1 + Math.floor((w - 1) * .8)); G.hpx = 1 + (w - 1) * .07; if (u !== G.w) { G.w = u; ambient() }
  G.q = plan(P.lv, G.st, w % 5 ? [] : [['boss', 'governor', 'clutter', 'galleon', 'dread'][(w / 5 - 1) % 5]], .42 + Math.min(.5, w * .015), .04 + w * .012).map(q => ({ ...q, t: q.t + G.t - (w > 1 ? 6 : 0) })); G.total = G.q.length; G.rushed = 0; $('stname').textContent = `Wave ${w}`; if (screen_ === 'play') play('w' + u);
  P.run = { five: 1, lv: P.lv, hard: P.hard, wave: w, team: G.team, en$: Math.round(G.en$), dmg: G.dmg, inc: G.inc, meter: G.meter, carts: G.carts.filter(c => !c.on).map(c => c.r), def: G.def.map(d => ({ k: d.k, r: d.r, c: d.c, hp: d.hp, max: d.max, gold: !!d.gold })) }; save();
}

/* ---------- quick questions in battle: weak points, boss duels, storms and chests ---------- */
const STORM = {
  bolt: { n: 'Lightning storm', c: '#ffe25a', t: 'hurts every Muddle in sight' }, ice: { n: 'Deep freeze', c: '#8fe6ff', t: 'freezes every Muddle' },
  fire: { n: 'Meteor', c: '#ff8a3a', t: 'crashes into the biggest group' }, wind: { n: 'Gale', c: '#c9f0d8', t: 'blows every Muddle back' }, dawn: { n: 'Dawnlight', c: '#ffc6e0', t: 'heals your whole crew' }
};
const quickFit = q => q.q.length < 78 && (!(q.v || '').includes('<') || /^<svg class="ico"/.test(q.v) && !/<(s|b|span|div)\b/.test(q.v) && q.v.split('<svg').length < 5) && q.w.every(o => o.length < 27);
function quick(kind, x) { // x: the Muddle, or the kind of storm
  if (!G || G.quick || G.over || G.hand) return; const q = nextQ(quickFit), short = [q.a, ...q.w].every(o => o.length < 10);
  let mode = kind === 'storm' && short ? 'runes' : kind === 'weak' && Math.random() < .45 && P.lv ? 'tf' : 'mc', opts = shuf([q.a, ...q.w]), claim = null;
  if (mode === 'tf') { claim = Math.random() < .5 ? q.a : pick(q.w); opts = ['True', 'False'] } else if (kind === 'weak' && P.lv) opts = shuf([q.a, ...q.w.slice(0, 2)]);
  G.quick = { kind, x, q, mode, claim, opts, right: mode === 'tf' ? (claim === q.a ? 'True' : 'False') : q.a };
  const title = kind === 'weak' ? `Weak point: ${MUD[x.k].n}` : kind === 'boss' ? `Duel with ${MUD[x.k].n}` : kind === 'gift' ? 'Locked chest' : STORM[x].n, el = $('quick');
  const row = kind === 'weak' || kind === 'boss' ? x.r : 0; el.className = `${mode} k-${kind} ${row >= G.rows / 2 ? 'up' : ''}`;
  el.innerHTML = `<div class="qt"><b>${title}</b><span>${SUBJ[q.sub]}${P.streak > 1 ? `, ${P.streak} in a row` : ''}</span>${listen('quick')}</div><p id="qq" data-read="quick"></p><div class="qo2">${opts.map((o, i) => `<button data-q="${i}" class="${isPic(o) ? 'pico' : ''}" style="--i:${i}"></button>`).join('')}</div><div id="qf" aria-live="polite"></div>`;
  $('qq').textContent = (q.v && !/</.test(q.v) ? q.v + '  ' : '') + q.q; if (q.v && /</.test(q.v)) $('qq').insertAdjacentHTML('afterbegin', q.v + ' '); if (claim) { const c = document.createElement('strong'); c.textContent = claim; $('qq').append(' ', c) }
  el.querySelectorAll('[data-q]').forEach((b, i) => { if (opts[i].startsWith('<svg')) b.innerHTML = opts[i]; else b.textContent = opts[i] });
  $('qf').innerHTML = calmDown(); G.lastQ = G.t; readFirst(el.querySelector('.qo2'), q.q + (claim || opts.filter(o => !isPic(o)).join(' ')));
  el.hidden = false; hideTip(); duck(1); beep(kind === 'boss' ? [147, 139, 147, 220] : [440, 587, 880], .125, .06, .06);
  if (autoRead() || GUESS.row >= 2 && READ.ok) { READ.what = ''; readOut('quick') }
}
function endQuick() { if (G) G.quick = null; $('quick').hidden = true; duck(!$('ov').hidden); hush() }
function quickAnswer(i, b) {
  const z = G && G.quick; if (!z || z.done) return; if (tooSoon()) { b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); return } READ.stop(); const ok = z.opts[i] === z.right; z.done = 1; judge(ok, 1); grade(z.q, ok);
  $('quick').querySelectorAll('[data-q]').forEach((x, n) => { x.disabled = true; if (z.opts[n] === z.right) x.classList.add('yes'); else if (n === i) x.classList.add('no') });
  if (ok) { SFX.good(); confetti(b); const g = G; setTimeout(() => { if (G !== g || g.quick !== z) return; endQuick(); reward(z) }, 480) }
  else { SFX.bad(); if (z.kind === 'boss') penalty(z.x); READ.stop(); $('qf').innerHTML = `<p></p>${listen('qf', 'Read this')}<button class="go" data-do="qx">Got it</button>`; $('qf').firstChild.textContent = (z.mode === 'tf' ? `The answer is ${z.q.a}. ` : '') + z.q.x; holdGo($('qf').lastChild) }
}
function reward(z) {
  const power = P.streak >= 3 ? 1.5 : 1, seen = () => G.en.filter(e => !e.gone && e.x < G.cols + .4), hit = (e, d) => { e.fade = 0; if (e.under) { e.under = false; e.stun = 1 } hurt(e, d * power) }, bolt = e => G.fx.push({ bolt: 1, x: e.x, y: e.r, l: .45, s: Math.random() * 9 });
  if (power > 1) word(G.cols / 2, 0, 'Combo x1.5', '#ffe25a'); G.en$ = Math.min(60, G.en$ + 2);
  if (z.kind === 'gift') { G.hand = pick(Object.keys(DEF).filter(k => P.own.includes(k) || DEF[k].at <= Math.min(reach(), G.st))); G.gold = G.gift = true; G.cur = [Math.floor(G.rows / 2), 1]; tray(); tip(`Inside: a golden ${DEF[G.hand].n}. Tap a square`); return }
  if (z.kind === 'weak' || z.kind === 'boss') {
    const e = z.x.gone ? seen()[0] : z.x; if (!e) return; const big = MUD[e.k].big; bolt(e); G.flash = .2; G.shake = .3; hit(e, big ? e.max * .1 : e.max * .4); if (big && !e.gone) { e.stun = 2.5; e.guard2 = 0 }
    word(e.x, e.r, big ? 'Guard broken!' : 'Critical hit!', '#ffe25a'); crunch(.35, 14, .12); return
  }
  const k = z.x, all = seen(); tip(`${STORM[k].n} ${STORM[k].t}!`); G.shake = .5;
  if (k === 'bolt') { G.flash = .5; all.forEach(e => { bolt(e); hit(e, MUD[e.k].big ? e.max * .06 : 3 + e.max * .15) }); crunch(.7, 22, .14) }
  if (k === 'ice') { G.frost = 1; all.forEach(e => { e.stun = MUD[e.k].big ? 2 : 4; e.ice = e.stun; e.slow = 8; hit(e, 3) }); beep([1568, 1319, 1175, 988, 784], .125, .07, .06) }
  if (k === 'fire') { const n = a => all.filter(e => Math.abs(e.r - a.r) < 2 && Math.abs(e.x - a.x) < 1.8), t = all.slice().sort((a, b) => n(b).length - n(a).length)[0]; if (t) { G.fx.push({ meteor: 1, x: t.x, y: t.r, l: .7 }); n(t).forEach(e => hit(e, MUD[e.k].big ? e.max * .09 : 5 + e.max * .25)); for (let i = 0; i < 6; i++) puff(t.x + Math.random() - .5, t.r, pick(['#ff5a2a', '#ffe27a']), 6) } crunch(.8, 30, .16) }
  if (k === 'wind') { all.forEach(e => { e.x = Math.min(G.cols + .4, e.x + (MUD[e.k].big ? .7 : 2)); hit(e, 3); G.fx.push({ gust: 1, x: e.x, y: e.r, l: .6 }) }); crunch(.8, 3, .06) }
  if (k === 'dawn') { G.def.forEach(d => { d.hp = d.max; d.stun = 0; d.web = 0; puff(d.c + .5, d.r, '#ffc6e0', 5) }); beep([523, 659, 784, 1047, 1319], .25, .07, .08) }
}
function penalty(e) { if (e.gone) return; word(e.x, e.r, 'Ha! Wrong!', '#ff6a5a'); eerie('laugh'); G.shake = .3; G.def.forEach(d => { if (d.r === e.r) d.stun = 1.8 }) }
function confetti(el) {
  if (calm.matches) return; const r = el.getBoundingClientRect();
  for (let i = 0; i < 22; i++) { const s = document.createElement('i'), a = Math.random() * 6.28, d = 60 + Math.random() * 110; s.className = 'conf'; s.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;background:${pick(['#ff7a2f', '#ffd23f', '#4fc47c', '#3a9ec2', '#ef77a6'])}`; document.body.append(s); s.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 60}px) rotate(${a * 200}deg)`, opacity: 0 }], { duration: 800, easing: 'cubic-bezier(.1,.7,.4,1)' }).onfinish = () => s.remove() }
}

/* ---------- battle ---------- */
const cv = $('cv'), cx = cv.getContext('2d'); let B = { w: 1, h: 1 }, raf = 0, last = 0;
function plan(lv, st, bosses = [], mult = 1, elite = st < 6 ? 0 : .05 + (st - 6) * .015, lanes = LANES) { // which Muddles come, and when
  const L = LV[lv], e = 1 + Math.min(st - 1, 6) * .5 + Math.max(0, st - 7) * .12, n = Math.max(3, Math.round((L.base + L.more * e) * mult)), out = []; let t = lv ? 13 : 16, row = -1;
  const kinds = kindsFor(st, stageN).map((k, i, a) => [k, k === 'mudlet' ? 4 : ['snail', 'tank', 'baron', 'miner'].includes(k) ? .8 : i === a.length - 1 ? 2.4 : 1.6]);
  for (let i = 0; i < n; i++) {
    let z = Math.random() * kinds.reduce((a, k) => a + k[1], 0), k = kinds.find(k => (z -= k[1]) < 0) || kinds[0];
    if (i < 2) k = kinds[0];
    let r; do r = R(lanes); while (r === row); row = r;
    out.push({ t, k: k[0], r, el: lv > 0 && Math.random() < elite });
    const rush = i >= n * .7 || i >= n * .32 && i < n * .45; if (i === Math.floor(n * .45)) t += lv ? 7 : 10; // two big pushes, with a short rest after the first
    t += L.gap * (rush ? .45 : 1) * (1 - e * .03) * (.8 + Math.random() * .4);
  }
  bosses.forEach((k, i) => out.push({ t: t + 2 + i * 9, k, r: R(lanes) }));
  return out;
}
function begin(st, mode = 'story', n = st) {
  const L = LV[P.lv]; order = []; stageN = mode === 'story' ? n : 0;
  const team = S && S.team.length ? S.team.slice() : P.team.length ? P.team.slice() : ['frog', 'tortoise', 'firefly', 'crab', 'penguin', 'fox'];
  const tw = mode === 'tower' ? twist(n) : {};
  G = { st, mode, n, tw, w: mode === 'tower' ? Math.floor((n - 1) / 8) % 7 : mode === 'endless' ? 0 : worldOf(n), hpx: (mode === 'tower' ? 1 + n * .025 : 1 + climb(n) % 1 * .08) * (tw.hp || 1), spx: tw.sp || 1, inc: (tw.inc || 1) * (lanesOf(mode, n) > 3 ? 1.14 : 1), dmg: 1, wave: n, gain: 0, team, rolls: [], mud: [], bombs: [], omen: 9, flash: 0, frost: 0, en$: 10, weakAt: 11, stormAt: 24 + R(8), quick: null, amb: [], fast: 1, shake: 0, gifts: 0, giftAt: 25 + R(20), clock: 0, lastIn: 0, rows: lanesOf(mode, n), off: (LANES - lanesOf(mode, n)) / 2, cols: COLS, t: 0, def: [], en: [], shots: [], stars: [], fx: [], carts: Array.from({ length: tw.nocart ? 0 : lanesOf(mode, n) }, (_, r) => ({ r, x: -.42, on: 0 })), q: mode === 'endless' ? [] : plan(P.lv, st, mode === 'tower' ? floorBoss(n) : bossAt(n), mode === 'tower' ? .8 : HARD[P.hard].many, mode === 'tower' ? .06 + n * .006 + (tw.elite || 0) : (st < 6 ? 0 : .05 + (st - 6) * .015) + HARD[P.hard].el, lanesOf(mode, n)), cd: {}, petT: 14, uses: 0, meter: 0, hand: null, over: 0, next: 5, asked: 0, right: 0, used: 0, rain: 0, rushed: 0 };
  if (mode === 'endless') {
    const u = S && S.run; if (u) { S.run = null; Object.assign(G, { en$: num(u.en$, 0, 60), dmg: num(u.dmg, 1, 20, 1), inc: num(u.inc, 1, 20, 1), meter: num(u.meter, 0, NEED), wave: num(u.wave, 1, 9999, 1), team: u.team.filter(k => DEF[k]), carts: G.carts.filter(c => u.carts.includes(c.r) || !u.five && c.r === 4) }); G.def = u.def.filter(d => DEF[d.k] && d.r < G.rows && d.c < G.cols).map(d => ({ ...d, cd: 1, pop: 1, bl: Math.random() * 4 })) }
    G.w = Math.floor((G.wave - 1) / 5) % 7; wave();
  }
  G.total = G.q.length; show_play();
}
function show_play() { const g = G; show('play'); G = g; $('stname').textContent = label(G.mode, G.mode === 'endless' ? G.wave : G.n); tray(); hud(); size(); bagDraw(); $('quick').hidden = true; tip(G.st === 1 ? 'Tap a hero, then a square. Sparks pay for it' : G.mode === 'tower' ? `${G.tw.n}: ${G.tw.t}` : G.mode === 'endless' ? 'Hold as long as you can' : `${ISLE[G.w].n}: ${PLACE[G.n - 1][0]}`); $('fast').setAttribute('aria-pressed', false); $('play').dataset.w = G.w; ambient(); play('w' + G.w); cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(loop) }
function tray() {
  $('tray').innerHTML = G.team.map(k => { const d = DEF[k]; return `<button data-k="${k}" class="${G.hand === k ? 'held' : ''}" aria-label="${d.n}: ${d.t}. ${price(k)} sparks">${svg(k, 52)}<b>${d.n}</b><span class="cost">✦ ${price(k)}</span><u></u></button>` }).join('');
  cool();
}
function cool() { for (const b of $('tray').children) { const k = b.dataset.k, c = G.cd[k] || 0; b.querySelector('u').style.height = c > 0 ? c / DEF[k].cd * 100 + '%' : 0; b.classList.toggle('rest', c > 0); b.classList.toggle('poor', G.en$ < bill(k)); b.querySelector('.cost').textContent = '✦ ' + bill(k) } $('sparks').textContent = '✦ ' + Math.floor(G.en$) }
function hud() { $('prog').style.width = (1 - (G.q.length + G.en.length) / Math.max(1, G.total + G.en.length)) * 100 + '%'; $('mt').style.width = Math.min(1, G.meter / NEED) * 100 + '%'; const r = $('rain'); r.disabled = G.meter < NEED; r.classList.toggle('ready', G.meter >= NEED); $('mtx').textContent = G.meter >= NEED ? 'Moonbeam!' : `${G.meter} of ${NEED}` }
function tip(t) { $('tip').textContent = t; $('tip').hidden = false; if (G) G.tipT = 6 } function hideTip() { $('tip').hidden = true }
const at = (r, c) => G.def.find(d => d.r === r && d.c === c);
function place(r, c) {
  if (!G || !G.hand || r < 0 || c < 0 || r >= G.rows || c >= G.cols) return;
  const o = at(r, c); if (o) G.def.splice(G.def.indexOf(o), 1);
  const k = G.hand, hp = DEF[k].hp * (G.gold ? 1.5 : 1); if (!G.gift) G.en$ -= bill(k); G.goldNext = 0; G.def.push({ k, r, c, hp, max: hp, gold: G.gold, cd: k === 'firefly' ? 5 : k === 'puffer' ? 1 : .4, pop: 1, bl: Math.random() * 4 }); if (!G.gift) G.cd[k] = DEF[k].cd; G.hand = G.gold = G.gift = null; SFX.place(); chirp(k); puff(c + .5, r, '#fff', 12); hideTip(); tray();
  if (G.st === 1 && G.def.length === 1) tip('Great! Put a hero in every row');
}
const puff = (x, r, col, n) => { for (let i = 0; i < n; i++) G.fx.push({ x, y: r + .5, vx: (Math.random() - .5) * 1.6, vy: -Math.random() * 1.6, l: .6, c: col, s: 3 + Math.random() * 4 }) };
const word = (x, r, t, c = '#fff') => { if (G.fx.length < 90) G.fx.push({ word: t, x, y: r, l: .9, c }) };
function hurt(e, d, shot) {
  if (shot === 1 && e.k === 'brolly') { e.guard = (e.guard ?? 9) - d; e.hit = .08; sfx('block'); if (e.guard <= 0) { e.k = 'mudlet'; word(e.x, e.r, 'Shield down!'); puff(e.x, e.r, '#ffd23f', 10) } return }
  if (G.by && TYPES[typeOf(e.k)][3].includes(G.by)) { d *= 1.4; if (!(e.liked > G.t)) { e.liked = G.t + 4; word(e.x, e.r, 'Good match!', '#b6ff8a') } }
  if (e.mark > 0) d *= 2; if (shot !== 'cart') d = Math.min(d * G.dmg, e.max * (MUD[e.k].big ? .12 : .45)); // one blow never beats a healthy Muddle
  e.hp -= d; e.hit = .12; if (d > .4) sfxHit(e); if (e.k === 'mimic' && !e.rage && e.hp < e.max * .6 && e.hp > 0) { e.rage = 1; word(e.x, e.r, 'Raaargh!', '#ff6a5a'); eerie('laugh') } if (e.k === 'cyclist' && !e.flat && e.hp < e.max * .55 && e.hp > 0) { e.flat = 1; e.stun = Math.max(e.stun || 0, 1.2); word(e.x, e.r, 'Psssst! Flat tyre', '#fff'); puff(e.x, e.r, '#c9d2de', 8) } if (e.hp <= 0 && !e.gone) clean(e) }
function clean(e) { // a clean Muddle floats home in a bubble
  e.gone = 1; if (G.meter < NEED && ++G.meter === NEED) tip('Moonbeam ready! Save it for a big group'); if (MUD[e.k].big) sfx('boss'); else sfx(MUD[e.k].who && !MUD[e.k].eco ? 'retreat' : 'poof'); G.fx.push({ up: e.k, x: e.x, y: e.r, l: 1.8 }); puff(e.x, e.r, '#b6ff8a', 12); word(e.x, e.r, pick(MUD[e.k].eco ? ['Clean again!', 'Saved!', 'Lestari!', 'All clear!'] : MUD[e.k].who ? ['Go home!', 'Retreat!', 'Bye-bye!', 'Merdeka!'] : ['Banished!', 'Gone!', 'Vanquished!', 'Begone!'])); if (MUD[e.k].big) { G.shake = .6; for (let i = 0; i < 5; i++) puff(e.x + Math.random() - .5, e.r, pick(['#ffd23f', '#ef77a6', '#8fdcf0']), 8) }
  if (e.k === 'twoble') for (const o of [-.15, .3]) G.en.push(foe('mudlet', e.r, e.x + o, .6));
  if (MUD[e.k].big) for (let i = 0; i < 4; i++) star(e.x - 1 + Math.random() * 2, e.r);
}
const THROW = { redcoat: ['scone', 4.6, 4.5, 'Have a scone!'], palm: ['nut', 6.5, 5, 'Catch!'], hoax: ['news', 4.6, 5, 'Breaking news!'], hexer: ['spell', 4.8, 4.5, 'Zap!'] }; // what, seconds between throws, how far
const SHOT = { cork: [1.4, '#e0b078'], venom: [2.5, '#b6ff6a'], scone: [1.2, '#f0d090'], news: [.9, '#ffffff', 1], spell: [1.1, '#e06aff', 1] }; // damage, colour, slows the hero
const ok = e => !e.gone && !e.under && !(e.fade > 0); // can heroes reach it?
const foe = (k, r, x, hp = 1) => { const m = MUD[k].hp * hp * [.9, 1.3, 1.5, 1.62][P.lv] * (P.lv ? 1 + G.st * .026 : 1 + G.st * .02) * G.hpx * HARD[P.hard].hp; return { cd: 4, aim: 0, under: k === 'burrower', fd: 2.5, k, r, x, hp: m, max: m, slow: 0, hit: 0, w: Math.random() * 6 } };
function star(x, r) { G.stars.push({ x: Math.max(.3, Math.min(G.cols - .4, x)), y: r - .9, to: r + .45, l: 11 }) }
function take(s) { G.stars.splice(G.stars.indexOf(s), 1); G.en$ = Math.min(60, G.en$ + 3); SFX.star(); word(s.x, s.y - .3, '+3', '#b6ff8a'); puff(s.x, s.y - .5, '#ffd23f', 6); cool() }
function rainbow() { if (!G || G.meter < NEED || G.over || !$('ov').hidden || G.hand || G.quick) return; G.meter = 0; G.rain = 1.4; G.shake = .3; SFX.rain(); G.en.slice().forEach(e => { if (e.x < G.cols + .5) { hurt(e, 9); e.x = Math.min(G.cols + .3, e.x + .8) } }); hud() }

function step(dt) {
  G.t += dt; G.en$ = Math.min(60, G.en$ + dt * (P.lv > 1 ? .78 : .7) * G.inc * HARD[P.hard].inc);
  if (P.pet && (G.petT -= dt) <= 0) { G.petT = 20; G.en$ = Math.min(60, G.en$ + 3); word(.2, Math.floor(G.rows / 2), '+3', '#b6ff8a'); G.petHop = 1 } G.petHop = Math.max(0, (G.petHop || 0) - dt);
  if (!G.quick) { // question events. They can be tapped early; when their time is almost up they open by themselves, so none is missed
    const free = !G.hand && G.t - (G.lastQ ?? -99) > 9, late = G.en.find(e => e.weak > 0 && e.weak < .5 && !e.gone), orb = G.stars.find(s => (s.storm || s.gift) && s.l < .5);
    if (free && late) { late.weak = 0; quick('weak', late); return } if (free && orb) { G.stars.splice(G.stars.indexOf(orb), 1); quick(orb.gift ? 'gift' : 'storm', orb.storm); return }
    if (late) late.weak = .5; if (orb) orb.l = .5;
    const b = G.en.find(e => MUD[e.k].big && !e.gone && e.x < G.cols - .1 && e.hp / e.max < [.8, .55, .3][e.duels || 0]); if (b) { b.duels = (b.duels || 0) + 1; quick('boss', b); return }
    if (G.t > G.weakAt) { const z = G.en.filter(e => ok(e) && !MUD[e.k].big && !(e.weak > 0) && e.x < G.cols - .3 && e.x > .8).sort((a, b) => b.hp - a.hp).slice(0, 3); if (z.length) { pick(z).weak = 11; G.weakAt = G.t + 26 + R(10); beep([784, 988], .125, .04, .07); if (!G.told) { G.told = 1; tip('A weak point! Tap the glowing ? for a critical hit') } } }
    if (G.t > G.stormAt && G.en.length) { G.stormAt = G.t + (46 + R(14)) * (G.tw.storm || 1); G.stars.push({ storm: pick(['bolt', 'ice', 'fire', 'wind', ...(G.def.some(d => d.hp < d.max * .6) ? ['dawn', 'dawn'] : [])]), x: G.cols - .2, y: 0, to: R(G.rows) + .45, l: 15 }); if (!G.told2) { G.told2 = 1; tip('A storm orb! Tap it to answer and unleash it') } }
  }
  for (const k in G.cd) if (G.cd[k] > 0) G.cd[k] -= dt;
  if ((G.omen -= dt) <= 0) { G.omen = 13 + Math.random() * 12; const k = pick(['howl', 'wind', 'bell', 'steps', 'hoot', 'moan', 'creak', ...(G.w ? ['thunder', 'laugh'] : [])]); eerie(k); if (k === 'thunder') G.flash = .5 }
  while (G.q.length && G.q[0].t <= G.t) { const s = G.q.shift(), e = foe(s.k, s.r, G.cols + .4); G.lastIn = G.t; if (s.el) { e.el = 1; e.hp = e.max *= 1.8 } G.en.push(e); if (MUD[s.k].big) { tip(`${s.k === 'boss' ? 'The ' : ''}${MUD[s.k].n} is here!`); G.shake = .5; beep([110, 98, 82, 78], .5, .1, .2); eerie('thunder'); G.flash = .5; play('boss') } else if (!G.rushed && G.q.length < G.total * .35) { G.rushed = 1; tip('They are coming. All of them') } }
  if (G.t > G.giftAt) { G.giftAt = G.t + 60 + R(25); G.stars.push({ gift: 1, x: .6 + Math.random() * (G.cols - 1.2), y: -1, to: R(G.rows) + .45, l: 14 }) }
  if (!G.en.length && G.q.length && G.q[0].t - G.t > 4) { const s = G.q[0].t - G.t - 4; G.q.forEach(q => q.t -= s * dt) }
  if ((G.next -= dt) <= 0) { G.next = P.lv ? 9 : 7; star(Math.random() * G.cols, R(G.rows)) }
  for (const s of G.stars.slice()) { s.y = Math.min(s.to, s.y + dt * .6); if (s.storm) s.x -= dt * .38; s.l -= dt; if (!s.gift && !s.storm && P.lv === 0 && s.l < 7) take(s); else if (s.l <= 0) G.stars.splice(G.stars.indexOf(s), 1) }
  for (const d of G.def) {
    const D = DEF[d.k], H = D.hit && hitOf(d.k); d.pop = Math.max(0, d.pop - dt * 3); d.bump = Math.max(0, (d.bump || 0) - dt * 4); if (d.stun > 0) { d.stun -= dt; continue } if (d.web > 0) d.web -= dt; if (!D.every) continue; { const g = pal(d); d.pal = g; if (g) found(g, PALS[g][0], d.c + .5, d.r) } d.cd -= dt * (d.gold ? 1.4 : 1) * (d.pal ? 1.25 : 1) * (d.k !== 'lion' && G.def.some(o => o.k === 'lion' && Math.abs(o.r - d.r) < 2 && Math.abs(o.c - d.c) < 2) ? 1.5 : 1) * (d.web > 0 ? .5 : 1); if (d.cd > 0) continue;
    const seen = (r, far = 99) => G.en.some(e => ok(e) && e.r === r && e.x > d.c + .1 && e.x < G.cols + .1 && e.x < d.c + far);
    const near = (dr, a, b) => G.en.filter(e => ok(e) && Math.abs(e.r - d.r) <= dr && e.x > d.c + .5 + a && e.x < d.c + .5 + b && e.x < G.cols + .3), push = (e, n) => { e.x = Math.min(G.cols + .4, e.x + (MUD[e.k].big ? n * .25 : n)) };
    let did = 0, z; G.by = d.k;
    if (d.k === 'firefly') { star(d.c + .5 + Math.random() * .4, d.r); did = 1 }
    else if (d.k === 'elephant') { if (seen(d.r, 3.7)) { G.en.slice().forEach(e => { if (e.r === d.r && e.x > d.c + .1 && e.x < d.c + 3.7) hurt(e, H) }); G.fx.push({ spray: 1, x: d.c + .9, y: d.r, l: .45 }); did = 1 } }
    else if (d.k === 'bunny') { if (seen(d.r)) { for (const o of [.8, .35]) G.shots.push({ r: d.r, y: d.r, x: d.c + o, k: d.k }); did = 1 } }
    else if (d.k === 'fox') { z = near(0, -.3, 99).sort((a, b) => b.hp - a.hp)[0]; if (z) { hurt(z, H); G.fx.push({ slash: 1, x: z.x, y: z.r, l: .3 }); G.fx.push({ dash: 1, x: d.c + .6, to: z.x, y: d.r, l: .25 }); did = 1 } }
    else if (d.k === 'bat') { z = near(1, 0, 4); if (z.length) { z.forEach(e => { hurt(e, H); e.slow = 1.6 }); G.fx.push({ sonic: 1, x: d.c + .8, y: d.r, l: .6 }); did = 1 } }
    else if (d.k === 'raven') { z = G.en.filter(e => ok(e) && e.x < G.cols && !(e.mark > 0)).sort((a, b) => b.hp - a.hp)[0]; if (z) { z.mark = 5; hurt(z, H); word(z.x, z.r, 'Weak spot found!', '#c99aff'); did = 1 } }
    else if (d.k === 'bear') { z = near(1, -.8, 2.3); if (z.length) { z.forEach(e => { hurt(e, H); if ((e.stuns = (e.stuns || 0) + 1) < 6) e.stun = MUD[e.k].big ? .5 : 1.4 }); G.shake = .2; G.fx.push({ ring: 2.2, x: d.c + 1, y: d.r, l: .4, c: '#d9b48a' }); word(d.c + 1, d.r, 'Slam!', '#ffb03a'); did = 1 } }
    else if (d.k === 'dragon') { if (seen(d.r)) { near(0, -.2, 99).forEach(e => hurt(e, H)); G.fx.push({ fire: 1, x: d.c + .8, y: d.r, l: .6 }); did = 1 } }
    else if (d.k === 'gajah') { z = near(0, -.3, 1.7); if (z.length) { z.forEach(e => { hurt(e, H); push(e, .5) }); word(d.c + 1.2, d.r, 'Majapahit!', '#ffd23f'); G.shake = .12; did = 1 } }
    else if (d.k === 'queen') { if (G.en.some(e => ok(e) && e.x < G.cols + .1 && e.x > d.c)) { for (let r = 0; r < G.rows; r++) G.shots.push({ r, y: d.r, x: d.c + .8, k: d.k }); did = 1 } }
    else if (d.k === 'sultan') { if (seen(d.r)) { G.rolls.push({ r: d.r, x: d.c + .5, hit: new Set(), d: d.gold ? H * 1.45 : H, k: 'eleph' }); did = 1 } }
    else if (d.k === 'spice') { z = near(1, 0, 4.6); if (z.length) { z.forEach(e => { e.burn = 4; e.burnt = H; e.slow = Math.max(e.slow, 1) }); for (let i = 0; i < 9; i++) G.fx.push({ x: d.c + 1 + Math.random() * 3.6, y: d.r + .5 + (Math.random() - .5) * 2.2, vx: .3, vy: -.6, l: .6, c: pick(['#d9702a', '#8a3a24', '#ffb04a']), s: 6 + Math.random() * 7 }); did = 1 } }
    else if (d.k === 'brave') { z = G.def.filter(o => Math.abs(o.r - d.r) < 2 && Math.abs(o.c - d.c) < 2 && (o.stun > 0 || o.web > 0 || o.hp < o.max - .5)); if (z.length) { z.forEach(o => { o.hp = Math.min(o.max, o.hp + H); o.stun = 0; o.web = 0; word(o.c + .5, o.r, 'Courage!', '#ffe25a') }); did = 1 } }
    else if (d.k === 'nurse') { let a = G.en.filter(e => ok(e) && e.r === d.r && e.x > d.c + .3 && e.x < G.cols + .1).sort((x, y) => x.x - y.x)[0], fx = d.c + .7, fy = d.r, hitn = new Set(); for (let i = 0; a && i < 4; i++) { hitn.add(a); G.fx.push({ zap: 1, x: fx, y: fy, x2: a.x, y2: a.r, l: .28 }); fx = a.x; fy = a.r; hurt(a, H * (1 - i * .16)); a = G.en.filter(e => ok(e) && !hitn.has(e) && Math.abs(e.r - fy) < 2.1 && Math.abs(e.x - fx) < 2.4).sort((x, y) => Math.hypot(x.x - fx, x.r - fy) - Math.hypot(y.x - fx, y.r - fy))[0] } if (hitn.size) { did = 1 } }
    else if (d.k === 'heron') { if (seen(d.r)) { G.shots.push({ r: d.r, y: d.r, x: d.c + .8, k: d.k, hit: new Set() }); did = 1 } }
    else if (d.k === 'dove') { G.en$ = Math.min(60, G.en$ + 1); word(d.c + .5, d.r, '+1', '#b6ff8a'); did = 1 }
    else if (d.k === 'crab') { if ((z = near(0, -.3, 1.5)).length) { hurt(z.sort((a, b) => a.x - b.x)[0], H); word(d.c + 1.2, d.r, 'Shoo!', '#ff9d86'); did = 1 } }
    else if (d.k === 'hedgehog') { if (seen(d.r)) { G.rolls.push({ r: d.r, x: d.c + .5, hit: new Set(), d: d.gold ? H * 1.5 : H }); d.hp = 0; SFX.cart(); continue } }
    else if (d.k === 'puffer') { if (near(1, -1.2, 1.3).length) { near(1, -1.8, 1.8).forEach(e => hurt(e, d.gold ? H * 1.5 : H)); d.hp = 0; G.shake = .4; G.fx.push({ ring: 1.8, x: d.c + .5, y: d.r, l: .5, c: '#ffd23f' }); word(d.c + .5, d.r, 'BOOM!', '#ffb03a'); beep([300, 150, 70], .5, .08, .05); crunch(.5, 16, .14); continue } }
    else if (d.k === 'squirrel') { const e = G.en.filter(e => ok(e) && e.r === d.r && e.x > d.c + .4 && e.x < G.cols + .1).sort((a, b) => a.x - b.x)[0]; if (e) { G.shots.push({ r: d.r, y: d.r, x: d.c + .6, k: d.k, from: d.c + .6, to: Math.max(d.c + 1, e.x - .25), lob: 0 }); did = 1 } }
    else if (d.k === 'parrot') { const e = G.en.filter(e => ok(e) && e.x < G.cols).sort((a, b) => a.x - b.x)[0]; if (e) { G.shots.push({ r: d.r, y: d.r, x: d.c + .7, k: d.k, go: e }); did = 1 } }
    else if (d.k === 'panda') { z = G.def.filter(o => Math.abs(o.r - d.r) < 2 && Math.abs(o.c - d.c) < 2 && o.hp > 0 && o.hp < o.max - .5); if (z.length) { z.forEach(o => { o.hp = Math.min(o.max, o.hp + H); word(o.c + .5, o.r, 'Restored', '#8be0c0') }); did = 1 } }
    else if (d.k === 'cat') { z = near(0, 0, 4.5).filter(e => !(e.nap > 0) && (e.naps || 0) < 4).sort((a, b) => a.x - b.x)[0]; if (z) { z.nap = MUD[z.k].big ? .8 : 2.8; z.naps = (z.naps || 0) + 1; word(z.x, z.r, 'Zzz', '#c3b4e6'); word(d.c + .6, d.r, '♪', '#ffd23f'); did = 1 } }
    else if (d.k === 'kangaroo') { z = near(0, -.3, 1.5); if (z.length) { z.forEach(e => { hurt(e, H); push(e, 1.6) }); word(d.c + 1.2, d.r, 'Knockback!', '#ffd23f'); did = 1 } }
    else if (d.k === 'octopus') { if ((z = near(1, -1.7, 1.7)).length) { z.forEach(e => hurt(e, H)); G.fx.push({ ring: 1.7, x: d.c + .5, y: d.r, l: .5, c: '#8fdcf0' }); did = 1 } }
    else if (d.k === 'lion') { if (G.en.length) { G.fx.push({ ring: 1.5, x: d.c + .5, y: d.r, l: .6, c: '#ffd23f' }); did = 1 } }
    else if (d.k === 'whale') { if (seen(d.r)) { near(0, 0, 99).forEach(e => { hurt(e, H); push(e, .9) }); G.fx.push({ wave: 1, x: d.c + 1, y: d.r, l: .9 }); did = 1 } }
    else { const rs = d.k === 'owl' ? [d.r - 1, d.r, d.r + 1].filter(r => r >= 0 && r < G.rows) : [d.r]; if (rs.some(r => seen(r))) { rs.forEach(r => G.shots.push({ r, y: d.r, x: d.c + .8, k: d.k, ch: pick('ABCDEFGH123456'.split('')) })); did = 1 } }
    if (did) { d.cd = D.every; d.bump = 1; sfx(d.k) }
  }
  G.by = 0; G.def = G.def.filter(d => d.hp > 0);
  for (const s of G.shots) { G.by = s.k;
    if (s.lob === undefined) charge(s);
    if (s.lob !== undefined) { s.lob += dt / .75; s.x = s.from + (s.to - s.from) * s.lob; if (s.lob >= 1) { s.dead = 1; G.en.slice().forEach(e => { const n = Math.abs(e.x - s.to); if (ok(e) && n < 1 && Math.abs(e.r - s.r) < 2) hurt(e, hitOf(s.k) * (e.r === s.r ? 1 : .4)) }); G.fx.push({ ring: .8, x: s.to, y: s.r, l: .35, c: '#a4642f' }) } continue }
    if (s.go) { if (!ok(s.go)) { s.go = G.en.find(e => ok(e) && e.x < G.cols); if (!s.go) { s.dead = 1; continue } } const dx = s.go.x - s.x, dy = s.go.r - s.y, n = Math.hypot(dx, dy) || 1; s.x += dx / n * dt * DEF[s.k].fly; s.y += dy / n * dt * DEF[s.k].fly; if (n < .35) { s.dead = 1; puff(s.x, s.y, '#e8413c', 3); { const o = s.go; hurt(o, hitOf(s.k), 1); zap(s, o, hitOf(s.k)) } } continue }
    s.x += dt * (DEF[s.k].fly || 3); s.y += (s.r - s.y) * Math.min(1, dt * 7); const e = G.en.find(e => ok(e) && e.r === s.r && Math.abs(e.x - s.x) < .32); if (e && s.hit) { if (!s.hit.has(e)) { s.hit.add(e); puff(e.x, e.r, '#dfe7ef', 4); hurt(e, hitOf(s.k), 1); zap(s, e, hitOf(s.k)) } } else if (e) { s.dead = 1; if (s.k === 'penguin') e.slow = 3; puff(s.x, s.r, s.k === 'penguin' ? '#fff' : s.k === 'bunny' ? '#e2b64a' : '#b6ff6a', 3); hurt(e, hitOf(s.k), 1); zap(s, e, hitOf(s.k)) }
  }
  G.shots = G.shots.filter(s => !s.dead && s.x < G.cols + .6);
  for (const o of G.rolls) { G.by = o.k === 'eleph' ? 'sultan' : 'hedgehog'; o.x += dt * 4; for (const e of G.en) if (!e.gone && e.r === o.r && Math.abs(e.x - o.x) < .45 && !o.hit.has(e)) { o.hit.add(e); hurt(e, o.d); sfx('knock'); word(e.x, e.r, 'Bonk!') } } G.rolls = G.rolls.filter(o => o.x < G.cols + .8); G.by = 0;
  for (const b of G.bombs) { b.lob += dt / 1.2; if (b.lob >= 1) { b.dead = 1; G.def.forEach(o => { if (Math.abs(o.r - b.r) < 2 && Math.abs(o.c - b.to) < 2) { const hit = o.r === b.r && o.c === b.to; if (b.pie && !hit) return; { const safe = SHIELD.includes(o.k); if (safe && hit) { word(o.c + .5, o.r, 'Blocked!', '#8fdcf0'); sfx('block') } o.hp -= Math.min(o.max * .6, (b.nut ? 1.6 : b.pie ? 2.2 : hit ? 4 : 1.5) * (b.f || 1) * (safe ? .5 : 1)) } o.shake = 1 } }); G.fx.push({ ring: b.pie ? .8 : 1.5, x: b.to + .5, y: b.r, l: .45, c: b.pie ? '#8a5a34' : '#ff9a3a' }); for (let i = 0; i < 3; i++) puff(b.to + .5, b.r, pick(b.pie ? ['#8a5a34', '#b88a5a'] : ['#ff9a3a', '#ffe27a']), 5); G.shake = .15; sfx('thump'); sfx('splat') } } G.bombs = G.bombs.filter(b => !b.dead);
  for (const m of G.mud) {
    if (m.back) { m.x += dt * 3.4; const e = G.en.find(e => ok(e) && e.r === m.r && Math.abs(e.x - m.x) < .35); if (e) { m.dead = 1; hurt(e, hitOf('wolf')); puff(m.x, m.r, '#fff', 5) } else if (m.x > G.cols + .5) m.dead = 1; continue }
    m.x -= dt * 2.1; const d = at(m.r, Math.floor(m.x)); if (!d) continue; const safe = SHIELD.includes(d.k); sfx(d.k === 'wolf' ? 'bounce' : safe ? 'block' : 'splat'); d.hp -= SHOT[m.z][0] * (m.f || 1) * (safe ? .5 : 1); if (safe) { if (d.k !== 'wolf') word(d.c + .5, d.r, 'Blocked!', '#8fdcf0') } else { d.shake = 1; if (SHOT[m.z][2]) d.web = Math.max(d.web || 0, 1.8) } puff(m.x, m.r, SHOT[m.z][1], 6);
    if (d.k === 'wolf') { m.back = 1; word(d.c + .9, d.r, 'Bounce!', '#ffe27a') } else m.dead = 1 }
  G.mud = G.mud.filter(m => !m.dead && m.x > 0);
  for (const e of G.en) {
    if (e.gone) continue; if (e.burn > 0) { e.burn -= dt; hurt(e, dt * Math.max(1.5, e.burnt || 0)); if (e.gone) continue } e.mark -= dt; e.weak -= dt; e.ice -= dt; if (e.stun > 0) { e.stun -= dt; e.hit -= dt; continue } e.hit -= dt; e.slow -= dt; e.jump = Math.max(0, (e.jump || 0) - dt * 1.6); if (e.nap > 0) { e.nap -= dt; continue } e.w += dt; e.cd -= dt;
    const c = Math.floor(e.x - .3), d = ['balloon', 'plane', 'smog'].includes(e.k) || e.fade > 0 || c < 0 ? null : at(e.r, c); e.eat = !!d;
    if (e.under) { e.x -= dt * MUD[e.k].sp * LV[P.lv].sp * G.spx; if (e.x < G.cols * .42) { e.under = false; e.stun = 1; word(e.x, e.r, 'Burst!', '#d9b48a'); puff(e.x, e.r, '#6a4a30', 14); G.shake = .2; crunch(.3, 22) } continue }
    if (e.k === 'ghost') { e.fd -= dt; if (e.fade > 0) { e.fade -= dt } else if (e.fd <= 0 && e.x < G.cols) { e.fade = 1.5; e.fd = 4.8; if (Math.random() < .4) eerie('moan') } }
    if (e.tea > 0) { e.tea -= dt; if (e.tea <= 0) { e.hp = Math.min(e.max, e.hp + e.max * .15); word(e.x, e.r, 'Splendid!', '#fff'); sfx('revive') } continue }
    if (e.k === 'redcoat' && e.cd <= 0 && e.x < G.cols - .5) { e.cd = 9; e.tea = 2.4; word(e.x, e.r, 'Tea time!', '#fff'); continue }
    e.rush -= dt; if (e.k === 'logger' && e.cd <= 0 && e.x < G.cols && !d) { e.cd = 7; e.rush = 1.6; word(e.x, e.r, 'Brrrrm!', '#ffb03a'); crunch(.25, 30, .04) }
    if (e.k === 'piper' && e.cd <= 0 && e.x < G.cols) { const z = G.en.filter(o => !o.gone && Math.abs(o.r - e.r) < 2 && Math.abs(o.x - e.x) < 2.6); if (z.length > 1) { e.cd = 7; z.forEach(o => { o.rush = 2.2 }); word(e.x, e.r, 'Hooooonk!', '#fff'); G.fx.push({ ring: 2, x: e.x, y: e.r, l: .5, c: '#ffe27a' }); beep([392, 440, 392, 349], .125, .05, .1) } }
    if (e.k === 'hoax' && e.cd <= 0 && e.x < G.cols - .5 && !d) { e.cd = 7.5; puff(e.x, e.r, '#7ad8e8', 8); let n; do n = R(G.rows); while (n === e.r); e.r = n; puff(e.x, e.r, '#7ad8e8', 8); word(e.x, e.r, pick(['Fake news!', 'Trust me!', 'Share this!']), '#ff8a9a'); sfx('warp') }
    if (e.k === 'smog') G.def.forEach(o => { if (o.r === e.r && Math.abs(o.c + .5 - e.x) < 1.6) o.web = Math.max(o.web || 0, .4) });
    if (e.k === 'galleon' && e.cd <= 0 && e.x < G.cols - .2) { const z = shuf(G.def.filter(o => o.c < e.x - .8)).slice(0, 2); e.cd = 7.5; z.forEach(o => G.bombs.push({ f: throwOf(e.k), from: e.x, to: o.c, fr: e.r, r: o.r, lob: 0, pie: 1 })); if (z.length) { word(e.x, e.r, 'Where are the spices?', '#ffe27a'); sfx('thump') } }
    if (e.k === 'palm' && e.cd <= 0 && e.x < G.cols && (e.grow || 0) < 5) { e.cd = 5; e.grow = (e.grow || 0) + 1; const b = e.max * .14; e.max += b; e.hp += b; word(e.x, e.r, 'Growing!', '#b6ff8a'); sfx('grow') }
    if (e.k === 'wildfire' && e.cd <= 0 && e.x < G.cols - .5 && !e.small) { e.cd = 9; const n = [e.r - 1, e.r + 1].filter(r => r >= 0 && r < G.rows); if (n.length) { const o = foe('wildfire', pick(n), e.x + .3, .45); o.small = 1; G.en.push(o); word(e.x, e.r, 'Whoosh!', '#ff9a3a'); for (let i = 0; i < 3; i++) puff(o.x, o.r, pick(['#ff7a2a', '#ffe27a']), 5); crunch(.2, 16, .05) } }
    if (e.k === 'corruptor' && e.cd <= 0 && e.x < G.cols) { const z = G.def.filter(o => Math.abs(o.r - e.r) < 2 && o.c < e.x && !(o.stun > 0)); if (z.length) { const o = pick(z); e.cd = 7; o.stun = 2.4; word(e.x, e.r, 'Psst, take this', '#b6ff8a'); sfx('warp'); word(o.c + .5, o.r, 'No, thank you!', '#fff') } }
    if (THROW[e.k] && e.x < G.cols - .2 && !(e.aim > 0) && (e.sh = (e.sh ?? 2.5) - dt) <= 0) {
      const [z, wait, far, say] = THROW[e.k], a = G.def.filter(o => o.c < e.x - .6 && o.c > e.x - far && (z === 'nut' ? Math.abs(o.r - e.r) < 2 : o.r === e.r));
      if (a.length) { e.sh = wait; e.aim = .6; e.fire = 1; if (z === 'nut') { const o = pick(a); G.bombs.push({ f: throwOf(e.k), from: e.x, to: o.c, fr: e.r, r: o.r, lob: 0, pie: 1, nut: 1 }) } else G.mud.push({ f: throwOf(e.k), r: e.r, x: e.x - .5, z }); word(e.x, e.r, say, '#fff'); sfx(z) }
    }
    if (e.k === 'kompeni' && e.cd <= 0 && e.x < G.cols && G.def.some(o => o.r === e.r && o.c < e.x && o.c > e.x - 3.5)) { e.cd = 5; e.hit = .15; G.mud.push({ f: throwOf(e.k), r: e.r, x: e.x - .5, z: 'cork' }); e.aim = .5; word(e.x, e.r, 'Pop!', '#fff'); sfx('cork') }
    if (e.k === 'baron' && e.cd <= 0 && e.x < G.cols) { e.cd = 6; if (G.en$ >= 2) { G.en$ -= 2; word(e.x, e.r, 'Tax! -2 sparks', '#ffe27a'); puff(e.x, e.r, '#b6ff8a', 5); beep([523, 392], .125, .06, .08) } }
    if (e.k === 'tank' && e.cd <= 0 && e.x < G.cols) { const z = G.def.filter(o => o.c < e.x - .8 && Math.abs(o.r - e.r) < 2); if (z.length) { const o = pick(z); e.cd = 7; e.hit = .15; G.bombs.push({ f: throwOf(e.k), from: e.x - .4, to: o.c, fr: e.r, r: o.r, lob: 0, pie: 1 }); word(e.x, e.r, 'Splat!', '#d9b48a'); sfx('thump') } }
    if (e.k === 'plane' && e.cd <= 0 && e.x < G.cols) { const z = G.def.find(o => o.r === e.r && o.c <= e.x && o.c > e.x - 1.6); if (z) { e.cd = 3.4; G.bombs.push({ f: throwOf(e.k), from: e.x, to: z.c, fr: e.r - .6, r: z.r, lob: .55, pie: 1 }); word(e.x, e.r, 'Achoo!', '#fff'); sfx('sneeze') } }
    if (e.k === 'governor' && e.cd <= 0 && e.x < G.cols - .2) { e.cd = 8; G.en.push(foe(P.lv ? pick(['kompeni', 'mudlet', 'cyclist', 'kompeni']) : 'mudlet', R(G.rows), Math.min(G.cols + .3, e.x + .6), .8)); word(e.x, e.r, pick(['That island is mine!', 'More soldiers!', 'Mine! All mine!']), '#ffe27a') }
    if (e.k === 'hexer' && e.cd <= 0) { const z = G.en.filter(o => o !== e && !o.gone && o.hp < o.max && Math.abs(o.r - e.r) < 2 && Math.abs(o.x - e.x) < 2.6); if (z.length) { e.cd = 4.5; z.forEach(o => { o.hp = Math.min(o.max, o.hp + 3); word(o.x, o.r, 'Healed', '#e06aff') }); sfx('revive'); G.fx.push({ ring: 2, x: e.x, y: e.r, l: .5, c: '#e06aff' }) } }
    if (e.k === 'bomber' && e.cd <= 0 && e.x < G.cols) { const z = G.def.filter(o => o.c < e.x - .8); if (z.length) { const o = pick(z); e.cd = 5.5; e.hit = .15; G.bombs.push({ f: throwOf(e.k), from: e.x, to: o.c, fr: e.r, r: o.r, lob: 0 }); word(e.x, e.r, 'Catch!', '#ff9a3a'); sfx('nut') } }
    if (e.k === 'banshee' && e.cd <= 0 && e.x < G.cols) { const z = G.def.filter(o => o.r === e.r && o.c < e.x && o.c > e.x - 4); if (z.length) { e.cd = 7; z.forEach(o => { o.stun = 2 }); G.fx.push({ sonic: -1, x: e.x - .4, y: e.r, l: .7 }); word(e.x, e.r, 'EEEEE!', '#8fe0ff'); eerie('scream') } }
    if (e.k === 'dread' && e.cd <= 0 && e.x < G.cols - .2) { e.cd = 7; puff(e.x, e.r, '#c86aff', 14); let n; do n = R(G.rows); while (n === e.r); e.r = n; puff(e.x, e.r, '#c86aff', 14); G.en.push(foe('ghost', R(G.rows), Math.min(G.cols + .3, e.x + .7), .8)); word(e.x, e.r, 'Behind you', '#c86aff'); eerie('laugh') }
    if (e.k === 'sneezy' && e.cd <= 0 && e.x < G.cols && G.def.some(o => o.r === e.r && o.c < e.x && o.c > e.x - 4.5)) { e.cd = 3.6; e.hit = .15; G.mud.push({ f: throwOf(e.k), r: e.r, x: e.x - .4, z: 'venom' }); word(e.x, e.r, 'Hsss!', '#b6ff6a'); sfx('venom') }
    if (e.k === 'clutter' && e.cd <= 0 && e.x < G.cols - .2) { e.cd = 8; G.en.push(foe('mudlet', R(G.rows), Math.min(G.cols + .3, e.x + .6), .8)); word(e.x, e.r, 'To me, crew!', '#5affc0') }
    if (d && e.k === 'springy' && !e.sprung) { e.sprung = 1; e.jump = 1; e.x = c - .05; word(e.x + .6, e.r, 'Pounce!', '#8fe0ff'); sfx('bounce') }
    else if (d) { if (d.k === 'wolf') hurt(e, dt * hitOf('wolf')); if (e.k === 'zippy' || e.k === 'trash') d.web = 2; if (e.k === 'drain') e.hp = Math.min(e.max, e.hp + dt * 1.4); const was = e.bp || 0, now = was + dt / biteEvery(e.k); e.bp = now % 1; if (was < .5 && now >= .5) d.hp -= Math.min(d.max * .6, biteOf(e.k) * (e.rage ? 1.5 : 1) * (1 + Math.max(0, G.t - G.lastIn - 35) / 12) * (d.k !== 'deer' && G.def.some(o => o.k === 'deer' && Math.abs(o.r - d.r) < 2 && Math.abs(o.c - d.c) < 2) ? .5 : 1)), d.shake = 1, sfx(SHIELD.includes(d.k) ? 'block' : MUD[e.k].who ? 'knock' : 'bite', .12); if (d.hp <= 0) { sfx('fall'); G.def.splice(G.def.indexOf(d), 1); puff(d.c + .5, d.r, '#c9c4e0', 12); crunch(.16, 16, .06) } }
    else if ((e.aim -= dt) > 0) e.bp = 0; // stands still to aim
    else e.bp = 0, e.x -= dt * MUD[e.k].sp * LV[P.lv].sp * G.spx * (e.slow > 0 ? .45 : 1) * (e.rage ? 2.3 : 1) * (e.flat ? .42 : 1) * (e.rush > 0 ? 1.7 : 1);
    if (e.x < .02) { const k = G.carts.find(k => k.r === e.r); if (k && !k.on) { k.on = 1; G.used++; G.shake = .3; SFX.cart() } else if (!k && e.x < -.45) return finish(0) }
  }
  for (const k of G.carts) if (k.on) { k.x += dt * 4; G.en.forEach(e => { if (e.r === k.r && !e.gone && Math.abs(e.x - k.x) < .5) hurt(e, MUD[e.k].big ? e.max * .3 : 1e6, 'cart') }) }
  G.carts = G.carts.filter(k => k.x < G.cols + 1); G.en = G.en.filter(e => !e.gone);
  if (!G.q.length && !G.en.length) { if (G.mode === 'endless') nextWave(); else finish(1) }
}
function finish(win) {
  if (G.over) return; endQuick(); G.over = 1; const s = win ? Math.max(1, 3 - G.used) : 0, st = G.n, m = G.mode, h = P.hard, was = P.done[P.lv][st], first = m === 'tower' ? st > P.floor[P.lv] : !dig(was, h);
  if (m === 'endless') P.run = null; else { G.gain = win ? Math.round((18 + G.st * 4 + s * 5) * HARD[h].pay * (first ? 1 : .5)) + G.right * 2 : G.right * 2; P.coins += G.gain }
  const joins = Object.entries(DEF).filter(([k, d]) => win && m === 'story' && first && d.at > tierOf(st) && d.at <= tierOf(st + 1) && !P.own.includes(k));
  const had = m === 'story' && conquered(worldOf(st));
  if (win && m === 'tower') P.floor[P.lv] = Math.max(P.floor[P.lv], st); if (win && m === 'story') P.done[P.lv][st] = best3(was, s << 2 * h); save(); quiet(); if (win) { sfx('win', 1); for (let i = 0; i < 40; i++) puff(Math.random() * G.cols, Math.random() * G.rows, pick(['#ff7a2f', '#ffd23f', '#ef77a6', '#8fdcf0']), 2) } else sfx('lose', 1); { const mine = G; setTimeout(() => { if (!music.timer && (G === mine && G.over || !G && screen_ !== 'play')) { music.on = null; play('home') } }, win ? 4600 : 2200) }
  const newbg = m === 'story' && !had && conquered(worldOf(st));
  const more = win && (m === 'story' ? st < LAST : st < FLOORS), head = win ? m === 'tower' ? `Floor ${st} cleared!` : m === 'story' && st === SPAN[worldOf(st)][1] ? `${ISLE[worldOf(st)].n} is safe!` : `${PLACE[st - 1][0]} is safe!` : m === 'endless' ? `You reached wave ${G.wave}` : 'The Muddles broke through';
  if (win) for (let n = 1; n <= s; n++) { const mine = G; setTimeout(() => { if (G === mine) sfx('star' + n, 0) }, 3100 + n * 330) } setTimeout(() => { if (!G || !G.over) return; panel(`<div class="pz fin ${win ? 'won' : 'lost'}"><div class="endart">${win ? svg(G.team[0], 96) + svg('star', 70) + svg(G.team[1] || 'frog', 96) : svg('boss', 100)}</div><h2 class="sign">${head}</h2>${win ? `<div class="bigstars" aria-label="${s} of 3 stars">${stars(s)}</div>` : ''}<p class="gain">${ic('coin', 34)}<b>+${G.gain}</b></p><p> ${G.asked ? `${G.right} of ${G.asked} questions right the first time.` : ''} ${m === 'endless' ? `Best wave cleared: ${P.best[P.lv]}.` : win ? s < 3 ? 'Keep every lamp cart unused to earn 3 stars.' : 'No lamp cart was needed.' : 'Try a hero in every row, or recruit someone new.'}</p>${joins.map(g => `<p class="new">${svg(g[0], 60)}<span><b>${g[1].n} can be recruited</b><br>${g[1].t}. ${coinPrice(g[0])} coins.</span></p>`).join('')}${newbg ? `<p class="new">${ic('scene', 54)}<span><b>3 new backgrounds!</b><br>${ISLE[worldOf(st)].n} is safe. Tap your name in the main menu to choose one.</span></p>` : ''}<button class="pgo" data-do="${more ? 'nextst' : 'again'}">${ic(more ? 'play' : 'again', 44)}<b>${more ? `Next ${m === 'tower' ? 'floor' : 'level'}` : 'Play again'}</b></button><div class="tls">${more ? tile('again', 'again', 'Again') : ''}${tile('team', 'team', 'Team')}${tile('map', 'house', 'Main menu')}</div></div>`) }, win ? 1900 : 700);
}
/* items from the bag */
function bagDraw() { const n = Object.values(P.bag).reduce((a, b) => a + b, 0); $('bag').innerHTML = ic('bag', 28) + `<b>${n}</b>`; $('bag').hidden = !n; }
function bag() { if (!G || G.over || G.quick || G.hand || !$('ov').hidden) return; panel(`<div class="end"><h2>Your bag</h2><p>${3 - G.uses > 0 ? `You can use ${3 - G.uses} more in this battle.` : 'You have used 3 items. That is all for this battle.'}</p><div class="bagl">${Object.entries(ITEMS).filter(([k]) => P.bag[k]).map(([k, [n, t]]) => `<button class="alt" data-use="${k}" ${G.uses < 3 ? '' : 'disabled'}>${itemPic(k, 48)}<span><b>${n} (${P.bag[k]})</b>${t}</span></button>`).join('')}</div><button class="go" data-do="close">Back to battle</button></div>`) }
function useItem(k) {
  if (!G || !P.bag[k] || G.uses >= 3) return; P.bag[k]--; G.uses++; save(); closePanel(); tip(`${ITEMS[k][0]}: ${ITEMS[k][1]}`); flourish(G.w);
  if (k === 'pouch') G.en$ = Math.min(60, G.en$ + 15); if (k === 'moon') G.meter = NEED; if (k === 'jamu') G.def.forEach(d => { d.hp = d.max; d.stun = 0; d.web = 0; puff(d.c + .5, d.r, '#e2b64a', 6) }); if (k === 'drum') { G.shake = .3; G.en.forEach(e => { if (!e.gone && e.x < G.cols + .4) { e.stun = MUD[e.k].big ? 1.5 : 3; word(e.x, e.r, 'Tok!', '#ffd23f') } }) } if (k === 'lamp') for (let r = 0; r < G.rows; r++) if (!G.carts.some(c => c.r === r)) G.carts.push({ r, x: -.42, on: 0 });
  bagDraw(); cool(); hud();
}
const tile = (act, icon, n, c = '') => `<button class="tl ${c}" data-do="${act}">${ic(icon, 40)}<b>${n}</b></button>`, swtch = (act, icon, n, on) => `<button class="sw" data-do="${act}" aria-pressed="${!!on}">${ic(icon, 34)}<b>${n}</b><i></i></button>`;
const volRow = (k, icon, n) => `<label class="vol">${ic(icon, 30)}<b>${n}</b><input type="range" min="0" max="100" step="5" value="${LOUD[k]}" data-vol="${k}" aria-label="${n} volume"><output>${LOUD[k]}</output></label>`, vols = () => `<div class="vols">${volRow('m', 'note', 'Music')}${volRow('s', 'sound', 'Effects')}</div>`;
document.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.vol; if (!k) return; const v = +e.target.value; setLoud(k, v); document.querySelectorAll(`[data-vol="${k}"]`).forEach(x => { x.value = v; x.nextElementSibling.textContent = v }); // moving a slider up also switches that sound on
  const f = k === 'm' ? 'mus' : 'snd'; if (v && !P[f]) { P[f] = 1; played(P) ? save() : local(); document.querySelectorAll(`[data-do=${f}].sw`).forEach(b => b.setAttribute('aria-pressed', true)); if (k === 'm') { play(music.on || 'home'); musBtns() } } if (k === 's') sfx('frog', .16) });
document.addEventListener('change', e => { if (e.target.dataset && e.target.dataset.vol === 'm') setLoud('m', e.target.value) });
function pause() {
  if (!G || G.over || !$('ov').hidden) return; const name = G.mode === 'story' ? `Level ${G.n}: ${PLACE[G.n - 1][0]}` : label(G.mode, G.mode === 'endless' ? G.wave : G.n);
  panel(`<div class="pz"><h2 class="sign">Paused</h2><p class="pl2">${name}<span>${HARD[P.hard].n}</span></p><button class="pgo" data-do="close">${ic('play', 44)}<b>Keep playing</b></button>
  <div class="tls">${tile('again', 'again', 'Restart')}${tile('combos', 'combo', 'Combos')}${tile('map', 'house', G.mode === 'endless' ? 'Save, leave' : 'Main menu')}${document.fullscreenEnabled ? tile('full', 'full', 'Full screen') : ''}</div>
  <div class="sws">${swtch('mus', 'note', 'Music', P.mus)}${swtch('snd', 'sound', 'Sounds', P.snd)}${swtch('spook', 'ghost', 'Spooky', P.spook)}${swtch('anim', 'team', 'Movement', moves())}</div>${vols()}</div>`)
}

/* ---------- drawing ---------- */
/* The field is seen from a little above, like a stage: far lanes are smaller, near lanes are bigger.
   depth() is the size of things at a place between the back (0) and the front (5). lane(r) sets the size for everything drawn in lane r. */
const depth = v => .88 + .048 * Math.max(-1, Math.min(6, v)), down = v => .88 * v + .024 * v * v, upTo = q => (-.88 + Math.sqrt(Math.max(0, .7744 + .096 * q))) / .048;
function size() {
  const r = cv.getBoundingClientRect(); if (!r.width) return; const w = r.width, h = r.height, tall = h > w, front = depth(5);
  const cw = (w - 8) / ((COLS + .95) * front), lip = Math.max(10, h * .035), ch = Math.min((h - Math.max(34, h * .15) - lip) / LANES, cw * (tall ? 1.95 : 1.46)), over = h - lip - ch * LANES, y = tall ? Math.min(over, h * .25) : over;
  B = { w, h, cw0: cw, ch0: ch, sz0: Math.min(cw * (tall ? 1.55 : 1.42), ch * 1.42), mid: w / 2 + cw * .36, y, lip }; B.sz = B.sz0; B.d = Math.max(.35, Math.min(3, 84 / (B.sz0 * .96)));
  cv.width = Math.round(w * B.d); cv.height = Math.round(h * B.d); lane(2) // one art pixel is one canvas pixel
}
function lane(r) { const s = depth(r + (G ? G.off : 0) + .5); B.cw = B.cw0 * s; B.ch = B.ch0 * s; B.sz = B.sz0 * s; B.x = B.mid - COLS / 2 * B.cw }
const X = c => B.x + c * B.cw, Y = r => B.y + B.ch0 * down(r + G.off), XR = (c, r) => B.mid + (c - COLS / 2) * B.cw0 * depth(r + G.off + .5);
const cellAt = (x, y) => { const v = upTo((y - B.y) / B.ch0); return [Math.floor(v - G.off), Math.floor((x - B.mid) / (B.cw0 * depth(v)) + COLS / 2)] };
function sprite(k, x, y, s, sx = 1, sy = 1, rot = 0, blink = 0) { // whole pixels only: leaning moves slices sideways, the 16-bit way
  const set = SPR[k]; if (!set) return; const m = cx.getTransform(), n = s * B.d; let q = 0; for (const z in set) if (!q || Math.abs(Math.log(n / z)) < Math.abs(Math.log(n / q))) q = +z; if (!q) return;
  const i = set[q][blink ? 1 : 0], f = Math.abs(n / q - 1) < .16 ? q : n, w = Math.round(f * sx), h = Math.round(f * sy), X0 = Math.round(m.a * x + m.e - w / 2), Y0 = Math.round(m.d * y + m.f - h * .95);
  cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0); cx.imageSmoothingEnabled = false; const lean = c => Math.round(rot * h * (.95 - c)), N = lean(0) ? 6 : 1;
  for (let c = 0; c < N; c++) { const a = Math.round(q * c / N), b = Math.round(q * (c + 1) / N), u = Math.round(h * a / q), v = Math.round(h * b / q); cx.drawImage(i, 0, a, q, b - a, X0 + (N > 1 ? lean((c + .5) / N) : 0), Y0 + u, w, v - u) } cx.restore();
}
const twinkle = (x, y, r, f) => { r = Math.max(1, r); cx.fillStyle = f; cx.fillRect(x - r * 1.800, y - r * .4, r * 3.600, r * .8); cx.fillRect(x - r * .4, y - r * 1.800, r * .8, r * 3.600); cx.fillRect(x - r * .9, y - r * .9, r * 1.800, r * 1.800) }; // a small pixel star
const dot = (x, y, r, f) => { // a round dot made of square pixels
  const m = cx.getTransform(); cx.fillStyle = f; if (!m.b && !m.c && m.a > 0) { const R = Math.max(.8, r * m.a), X0 = Math.round((m.a * x + m.e) * 2) / 2, Y0 = Math.round((m.d * y + m.f) * 2) / 2; cx.setTransform(1, 0, 0, 1, 0, 0); for (let v = Math.floor(Y0 - R); v <= Y0 + R; v++) { const e = R * R - (v + .5 - Y0) ** 2; if (e <= 0) continue; const h = Math.sqrt(e), a = Math.round(X0 - h), b = Math.round(X0 + h); if (b > a) cx.fillRect(a, v, b - a, 1) } cx.setTransform(m); cx.beginPath(); cx.arc(x, y, r, 0, 7) } else { cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fill() }
};
function ambient() { G.amb = Array.from({ length: calm.matches || !moves() ? 0 : 16 }, (_, i) => ({ x: Math.random(), y: Math.random(), p: Math.random() * 6, s: .6 + Math.random() * .8, big: i < 3 })) }
function drawAmbient(dt, t) { // butterflies, bubbles, fireflies or snow
  const { w, h } = B;
  for (const a of G.amb) {
    const q = a.s; if (WORLD[G.w].amb === 0) { a.x += dt * .02 * q; a.y += Math.sin(t * 1.5 + a.p) * dt * .03 + dt * .012 } else if (WORLD[G.w].amb === 1) { a.y -= dt * .05 * q; a.x += Math.sin(t + a.p) * dt * .01 } else if (WORLD[G.w].amb === 2) { a.x += Math.sin(t * .6 + a.p) * dt * .03; a.y += Math.cos(t * .5 + a.p * 2) * dt * .03 } else { a.y += dt * .07 * q; a.x += Math.sin(t + a.p) * dt * .02 }
    a.x = (a.x + 1) % 1; a.y = (a.y + 1) % 1; const x = a.x * w, y = a.y * h;
    if (WORLD[G.w].amb === 0) { if (a.big) { const f = Math.abs(Math.sin(t * 9 + a.p)); cx.fillStyle = ['#c9b89a', '#9a8ab0', '#b0a890'][Math.floor(a.p) % 3]; for (const d of [-1, 1]) { cx.beginPath(); cx.ellipse(x + d * 6 * f, y - 2, 6 * f + 1, 8, d * .4, 0, 7); cx.ellipse(x + d * 5 * f, y + 6, 4 * f + 1, 5, 0, 0, 7); cx.fill() } cx.fillStyle = K; cx.fillRect(x - 1.2, y - 7, 2.4, 16) } else { cx.save(); cx.translate(x, y); cx.rotate(t + a.p); cx.fillStyle = 'rgba(214,140,70,.8)'; cx.beginPath(); cx.ellipse(0, 0, 5 * q, 2.6 * q, 0, 0, 7); cx.fill(); cx.restore() } }
    else if (WORLD[G.w].amb === 1) { cx.strokeStyle = 'rgba(255,255,255,.85)'; cx.lineWidth = 2; cx.beginPath(); cx.arc(x, y, 5 * q + (a.big ? 5 : 0), 0, 7); cx.stroke(); dot(x - 2, y - 2, 1.5, '#fff') }
    else if (WORLD[G.w].amb === 2) { const g = .35 + .65 * Math.abs(Math.sin(t * 1.4 + a.p)); dot(x, y, 9 * q, `rgba(255,236,120,${g * .25})`); dot(x, y, 2.6 * q, `rgba(255,246,190,${g})`) }
    else if (WORLD[G.w].amb === 4) { const g = .5 + .5 * Math.sin(t * 5 + a.p); dot(x, h - y, 5 * q, `rgba(255,120,50,${.2 * g})`); dot(x, h - y, 1.8 * q, `rgba(255,190,90,${g})`) }
    else { dot(x, y, 2.4 * q + (a.big ? 2 : 0), 'rgba(255,255,255,.95)'); cx.strokeStyle = 'rgba(120,159,189,.5)'; cx.lineWidth = 1; cx.stroke() }
  }
}
function paint(dt = 0) {
  const { w, h, d } = B, C = G.cols, Rr = G.rows, still = !moves(), W = WORLD[G.w], t = G.clock += dt; cx.setTransform(d, 0, 0, d, 0, 0);
  if (G.shake > 0) { G.shake -= dt; if (!still && !calm.matches) cx.translate(Math.sin(t * 70) * G.shake * 9, Math.cos(t * 60) * G.shake * 7) }
  { const m = cx.getTransform(); cx.setTransform(1, 0, 0, 1, 0, 0); cx.imageSmoothingEnabled = false; cx.drawImage(ground(B, C, Rr, G.w, G.off), Math.round(m.e) - 12, Math.round(m.f) - 12); cx.setTransform(m) }
  { const fh = Math.min(26, Math.max(13, B.y * .3)); for (let i = 0; i * 28 < w; i++) if (i % 3 === 1) plant(G.w, (i / 3 | 0) % 2, i * 28 + 8, B.y - 1, Math.max(24, fh * 1.700), still ? 0 : Math.sin(t * 1.400 + i) * .09) }
  for (let r = 0; r < Rr; r++) { lane(r); for (let c = 0; c < C; c++) if ((r * 7 + c * 3) % 11 === 4) plant(G.w, (r + c) % 3 ? 1 : 0, X(c) + B.cw * .84, Y(r) + B.ch * .42, B.ch * .34, still ? 0 : Math.sin(t * 1.600 + c * 1.300 + r) * .11) }
  if (G.hand) for (let r = 0; r < Rr; r++) for (let c = 0; c < C; c++) { lane(r); const o = at(r, c), cur = G.cur && G.key && G.cur[0] === r && G.cur[1] === c; cx.strokeStyle = cur ? '#ff7a2f' : G.gold ? '#ffc23a' : '#e6ffd6'; cx.lineWidth = cur ? 6 : 3; cx.setLineDash(cur ? [] : [7, 5]); cx.lineDashOffset = still ? 0 : -t * 14; if (!o || cur) { cx.fillStyle = `rgba(255,255,255,${still ? .3 : .28 + Math.sin(t * 5) * .1})`; cx.beginPath(); cx.roundRect(X(c) + 4, Y(r) + 4, B.cw - 8, B.ch - 8, 8); cx.fill(); cx.stroke() } } cx.setLineDash([]);
  if (G.rain > 0) { cx.globalAlpha = Math.min(.75, G.rain); const cols = ['#4a3c86', '#7fa8e0', '#e6f4ff', '#fff', '#b9d4f4', '#6a5ab0'], bh = LANES * B.ch0 / 6; cols.forEach((c, n) => { cx.fillStyle = c; cx.fillRect(0, B.y + n * bh, w * Math.min(1, (1.4 - G.rain) * 2.4), bh + 1) }); cx.globalAlpha = 1 }
  for (const o of G.def) if (ELEM[o.k]) { lane(o.r); const [, c, lt] = POWER[ELEM[o.k]], x = X(o.c + .5), y = Y(o.r) + B.ch * .5; cx.strokeStyle = c; cx.lineWidth = 3; cx.globalAlpha = still ? .7 : .55 + Math.sin(t * 4 + o.c) * .2; cx.beginPath(); cx.roundRect(X(o.c) + 4, Y(o.r) + 4, B.cw - 8, B.ch - 8, 9); cx.stroke(); cx.globalAlpha = 1; dot(X(o.c) + 12, Y(o.r) + 12, 6, K); dot(X(o.c) + 12, Y(o.r) + 12, 4.500, c); dot(X(o.c) + 11, Y(o.r) + 11, 1.600, lt) }
  for (const a of G.def) for (const b of G.def) if ((b.r === a.r && b.c === a.c + 1 || b.c === a.c && b.r === a.r + 1) && palsOf(a.k, b.k)) { lane(a.r); cx.strokeStyle = '#ffe27a'; cx.lineWidth = 5; cx.globalAlpha = .85; cx.setLineDash([3, 8]); cx.lineDashOffset = still ? 0 : -t * 16; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(X(a.c + .5), Y(a.r) + B.ch * .86); cx.lineTo(XR(b.c + .5, b.r), Y(b.r) + B.ch * .86); cx.stroke(); cx.setLineDash([]); cx.globalAlpha = 1 }
  const foot = r => Y(r) + B.ch * .84, party = G.over && !G.en.length && !still;
  for (let r = 0; r < Rr; r++) { lane(r);
    for (const k of G.carts) if (k.r === r) sprite('cart', X(k.x) + (k.on && !still ? Math.sin(t * 50) * 2 : 0), foot(r), B.sz * .72);
    for (const o of G.def) if (o.r === r) {
      const x = X(o.c + .5), p = o.pop || 0, u = o.bump || 0, full = o.hp / o.max, ph = t * 3 + o.c * 1.7 + r, b = still ? 0 : Math.sin(ph) * .035, sway = still ? 0 : Math.sin(ph * .5) * .05, up = party ? Math.abs(Math.sin(t * 7 + o.c + r)) * B.ch * .3 : p * p * B.ch * 1.4 + (false && !still ? (1 + Math.sin(ph)) * B.ch * .035 : 0), lunge = ['crab', 'kangaroo', 'fox', 'bear', 'wolf', 'bunny'].includes(o.k) ? u * B.cw * .16 : 0;
      if (P.glow[o.k]) aura(P.glow[o.k], x, foot(r) - up, t + o.c, still);
      if (o.gold) { cx.fillStyle = 'rgba(255,210,63,.6)'; cx.beginPath(); cx.ellipse(x, foot(r) - B.sz * .04, B.sz * (.44 + Math.sin(t * 4) * .03), B.sz * .13, 0, 0, 7); cx.fill() }
{
        const st = ATK[o.k], len = Math.min(LONG[st] ? 1.300 : 1, (DEF[o.k].every || 9) * .6); if (u > (o.pb || 0) + .3) o.ac = t; o.pb = u; const since = o.ac === undefined ? 99 : t - o.ac, ready = !LONG[st] && o.cd > 0 && o.cd < .5 && since < DEF[o.k].every * 1.500, name = PROP[o.k] || o.k;
        const act = ready ? .35 * (1 - o.cd / .5) : LONG[st] ? since / len : .38 + since / len * .62, hot = !ready && act < 1 ? act : 0; // wind up just before the shot leaves, then let go
        actor(cx, name, x + lunge + (o.shake && !still ? Math.sin(t * 45) * 2 : 0), foot(r) - up, B.sz * .96, { t: t + o.c * 1.300 + r * .7, act, cheer: party, sx: 1 + p * .1, sy: 1 - p * .1, rot: o.stun > 0 ? Math.sin(t * 5) * .06 : 0, blink: o.stun > 0 || (t + o.bl) % 3.6 < .14 });
        if (hot && !still) { const q = (hot - .38) / .62, hx = x + B.sz * .1, hy = foot(r) - B.sz * .42;
          if (st === 'slash' || st === 'smash') for (let n = 0; n < 7; n++) { const a = -1.200 + n * .33, l = 1 - q * 1.300 - (6 - n) * .06; if (l > 0) { cx.globalAlpha = l; twinkle(hx + Math.cos(a) * B.sz * .5, hy + Math.sin(a) * B.sz * .5, B.sz * (.03 + n * .008), n % 2 ? '#fff6c0' : '#ffd84a') } }
          if (st === 'shoot') { if (q < .3) twinkle(x + B.sz * .56, foot(r) - B.sz * .36, B.sz * .17 * (1 - q * 2), '#ffd84a'); for (let n = 0; n < 4; n++) { cx.globalAlpha = Math.max(0, .75 - q); dot(x + B.sz * (.52 + q * (.12 + n * .07)), foot(r) - B.sz * (.36 + q * (.1 + n * .1)), B.sz * (.04 + q * .06), '#f2ecdf') } }
          if (st === 'raise' || st === 'cast' || st === 'toss') for (let n = 0; n < 5; n++) { const v = LONG[st] ? hot : q, a = n * 1.257 + v * 2; cx.globalAlpha = Math.max(0, 1 - v); twinkle(x + Math.cos(a) * B.sz * (.25 + v * .3), foot(r) - B.sz * (.55 + v * .3) + Math.sin(a) * B.sz * .2, B.sz * .045, n % 2 ? '#fff' : '#ffe27a') }
          if (st === 'play' || st === 'talk' || st === 'wave') for (let n = 0; n < 3; n++) { const v = (hot * 1.500 + n / 3) % 1; cx.globalAlpha = 1 - v; const a = x + B.sz * (.1 + n * .16), y = foot(r) - B.sz * (.75 + v * .4); if (st === 'play') { cx.fillStyle = '#ffe27a'; cx.fillRect(a, y - B.sz * .1, B.sz * .025, B.sz * .12); dot(a - B.sz * .02, y, B.sz * .035, '#ffe27a') } else twinkle(a, y, B.sz * .035, '#ffe27a') }
          cx.globalAlpha = 1 }
      } o.shake = 0;
      if (o.stun > 0) { cx.fillStyle = 'rgba(143,224,255,.5)'; cx.beginPath(); cx.roundRect(X(o.c) + 5, Y(r) + 5, B.cw - 10, B.ch - 10, 8); cx.fill() } if (o.web > 0) { cx.strokeStyle = 'rgba(255,255,255,.75)'; cx.lineWidth = 1.5; for (let n = 0; n < 4; n++) { cx.beginPath(); cx.moveTo(x - B.sz * .4, foot(r) - B.sz * (.1 + n * .2)); cx.lineTo(x + B.sz * .4, foot(r) - B.sz * (.7 - n * .2)); cx.stroke() } }
      if (o.gold) for (let n = 0; n < 3; n++) { const q = (t * .7 + n / 3 + o.c * .2) % 1, a = n * 2.1 + o.r; dot(x + Math.cos(a) * B.sz * .4, foot(r) - B.sz * (.1 + q * .8), 2.6 * (1 - q) + 1, '#ffd23f') }
      if (full < .98) { cx.fillStyle = K; cx.beginPath(); cx.roundRect(X(o.c) + B.cw * .2, Y(r) + B.ch - 9, B.cw * .6, 6, 3); cx.fill(); cx.fillStyle = full > .4 ? '#ffd23f' : '#ff7a2f'; cx.beginPath(); cx.roundRect(X(o.c) + B.cw * .2 + 1, Y(r) + B.ch - 8, Math.max(2, (B.cw * .6 - 2) * full), 4, 2); cx.fill() }
    }
    if (P.pet && r === Math.floor(Rr / 2)) actor(cx, P.pet, X(-.4), foot(r) - B.ch * .46 - (still ? 0 : Math.max(0, Math.sin(t * 1.300)) ** 8 * B.ch * .08 + Math.sin(Math.min(1, G.petHop || 0) * Math.PI) * B.ch * .4), B.sz * .66, { t, blink: t % 4 < .14, act: G.petHop ? 1 - G.petHop : 0 });
    for (const o of G.rolls) if (o.r === r) sprite(o.k || 'ball', X(o.x), foot(r) - (still ? 0 : Math.abs(Math.sin(o.x * 4)) * 5), B.sz * (o.k ? 1.15 : .85));
    for (const e of G.en) if (e.r === r) {
      if (e.under) { const x = X(e.x), y = foot(r); for (let n = 0; n < 4; n++) dot(x + n * B.sz * .17, y - 3, B.sz * (.13 - n * .022), n % 2 ? '#4a3526' : '#6a4a30'); dot(x - 2, y - B.sz * (.12 + Math.abs(Math.sin(e.w * 9)) * .08), 3, '#8a6a4a'); e.w += dt; continue }
      const big = MUD[e.k].big, nap = e.nap > 0, sp = e.k === 'zippy' || e.k === 'tank' ? 8 : e.k === 'springy' ? 6 : 4, stepv = still || nap || e.tea > 0 ? 0 : Math.sin(e.w * sp), fly = ['balloon', 'plane', 'smog'].includes(e.k) ? B.ch * (.2 + (still ? 0 : Math.sin(e.w * 2) * .05)) : 0, hop = Math.abs(stepv) * B.ch * (e.k === 'springy' ? .14 : ['snail', 'tank', 'cyclist', 'miner', 'galleon'].includes(e.k) ? .012 : .06) + fly + Math.sin((e.jump || 0) * Math.PI) * B.ch * .7, S = B.sz * (big ? 1.35 : e.el ? 1.12 : .94) * (1 + (e.grow || 0) * .05) * (e.small ? .72 : 1), sq = still ? 0 : e.eat ? Math.sin(e.w * 12) * .07 : Math.sin(e.w * sp * 2) * .035;
      if (e.el) { cx.fillStyle = 'rgba(255,70,50,.4)'; cx.strokeStyle = '#ff5a3a'; cx.lineWidth = 3; cx.beginPath(); cx.ellipse(X(e.x), foot(r) - 3, S * .5, S * .14, 0, 0, 7); cx.fill(); cx.stroke() }
      if (e.mark > 0) { cx.strokeStyle = '#c99aff'; cx.lineWidth = 3; cx.setLineDash([5, 4]); cx.lineDashOffset = -t * 20; cx.beginPath(); cx.ellipse(X(e.x), foot(r) - 3, S * .46, S * .13, 0, 0, 7); cx.stroke(); cx.setLineDash([]) } cx.globalAlpha = e.fade > 0 ? .25 : 1; if (e.rage && !still) cx.translate(Math.sin(t * 60) * 1.2, 0);
{
        if (e.cd > (e.pc ?? e.cd) + 1) e.ac = t; e.pc = e.cd; if (e.fire) { e.fire = 0; e.ac = t } const stop = nap || e.stun > 0 || e.tea > 0, act = e.eat && !stop ? (e.bp || 0) * .8 + .1 : e.ac === undefined ? 0 : .38 + (t - e.ac) / .7 * .62, run = e.rush > 0 || e.rage ? 1.700 : e.slow > 0 ? .6 : 1; e.gait = (e.gait || 0) + (stop || e.eat ? 0 : dt * (e.aim > 0 ? 0 : 1) * (e.k === 'zippy' ? 14 : 5 + MUD[e.k].sp * 14) * run);
        const ex = X(e.x + (e.jump || 0) * 1.1) + (e.hit > 0 ? 4 : 0), ey2 = foot(r) - (stop ? 0 : fly + Math.sin((e.jump || 0) * Math.PI) * B.ch * .7 + (e.k === 'springy' ? Math.abs(Math.sin(e.gait)) * B.ch * .12 : 0)), pose = { t: stop && !(e.tea > 0) ? e.w : t * (e.flat ? .5 : 1) + e.max, walk: stop || e.eat ? undefined : e.gait, act, foe: 1, sip: e.tea > 0, sx: 1 + sq * .5, sy: 1 - sq * .5, rot: e.hit > 0 ? .1 : e.flat ? Math.sin(t * 7) * .06 : run > 1 ? -.08 : 0, blink: nap || (t + e.max) % 3.1 < .13 };
        actor(cx, e.k, ex, ey2, S, pose); if (e.hit > 0 && !still) { cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = .4; actor(cx, e.k, ex, ey2, S, pose); cx.globalCompositeOperation = 'source-over' }
        if (!still && !stop && !e.eat && dt && Math.random() < dt * (big || e.k === 'tank' || e.k === 'miner' ? 5 : e.k === 'cyclist' ? 4 : 1.200) && !fly && G.fx.length < 70) G.fx.push({ dust: 1, x: e.x + .3, y: e.r, l: .7, c: e.k === 'wildfire' ? '#ffb03a' : '#d8ccb0' });
      } cx.globalAlpha = 1;
      if (nap) { cx.fillStyle = '#fff'; cx.strokeStyle = K; cx.lineWidth = 3; cx.font = `800 ${B.sz * .22}px "Pixelify Sans",monospace`; cx.textAlign = 'center'; for (const q of [0, 1]) { const y = foot(r) - S * (.85 + q * .16) - Math.sin(t * 3 + q) * 3; cx.strokeText('z', X(e.x) + S * (.24 + q * .12), y); cx.fillText('z', X(e.x) + S * (.24 + q * .12), y) } }
      if (e.slow > 0) { cx.fillStyle = 'rgba(143,220,240,.65)'; cx.beginPath(); cx.ellipse(X(e.x), foot(r) - 3, S * .42, S * .1, 0, 0, 7); cx.fill() }
      if (e.ice > 0) { cx.fillStyle = 'rgba(160,230,255,.5)'; cx.strokeStyle = '#e6fbff'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(X(e.x) - S * .42, foot(r)); cx.lineTo(X(e.x) - S * .36, foot(r) - S * .75); cx.lineTo(X(e.x) - S * .05, foot(r) - S * .98); cx.lineTo(X(e.x) + S * .36, foot(r) - S * .7); cx.lineTo(X(e.x) + S * .42, foot(r)); cx.closePath(); cx.fill(); cx.stroke() }
      if (e.weak > 0) { const y = foot(r) - S * .5, q = B.sz * (still ? .3 : .3 + Math.sin(t * 6) * .03); cx.lineWidth = 4; cx.strokeStyle = '#ffe25a'; cx.beginPath(); cx.arc(X(e.x), y, q * 1.35, t * 2, t * 2 + 4.6); cx.stroke(); dot(X(e.x), y, q, '#ffe25a'); cx.lineWidth = 2.5; cx.strokeStyle = K; cx.stroke(); cx.fillStyle = K; cx.textAlign = 'center'; cx.font = `700 ${q * 1.7}px "Pixelify Sans",monospace`; cx.fillText('?', X(e.x), y + q * .58) }
      if (!big && e.hp < e.max - .01) { const y = Math.max(2, foot(r) - hop - S * 1.0), bw = S * .56; cx.fillStyle = K; cx.fillRect(X(e.x) - bw / 2, y, bw, 6); cx.fillStyle = e.el ? '#ff7a4a' : '#e0403a'; cx.fillRect(X(e.x) - bw / 2 + 1, y + 1, (bw - 2) * Math.max(0, e.hp / e.max), 4) }
      if (big) { const y = Math.max(2, foot(r) - S * 1.04); cx.fillStyle = K; cx.fillRect(X(e.x) - S * .35, y, S * .7, 8); cx.fillStyle = '#e0403a'; cx.fillRect(X(e.x) - S * .35 + 1, y + 1, (S * .7 - 2) * Math.max(0, e.hp / e.max), 6) }
    }
  }
  for (const m of G.mud) { lane(m.r);
    const x = X(m.x), y = Y(m.r) + B.ch * .52, q = B.sz * .08, bx = (a, b, w, h, c) => { cx.fillStyle = c; cx.fillRect(x + a * q, y + b * q, w * q, h * q) };
    if (m.z === 'cork') { bx(-1.700, -1.300, 3.400, 2.600, K); bx(-1.400, -1, 2.800, 2, '#e0b078'); bx(-1.400, -1, .8, 2, '#b88a50') }
    else if (m.z === 'scone') { dot(x, y, q * 1.500, K); dot(x, y, q * 1.200, '#d9a050'); bx(-.8, -.9, 1.600, .6, '#fff4d8'); bx(-.3, -.3, .6, .6, '#c8303a') }
    else if (m.z === 'news') { bx(-1.700, -1.700, 3.400, 3.400, K); bx(-1.400, -1.400, 2.800, 2.800, '#fff'); bx(-1.100, -1.100, 2.200, .7, '#e2303a'); bx(-1.100, 0, 2.200, .3, '#8a84a0'); bx(-1.100, .6, 1.500, .3, '#8a84a0') }
    else if (m.z === 'spell') { twinkle(x, y, q * (1 + (still ? 0 : Math.sin(t * 18) * .25)), '#e06aff'); dot(x, y, q * .5, '#fff') }
    else { dot(x, y, B.sz * .1, '#6fbf3a'); dot(x + 7, y - 4, B.sz * .05, '#b6ff6a') } }
  for (const b of G.bombs) { lane(b.fr + (b.r - b.fr) * b.lob); const x = X(b.from + (b.to + .5 - b.from) * b.lob), y = Y(b.fr + (b.r - b.fr) * b.lob) + B.ch * .5 - Math.sin(b.lob * Math.PI) * B.ch * 1.3; if (b.nut) { dot(x, y, B.sz * .12, K); dot(x, y, B.sz * .095, '#7a4e2c'); dot(x - B.sz * .03, y - B.sz * .03, B.sz * .02, '#2a1a10'); dot(x + B.sz * .02, y - B.sz * .04, B.sz * .02, '#2a1a10'); continue } if (b.pie) { dot(x, y, B.sz * .13, K); dot(x, y, B.sz * .105, '#8a5a34'); dot(x - B.sz * .03, y - B.sz * .035, B.sz * .04, '#c9a070'); continue } dot(x, y, B.sz * .2, 'rgba(255,154,58,.35)'); dot(x, y, B.sz * .14, '#d9742a'); dot(x, y, B.sz * .06, '#ffe27a') }
  for (const s of G.shots) { lane(s.y);
    const x = X(s.x), y = Y(s.y) + B.ch * .5 - (s.lob !== undefined ? Math.sin(s.lob * Math.PI) * B.ch * 1.1 : 0), q = B.sz * .13; if (s.els) { s.els.forEach((z, i) => { const [, c, lt] = POWER[z]; for (let n = 4; n > 0; n--) { cx.globalAlpha = .75 - n * .13; dot(x - n * q * .85, y + (i ? 1 : -1) * (s.els.length > 1 ? q * .45 : 0) + (still ? 0 : Math.sin(t * 24 + n * 2 + i) * q * .35), q * (1.35 - n * .2), n % 2 ? c : lt) } cx.globalAlpha = .5; dot(x, y, q * 1.75, c); cx.globalAlpha = 1 }) } cx.save(); cx.translate(x, y);
    if (s.k === 'bunny') { cx.lineCap = 'round'; for (const [c, lw] of [[K, 7], ['#e2b64a', 3.5]]) { cx.strokeStyle = c; cx.lineWidth = lw; cx.beginPath(); cx.moveTo(-q * 1.5, 0); cx.lineTo(q * 1.4, 0); cx.stroke() } cx.fillStyle = '#d8313a'; cx.beginPath(); cx.moveTo(-q * 2, -q * .6); cx.lineTo(-q * .9, 0); cx.lineTo(-q * 2, q * .6); cx.fill() }
    else if (s.k === 'heron') { for (const [c, lw] of [[K, 9], ['#8a5a34', 5]]) { cx.strokeStyle = c; cx.lineWidth = lw; cx.beginPath(); cx.moveTo(-q * 3.4, 0); cx.lineTo(q * 1.6, 0); cx.stroke() } cx.fillStyle = '#dfe7ef'; cx.strokeStyle = K; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(q * 3, 0); cx.lineTo(q * 1.4, -q * .7); cx.lineTo(q * 1.4, q * .7); cx.closePath(); cx.fill(); cx.stroke() }
    else if (s.k === 'squirrel') { cx.rotate(still ? 0 : s.lob * 9); dot(0, q * .3, q * 1.1, '#8be06a'); cx.strokeStyle = K; cx.lineWidth = 2; cx.stroke(); cx.fillStyle = '#cfe8e0'; cx.fillRect(-q * .35, -q * 1.5, q * .7, q) }
    else if (s.k === 'penguin') { cx.fillStyle = '#9beaff'; cx.strokeStyle = '#2a5c86'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(q * 1.7, 0); cx.lineTo(0, -q * .7); cx.lineTo(-q * 1.3, 0); cx.lineTo(0, q * .7); cx.closePath(); cx.fill(); cx.stroke() }
    else if (s.k === 'parrot') { cx.rotate(s.go ? Math.atan2(s.go.r - s.y, s.go.x - s.x) : 0); cx.fillStyle = '#e8413c'; cx.beginPath(); cx.ellipse(0, 0, q * 1.5, q * .55, 0, 0, 7); cx.fill(); cx.strokeStyle = '#ffd23f'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(-q * 1.8, 0); cx.lineTo(q, 0); cx.stroke() }
    else { dot(0, 0, q, s.k === 'frog' ? '#b6ff6a' : '#c9b0ff'); cx.lineWidth = 2; cx.strokeStyle = K; cx.stroke(); if (s.k === 'owl') { cx.fillStyle = K; cx.font = `700 ${q * 1.5}px Andika,sans-serif`; cx.textAlign = 'center'; cx.fillText(s.ch, 0, q * .55) } else dot(-q * .35, -q * .35, q * .25, '#fff') }
    cx.restore();
  }
  drawAmbient(dt, t);
  for (const f of G.fx) { lane(f.y || 0);
    if (f.dust) { const g = 1 - f.l / .7; cx.globalAlpha = (1 - g) * .5; dot(X(f.x) + g * 14, foot(f.y) - 3 - g * 12, B.sz * (.04 + g * .07), f.c); cx.globalAlpha = 1 }
    else if (f.up && MUD[f.up] && MUD[f.up].who && !still) { const g = 1 - f.l / 1.8, wob = f.up === 'plane' || f.up === 'tank' || f.up === 'galleon'; cx.globalAlpha = Math.min(1, f.l * 2); actor(cx, f.up, X(f.x) + g * g * B.cw * 4.500, foot(f.y) - Math.abs(Math.sin(g * 15)) * B.ch * .1 - (f.up === 'plane' ? g * B.ch * .6 : 0), B.sz * .9, { t: t * 2, walk: t * 22, flip: 1, foe: 1, cheer: !wob, rot: Math.sin(g * 20) * .08 }); if (g < .8) dot(X(f.x) + g * g * B.cw * 4.500 - B.sz * .4, foot(f.y) - 4, B.sz * .07 * (1 - g), 'rgba(230,220,200,.7)'); cx.globalAlpha = 1 }
    else if (f.up) { const g = 1 - f.l / 1.8, x = X(f.x), y = foot(f.y), eco = MUD[f.up] && MUD[f.up].eco; if (g < .55) { const q = g / .55; cx.globalAlpha = 1 - q; actor(cx, f.up, x, y - q * B.ch * .35, B.sz * .9, { t: t * 2, foe: 1, rot: still ? 0 : q * q * 3, sx: 1 - q * .7, sy: 1 - q * .7 }) } if (eco) { const q = Math.min(1, Math.max(0, (g - .2) / .35)); cx.globalAlpha = Math.min(1, f.l * 2.500); plant(G.w, 0, x, y, B.sz * .7 * (q < 1 ? 1.100 * Math.sin(q * 1.700) : 1.080), still ? 0 : Math.sin(t * 5) * .08 * (1 - g)) } cx.globalAlpha = Math.max(0, 1 - g); for (let n = 0; n < 6; n++) dot(x + Math.sin(n * 2.3 + g * 5) * B.sz * (.2 + g * .3), y - B.sz * (.1 + g * .8 + n * .06), 4 * (1 - g) + 1, n % 2 ? '#b6ff8a' : '#fff'); cx.globalAlpha = 1 }
    else if (f.bolt) { const x = X(f.x), y1 = Y(f.y) + B.ch * .6; for (const [c, lw] of [['#fff6b0', 9], ['#ffe25a', 5], ['#fff', 2]]) { cx.strokeStyle = c; cx.lineWidth = lw; cx.globalAlpha = Math.min(1, f.l * 4) * (lw > 8 ? .4 : 1); cx.beginPath(); cx.moveTo(x + 20, -10); for (let n = 1; n < 7; n++) cx.lineTo(x + Math.sin(n * 7.3 + f.s + (still ? 0 : Math.floor(f.l * 20))) * 16, y1 * n / 7); cx.lineTo(x, y1); cx.stroke() } cx.globalAlpha = 1 }
    else if (f.meteor) { const g = Math.min(1, (1 - f.l / .7) * 2.2), x = X(f.x) + (1 - g) * 180, y = (Y(f.y) + B.ch * .5) * g; if (g < 1) { for (let n = 5; n >= 0; n--) dot(x + n * 13, y - n * 17, B.sz * (.34 - n * .045), n ? 'rgba(255,138,58,.45)' : '#ffe27a') } else { cx.globalAlpha = f.l * 2; dot(X(f.x), Y(f.y) + B.ch * .5, B.cw * 1.6 * (1 - f.l), '#ff8a3a'); dot(X(f.x), Y(f.y) + B.ch * .5, B.cw * (1 - f.l), '#ffe27a'); cx.globalAlpha = 1 } }
    else if (f.gust) { cx.strokeStyle = '#e6fff0'; cx.lineWidth = 3; cx.globalAlpha = f.l * 1.6; for (let n = 0; n < 3; n++) { const x = X(f.x) - f.l * 120, y = Y(f.y) + B.ch * (.3 + n * .2); cx.beginPath(); cx.moveTo(x - 40, y); cx.quadraticCurveTo(x, y - 9, x + 34, y); cx.stroke() } cx.globalAlpha = 1 }
    else if (f.zap) { cx.globalAlpha = f.l / .28; for (const [c, lw] of [['#9fe8c0', 7], ['#fff', 2.5]]) { cx.strokeStyle = c; cx.lineWidth = lw; cx.beginPath(); const x1 = X(f.x), y1 = Y(f.y) + B.ch * .5, x2 = XR(f.x2, f.y2), y2 = Y(f.y2) + B.ch * .5; cx.moveTo(x1, y1); cx.quadraticCurveTo((x1 + x2) / 2, Math.min(y1, y2) - B.ch * .35, x2, y2); cx.stroke() } cx.globalAlpha = 1 }
    else if (f.slash) { const g = 1 - f.l / .3; cx.globalAlpha = 1 - g; for (let n = 0; n < 6; n++) twinkle(X(f.x) + Math.cos(n * 1.047) * B.sz * (.12 + g * .35), Y(f.y) + B.ch * .5 + Math.sin(n * 1.047) * B.sz * (.12 + g * .35), B.sz * .05, n % 2 ? '#fff' : '#ffe27a'); cx.globalAlpha = 1 }
    else if (f.dash) { cx.globalAlpha = f.l * 2.6; for (let n = 0; n < 4; n++) sprite('fox', X(f.x + (f.to - .6 - f.x) * (n + 1) / 4), foot(f.y), B.sz * .9); cx.globalAlpha = 1 }
    else if (f.sonic) { const g = 1 - f.l / .7; cx.strokeStyle = f.sonic > 0 ? '#ff9ac8' : '#8fe0ff'; cx.lineWidth = 4; for (let n = 0; n < 4; n++) { const q = g * 3.4 - n * .5; if (q > 0) { cx.globalAlpha = Math.max(0, 1 - q / 3.6); cx.beginPath(); cx.arc(X(f.x), Y(f.y) + B.ch * .5, q * B.cw, f.sonic > 0 ? -.6 : Math.PI - .5, f.sonic > 0 ? .6 : Math.PI + .5); cx.stroke() } } cx.globalAlpha = 1 }
    else if (f.fire) { const g = 1 - f.l / .6; for (let n = 0; n < 26; n++) { const q = n / 26, x = X(f.x + q * (C - f.x + .3) * Math.min(1, g * 2.2)); cx.globalAlpha = Math.max(0, 1 - g * .9); dot(x, Y(f.y) + B.ch * (.5 + Math.sin(n * 2.7 + t * 20) * .16), B.ch * (.07 + q * .07), ['#ff5a2a', '#ff9a3a', '#ffe27a'][n % 3]) } cx.globalAlpha = 1 }
    else if (f.word) { const g = 1 - f.l / .9; cx.globalAlpha = Math.min(1, f.l * 3); cx.font = `800 ${Math.max(17, B.sz * .27) * (still ? 1 : Math.min(1, .5 + g * 4))}px "Pixelify Sans",monospace`; cx.textAlign = 'center'; cx.lineJoin = 'round'; cx.lineWidth = 6; cx.strokeStyle = K; cx.fillStyle = f.c; const y = Y(f.y) + B.ch * (.2 - g * .3), x = Math.max(34, Math.min(w - 34, X(f.x))); cx.strokeText(f.word, x, y); cx.fillText(f.word, x, y); cx.globalAlpha = 1 }
    else if (f.link) { cx.strokeStyle = '#fff6b0'; cx.lineWidth = 4; cx.globalAlpha = Math.min(1, f.l * 5); const x1 = X(f.x), y1 = Y(f.y) + B.ch * .5, x2 = XR(f.x2, f.y2), y2 = Y(f.y2) + B.ch * .5; cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo((x1 * 2 + x2) / 3, (y1 * 2 + y2) / 3 - 9); cx.lineTo((x1 + x2 * 2) / 3, (y1 + y2 * 2) / 3 + 9); cx.lineTo(x2, y2); cx.stroke(); cx.globalAlpha = 1 }
    else if (f.ring) { f.max ??= f.l; const g = 1 - f.l / f.max; cx.globalAlpha = 1 - g; cx.strokeStyle = f.c; cx.lineWidth = 9 * (1 - g) + 2; cx.beginPath(); cx.ellipse(X(f.x), Y(f.y) + B.ch * .5, B.cw * f.ring * g, B.ch * f.ring * g * .9, 0, 0, 7); cx.stroke(); cx.globalAlpha = 1 }
    else if (f.wave) { const x = X(f.x + (1 - f.l / .9) * (C - f.x + .5)), y = Y(f.y), H = B.ch; cx.fillStyle = '#4f9be0'; cx.beginPath(); cx.moveTo(x - H * .9, y + H * .95); cx.quadraticCurveTo(x - H * .3, y + H * .8, x - H * .2, y + H * .1); cx.quadraticCurveTo(x + H * .35, y, x + H * .4, y + H * .45); cx.quadraticCurveTo(x + H * .1, y + H * .3, x + H * .15, y + H * .95); cx.fill(); for (let n = 0; n < 4; n++) dot(x - H * .15 + n * H * .16, y + H * (.1 + n * n * .035), H * .09, '#eaf6ff') }
    else if (f.spray) { cx.fillStyle = '#eafaff'; cx.strokeStyle = '#3a9ec2'; cx.lineWidth = 1.5; for (let n = 0; n < 12; n++) { const q = n / 12; cx.beginPath(); cx.arc(X(f.x + q * 2.8 * (1.3 - f.l)), Y(f.y) + B.ch * (.55 + Math.sin(n * 2.4) * .18 * q), 3 + q * 5, 0, 7); cx.fill(); cx.stroke() } }
    else { cx.globalAlpha = Math.max(0, f.l / .6); dot(X(f.x), Y(f.y), f.s, f.c); cx.globalAlpha = 1 }
  }
  { const v = cx.createRadialGradient(w / 2, h * .55, Math.min(w, h) * .35, w / 2, h * .55, Math.max(w, h) * .72); v.addColorStop(0, 'rgba(10,6,24,0)'); v.addColorStop(1, 'rgba(10,6,24,.36)'); cx.fillStyle = v; cx.fillRect(-9, -9, w + 18, h + 18) }
  if (G.frost > 0) { G.frost -= dt * .7; cx.fillStyle = `rgba(150,225,255,${Math.max(0, G.frost) * .4})`; cx.fillRect(-9, -9, w + 18, h + 18) }
  if (G.flash > 0) { G.flash -= dt; if (!still) { cx.fillStyle = `rgba(214,226,255,${G.flash * .45})`; cx.fillRect(-9, -9, w + 18, h + 18) } }
  for (const s of G.stars) if (lane(s.y) || s.l > 2 || Math.sin(s.l * 14) > -.3) if (s.storm) orb(s, t, still); else sprite(s.gift ? 'gift' : 'star', X(s.x), Y(s.y) + B.sz * .25, Math.max(40, B.sz * (s.gift ? .66 : .5)) * (still ? 1 : 1 + Math.sin(t * 5 + s.x) * .06), 1, 1, still ? 0 : Math.sin(t * 2 + s.x) * .15);
}
function aura(id, x, y, t, still) { // the glow a hero wears
  const c = AURAS[id][3], s = B.sz; cx.globalAlpha = .3; cx.fillStyle = c; cx.beginPath(); cx.ellipse(x, y - s * .42, s * .5, s * .54, 0, 0, 7); cx.fill(); cx.globalAlpha = 1; cx.strokeStyle = c; cx.lineWidth = 2.5; cx.beginPath(); cx.ellipse(x, y - 2, s * .44, s * .12, 0, 0, 7); cx.stroke(); if (still) return;
  for (let n = 0; n < 5; n++) { const q = (t * .45 + n / 5) % 1, a = n * 2.4 + t * .6, px = x + Math.cos(a) * s * .5, py = id === 'jasmine' ? y - s * (1 - q) : y - s * q; cx.globalAlpha = 1 - q * .8; if (id === 'storm') { cx.lineWidth = 2; cx.beginPath(); cx.moveTo(px, py); cx.lineTo(px + 5, py + 6); cx.lineTo(px + 1, py + 7); cx.lineTo(px + 6, py + 14); cx.stroke() } else dot(px, py, id === 'ocean' ? 4 - q * 2 : 3, c) } cx.globalAlpha = 1;
}
function orb(s, t, still) { // a floating storm orb with its element inside
  const x = X(s.x), y = Y(s.y) + (still ? 0 : Math.sin(t * 3) * 6), q = Math.max(24, B.sz * .34), c = STORM[s.storm].c;
  cx.globalAlpha = .3; dot(x, y, q * (1.35 + (still ? 0 : Math.sin(t * 5) * .1)), c); cx.globalAlpha = 1; dot(x, y, q, '#241c40'); cx.strokeStyle = c; cx.lineWidth = 4; cx.stroke();
  cx.save(); cx.translate(x, y); cx.scale(q / 24, q / 24); cx.fillStyle = cx.strokeStyle = c; cx.lineCap = cx.lineJoin = 'round'; cx.beginPath();
  if (s.storm === 'bolt') { cx.moveTo(4, -15); cx.lineTo(-8, 3); cx.lineTo(-1, 3); cx.lineTo(-4, 15); cx.lineTo(9, -4); cx.lineTo(2, -4); cx.fill() }
  else if (s.storm === 'ice') { cx.lineWidth = 3.4; for (let n = 0; n < 3; n++) { const a = n * Math.PI / 3; cx.moveTo(Math.cos(a) * -14, Math.sin(a) * -14); cx.lineTo(Math.cos(a) * 14, Math.sin(a) * 14) } cx.stroke() }
  else if (s.storm === 'fire') { cx.moveTo(0, -15); cx.quadraticCurveTo(13, 0, 8, 9); cx.quadraticCurveTo(0, 17, -8, 9); cx.quadraticCurveTo(-12, 2, -4, -3); cx.quadraticCurveTo(-1, -7, 0, -15); cx.fill() }
  else if (s.storm === 'wind') { cx.lineWidth = 3.6; cx.moveTo(-13, -5); cx.lineTo(5, -5); cx.arc(5, -9, 4, 1.6, -2.6, true); cx.moveTo(-13, 2); cx.lineTo(11, 2); cx.moveTo(-9, 9); cx.lineTo(4, 9); cx.stroke() }
  else { cx.arc(0, 0, 7, 0, 7); cx.fill(); cx.beginPath(); cx.lineWidth = 3; for (let n = 0; n < 8; n++) { const a = n * Math.PI / 4; cx.moveTo(Math.cos(a) * 11, Math.sin(a) * 11); cx.lineTo(Math.cos(a) * 15, Math.sin(a) * 15) } cx.stroke() }
  cx.restore();
}
let tick = 0;
function loop(ts) {
  if (!G) return; const dt = Math.min(.05, last ? (ts - last) / 1000 : 0); last = ts;
  const pace = READ.busy ? 0 : G.quick ? P.lv ? .1 : 0 : G.hand ? P.lv ? .25 : 0 : 1;
  if ($('ov').hidden && pace && !G.over) { for (let n = 0; n < (pace < 1 ? 1 : G.fast) && G && !G.over; n++) step(dt * pace); if (G.tipT && (G.tipT -= dt) <= 0) { G.tipT = 0; if (G.st > 1 || G.def.length) hideTip() } }
  if ($('ov').hidden) { G.rain -= dt; for (const f of G.fx) { f.l -= dt; if (f.vx) { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 3 * dt } } G.fx = G.fx.filter(f => f.l > 0); paint(dt) }
  if (++tick % 6 === 0 && !G.over) { cool(); hud() }
  raf = requestAnimationFrame(loop);
}

/* ---------- save progress as a code or a file, and bring it back on another device ---------- */
const b64 = t => { let s = ''; for (const c of new TextEncoder().encode(t)) s += String.fromCharCode(c); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') }, un64 = t => new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)));
function moveCode() { const p = { ...P, miss: [], old: undefined }, t = b64(JSON.stringify({ p, gifts: FAM.gifts })); return `MM1.${t}.${tagOf(t)}` } // the reward code for grown-ups is never inside
function moveOpen(t) { const m = /MM1\.([\w-]+)\.([a-z0-9]+)/.exec(String(t).replace(/\s+/g, '')); if (!m) throw 'That is not a Muddle Meadow code. It starts with MM1.'; if (tagOf(m[1]) !== m[2]) throw 'Part of the code is missing. Please copy all of it.'; let o; try { o = JSON.parse(un64(m[1])) } catch { throw 'That code cannot be read.' } if (!o || !o.p || typeof o.p !== 'object') throw 'That code cannot be read.'; return o }
let moving = null;
const moveSum = p => `${LV[p.lv].n}, ${p.done.reduce((t, d) => t + total(d), 0)} stars, ${p.coins} coins, ${p.own.length} heroes`;
function moveMenu() {
  moving = null; if (G && !G.over) return tip('Finish the battle first');
  panel(`<div class="end left mv adm"><h2>Save or move progress</h2><p>Take <b>${esc(P.name)}</b> to another phone, tablet or computer.</p>
  <h3>1. On this device</h3><p>${esc(moveSum(P))}</p><button class="go" data-do="mvcopy">Copy the code</button><button class="alt" data-do="mvfile">Save as a file</button><label for="mvout">Your code</label><textarea id="mvout" readonly rows="2"></textarea>
  <h3>2. On the other device</h3><p>Open this same page there, paste the code or choose the file.</p><label for="mvin">Paste a code here</label><textarea id="mvin" rows="2" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea><button class="go" data-do="mvread">Bring it in</button><label class="alt mvf">Choose a file<input id="mvpick" type="file" accept=".txt,text/plain"></label><p id="mvmsg" role="alert"></p><button class="alt" data-do="adults">Back</button></div>`);
  $('mvout').value = moveCode(); $('mvpick').onchange = async e => { const f = e.target.files[0]; if (!f) return; if (f.size > 5e5) { $('mvmsg').textContent = 'That file is too big to be a save file.'; return } $('mvin').value = await f.text(); if (grown()) moveRead(); else gate('', 'adults') };
}
async function moveCopy(b) { const t = $('mvout'); let ok = 0; try { await navigator.clipboard.writeText(t.value); ok = 1 } catch { t.focus(); t.setSelectionRange(0, t.value.length); try { ok = document.execCommand('copy') } catch { } } b.textContent = ok ? 'Copied! Paste it on the other device' : 'Press and hold the code below to copy it' }
async function moveFile(b) {
  const n = `muddle-meadow-${P.name.replace(/[^\w-]+/g, '-') || 'player'}.txt`, f = new File([$('mvout').value], n, { type: 'text/plain' });
  try { if (navigator.maxTouchPoints > 0 && navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return } } catch (e) { if (e && e.name === 'AbortError') return }
  const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = n; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); b.textContent = 'If no file appeared, copy the code instead';
}
function moveRead() {
  let o; try { o = moveOpen($('mvin').value) } catch (e) { $('mvmsg').textContent = String(e); SFX.bad(); return }
  const p = tidy(o.p), same = ALLP.find(x => x.id === p.id && played(x)); moving = { p, gifts: o.gifts };
  panel(`<div class="end mv adm">${svg(p.av, 90)}<h2>${esc(p.name)}</h2><p>${esc(moveSum(p))}</p>${same ? `<p><b>This player is already here:</b> ${esc(moveSum(same))}. Replacing cannot be undone.</p><button class="go" data-do="mvadd">Keep both</button><button class="alt" data-do="mvswap">Replace the one here</button>` : '<button class="go" data-do="mvadd">Add this player</button>'}<p id="mvmsg" role="alert"></p><button class="alt" data-do="move">Go back</button></div>`);
}
function moveAdd(swap) {
  if (!moving) return; const p = moving.p; { const o = goneList(); if (o[p.id]) { delete o[p.id]; try { localStorage.setItem(GKEY, JSON.stringify(o)) } catch { } } } const i = ALLP.findIndex(x => x.id === p.id), blank = ALLP.length === 1 && !played(ALLP[0]);
  if (swap && i >= 0) ALLP[i] = p; else { if (!blank && ALLP.length >= 6) { $('mvmsg').textContent = 'This device already has 6 players.'; return } if (i >= 0 && !blank) { p.id = fresh().id; p.claims = []; p.name = (p.name.slice(0, 14) + ' 2') } if (blank) ALLP = []; ALLP.push(p) }
  P = p; if (!FAM.ts && Array.isArray(moving.gifts)) { FAM = tidyFam({ gifts: moving.gifts }); saveFam() } moving = null; save(); applyEasy(); closePanel(); map(); SFX.win();
}

/* ---------- grown-ups page ---------- */
function adults() {
  const rows = Object.entries(P.log).map(([k, r]) => ({ lv: +k[0], sub: k[1], k: k.slice(2), r })).filter(x => x.lv === P.lv);
  const sub = Object.keys(SUBJ).map(s => { const z = rows.filter(x => x.sub === s), a = z.reduce((t, x) => t + x.r[1], 0), g = z.reduce((t, x) => t + x.r[0], 0); return `<div class="rep"><b>${SUBJ[s]}</b><span><i style="width:${a ? g / a * 100 : 0}%"></i></span><em>${a ? `${g} of ${a}` : 'none yet'}</em></div>` }).join('');
  const weak = rows.filter(x => x.r[1] >= 2 && x.r[0] / x.r[1] < .7).sort((a, b) => a.r[0] / a.r[1] - b.r[0] / b.r[1]).slice(0, 5);
const stars1 = total(P.done[P.lv]);
  panel(`<div class="end left adm"><h2>For grown-ups</h2>${ALLP.length > 1 ? `<div class="avs adp">${ALLP.map(p => `<button data-adp="${p.id}" aria-pressed="${p === P}">${svg(p.av, 48)}<b>${esc(p.name)}</b></button>`).join('')}</div>` : ''}
  <h3>${esc(P.name)}'s progress</h3><p>${LV[P.lv].n}: answers right the first time.</p>${sub}<p><b>Practise next:</b> ${weak.length ? weak.map(x => `${esc(x.k)} (${x.r[0]} of ${x.r[1]})`).join(', ') + '.' : 'nothing stands out yet. Play a few levels first.'}</p><p><b>Quick guesses:</b> ${(P.guess || [])[P.lv] || 0}. A quick guess is a wrong answer given before there was time to think. ${((P.guess || [])[P.lv] || 0) > 15 ? 'That is quite a few. Sitting beside your child for a level or two, or choosing the age group below, can help.' : 'After two in a row, the game makes the child wait a little longer and reads the question aloud.'}</p><details><summary>How the questions work</summary><p>Every question must be answered. After a wrong answer the game explains it, then asks the same question again. Only a right answer on the first try earns a bonus. Placing heroes needs no questions. Questions recruit new heroes, open each battle, and trigger critical hits, storms and boss duels. The battle slows almost to a stop during a question, and pauses fully for pre-school. The pre-school level always plays gentle music without spooky sounds. A missed question comes back a little later. Maths uses number bonds and bar models in the Singapore style. English and Science follow topics common in Cambridge Primary. This is an independent game, not an official product of either. The hero stories are short and simple. Historians still debate some dates and details.</p></details>
  <h3>Sound and reading</h3>${vols()}<button class="alt" data-do="mus">Music: ${P.mus ? 'on' : 'off'}</button><button class="alt" data-do="spook">Spooky sounds: ${P.spook ? 'on' : 'off'}</button><button class="alt" data-do="snd2">Sounds: ${P.snd ? 'on' : 'off'}</button>${READ.ok ? `<button class="alt" data-do="voice">Read to pre-school automatically: ${P.voice ? 'on' : 'off'}</button>` : ''}
  <h3>Save or move</h3><p>Keep a copy, or take ${esc(P.name)} to another device.</p><button class="alt" data-do="move">Save or move progress</button>
  <h3>Reset or delete ${esc(P.name)}</h3>${stars1 ? `<button class="alt danger" data-do="redo">Start ${LV[P.lv].n} again from level 1</button>` : ''}<button class="alt danger" data-do="wipe">Erase all progress, keep the player</button><button class="alt danger" data-do="delp">Delete this player</button>
  <button class="go" data-do="close">Done</button></div>`);
}

const ADULT = ['move', 'mvread', 'mvadd', 'mvswap', 'mvfile', 'mvcopy', 'delp', 'delyes', 'redo', 'wipe']; // only behind the grown-up code
/* ---------- input ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button,[data-read],[data-isle]'); if (!b || b.disabled) return; const d = b.dataset; if (d.help) return helpAdd(d.help);
  if (d.read) return readOut(d.read);
  if (d.lore !== undefined) return loreAnswer(b);
  if (d.story) return story(d.story, d.from === 'book' ? book : null);
  if (d.lv) { P.lv = +d.lv; save(); map() }
  else if (d.adp) { if (!grown()) return gate('', 'adults'); P = ALLP.find(p => p.id === d.adp) || P; local(); adults() }
  else if (d.pl) { P = ALLP.find(p => p.id === d.pl) || P; local(); if (played(P)) map(); else home() }
  else if (d.av) { draft.av = d.av; document.querySelectorAll('[data-av]').forEach(x => x.setAttribute('aria-pressed', x === b)) }
  else if (d.tab) { P.tab = d.tab; save(); modes() }
  else if (d.isle !== undefined) { if (d.isle !== '') isle(+d.isle) }
  else if (d.stab) shop(d.stab);
  else if (d.model) { model = d.model; const m = document.querySelector('.models'), x = m.scrollLeft; keepScroll(shop); document.querySelector('.models').scrollLeft = x }
  else if (d.ware) buy(d.ware); else if (d.buy) buy(d.buy, 1); else if (d.ask) ask(d.ask); else if (d.asky) ask(d.asky, 1); else if (d.claim) claimSet(d.claim); else if (d.use) useItem(d.use);
  else if (d.mtab) { me(d.mtab); $('megrid').scrollTop = 0 }
  else if (d.mlead) { meSet(() => { P.star = d.mlead }); chirp(d.mlead) } else if (d.mpet !== undefined) meSet(() => { P.pet = d.mpet }); else if (d.mbg !== undefined) meSet(() => { P.bg = d.mbg });
  else if (d.mwear !== undefined) meSet(() => { P.wear[leader()] = d.mwear; reDress(leader()) }); else if (d.mglow !== undefined) meSet(() => { P.glow[leader()] = d.mglow });
  else if (d.star) { P.star = d.star; save(); closePanel(); map(); chirp(d.star) }
  else if (d.gon) { const g = FAM.gifts.find(g => g.id === d.gon); g.on ^= 1; saveFam(); b.setAttribute('aria-pressed', !!g.on); b.textContent = g.on ? 'On' : 'Off' }
  else if (d.gdel) { FAM.gifts = FAM.gifts.filter(g => g.id !== d.gdel); saveFam(); const y = $('box').scrollTop; parents(); $('box').scrollTop = y }
  else if (d.boon) { BOON[d.boon][3](); closePanel(); tip(BOON[d.boon][1] + ': ' + BOON[d.boon][2]); SFX.rain(); cool(); hud() }
  else if (d.sub) { if (P.subs[d.sub] && Object.values(P.subs).filter(Boolean).length === 1) { $('subnote').textContent = 'Keep at least one subject on.'; return } P.subs[d.sub] = P.subs[d.sub] ? 0 : 1; $('subnote').textContent = ''; b.setAttribute('aria-pressed', !!P.subs[d.sub]); save() }
  else if (d.prov) prov(+d.prov);
  else if (d.stage) { P.hard = +d.h; save(); closePanel(); choose(tierOf(+d.stage), 'story', +d.stage); S.set = 1; $('pickname').textContent += `, ${HARD[P.hard].n}` }
  else if (d.cv) setVoice({ claude: d.cv, phone: '' }); else if (d.pv) setVoice({ phone: d.pv }); else if (d.pace) setVoice({ pace: +d.pace });
  else if (d.hard) { const f = onHard; onHard = null; P.hard = +d.hard; save(); closePanel(); if (f) f() }
  else if (d.pick) toggle(d.pick);
  else if (d.k) {
    if (G.over || G.quick) return;
    if (G.hand) { if (G.gift) return tip(`First place your golden ${DEF[G.hand].n}`); const same = G.hand === d.k; G.hand = G.gold = null; hideTip(); tray(); if (same) return }
    if (G.cd[d.k] > 0) tip(`${DEF[d.k].n} is resting`); else if (G.en$ < bill(d.k)) tip(`${DEF[d.k].n} costs ${bill(d.k)} sparks. Tap falling sparks to get more`);
    else { sfx('pick'); G.hand = d.k; G.gold = !!G.goldNext; G.cur = [Math.floor(G.rows / 2), 1]; tray(); tip(`Tap a square to place ${DEF[d.k].n}`); cv.focus({ preventScroll: true }) }
  }
  else if (d.q) quickAnswer(+d.q, b);
  else if (d.o) answer(+d.o, b);
  else if (b.id === 'rain') rainbow();
  else if (b.id === 'bag') bag();
  else if (b.id === 'fast') { G.fast = G.fast > 1 ? 1 : 2; b.setAttribute('aria-pressed', G.fast > 1) }
  else if (b.id === 'gogo') { P.team = S.team.slice(); save(); const go = () => { if (S.mode === 'endless') P.run = null; Q = { kind: 'brief', got: 0, need: 3, n: 0 }; showQ() }; if (S.set) go(); else if (S.mode === 'story') askLevel(S.n, go); else askHard(S.mode === 'tower' ? `Tower floor ${S.n}` : 'Endless night', go) }
  else if (ADULT.includes(d.do) && !grown()) gate('', 'adults');
  else switch (d.do) {
    case 'storyx': { const f = after; after = null; closePanel(); if (f) f(); break } case 'voices': voices(); break; case 'combos': comboBook(); break; case 'auto2': P.auto ^= 1; save(); home(); if (P.auto) talk('I will read everything to you.'); break; case 'easy': P.easy ^= 1; save(); applyEasy(); home(); break; case 'next': afterQ(); break; case 'cancel': if (Q && Q.kind === 'boon') break; if (Q && Q.kind === 'brief') { Q = null; closePanel(); map(); break } Q = null; closePanel(); break; case 'move': moveMenu(); break; case 'delp': askDelete(); break; case 'delyes': deletePlayer(); break; case 'mvcopy': moveCopy(b); break; case 'mvfile': moveFile(b); break; case 'mvread': moveRead(); break; case 'mvadd': moveAdd(0); break; case 'mvswap': moveAdd(1); break; case 'qx': if (G && G.quick && G.quick.done) endQuick(); break; case 'x': closeX(); break; case 'close': { const back = $('box').querySelector('.cbk') && G && !G.over; draft = null; closePanel(); if (back) pause(); break }
    case 'newp': newPlayer(); break; case 'about': ABOUT(); break; case 'editp': newPlayer({ id: P.id, name: P.name, av: P.av }); break; case 'music': P.mus ^= 1; if (played(P)) save(); else local(); musBtns(); if (P.mus) play(music.on); else quiet(); break;
    case 'redo': if (!d.sure) { d.sure = 1; b.textContent = `Tap again to clear the ${LV[P.lv].n} stars. Heroes and coins stay` } else { P.done[P.lv] = {}; P.redo[P.lv] = Date.now(); save(); closePanel(); map() } break;
    case 'makep': { if (draft.id) { P.name = draft.name.trim().slice(0, 16) || P.name; P.av = draft.av; draft = null; save(); closePanel(); if (screen_ === 'me') me(); else home(); break } const p = fresh({ name: (draft.name.trim() || 'Player ' + (ALLP.length + 1)).slice(0, 16), av: draft.av, snd: P.snd, mus: P.mus, spook: P.spook, voice: P.voice }); if (ALLP.length === 1 && !played(ALLP[0])) ALLP = []; ALLP.push(P = p); draft = null; local(); closePanel(); home(); $('ages').previousElementSibling.scrollIntoView({ block: 'start' }); break }
    case 'next1': { const n = reach(); askLevel(n, () => quickStart('story', n)); break } case 'isles': isles(); break; case 'back1': if (S && S.mode === 'story') isle(worldOf(S.n)); else modes(); break; case 'shop': shop(); break; case 'gifts': gifts(); break; case 'gate': gate('', 'gifts'); break; case 'gatein': gateIn(); break; case 'leader': me('lead'); break; case 'me': me(); break; case 'topets': shop('pets'); break; case 'tocloth': model = leader(); shop('cloth'); break;
    case 'gatelost': gateLost(); break;
    case 'gadd': FAM.gifts.push({ id: 'n' + Date.now().toString(36), n: 'New reward', c: 300, w: 1, i: 'gift', on: 1 }); saveFam(); parents(); $('box').scrollTop = $('box').scrollHeight; break; case 'gnew': FAM.pin = ''; saveFam(); gateOpen = 0; gate(); break; case 'gdone': gateOpen = 0; closePanel(); gifts(); break;
    case 'cont': if (P.tab === 'tower') { const n = Math.min(FLOORS, P.floor[P.lv] + 1); askHard(`Tower floor ${n}`, () => quickStart('tower', n)) } else if (P.run && P.run.lv === P.lv) quickStart('endless', 1); else askHard('Endless night', () => quickStart('endless', 1)); break;
    case 'crew': { const n = P.tab === 'story' ? reach() : P.tab === 'tower' ? Math.min(FLOORS, P.floor[P.lv] + 1) : 1; choose(P.tab === 'tower' ? floorTier(n) : P.tab === 'story' ? tierOf(n) : 1, P.tab, n); break } case 'team1': choose(tierOf(reach()), 'story', reach()); break;
    case 'newrun': P.run = null; save(); modes(); break;
    case 'home': home(); break; case 'map': closePanel(); map(); break; case 'pause': pause(); break; case 'adults': gate('', 'adults'); break; case 'gatesum': gateSum(); break;
    case 'again': { const g = G; if (g.mode === 'endless') P.run = null; S = { st: g.mode === 'endless' ? 1 : g.st, mode: g.mode, n: g.mode === 'endless' ? 1 : g.n, team: g.team }; closePanel(); begin(S.st, S.mode, S.n); break } case 'nextst': { const g = G; closePanel(); map(); quickStart(g.mode, g.n + 1); break } case 'team': { const g = G, up = g.over && g.mode !== 'endless' && (g.mode === 'tower' ? P.floor[P.lv] >= g.n && g.n < FLOORS : P.done[P.lv][g.n] && g.n < LAST) ? 1 : 0, n = g.mode === 'endless' ? 1 : g.n + up; closePanel(); choose(g.mode === 'tower' ? floorTier(n) : g.mode === 'story' ? tierOf(n) : 1, g.mode, n); break } case 'book': book(); break; case 'auto': S.team = []; { const a = shuf(mine()), sh = a.filter(k => ['Shooter', 'Lobber', 'Three rows', 'Chaser', 'Slower', 'Fire line', 'Piercer'].includes(DEF[k].job)); S.team = [...new Set([...sh.slice(0, 2), 'tortoise', ...a])].slice(0, TEAM) } say(); pickDraw(); SFX.good(); break;
    case 'anim': P.anim = moves() ? 0 : 1; save(); b.setAttribute('aria-pressed', moves()); live(); break;
    case 'spook': P.spook ^= 1; save(); b.setAttribute('aria-pressed', !!P.spook); if (!b.classList.contains('sw')) b.textContent = `Spooky sounds: ${P.spook ? 'on' : 'off'}`; eerie('howl'); break;
    case 'mus': P.mus ^= 1; save(); b.setAttribute('aria-pressed', !!P.mus); if (!b.classList.contains('sw')) b.textContent = `Music: ${P.mus ? 'on' : 'off'}`; if (P.mus) play(music.on); else quiet(); break;
    case 'full': (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => { (b.querySelector('b') || b).textContent = 'Not here' }); break;
    case 'snd': P.snd ^= 1; save(); b.setAttribute('aria-pressed', !!P.snd); break; case 'snd2': P.snd ^= 1; save(); adults(); break; case 'voice': P.voice ^= 1; save(); adults(); break;
    case 'wipe': if (!d.sure) { d.sure = 1; b.textContent = 'Tap again to erase everything' } else { P.done = [{}, {}, {}, {}]; P.log = {}; P.miss = []; P.streak = 0; P.team = []; P.own = STARTERS.slice(); P.floor = [0, 0, 0, 0]; P.best = [0, 0, 0, 0]; P.run = null; P.coins = 0; P.lore = []; P.combo = []; P.has = []; P.wear = {}; P.glow = {}; P.pet = ''; P.bag = {}; P.star = ''; P.bg = ''; P.wiped = Date.now(); P.guess = [0, 0, 0, 0]; save(); closePanel(); home() }
  }
});
cv.addEventListener('pointerdown', e => {
  if (!G || G.over || G.quick) return; const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; G.key = 0;
  if (G.hand) return place(...cellAt(x, y));
  const s = G.stars.find(s => Math.hypot(XR(s.x, s.y) - x, Y(s.y) - y) < Math.max(36, B.sz * .42)); const foeHit = !s && G.en.find(m => m.weak > 0 && !m.gone && Math.hypot(XR(m.x, m.r) - x, Y(m.r) + B.ch * .4 - y) < Math.max(38, B.sz * .6)); if (foeHit) { foeHit.weak = 0; return quick('weak', foeHit) }
  if (!s) { const o = at(...cellAt(x, y)); if (o) return tip(`${HERO[o.k].f}, ${HERO[o.k].r}`) }
  if (s && s.storm) { G.stars.splice(G.stars.indexOf(s), 1); return quick('storm', s.storm) }
  if (s && s.gift) { G.stars.splice(G.stars.indexOf(s), 1); quick('gift') } else if (s) take(s);
});
addEventListener('keydown', e => {
  if (e.target.id === 'gpin' && e.key === 'Enter') return gateIn(); if (e.target.id === 'gsum' && e.key === 'Enter') return gateSum();
  if (e.key === 'Escape' && !$('ov').hidden) { closeX(); return }
  if (e.key === 'Escape' && screen_ === 'play') { if ($('ov').hidden && !(G && G.quick)) pause(); return }
  if (!$('ov').hidden && Q && /^[1-4]$/.test(e.key)) { const b = $('box').querySelector(`[data-o="${e.key - 1}"]`); if (b) b.click(); return }
  if (G && G.quick && $('ov').hidden && /^[1-4]$/.test(e.key)) { const b = $('quick').querySelector(`[data-q="${e.key - 1}"]`); if (b) b.click(); return }
  if (G && !G.hand && !G.quick && $('ov').hidden && e.key === '?') { const e = G.en.find(e => e.weak > 0 && !e.gone), s = G.stars.find(s => s.storm); if (e) { e.weak = 0; quick('weak', e) } else if (s) { G.stars.splice(G.stars.indexOf(s), 1); quick('storm', s.storm) } return }
  if (!G || !G.hand || !$('ov').hidden) return; const m = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
  if (m) { G.key = 1; G.cur = [Math.max(0, Math.min(G.rows - 1, G.cur[0] + m[0])), Math.max(0, Math.min(G.cols - 1, G.cur[1] + m[1]))]; e.preventDefault() } else if ((e.key === 'Enter' || e.key === ' ') && document.activeElement === cv) { place(...G.cur); e.preventDefault() }
});
document.addEventListener('visibilitychange', () => { if (document.hidden) { hush(); pause() } });
const roPlay = new ResizeObserver(() => { if (G) size() }); roPlay.observe(cv);
const roZoom = new ResizeObserver(() => { if (screen_ === 'isle') pins() }); roZoom.observe($('zoom'));
$('art').innerHTML = sceneSVG('preserveAspectRatio="xMidYMax slice"');
const side = matchMedia('(orientation:landscape)'), frameArt = () => $('art').firstChild.setAttribute('viewBox', side.matches ? '40 0 520 500' : '0 0 800 500'); frameArt(); side.addEventListener('change', frameArt); $('cast').innerHTML = ['lion', 'fox', 'wolf', 'firefly'].map(k => liveTag(k)).join(''); $('foes').innerHTML = ['wildfire', 'governor'].map(k => liveTag(k)).join(''); live();
