#!/usr/bin/env node
/*
 * build-na.js: writes tools/slushies-src/na.json (Writer NA's 30 non-alcoholic slushies) from na-recipes.js.
 *   node tools/slushies-src/build-na.js
 * Sugar % comes from tools/slushies.js `calc`; nothing is worked out by hand. Each mix item renders its own
 * ingredient line ("1 1/4 cups (10 oz) fresh lime juice ..."), so `mix` and `i` can't disagree.
 * Nutrition per serving is an estimate from the per-fl-oz table below (typical US labels / USDA).
 */
'use strict';
const path = require('path'), fs = require('fs'), crypto = require('crypto');
const REPO = path.join(__dirname, '..', '..');
const T = require('../slushies.js');

// Nutrition per fl oz: [kcal, protein g, carb g, fat g]. Typical US labels / USDA, rounded.
const NUT = {
  'simple syrup': [64, 0, 16.4, 0], 'honey syrup': [68, 0, 17.5, 0], 'agave syrup': [84, 0, 21.5, 0],
  'grenadine': [100, 0, 26, 0], 'flavoring syrup': [80, 0, 19.5, 0], 'cream of coconut': [120, 0.5, 20, 4.5],
  'sweetened condensed milk': [130, 3, 22, 3], 'chocolate syrup': [100, 1, 24, 0],
  'frozen limeade concentrate': [72, 0, 18.5, 0], 'frozen orange juice concentrate': [55, 0.8, 13, 0],
  'maple syrup': [104, 0, 27, 0],
  'lemon juice': [7, 0.1, 2.1, 0], 'lime juice': [7.5, 0.1, 2.5, 0], 'orange juice': [14, 0.2, 3.3, 0],
  'pineapple juice': [16, 0.1, 3.9, 0], 'apple juice': [14.5, 0, 3.6, 0], 'apple cider': [15, 0, 3.6, 0],
  'grapefruit juice': [12, 0.2, 2.8, 0], 'grape juice': [18, 0.1, 4.6, 0], 'cranberry juice cocktail': [17, 0, 4.2, 0],
  'pomegranate juice': [17, 0, 4.1, 0], 'guava nectar': [16, 0, 4.1, 0], 'passion fruit nectar': [16, 0, 4.1, 0],
  'peach nectar': [17, 0, 4.3, 0], 'pear nectar': [18, 0, 4.5, 0],
  'strawberry puree': [10, 0.2, 2.4, 0.1], 'raspberry puree': [15, 0.3, 3.5, 0.1], 'blueberry puree': [17, 0.2, 4.3, 0.1],
  'mango puree': [18, 0.2, 4.5, 0.1], 'peach puree': [12, 0.3, 3, 0.1], 'banana puree': [27, 0.3, 7, 0.1],
  'cherry puree': [19, 0.3, 4.8, 0.1], 'watermelon puree': [9, 0.2, 2.3, 0], 'kiwi puree': [18, 0.3, 4.3, 0.2],
  'honeydew puree': [11, 0.2, 2.8, 0], 'cucumber juice': [4, 0.2, 0.8, 0],
  'root beer': [13, 0, 3.4, 0], 'brewed tea': [0.3, 0, 0, 0], 'hibiscus infusion': [1, 0, 0.2, 0],
  'brewed coffee': [0.3, 0, 0, 0], 'cold brew coffee': [0.5, 0, 0, 0], 'chai concentrate': [14, 0, 3.6, 0],
  'whole milk': [18.6, 1, 1.5, 1], 'half and half': [39, 0.9, 1.3, 3.5], 'coconut milk': [55, 0.6, 0.8, 5.7],
  'vanilla ice cream': [52, 0.9, 6, 2.8], 'water': [0, 0, 0, 0],
};

const Q = { 0: '', 0.25: '1/4', 0.5: '1/2', 0.75: '3/4' };
function cups(oz) {
  const q = oz / 8, w = Math.floor(q), f = q - w;
  if (!(f in Q)) return oz < 8 ? `${oz * 2} tbsp (${oz} oz)` : cups(oz - 1).replace(/ \(\d+ oz\)$/, ` plus 2 tbsp (${oz} oz)`); // 89 oz -> 11 cups plus 2 tbsp
  const s = [w || '', Q[f]].filter(Boolean).join(' ');
  return `${s} ${q > 1 ? 'cups' : 'cup'} (${oz} oz)`;
}
function quarter(x) { const r = Math.round(x * 4) / 4, w = Math.floor(r), f = r - w; return [w || '', Q[f]].filter(Boolean).join(' ') || '1/4'; }
// 1 cup sugar + 1 cup water makes about 1 1/2 cups (12 oz) of syrup.
const syr = oz => `simple syrup (about ${quarter(oz / 12)} cup${oz / 12 > 1.1 ? 's' : ''} each of sugar and water, dissolved and cooled)`;
// x(oz, key, text): a liquid that goes into the vessel.
const x = (oz, s, text, n) => ({ oz, s, text, n: n || s });

function build(r) {
  const i = [], mix = [];
  for (const l of r.lines) {
    if (typeof l === 'string') { i.push(l); continue; }
    mix.push({ n: l.n, oz: l.oz, s: l.s, line: i.length });
    i.push(`${cups(l.oz)} ${l.text}`);
  }
  const rec0 = { mix };
  const c = T.calc(rec0);
  const serv = Math.floor(c.oz / 8);
  let k = 0, p = 0, cb = 0, f = 0;
  for (const m of mix) { const n = NUT[m.s]; if (!n) throw new Error('no NUT for ' + m.s); k += n[0] * m.oz; p += n[1] * m.oz; cb += n[2] * m.oz; f += n[3] * m.oz; }
  k += r.extraKcal || 0;
  const id = 'new-' + crypto.createHash('sha1').update('na-slushie:' + r.n).digest('hex').slice(0, 10);
  const out = {
    id, n: r.n, k: 'drink', c: [], t: r.t || 75, h: r.h || 15, s: `About ${serv} servings (8 oz)`, r: 0, i,
    d: (['Frappé', 'Milkshake'].includes(r.preset) ? [...r.d.slice(0, -1), r.d[r.d.length - 1] + ' Serve it soon after the preset finishes: creamy drinks don\'t hold as long in the machine as fruit slushes.'] : r.d).join('\n\n'), no: r.no, de: r.de, src: 'Added by Claude', u: '',
    nu: `Calories: ${Math.round(k / serv / 5) * 5}\nProtein: ${Math.round(p / serv)}g\nCarbohydrate: ${Math.round(cb / serv)}g\nFat: ${Math.round(f / serv)}g\nServing Size: 1 of ${serv} servings`,
    red: null, img: false, nw: 1, sl: 'na', sug: c.sug, preset: r.preset,
  };
  if (r.tw) out.tw = r.tw;
  out.mix = mix;
  return out;
}

const FILL = 'Pour into the Ninja SLUSHi Max vessel; it should sit between the MIN and MAX lines.';
const CHILL = 'Chill the base for at least an hour (or overnight) if any of it is warm; a cold base freezes much faster.';
const R = require('./na-recipes.js')({ x, syr, FILL, CHILL });
const list = R.map(build);
fs.writeFileSync(path.join(REPO, 'tools/slushies-src/na.json'), '[\n' + list.map(r => JSON.stringify(r)).join(',\n') + '\n]\n');
for (const r of list) console.log(`${r.n.padEnd(34)} ${r.preset.padEnd(12)} sug ${r.sug}  ${r.s}  ${r.nu.split('\n')[0]}`);
