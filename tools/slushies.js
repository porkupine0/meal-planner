#!/usr/bin/env node
/*
 * slushies.js: alcohol and sugar math and rule checks for Supper Board's Ninja SLUSHi Max recipes.
 *
 *   node tools/slushies.js check <file.json> [...]   print ABV, sugar and volume per recipe, and every problem (exit 1 on errors)
 *   node tools/slushies.js merge                      check both source files, then add or replace the recipes in recipes.json
 *                                                     (drops `mix`, keeps abv/sug/preset, turns `tw` names into ids)
 *   node tools/slushies.js table                      print the sugar table
 *
 * Source of truth: tools/slushies-src/na.json and tools/slushies-src/alc.json (arrays of recipe objects).
 * See docs/SLUSHIES-PLAN.md for the data shape. Each `mix` item is one liquid that goes into the machine:
 *   {"n":"white rum, 80 proof", "oz":16, "abv":40, "s":"white rum", "line":3}
 *   n     what it is (free text)
 *   oz    fluid ounces that go into the vessel
 *   abv   % alcohol by volume (0 or left out for non-alcoholic)
 *   s     a key from SUGAR below (sugar per fl oz and density); or give "g" (g sugar per fl oz) and "d" (g/ml) yourself
 *   line  index into the recipe's `i` list. That line must say the same amount as "<oz> oz" (e.g. "2 cups (16 oz) ..."),
 *         and an alcoholic line must say its proof ("80-proof") or "<abv>% ABV".
 * ABV = Σ(oz × abv) ÷ Σ oz, rounded once to 0.1. No ice goes in the machine, so there is no dilution.
 * Sugar % = Σ(oz × g) ÷ Σ(oz × 29.5735 × density), rounded to 0.1.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const SRC = path.join(__dirname, 'slushies-src');
const ML = 29.5735;

// Machine limits (Ninja SLUSHi Max FS605; see docs/SLUSHIES-PLAN.md and docs/slushie-machine.md).
const LIM = { ozMin: 88, ozMax: 96, sugMin: 6, sugWarn: 10, sugHigh: 26, abvMin: 2.8, spikedMax: 15.0, abvMax: 20.0 };
const PRESETS_NA = ['Slush', 'Frappé', 'Milkshake', 'Frozen Juice'];
const PRESETS_ALC = ['Spiked Slush', 'Spiked Slush Max'];

// Sugar per fluid ounce (g) and density (g/ml). Estimates from typical US nutrition labels and USDA values,
// rounded; good to about ±10%, which is plenty for a 6% floor. Add a key here rather than guessing in a recipe.
const SUGAR = {
  // syrups and sweeteners (made as liquids; sugar is never added dry to the vessel)
  'simple syrup': [16.4, 1.21],          // 1:1 by volume (1 cup sugar + 1 cup water)
  'rich simple syrup': [24.2, 1.30],     // 2:1 by volume
  'honey syrup': [17.0, 1.20],           // 1:1 honey and water
  'agave syrup': [21.0, 1.25],           // agave nectar thinned 2:1 with water
  'agave nectar': [32.0, 1.37],
  'grenadine': [26.0, 1.30],
  'flavoring syrup': [19.0, 1.28],       // Torani-style (blue raspberry, cherry, vanilla...)
  'cream of coconut': [19.0, 1.20],      // Coco López
  'sweetened condensed milk': [22.0, 1.30],
  'chocolate syrup': [20.0, 1.35],
  'caramel sauce': [18.0, 1.30],
  'frozen lemonade concentrate': [18.0, 1.25],   // thawed, undiluted
  'frozen limeade concentrate': [18.0, 1.25],
  'frozen pink lemonade concentrate': [18.0, 1.25],
  'frozen orange juice concentrate': [12.0, 1.18], // thawed, undiluted; Minute Maid label: 2 fl oz makes 8 fl oz with ~24 g sugar
  'maple syrup': [26.0, 1.33],                     // pure maple syrup; typical label: 1/4 cup (60 ml) = 53 g sugar
  // juices and nectars (ready to drink)
  'lemon juice': [0.3, 1.03], 'lime juice': [0.2, 1.03],
  'orange juice': [2.6, 1.04], 'pineapple juice': [3.1, 1.05], 'apple juice': [3.0, 1.04],
  'grapefruit juice': [2.2, 1.04], 'white grape juice': [4.5, 1.06], 'grape juice': [4.5, 1.06],
  'cranberry juice cocktail': [3.8, 1.05], 'pomegranate juice': [4.0, 1.05], 'tart cherry juice': [3.6, 1.05],
  'lemonade': [3.5, 1.04], 'limeade': [3.5, 1.04], 'pink lemonade': [3.5, 1.04],
  'mango nectar': [3.9, 1.06], 'guava nectar': [3.9, 1.06], 'peach nectar': [3.9, 1.06], 'pear nectar': [3.9, 1.06],
  'passion fruit nectar': [3.9, 1.06], 'apricot nectar': [3.9, 1.06],
  'coconut water': [1.0, 1.02], 'watermelon juice': [1.9, 1.02],
  'apple cider': [3.3, 1.05],            // fresh unfiltered cider; typical labels 26–28 g sugar per 8 fl oz
  // fruit blended into a purée (unsweetened)
  'strawberry puree': [1.5, 1.03], 'raspberry puree': [1.4, 1.04], 'blueberry puree': [3.0, 1.05],
  'blackberry puree': [1.5, 1.04], 'mango puree': [4.3, 1.05], 'peach puree': [2.6, 1.04],
  'pineapple puree': [3.1, 1.04], 'banana puree': [3.7, 1.05], 'cherry puree': [3.9, 1.05],
  'watermelon puree': [1.9, 1.02], 'kiwi puree': [2.7, 1.04], 'cantaloupe puree': [2.4, 1.03],
  'honeydew puree': [2.5, 1.03], 'cucumber juice': [0.5, 1.01], 'passion fruit puree': [3.3, 1.05],
  // sodas and mixers (flat when they go in)
  'cola': [3.25, 1.04], 'lemon-lime soda': [3.2, 1.04], 'ginger ale': [2.9, 1.04], 'ginger beer': [3.4, 1.04],
  'tonic water': [2.7, 1.04], 'orange soda': [3.6, 1.05], 'root beer': [3.4, 1.04], 'club soda': [0, 1.0],
  'sweet tea': [2.75, 1.03], 'water': [0, 1.0],
  // unsweetened bases
  'brewed coffee': [0, 1.0], 'cold brew coffee': [0, 1.0], 'espresso': [0, 1.0], 'brewed tea': [0, 1.0],
  'hibiscus infusion': [0, 1.0],         // dried hibiscus (flor de jamaica) steeped in water, unsweetened; no sugar
  'chai concentrate': [3.5, 1.04],       // Tazo Classic label: 8 fl oz = 25 g sugar (3.1 g/oz); Oregon Chai runs ~4.5 g/oz; middle value
  'whole milk': [1.5, 1.03], '2% milk': [1.5, 1.03], 'half and half': [1.2, 1.02], 'heavy cream': [0.4, 1.00],
  'coconut milk': [0.4, 1.00], 'oat milk': [0.9, 1.03], 'almond milk': [0.9, 1.01], 'vanilla ice cream': [5.3, 0.85],
  'chocolate milk': [3.0, 1.05], 'plain yogurt': [1.7, 1.05], 'vanilla yogurt': [3.6, 1.05],
  // spirits, wines and beers (sugar only; ABV comes from the mix item)
  'vodka': [0, 0.95], 'gin': [0, 0.95], 'tequila': [0, 0.95], 'mezcal': [0, 0.95],
  'white rum': [0, 0.95], 'gold rum': [0, 0.95], 'dark rum': [0, 0.95], 'spiced rum': [0.3, 0.95], 'coconut rum': [3.0, 1.0],
  'overproof rum': [0, 0.92],
  'dry rosé wine': [0.3, 0.99], 'dry white wine': [0.2, 0.99], 'dry red wine': [0.2, 0.99], 'moscato': [3.0, 1.01],
  'sweet red wine': [2.5, 1.01], 'prosecco': [0.4, 0.99], 'brut sparkling wine': [0.3, 0.99],
  'lager': [0.0, 1.01], 'mexican lager': [0.0, 1.01], 'wheat beer': [0.0, 1.01], 'hard cider': [1.8, 1.01],
  // liqueurs
  'triple sec': [9.0, 1.08], 'cointreau': [7.4, 1.04], 'blue curacao': [10.0, 1.08], 'coffee liqueur': [10.7, 1.10],
  'amaretto': [9.0, 1.08], 'hazelnut liqueur': [9.5, 1.08], 'creme de cacao': [11.0, 1.10], 'aperol': [7.0, 1.05],
  'campari': [7.0, 1.05], 'peach schnapps': [9.0, 1.07], 'elderflower liqueur': [5.3, 1.05], 'limoncello': [8.0, 1.07],
  'melon liqueur': [10.0, 1.08], 'raspberry liqueur': [12.0, 1.10], 'rumchata': [9.0, 1.05], 'sweet vermouth': [4.5, 1.03],
  'dry vermouth': [1.0, 1.00], 'maraschino liqueur': [10.0, 1.08], 'creme de menthe': [11.0, 1.10],
  'banana liqueur': [10.0, 1.08], 'coconut liqueur': [8.0, 1.06], 'passion fruit liqueur': [9.0, 1.07],
  // added by Writer ALC (Dec 17)
  'orgeat': [21.0, 1.30],               // almond syrup; Torani/Monin orgeat labels give 19–24 g sugar per 2 Tbsp (1 fl oz)
  'blood orange juice': [2.7, 1.04],    // 100% blood orange juice label: about 22 g sugar per 8 fl oz
  'eggnog': [4.8, 1.05],                // store-bought dairy eggnog label: about 19–20 g sugar per 1/2 cup (4 fl oz)
};

// No brown liquor except rum (user, Dec 16). Allowed: rum of any kind, aged tequila, mezcal, wine, beer,
// coffee and nut liqueurs. Not allowed: whiskey family, brandy family, and liqueurs built on them.
const BANNED = /\b(whiske?y|bourbon|rye whiske?y|scotch|brandy|cognac|armagnac|calvados|applejack|pisco|baileys|irish cream|grand marnier|fireball|southern comfort|drambuie|chambord|tuaca|mandarine napol[eé]on|pierre ferrand|b&b|benedictine and brandy|frangelico cream|kahlua and cream liqueur)\b/i;
const CAFFEINE = /\b(coffee|espresso|cold brew|black tea|green tea|matcha|chai|earl grey|sweet tea|iced tea|tea bags?)\b/i;

const r1 = x => Math.round(x * 10) / 10;
function sugarOf(m) {
  if (m.g != null) return [Number(m.g), Number(m.d) || 1.03, 'custom'];
  const t = SUGAR[String(m.s || '').toLowerCase()];
  return t ? [t[0], t[1], m.s] : [null, 1.03, m.s];
}
function calc(rec) {
  const mix = rec.mix || [];
  let oz = 0, eth = 0, sug = 0, wt = 0;
  for (const m of mix) { const [g, d] = sugarOf(m); const v = Number(m.oz) || 0; oz += v; eth += v * (Number(m.abv) || 0); sug += v * (g || 0); wt += v * ML * d; }
  return { oz: r1(oz), abv: oz ? r1(eth / oz) : 0, sug: wt ? r1(100 * sug / wt) : 0 };
}
// Amount stated on an ingredient line, in fl oz: "16 oz" / "16 fl oz" anywhere on the line wins; otherwise the first cup/tbsp/tsp/ml amount.
const FR = { '½': .5, '⅓': 1 / 3, '⅔': 2 / 3, '¼': .25, '¾': .75, '⅛': .125, '⅜': .375, '⅝': .625, '⅞': .875 };
function num(s) {
  s = s.trim().replace(/[½⅓⅔¼¾⅛⅜⅝⅞]/g, c => ' ' + FR[c]).trim();
  return s.split(/\s+/).reduce((t, p) => t + (p.includes('/') ? (+p.split('/')[0] / +p.split('/')[1]) : +p), 0);
}
const N = '(\\d+(?:\\.\\d+)?(?:\\s+\\d+\\/\\d+)?|\\d+\\/\\d+|\\d*\\s*[½⅓⅔¼¾⅛⅜⅝⅞])';
function lineOz(l) {
  const all = [...String(l).matchAll(new RegExp(N + '\\s*(?:fl\\.?\\s*)?(?:oz|ounces?)\\b', 'gi'))].map(m => num(m[1]));
  const per = { cup: 8, cups: 8, tbsp: 0.5, tablespoon: 0.5, tablespoons: 0.5, tsp: 1 / 6, teaspoon: 1 / 6, teaspoons: 1 / 6, ml: 1 / ML, l: 1000 / ML, liter: 1000 / ML, liters: 1000 / ML };
  const u = String(l).match(new RegExp(N + '\\s*(cups?|tbsp|tablespoons?|tsp|teaspoons?|ml|l|liters?)\\b', 'i'));
  return { oz: all, other: u ? num(u[1]) * per[u[2].toLowerCase()] : null };
}
const near = (a, b) => Math.abs(a - b) < 0.051;

function checkRecipe(rec, kind) {
  const E = [], W = [], c = calc(rec), name = rec.n || '(no name)';
  const need = ['id', 'n', 'k', 'c', 't', 'h', 's', 'r', 'i', 'd', 'no', 'de', 'src', 'u', 'nu', 'red', 'img', 'nw', 'sl', 'sug', 'preset', 'mix'];
  for (const f of need) if (!(f in rec)) E.push(`missing field ${f}`);
  if (!/^new-[0-9a-f]{10}$/.test(rec.id || '')) E.push('id must look like new-<10 hex>');
  if (rec.k !== 'drink') E.push('k must be "drink"');
  if (rec.sl !== kind) E.push(`sl must be "${kind}"`);
  if (!Array.isArray(rec.c) || rec.c.length) E.push('c must be []');
  if (rec.src !== 'Added by Claude' || rec.nw !== 1 || rec.red !== null || rec.img !== false || rec.r !== 0 || rec.u !== '') E.push('src/nw/red/img/r/u must be "Added by Claude"/1/null/false/0/""');
  if (!(rec.t > 0) || !(rec.h > 0) || rec.h > rec.t) E.push('t and h must be minutes, h <= t');
  if (!/Serving Size: 1 of \d+ servings/.test(rec.nu || '') || !/Calories: \d+/.test(rec.nu || '')) E.push('nu needs Calories and "Serving Size: 1 of N servings"');
  if (!/\d+ servings? \(\d+(\.\d+)? oz\)/.test(rec.s || '')) E.push('s must read like "About 11 servings (8 oz)"');
  if (String(rec.d || '').length < 120) E.push('d (steps) is too short');
  if (!(rec.de || '').trim()) E.push('de (one-line description) is empty');
  if (!Array.isArray(rec.mix) || !rec.mix.length) E.push('mix is empty');
  const text = [rec.n, ...(rec.i || []), rec.d, rec.no, rec.de].join('\n');
  const ban = text.match(BANNED); if (ban) E.push(`not allowed (no brown liquor except rum): "${ban[0]}"`);
  for (const [j, m] of (rec.mix || []).entries()) {
    const [g] = sugarOf(m); const tag = `mix[${j}] ${m.n}`;
    if (!(Number(m.oz) > 0)) E.push(`${tag}: oz must be > 0`);
    if (g == null) E.push(`${tag}: sugar key "${m.s}" not in the table (add it to SUGAR, or give g and d)`);
    if (m.g != null) W.push(`${tag}: custom sugar ${m.g} g/oz, density ${m.d || 1.03}; say where it came from in the review notes`);
    const l = (rec.i || [])[m.line];
    if (l == null) { E.push(`${tag}: line ${m.line} is not in i`); continue; }
    const a = lineOz(l);
    if (!a.oz.some(x => near(x, m.oz)) && !(a.other != null && near(a.other, m.oz))) E.push(`${tag}: i[${m.line}] "${l}" doesn't state ${m.oz} oz`);
    if (Number(m.abv) > 0) {
      const proof = l.match(/(\d+(?:\.\d+)?)[- ]proof/i), pct = l.match(/(\d+(?:\.\d+)?)\s*% ABV/i);
      const stated = proof ? +proof[1] / 2 : pct ? +pct[1] : null;
      if (stated == null) E.push(`${tag}: i[${m.line}] must state its proof or "% ABV"`);
      else if (!near(stated, +m.abv)) E.push(`${tag}: i[${m.line}] says ${stated}% but mix says ${m.abv}%`);
    }
  }
  if (c.oz < LIM.ozMin || c.oz > LIM.ozMax) E.push(`batch is ${c.oz} oz; must be ${LIM.ozMin}–${LIM.ozMax} oz`);
  if (c.sug < LIM.sugMin) E.push(`sugar ${c.sug}% is under ${LIM.sugMin}% (the machine needs at least 4.5%)`);
  else if (c.sug < LIM.sugWarn) W.push(`sugar ${c.sug}% is low; may come out icy or thin`);
  if (c.sug > LIM.sugHigh) W.push(`sugar ${c.sug}% is very high; may be cloying or freeze soft`);
  if (rec.sug !== c.sug) E.push(`sug says ${rec.sug} but the mix gives ${c.sug}`);
  if (kind === 'alc') {
    if (rec.abv !== c.abv) E.push(`abv says ${rec.abv} but the mix gives ${c.abv}`);
    if (c.abv < LIM.abvMin || c.abv > LIM.abvMax) E.push(`ABV ${c.abv}% must be ${LIM.abvMin}–${LIM.abvMax}%`);
    const want = c.abv > LIM.spikedMax ? 'Spiked Slush Max' : 'Spiked Slush';
    if (rec.preset !== want) E.push(`preset must be "${want}" for ${c.abv}% ABV`);
  } else {
    if ('abv' in rec && rec.abv) E.push('a non-alcoholic recipe has abv');
    if (c.abv > 0) E.push('a non-alcoholic recipe has alcohol in its mix');
    if (!PRESETS_NA.includes(rec.preset)) E.push(`preset must be one of ${PRESETS_NA.join(', ')}`);
    if (CAFFEINE.test((rec.i || []).join(' ')) && !/caffeine/i.test((rec.no || '') + ' ' + (rec.de || ''))) E.push('has coffee or tea: say "caffeine" in no or de');
  }
  return { name, ...c, E, W };
}
const load = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const kindOf = f => /alc/.test(path.basename(f)) ? 'alc' : 'na';
function checkFile(f, print = true) {
  const list = load(f), kind = kindOf(f), res = list.map(r => checkRecipe(r, kind));
  const names = new Map(); for (const r of list) { const k = (r.n || '').toLowerCase(); names.set(k, (names.get(k) || 0) + 1); }
  const dup = [...names].filter(([, n]) => n > 1).map(([k]) => k);
  const ids = new Set(); const dupIds = list.filter(r => ids.has(r.id) || !ids.add(r.id)).map(r => r.id);
  if (print) {
    for (const r of res) {
      console.log(`${r.E.length ? 'FAIL' : 'ok  '} ${r.name}: ${r.oz} oz, ${kind === 'alc' ? r.abv + '% ABV, ' : ''}sugar ${r.sug}%`);
      r.E.forEach(e => console.log('     ERROR ' + e)); r.W.forEach(w => console.log('     warn  ' + w));
    }
    if (dup.length) console.log('ERROR duplicate names: ' + dup.join(', '));
    if (dupIds.length) console.log('ERROR duplicate ids: ' + dupIds.join(', '));
    console.log(`${list.length} recipes, ${res.filter(r => r.E.length).length} with errors`);
  }
  return { list, res, errors: res.reduce((t, r) => t + r.E.length, 0) + dup.length + dupIds.length };
}
// Twins: `tw` holds the twin's exact name in the other file; merge turns it into the twin's id.
function merge() {
  const files = ['na.json', 'alc.json'].map(f => path.join(SRC, f)).filter(f => fs.existsSync(f));
  let bad = 0; const all = [];
  for (const f of files) { const r = checkFile(f); bad += r.errors; all.push(...r.list); }
  if (bad) { console.log('Not merged: fix the errors first.'); process.exit(1); }
  const byName = new Map(all.map(r => [r.n.toLowerCase(), r.id]));
  const rp = path.join(ROOT, 'recipes.json'), base = load(rp);
  const ids = new Set(all.map(r => r.id));
  const keep = base.filter(r => !ids.has(r.id));
  const out = all.map(r => { const { mix, ...rest } = r; if (rest.tw) { const id = byName.get(String(rest.tw).toLowerCase()); if (!id) { console.log(`ERROR ${r.n}: twin "${rest.tw}" not found`); bad++; } rest.tw = id; } else delete rest.tw; return rest; });
  if (bad) process.exit(1);
  fs.writeFileSync(rp, JSON.stringify([...keep, ...out]));
  console.log(`recipes.json: ${keep.length} kept, ${out.length} slushies added or replaced, ${keep.length + out.length} total`);
}
module.exports = { SUGAR, LIM, BANNED, calc, checkRecipe, checkFile, lineOz, PRESETS_NA, PRESETS_ALC };
if (require.main === module) {
  const [cmd, ...files] = process.argv.slice(2);
  if (cmd === 'check') { let e = 0; for (const f of files) e += checkFile(f).errors; process.exit(e ? 1 : 0); }
  else if (cmd === 'merge') merge();
  else if (cmd === 'table') for (const [k, [g, d]] of Object.entries(SUGAR)) console.log(`${k.padEnd(34)} ${String(g).padStart(5)} g/oz  density ${d}`);
  else console.log('usage: node tools/slushies.js check <file.json>... | merge | table');
}
