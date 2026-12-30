/* Small pictures used in questions, written as :name: in the text. */
const PICS = {}; for (const n in PXP) PICS[n] = pxi(PXP[n], 108, 104, -4, -4, 0);
const picOf = n => `<svg class="ico" xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 108 104" width="1em" height="1em" role="img" aria-label="${n.replace(/\d/, '')}">${PICS[n]}</svg>`;
const drawPics = t => t && t.replace(/:([a-z]+\d?):/g, (m, n) => PICS[n] ? picOf(n) : m);
