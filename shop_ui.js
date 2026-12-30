/* ---------- the family list of real rewards, shared by every player ---------- */
const FKEY = 'muddle-meadow-family', newFam = () => ({ pin: '', ts: 0, gifts: GIFTS.map(([n, c, w, i, on], x) => ({ id: 'g' + x, n, c, w, i, on })) });
function tidyFam(o) { const f = newFam(); if (!o || typeof o !== 'object') return f; f.pin = String(o.pin || '').slice(0, 80); f.ts = num(o.ts, 0, 9e15); if (Array.isArray(o.gifts)) f.gifts = o.gifts.slice(0, 24).map((g, i) => ({ id: String(g.id || 'x' + i).replace(/[^a-z0-9]/gi, '').slice(0, 20), n: String(g.n || '').slice(0, 40), c: Math.round(num(g.c, 1, 99999, 100)), w: Math.round(num(g.w, 1, 50, 1)), i: ICON[g.i] ? g.i : 'gift', on: g.on ? 1 : 0 })); return f }
let FAM = newFam(); try { const f = JSON.parse(localStorage.getItem(FKEY)); if (f) FAM = tidyFam(f) } catch { }
function saveFam() { FAM.ts = Date.now(); try { localStorage.setItem(FKEY, JSON.stringify(FAM)) } catch { } cloud.pushAs('family', FAM) }
const RANK = { asked: 0, ok: 1, no: 1, done: 2 };
function joinClaims(a, b) { const m = new Map(); for (const c of [...(a || []), ...(b || [])]) { const o = m.get(c.id); if (!o) m.set(c.id, { ...c }); else { if (RANK[c.st] > RANK[o.st]) o.st = c.st; o.back = o.back || c.back } } return [...m.values()].sort((x, y) => y.at - x.at).slice(0, 60) }
function settle() { let n = 0; for (const c of P.claims) if (c.st === 'no' && !c.back) { c.back = 1; P.coins += c.c; n += c.c } if (n) save(); return n } // coins come back when a grown-up says no
const lately = (p, id) => p.claims.filter(c => c.g === id && c.st !== 'no' && Date.now() - c.at < 7 * 864e5).length;
const SAYS = { asked: 'Waiting for a grown-up', ok: 'Approved! Go and enjoy it', no: 'Not this time. Your coins came back', done: 'Enjoyed' };

