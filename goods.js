/* What coins can buy. Heroes sold here cannot be recruited any other way. */
const PREMIUM = { nurse: 350, brave: 400, spice: 500, sultan: 650, queen: 700, gajah: 900 };
const CLOTHS = {
  flag: ['Red and white sash', 'The colours of the Indonesian flag', 80], ulos: ['Ulos', 'Woven by the Batak people of North Sumatra and given as a blessing', 150], songket: ['Songket', 'Palembang cloth with shining gold or silver thread', 200],
  batik: ['Batik', 'Patterns drawn with hot wax, then dyed. Loved in Java and all over Indonesia', 150], sasirangan: ['Sasirangan', 'Tied and dyed by the Banjar people of South Kalimantan', 150], ikat: ['Ikat', 'From Sumba. The threads are tied and dyed before weaving', 180],
  lipa: ['Bugis silk', 'A bright checked silk sarong from South Sulawesi', 180], tanimbar: ['Tanimbar weaving', 'Striped cloth from the Tanimbar Islands in Maluku', 180], bark: ['Bark cloth', 'Made from tree bark and painted, near Lake Sentani in Papua', 180]
};
const AURAS = { jasmine: ['Jasmine petals', 'White jasmine, or melati, is a national flower', 220, '#ffffff'], ember: ['Volcano embers', 'Indonesia has more than 100 active volcanoes', 260, '#ff8a3a'], ocean: ['Ocean glow', 'Indonesia has more than 17,000 islands', 260, '#6fd8f0'], firefly: ['Fireflies', 'They light up mangrove trees at night', 300, '#d8ff6a'], storm: ['Storm light', 'For heroes who strike like lightning', 400, '#c9a0ff'] };
const PETS = {
  anoa: ['Anoa', 'A tiny buffalo that lives only in Sulawesi and Buton', 250], orang: ['Orangutan', 'Its name means person of the forest', 300], tiger: ['Sumatran tiger', 'The smallest tiger, and very rare', 350], kakatua: ['Seram cockatoo', 'A pink-white parrot from Seram in Maluku', 300],
  rhino: ['Javan rhino', 'Wild ones live only in Ujung Kulon, in the west of Java', 400], komodo: ['Komodo dragon', 'The largest lizard on Earth', 400], cendra: ['Bird of paradise', 'Cenderawasih, the famous dancing bird of Papua', 450]
};
const ITEMS = { pouch: ['Spark pouch', '15 sparks at once', 25], jamu: ['Jamu', 'A herbal drink. Heals every hero on the field', 30], drum: ['Kentongan', 'A wooden alarm drum. Stuns every Muddle for 3 seconds', 35], lamp: ['Spare lamps', 'Brings back every used lamp cart', 40], moon: ['Moon jar', 'Fills the Moonbeam', 50] };
const svgi = (d, s = 28) => `<svg viewBox="0 0 48 48" width="${s}" height="${s}" aria-hidden="true"><g stroke="#120f1f" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round">${d}</g></svg>`;
const ICON = {
  coin: '<circle cx="24" cy="24" r="19" fill="#ffc93a"/><circle cx="24" cy="24" r="12.500" fill="#e89f1a"/><path d="M24 15l2.600 6 6.400.500-5 4.200 1.600 6.300-5.600-3.500-5.600 3.500 1.600-6.300-5-4.200 6.400-.500z" fill="#fff0a8"/>',
  star: '<path d="M24 4l6 13 14 1.500-10.500 9.500 3 14L24 35l-12.500 7 3-14L4 18.500 18 17z" fill="#ffd84a"/>',
  gear: '<path d="M20 4h8l1 6 5 2 5-3 5 6-4 5 1 4 5 3-3 8-6-1-4 4 0 6h-9l-2-6-5-2-5 3-6-6 3-5-2-5-5-3 3-8 6 1 3-4z" fill="#b9b0dc"/><circle cx="24" cy="24" r="7" fill="#2a2145"/>',
  play: '<path d="M14 8l26 16-26 16z" fill="#fff"/>', map: '<path d="M4 12l13-5 14 5 13-5v29l-13 5-14-5-13 5z" fill="#6fc0a0"/><path d="M17 7v29M31 12v29" fill="none"/><path d="M8 30q6-10 12-6t9-3 10-6" fill="none" stroke="#c9442e" stroke-dasharray="3 4"/>',
  tower: '<path d="M14 44V16h20v28z" fill="#8a80b0"/><path d="M11 16V7h5v4h5V7h6v4h5V7h5v9z" fill="#a99fd0"/><path d="M20 44V34q4-6 8 0v10z" fill="#2a2145"/>', moon: '<path d="M30 5Q12 8 12 25t18 18Q8 48 5 25T30 5z" fill="#ffe9a0"/><path d="M36 12l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#fff"/>',
  shop: '<path d="M7 20h34v23H7z" fill="#e2b070"/><path d="M4 20L9 6h30l5 14q-3 5-7 0-3 5-7 0-3 5-6 0-3 5-7 0-3 5-7 0-3 5-6 0z" fill="#e8534a"/><path d="M27 28h9v15h-9z" fill="#5a3a2a"/><path d="M12 28h10v8H12z" fill="#bfe8f0"/>',
  gift: '<path d="M7 22h34v21H7z" fill="#e8534a"/><path d="M4 14h40v9H4z" fill="#ff7a6a"/><path d="M20 14h8v29h-8z" fill="#ffd84a"/><path d="M24 14Q12 14 14 6t10 8Q26-2 34 6T24 14z" fill="#ffd84a"/>',
  book: '<path d="M6 8q10-4 18 3 8-7 18-3v31q-10-4-18 3-8-7-18-3z" fill="#f4efe2"/><path d="M24 11v31" fill="none"/><path d="M11 17q5-1 8 1M11 24q5-1 8 1M29 18q4-2 8-1M29 25q4-2 8-1" fill="none" stroke-width="2"/>',
  team: '<circle cx="15" cy="17" r="7" fill="#c98a5a"/><circle cx="33" cy="17" r="7" fill="#8a5a38"/><path d="M3 42q0-15 12-15t12 15z" fill="#4aa06a"/><path d="M21 42q0-15 12-15t12 15z" fill="#4a7ac0"/>',
  bag: '<path d="M10 18h28l4 25H6z" fill="#b8763a"/><path d="M16 18q0-13 8-13t8 13" fill="none"/><path d="M18 27h12v8H18z" fill="#ffd84a"/>', lock: '<path d="M10 21h28v22H10z" fill="#ffd84a"/><path d="M15 21v-6q0-10 9-10t9 10v6" fill="none" stroke-width="4"/><circle cx="24" cy="31" r="3" fill="#120f1f"/>',
  game: '<path d="M12 14h24q9 2 10 18 0 8-6 6l-7-7H15l-7 7q-6 2-6-6 1-16 10-18z" fill="#6a7ae0"/><path d="M14 19v8M10 23h8" fill="none" stroke="#fff" stroke-width="3"/><circle cx="33" cy="20" r="2.500" fill="#ffd84a"/><circle cx="37" cy="26" r="2.500" fill="#ff7a6a"/>',
  ice: '<path d="M14 24h20L24 45z" fill="#d9a05a"/><path d="M12 25q-3-8 5-10 1-10 8-10t8 10q7 2 4 10-3 4-6 0-3 4-7 0-3 4-6 0-3 4-6 0z" fill="#ff9fc0"/><circle cx="25" cy="5" r="3" fill="#e8534a"/>',
  brick: '<path d="M5 20h38v22H5z" fill="#e8534a"/><path d="M9 12h8v8H9zM20 12h8v8h-8zM31 12h8v8h-8z" fill="#ff7a6a"/>', film: '<path d="M5 18h38v25H5z" fill="#5a5678"/><path d="M5 18L41 7l2 8L9 25z" fill="#f4f2fb"/><path d="M14 15l4 7M24 12l4 7M34 9l4 7" fill="none"/>',
  park: '<path d="M22 28h5v16h-5z" fill="#8a5a34"/><path d="M8 24q-4-11 7-12 9-14 18 0 11 1 7 12-6 9-16 6-10 3-16-6z" fill="#5fb05a"/>', food: '<circle cx="25" cy="26" r="16" fill="#f4f2fb"/><circle cx="25" cy="26" r="9" fill="#ffb04a"/><path d="M4 8v12q3 4 5 0V8M6.500 22v20" fill="none"/>', bed: '<path d="M4 14v28M4 34h40v8M44 34q0-10-12-10H18v10" fill="#7a9ae0"/><circle cx="11" cy="27" r="4.500" fill="#f4f2fb"/>'
};
const ic = (k, s) => svgi(ICON[k] || ICON.gift, s);
const GIFTS = [ // suggestions a grown-up can change: name, coins, times a week, picture, on
  ['30 minutes of game time', 250, 3, 'game', 1], ['An ice cream', 300, 1, 'ice', 1], ['Choose what we eat for dinner', 350, 1, 'food', 1], ['One more bedtime story', 100, 5, 'book', 1], ['Stay up 15 minutes later', 200, 2, 'bed', 1], ['A trip to the park', 500, 1, 'park', 1], ['Family film night', 600, 1, 'film', 1], ['A building brick set', 3000, 1, 'brick', 1]];

