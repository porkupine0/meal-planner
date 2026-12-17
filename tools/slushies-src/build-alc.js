#!/usr/bin/env node
/*
 * build-alc.js: writes tools/slushies-src/alc.json (Writer ALC's 30 alcoholic slushies).
 *   node tools/slushies-src/build-alc.js
 * Every ABV and sugar number comes from tools/slushies.js `calc`; nothing is worked out by hand.
 * Each mix item renders its own ingredient line ("2 cups (16 oz) white rum, 80-proof"), so `mix` and `i` can't disagree.
 * The per-serving nutrition is an estimate: alcohol (7 kcal/g) + sugar and other carbs (4) + fat (9) + protein (4).
 */
'use strict';
const fs = require('fs'), path = require('path');
const T = require('../slushies.js');
const ML = 29.5735;

// fat g, protein g, non-sugar carbs g per fl oz (labels / USDA, rounded); anything not listed counts as 0.
const NUT = {
  'cream of coconut': [4.0, 0.3, 0.5], 'coconut milk': [5.6, 0.5, 0.4], 'whole milk': [1.0, 1.0, 0],
  'half and half': [3.5, 0.9, 0], 'heavy cream': [11.0, 0.8, 0], 'eggnog': [2.2, 1.0, 0.2], 'rumchata': [1.5, 0.2, 0],
  'sweetened condensed milk': [2.7, 2.4, 0], 'vanilla ice cream': [1.8, 0.6, 0],
  'wheat beer': [0, 0.2, 1.1], 'lager': [0, 0.2, 0.9],
  'strawberry puree': [0.1, 0.2, 0.5], 'mango puree': [0.1, 0.2, 0.5], 'peach puree': [0.1, 0.3, 0.4],
  'blackberry puree': [0.1, 0.4, 0.4], 'banana puree': [0.1, 0.3, 1.0], 'pineapple juice': [0, 0.1, 0.1],
  'orange juice': [0, 0.2, 0.1], 'blood orange juice': [0, 0.2, 0.1], 'grapefruit juice': [0, 0.2, 0.1],
  'cucumber juice': [0, 0.2, 0.2], 'passion fruit nectar': [0, 0.1, 0.1], 'dry red wine': [0, 0, 0.6],
  'dry rosé wine': [0, 0, 0.6], 'prosecco': [0, 0, 0.4], 'sweet vermouth': [0, 0, 0.5],
};

// "2 cups (16 oz)", "3/4 cup plus 2 tbsp (7 oz)", "2 tbsp (1 oz)"
function amt(oz) {
  const q = Math.floor(oz / 2), rem = oz - 2 * q, whole = Math.floor(q / 4), fr = ['', '1/4', '1/2', '3/4'][q % 4];
  let cups = whole && fr ? `${whole} ${fr}` : whole ? `${whole}` : fr;
  let s = cups ? `${cups} ${whole > 1 || (whole === 1 && fr) ? 'cups' : 'cup'}` : '';
  if (rem) s = s ? `${s} plus 2 tbsp` : '2 tbsp';
  return `${s} (${oz} oz)`;
}

const R = [];
// def: {id, n, tw, (pour is set from the ABV), t, h, de, items:[string | {oz, s, abv, n, txt, a}], prep:[steps], garnish, notes}
function add(def) { R.push(def); }

function build(def) {
  const i = [], mix = [];
  for (const it of def.items) {
    if (typeof it === 'string') { i.push(it); continue; }
    const m = { n: it.n, oz: it.oz };
    if (it.abv) m.abv = it.abv;
    m.s = it.s; m.line = i.length;
    mix.push(m);
    i.push(`${it.a || amt(it.oz)} ${it.txt}`);
  }
  const c = T.calc({ mix });
  const preset = c.abv > T.LIM.spikedMax ? 'Spiked Slush Max' : 'Spiked Slush';
  // Pour size by strength (review rule, Dec 17): under 9% 8 oz, 9–12% 6 oz, 12–15% 5 oz, over 15% 4 oz.
  def = { ...def, pour: c.abv < 9 ? 8 : c.abv < 12 ? 6 : c.abv <= 15 ? 5 : 4 };
  const serv = Math.floor(c.oz / def.pour);
  // nutrition per serving
  let kcal = 0, carb = 0, fat = 0, prot = 0;
  for (const m of mix) {
    const sg = (T.SUGAR[m.s] || [0])[0] * m.oz, [f, p, xc] = NUT[m.s] || [0, 0, 0];
    const alc = m.oz * ((m.abv || 0) / 100) * ML * 0.789;
    carb += sg + xc * m.oz; fat += f * m.oz; prot += p * m.oz; kcal += alc * 7;
  }
  kcal += carb * 4 + fat * 9 + prot * 4;
  const per = x => x / serv;
  const nu = `Calories: ${Math.round(per(kcal) / 5) * 5}\nProtein: ${Math.round(per(prot))}g\nCarbohydrate: ${Math.round(per(carb))}g\nFat: ${Math.round(per(fat))}g\nServing Size: 1 of ${serv} servings`;
  const close = [
    `Pour the cold mix into the Ninja SLUSHi Max vessel; it should sit between the MIN and MAX lines. Select ${preset} and start. Nothing warm goes in: a mix straight from the fridge freezes fastest.`,
    `Dispense into chilled glasses, about ${def.pour} oz each.${def.garnish ? ' ' + def.garnish : ''}`,
  ];
  const no = `${c.abv.toFixed(1)}% ABV (${preset}), worked out from the proofs listed; a bottle at a different proof changes it.${def.notes ? ' ' + def.notes : ''}`;
  const rec = {
    id: def.id, n: def.n, k: 'drink', c: [], t: def.t, h: def.h, s: `About ${serv} servings (${def.pour} oz)`, r: 0,
    i, d: [...def.prep, ...close].join('\n\n'), no, de: def.de, src: 'Added by Claude', u: '', nu,
    red: null, img: false, nw: 1, sl: 'alc', abv: c.abv, sug: c.sug, preset,
  };
  if (def.tw) rec.tw = def.tw;
  rec.mix = mix;
  return rec;
}

// Common ingredient shorthands
const sp = (oz, s, abv, n, txt, a) => ({ oz, s, abv, n, txt, a });
const lq = (oz, s, n, txt, a) => ({ oz, s, n, txt, a });
const SYR = oz => `simple syrup (${({ 6: '1/2 cup', 9: '3/4 cup', 12: '1 cup', 15: '1 1/4 cups', 18: '1 1/2 cups', 21: '1 3/4 cups', 24: '2 cups' })[oz]} sugar dissolved in the same amount of hot water, cooled)`;
const AGAVE = oz => `agave syrup (${({ 6: '1/2 cup', 12: '1 cup', 18: '1 1/2 cups', 24: '2 cups' })[oz]} agave nectar whisked with half as much warm water, cooled)`;

require('./alc-recipes.js')(add, { sp, lq, SYR, AGAVE });

const out = R.map(build);
fs.writeFileSync(path.join(__dirname, 'alc.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`wrote ${out.length} recipes`);
for (const r of out) console.log(`${String(r.abv).padStart(5)}%  sug ${String(r.sug).padStart(4)}%  ${r.mix.reduce((t, m) => t + m.oz, 0)} oz  ${r.n}`);