/* ---------- screens ---------- */
const purse = () => { document.querySelectorAll('[data-purse]').forEach(e => { e.innerHTML = ic('coin', 24) + `<b>${P.coins}</b>` }) };
let stab = 'heroes', model = 'frog';
function shop(tab = stab) {
  stab = tab; show('shop'); if (!P.own.includes(model)) model = P.star || 'frog'; purse();
  document.querySelectorAll('[data-stab]').forEach(b => b.setAttribute('aria-pressed', b.dataset.stab === tab));
  const has = k => P.has.includes(k), tag = (own, on, c) => own ? `<em class="${on ? 'on' : ''}">${on ? 'In use' : 'Yours'}</em>` : `<em class="pr">${ic('coin', 20)}${c}</em>`;
  const card = (key, pic, n, t, own, on, c) => `<button class="ware ${on ? 'on' : ''}" data-ware="${key}">${pic}<b>${n}</b><small>${t}</small>${tag(own, on, c)}</button>`;
  const who = `<div class="models" aria-label="Choose a hero to dress">${P.own.map(k => `<button data-model="${k}" aria-pressed="${k === model}" aria-label="${DEF[k].n}">${svg(k, 58)}</button>`).join('')}</div>`;
  const view = `<div class="view">${P.glow[model] ? `<span class="glow" style="--g:${AURAS[P.glow[model]][3]}"></span>` : ''}${svg(model, 150)}<b>${DEF[model].n}</b></div>`;
  $('wares').className = 'wares ' + tab;
  $('wares').innerHTML = tab === 'heroes' ? Object.entries(PREMIUM).map(([k, c]) => card('h:' + k, svg(k, 108), HERO[k].f, `${heroStat(k)}${DEF[k].job}. ${DEF[k].t}`, P.own.includes(k), false, c)).join('')
    : tab === 'cloth' ? view + who + Object.entries(CLOTHS).map(([k, [n, t, c]]) => card('c:' + k, `<svg viewBox="26 46 48 40" width="92" height="76" aria-hidden="true">${drape(k)}</svg>`, n, t, has(k), P.wear[model] === k, c)).join('')
    : tab === 'aura' ? view + who + Object.entries(AURAS).map(([k, [n, t, c, col]]) => card('a:' + k, `<span class="orb" style="--g:${col}"></span>`, n, t, has(k), P.glow[model] === k, c)).join('')
    : tab === 'pets' ? Object.entries(PETS).map(([k, [n, t, c, w]]) => card('p:' + k, svg(k, 124) + `<i class="from">${w}</i>`, n, t, has(k), P.pet === k, c)).join('')
    : Object.entries(ITEMS).map(([k, [n, t, c]]) => `<button class="ware" data-ware="i:${k}">${itemPic(k, 74)}<b>${n}</b><small>${t}</small><em class="pr">${ic('coin', 20)}${c}</em>${P.bag[k] ? `<i class="cnt">You have ${P.bag[k]}</i>` : ''}</button>`).join('');
  $('shoptip').textContent = { heroes: 'Special heroes. They join only for coins.', cloth: 'Choose a hero, then tap a cloth to wear it or take it off.', aura: 'Choose a hero, then tap a glow to wear it or take it off.', pets: 'A companion walks with you and finds 3 sparks every 20 seconds.', items: 'Use items from the bag during a battle, up to 3 each time.' }[tab];
}
const itemPic = (k, s) => svgi({ pouch: '<path d="M14 16h20q10 12 6 24H8Q4 28 14 16z" fill="#8a5a9a"/><path d="M13 9h22l-3 8H16z" fill="#a878ba"/><path d="M24 22l2 6 6 1-5 3 1 6-4-3-4 3 1-6-5-3 6-1z" fill="#b6ff8a"/>', jamu: '<path d="M18 5h12v9l5 7v22H13V21l5-7z" fill="#cfe8e0"/><path d="M13 25h22v18H13z" fill="#d9a02a"/><path d="M17 2h14v6H17z" fill="#8a5a34"/>', drum: '<path d="M16 5h16v38H16z" fill="#a8703a"/><path d="M22 13h4v22h-4z" fill="#2a1a12"/><path d="M35 30l9-12" fill="none" stroke-width="4"/>', lamp: '<path d="M14 14h20l3 24H11z" fill="#3a3550"/><path d="M17 18h14l2 16H15z" fill="#b6ff8a"/><path d="M17 14q7-14 14 0" fill="none" stroke-width="3"/>', moon: '<path d="M13 14h22q7 14 3 28H10Q6 28 13 14z" fill="#7a90d0"/><path d="M12 7h24v8H12z" fill="#a0b4ea"/><path d="M27 20q-9 1-9 9t9 8q-13 2-13-8t13-9z" fill="#fff6c0"/>' }[k], s);
function buy(ware, sure) {
  const [t, k] = ware.split(':'), info = t === 'h' ? [HERO[k].f, '', PREMIUM[k]] : { c: CLOTHS, a: AURAS, p: PETS, i: ITEMS }[t][k], c = info[2], own = t === 'h' ? P.own.includes(k) : t !== 'i' && P.has.includes(k);
  if (own) { // already yours: use it, or put it away
    if (t === 'h') return story(k, () => shop()); if (t === 'c') { P.wear[model] = P.wear[model] === k ? '' : k; reDress(model) } if (t === 'a') P.glow[model] = P.glow[model] === k ? '' : k; if (t === 'p') P.pet = P.pet === k ? '' : k; SFX.place(); sfx('coin'); save(); return keepScroll(shop);
  }
  if (t === 'i' && (P.bag[k] || 0) >= 9) { $('shoptip').textContent = `Your bag is full of ${info[0]}. Use some first.`; return }
  if (P.coins < c) { SFX.bad(); return panel(`<div class="end"><h2>${esc(info[0])}</h2><p>This costs <b>${c} coins</b> and you have ${P.coins}. You need ${c - P.coins} more. Win battles, answer questions and learn hero stories to earn them.</p><button class="go" data-do="close">OK</button></div>`) }
  if (!sure) return panel(`<div class="end"><div class="endart">${t === 'h' || t === 'p' ? svg(k, 120) : t === 'i' ? itemPic(k, 90) : t === 'c' ? `<svg viewBox="26 46 48 40" width="120" height="98" aria-hidden="true">${drape(k)}</svg>` : `<span class="orb" style="--g:${AURAS[k][3]}"></span>`}</div><h2>${esc(info[0])}</h2>${t === 'h' ? heroStat(k) : ''}<p>Buy this for <b>${c} coins</b>? You will have ${P.coins - c} left.</p><button class="go" data-buy="${ware}">Buy</button><button class="alt" data-do="close">Not now</button></div>`);
  P.coins -= c; if (t === 'h') P.own.push(k); else if (t === 'i') P.bag[k] = (P.bag[k] || 0) + 1; else P.has.push(k); if (t === 'c') { P.wear[model] = k; reDress(model) } if (t === 'a') P.glow[model] = k; if (t === 'p') P.pet = k;
  save(); closePanel(); flourish(R(7)); keepScroll(shop); confetti($('shop').querySelector(`[data-ware="${ware}"]`) || $('wares')); if (t === 'h') story(k, () => shop());
}
const keepScroll = f => { const e = $('wares'), y = e.scrollTop; f(); e.scrollTop = y };
function reDress(k) { WEAR = P.wear; dress(k) }
function dressAll() { const old = WEAR; WEAR = P.wear; for (const k in HERO) if ((old[k] || '') !== (WEAR[k] || '') || !dressAll.once) if (WEAR[k] || old[k]) dress(k); dressAll.once = 1 }

