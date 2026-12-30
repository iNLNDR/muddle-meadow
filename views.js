/* Lobby backgrounds: three for each island group. The first is the island's traditional building (drawn in art.js), the other two are drawn here.
   Finishing every stage of an island opens its three backgrounds. */
const VIEWN = [['Big-roof house', 'Lake Toba', 'Rainforest night'], ['Stone temple', 'Mount Bromo', 'Jakarta lights'], ['Longhouse', 'Floating market', 'Orangutan forest'], ['Temple gate', 'Komodo bay', 'Kelimutu lakes'], ['Tongkonan house', 'Bunaken reef', 'Phinisi sunset'], ['Baileo hall', 'Clove island', 'Banda night'], ['Honai huts', 'Raja Ampat', 'Snow peak']];
const VIEW = PXV.map(v => v.slice(1)), viewSVG = sceneSVG;
/* an island is safe when every stage was won in at least one age group */
const conquered = i => P.done.some(d => { for (let n = SPAN[i][0]; n <= SPAN[i][1]; n++) if (!d[n]) return false; return true });
const viewNow = () => { const [i, v] = P.bg ? P.bg.split('-').map(Number) : []; return P.bg && conquered(i) ? [i, v] : [worldOf(reach()), 0] };
/* ---------- the player page: leader, clothes, companion and background ---------- */
let mtab = 'lead', mback = 0;
function me(tab = mtab) {
  mtab = tab; if (screen_ !== 'me') show('me'); purse(); const k = leader(), [i, v] = viewNow(), x = xp(), rank = 1 + Math.floor(x / 80);
  $('mename').innerHTML = `${svg(P.av, 44)}<span><b>${esc(P.name)}</b><small>Rank ${rank}, ${RANKS[Math.min(RANKS.length - 1, Math.floor((rank - 1) / 3))]}</small></span>`;
  $('meview').innerHTML = viewSVG('preserveAspectRatio="xMidYMax slice"', i, v) + `<div class="mh">${P.glow[k] ? `<span class="glow" style="--g:${AURAS[P.glow[k]][3]}"></span>` : ''}${liveTag(k)}</div>${P.pet ? `<div class="mp">${liveTag(P.pet)}</div>` : ''}<div class="mr"><b>${DEF[k].n}</b><small>${VIEWN[i][v]}</small></div>`;
  $('meview').firstChild.setAttribute('viewBox', '40 60 560 440');
  live(); document.querySelectorAll('[data-mtab]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mtab === tab));
  const card = (at, on, art, n, t = '', lock) => `<button class="mcd ${on ? 'on' : ''} ${lock ? 'lk' : ''}" ${at} aria-pressed="${!!on}">${art}<b>${n}</b>${t ? `<small>${t}</small>` : ''}${lock ? `<i class="lkb">${ic('lock', 24)}</i>` : ''}</button>`;
  const none = `<svg viewBox="0 0 100 100" width="64" height="64" aria-hidden="true"><circle cx="50" cy="50" r="34" fill="none" stroke="#8d83b0" stroke-width="8"/><path d="M27 73L73 27" stroke="#8d83b0" stroke-width="8"/></svg>`, own = l => Object.entries(l).filter(([id]) => P.has.includes(id));
  $('megrid').className = 'mg ' + tab;
  $('megrid').innerHTML = tab === 'lead' ? P.own.map(h => card(`data-mlead="${h}"`, h === k, liveBox(h, 84), DEF[h].n, DEF[h].job)).join('')
    : tab === 'pet' ? card('data-mpet=""', !P.pet, none, 'No companion') + Object.entries(PETS).map(([id, [n, t, c]]) => P.has.includes(id) ? card(`data-mpet="${id}"`, P.pet === id, svg(id, 84), n, 'Yours') : card('data-do="topets"', 0, svg(id, 84), n, `${c} coins in the shop`, 1)).join('')
    : tab === 'wear' ? `<p class="mn">Clothes and glow for ${DEF[k].n}. Tap to wear it.</p>` + card('data-mwear=""', !P.wear[k], none, 'No cloth') + own(CLOTHS).map(([id, [n]]) => card(`data-mwear="${id}"`, P.wear[k] === id, `<svg viewBox="26 46 48 40" width="84" height="70" aria-hidden="true">${drape(id)}</svg>`, n)).join('') + card('data-mglow=""', !P.glow[k], none, 'No glow') + own(AURAS).map(([id, [n, , , c]]) => card(`data-mglow="${id}"`, P.glow[k] === id, `<span class="orb" style="--g:${c}"></span>`, n)).join('') + card('data-do="tocloth"', 0, ic('shop', 64), 'Get more', 'Open the shop')
    : card('data-mbg=""', !P.bg, `<span class="th">${sceneSVG('preserveAspectRatio="xMidYMid slice"', worldOf(reach()))}</span>`, 'Follow my journey', 'Changes with your level') + ISLE.map((s, n) => { const o = conquered(n); return `<h3 class="mn">${s.n}<small>${o ? 'Island safe! Choose one' : `Win all ${SPAN[n][1] - SPAN[n][0] + 1} stages to open these`}</small></h3>` + VIEWN[n].map((t, j) => card(o ? `data-mbg="${n}-${j}"` : 'disabled', P.bg === n + '-' + j, `<span class="th">${viewSVG('preserveAspectRatio="xMidYMid slice"', n, j)}</span>`, t, '', !o)).join('') }).join('');
}
function meSet(f) { const e = $('megrid'), y = e.scrollTop; f(); SFX.place(); save(); me(); e.scrollTop = y }