/* ---------- real rewards ---------- */
function gifts() {
  show('gifts'); const back = settle(); purse(); const list = FAM.gifts.filter(g => g.on);
  $('giftlist').innerHTML = (back ? `<p class="note">${back} coins came back to you.</p>` : '') + (list.length ? list.map(g => { const used = lately(P, g.id), full = used >= g.w, can = P.coins >= g.c; return `<button class="prize ${can && !full ? 'can' : ''}" data-ask="${g.id}" ${full ? 'disabled' : ''}>${ic(g.i, 60)}<span><b>${esc(g.n)}</b><small>${full ? 'Enough for this week' : can ? 'You can ask for this!' : `${g.c - P.coins} more coins to go`}</small><i class="bar2"><u style="width:${Math.min(100, P.coins / g.c * 100)}%"></u></i></span><em class="pr">${ic('coin', 20)}${g.c}</em></button>` }).join('') : '<p class="note">No rewards yet. Ask a grown-up to add some.</p>');
  $('tickets').innerHTML = P.claims.length ? P.claims.slice(0, 12).map(c => `<div class="ticket ${c.st}">${ic(c.i, 40)}<span><b>${esc(c.n)}</b>${SAYS[c.st]}</span></div>`).join('') : '<p class="note">Your tickets will show up here.</p>';
  const n = ALLP.reduce((s, p) => s + p.claims.filter(c => c.st === 'asked').length, 0); $('gate').textContent = n ? `Grown-ups: ${n} waiting for you` : 'Grown-ups: change the rewards';
}
function ask(id, sure) {
  const g = FAM.gifts.find(g => g.id === id); if (!g) return; if (P.coins < g.c) { SFX.bad(); return panel(`<div class="end"><div class="endart">${ic(g.i, 90)}</div><h2>${esc(g.n)}</h2><p>You need ${g.c - P.coins} more coins. Keep going!</p><button class="go" data-do="close">OK</button></div>`) }
  if (!sure) return panel(`<div class="end"><div class="endart">${ic(g.i, 90)}</div><h2>${esc(g.n)}</h2><p>Ask for this with <b>${g.c} coins</b>? A grown-up has to say yes. If they say no, your coins come back.</p><button class="go" data-asky="${id}">Ask for it</button><button class="alt" data-do="close">Not now</button></div>`);
  if (lately(P, id) >= g.w) return closePanel(); P.coins -= g.c; P.claims.unshift({ id: Date.now().toString(36) + R(1e5), g: id, n: g.n, c: g.c, i: g.i, at: Date.now(), st: 'asked', back: 0 }); P.claims = P.claims.slice(0, 60); save(); flourish(R(7));
  panel(`<div class="end"><div class="bigticket">${ic(g.i, 84)}<b>${esc(g.n)}</b><span>for ${esc(P.name)}</span></div><p>Show this ticket to a grown-up. They can say yes under <b>Grown-ups</b> on the rewards page.</p><button class="go" data-do="close">Great!</button></div>`); gifts();
}
async function scramble(t) { try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('muddle-meadow ' + t)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('') } catch { let h = 7; for (const c of 'mm' + t) h = (h * 31 + c.charCodeAt(0)) >>> 0; return 'x' + h.toString(36) } }
/* One 4-digit code protects everything for grown-ups: rewards, progress, moving, resetting and deleting. The page locks again when it is closed. */
let gateOpen = 0, gateTo = 'gifts', sum = null;
const grown = () => gateOpen > Date.now(), enter = () => (gateTo === 'adults' ? adults : parents)();
function gate(msg = '', to = gateTo) {
  gateTo = to; if (grown()) return enter(); const first = !FAM.pin;
  panel(`<div class="end"><h2>For grown-ups</h2><p>${first ? 'Choose a 4-digit code. It keeps children away from rewards, resetting and deleting. Do not use the code of a bank card or phone.' : 'Type your 4-digit grown-up code.'}</p><label for="gpin">Grown-up code</label><input id="gpin" type="password" inputmode="numeric" maxlength="4" autocomplete="off"><p id="gmsg" role="alert">${msg}</p><button class="go" data-do="gatein">${first ? 'Save code' : 'Open'}</button>${first ? '' : '<button class="alt" data-do="gatelost">I forgot the code</button>'}<button class="alt" data-do="close">Cancel</button></div>`); $('gpin').focus();
}
async function gateIn() { const v = $('gpin').value; if (!/^\d{4}$/.test(v)) { $('gmsg').textContent = 'Please type 4 digits.'; return } const h = await scramble(v); if (!FAM.pin) { FAM.pin = h; saveFam() } else if (FAM.pin !== h) { $('gpin').value = ''; $('gmsg').textContent = 'That code is not right.'; SFX.bad(); return } gateOpen = Date.now() + 10 * 6e4; enter() }
function gateLost(msg = '') { // a sum that is easy with a calculator and hard for a child in a hurry
  sum = [rint(23, 89), rint(23, 89)]; panel(`<div class="end"><h2>Forgot the code?</h2><p style="padding:0 44px">Solve this to choose a new code. You may use a calculator. Waiting reward requests are cancelled and the coins go back.</p><label for="gsum">${sum[0]} × ${sum[1]} = ?</label><input id="gsum" inputmode="numeric" maxlength="5" autocomplete="off"><p id="gmsg" role="alert">${msg}</p><button class="go" data-do="gatesum">Check</button><button class="alt" data-do="close">Cancel</button></div>`); $('gsum').focus();
}
function gateSum() {
  if (!sum) return; if (+$('gsum').value !== sum[0] * sum[1]) { SFX.bad(); return gateLost('That is not right. Here is a new one.') } sum = null;
  FAM.pin = ''; saveFam(); ALLP.forEach(p => { let n = 0; p.claims.forEach(c => { if (c.st === 'asked') { c.st = 'no'; n++ } }); if (n) { p.ts = Date.now(); cloud.push(p) } }); local(); gate('The old code is gone. Choose a new one.');
}
function parents() {
  const wait = ALLP.flatMap(p => p.claims.filter(c => c.st === 'asked' || c.st === 'ok').map(c => ({ p, c })));
  panel(`<div class="end left fam adm"><h2>Rewards for grown-ups</h2><h3>Requests</h3>${wait.length ? wait.map(({ p, c }) => `<div class="req">${ic(c.i, 44)}<span><b>${esc(c.n)}</b>${esc(p.name)}, ${c.c} coins, ${new Date(c.at).toLocaleDateString([], { day: 'numeric', month: 'short' })}</span>${c.st === 'asked' ? `<button class="yes2" data-claim="${p.id}|${c.id}|ok">Yes</button><button class="no2" data-claim="${p.id}|${c.id}|no">No</button>` : `<button class="yes2" data-claim="${p.id}|${c.id}|done">Given</button>`}</div>`).join('') : '<p>Nothing is waiting.</p>'}
  <h3>Your reward list</h3><p>Change the name, the price in coins, and how many times a week each child can ask. A level earns about 20 to 150 coins the first time. Changes save by themselves.</p>
  <div class="edit">${FAM.gifts.map(g => `<div class="gr"><button class="tick" data-gon="${g.id}" aria-pressed="${!!g.on}" aria-label="Show ${esc(g.n)}">${g.on ? 'On' : 'Off'}</button><label>Reward<input id="gn-${g.id}" data-gf="n" maxlength="40" value="${esc(g.n)}"></label><label>Coins<input id="gc-${g.id}" data-gf="c" inputmode="numeric" maxlength="5" value="${g.c}"></label><label>A week<input id="gw-${g.id}" data-gf="w" inputmode="numeric" maxlength="2" value="${g.w}"></label><button class="no2" data-gdel="${g.id}">Remove</button></div>`).join('')}</div>
  <button class="alt" data-do="gadd">Add a reward</button><button class="alt" data-do="gnew">Change the code</button><button class="go" data-do="gdone">Done</button></div>`);
}
document.addEventListener('change', e => { const f = e.target.dataset && e.target.dataset.gf; if (!f) return; const g = FAM.gifts.find(g => g.id === e.target.id.slice(3)); if (!g) return; if (f === 'n') g.n = e.target.value.trim().slice(0, 40) || g.n; else g[f] = Math.round(num(e.target.value, 1, f === 'c' ? 99999 : 50, g[f])); e.target.value = g[f]; saveFam() });
function claimSet(s) { const [pid, cid, st] = s.split('|'), p = ALLP.find(p => p.id === pid), c = p && p.claims.find(c => c.id === cid); if (!c) return; c.st = st; if (p === P) settle(); p.ts = Date.now(); local(); cloud.push(p); const y = $('box').scrollTop; parents(); $('box').scrollTop = y }

/* ---------- start ---------- */
if (navigator.standalone || matchMedia('(display-mode:standalone),(display-mode:minimal-ui)').matches) document.documentElement.classList.add('app'); // opened from the Home Screen
document.querySelectorAll('[data-ic]').forEach(e => { e.innerHTML = ic(e.dataset.ic, 34) }); $('gear').innerHTML = ic('gear', 32); dressAll();
function start(s) { // opens where the last player left off
  if (s && s.P) { const p = tidy(s.P), i = ALLP.findIndex(x => x.id === p.id); if (i < 0) ALLP.push(p); else ALLP[i] = p; P = p }
  if (s && s.scr ? s.scr !== 'home' : played(P)) map(); else home(); if (s && s.draft) { home(); newPlayer(s.draft) } cloud.start(); READ.start();
}
window.claude?.hot?.snapshot?.(() => ({ P, scr: screen_, draft }));
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
