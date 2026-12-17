// Slushies: recomputes ABV and sugar for every recipe and checks the set against docs/SLUSHIES-PLAN.md.
// node tests/slushies.js            full check (needs both source files with 30 recipes each)
// node tests/slushies.js --partial  same checks, but counts and spread are warnings (for writers mid-way)
'use strict';
const fs = require('fs'), path = require('path');
const T = require('../tools/slushies.js');
const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'tools', 'slushies-src');
const partial = process.argv.includes('--partial');
let failed = 0, warned = 0;
const ok = (c, m) => { if (!c) { failed++; console.log('FAIL', m); } else console.log('ok  ', m); };
const soft = (c, m) => { if (c) return console.log('ok  ', m); if (partial) { warned++; console.log('warn', m); } else { failed++; console.log('FAIL', m); } };

// 1. The math itself, against a hand-worked batch.
{ const r = { mix: [{ n: 'white rum', oz: 16, abv: 40, s: 'white rum' }, { n: 'strawberry purée', oz: 40, s: 'strawberry puree' }, { n: 'simple syrup', oz: 12, s: 'simple syrup' }, { n: 'lime juice', oz: 8, s: 'lime juice' }, { n: 'water', oz: 16, s: 'water' }] };
  const c = T.calc(r); // 640 oz-% of ethanol / 92 oz = 6.96 -> 7.0; sugar 258.4 g (purée 40 x 1.5) / 2814.2 g = 9.18% -> 9.2
  ok(c.oz === 92 && c.abv === 7.0 && c.sug === 9.2, `math: 92 oz, 7.0% ABV, 9.2% sugar (got ${c.oz}, ${c.abv}, ${c.sug})`);
  ok(T.lineOz('2 cups (16 oz) white rum, 80-proof').oz[0] === 16 && T.lineOz('1 1/2 cups lime juice').other === 12 && T.lineOz('¾ cup simple syrup').other === 6, 'amounts on ingredient lines are read right');
  ok(T.BANNED.test('1 cup bourbon') && T.BANNED.test('Grand Marnier') && T.BANNED.test('Irish cream') && !T.BANNED.test('dark rum') && !T.BANNED.test('reposado tequila') && !T.BANNED.test('coffee liqueur') && !T.BANNED.test('amaretto'), 'brown-liquor rule: whiskey/brandy family out; rum, aged tequila, coffee and nut liqueurs in'); }

// 2. Each source file passes every per-recipe rule.
const files = { na: path.join(SRC, 'na.json'), alc: path.join(SRC, 'alc.json') };
const sets = {};
for (const [k, f] of Object.entries(files)) {
  if (!fs.existsSync(f)) { soft(false, `${path.relative(ROOT, f)} exists`); sets[k] = []; continue; }
  const r = T.checkFile(f, false); sets[k] = r.list;
  for (const x of r.res) { if (x.E.length) console.log(`     ${x.name}: ${x.E.join('; ')}`); }
  ok(r.errors === 0, `${k}: every recipe passes the per-recipe rules (${r.list.length} recipes, ${r.errors} errors)`);
}
const na = sets.na, alc = sets.alc, all = [...na, ...alc];
soft(na.length === 30, `30 slushies (have ${na.length})`);
soft(alc.length === 30, `30 alcoholic slushies (have ${alc.length})`);

// 3. Names: unique across both files and not already in the catalog.
{ const base = JSON.parse(fs.readFileSync(path.join(ROOT, 'recipes.json'), 'utf8')).filter(r => !r.sl);
  const taken = new Set(base.map(r => r.n.toLowerCase().trim()));
  const clash = all.filter(r => taken.has(r.n.toLowerCase().trim())).map(r => r.n);
  ok(!clash.length, 'no name already in the recipe box' + (clash.length ? ': ' + clash.join(', ') : ''));
  const seen = new Set(), dup = all.filter(r => seen.has(r.n.toLowerCase()) || !seen.add(r.n.toLowerCase())).map(r => r.n);
  ok(!dup.length, 'names unique across both sets' + (dup.length ? ': ' + dup.join(', ') : ''));
  const ids = new Set(), dupId = all.filter(r => ids.has(r.id) || !ids.add(r.id)).map(r => r.id);
  ok(!dupId.length, 'ids unique across both sets'); }

// 4. Spread (docs/SLUSHIES-PLAN.md, "Recipe spread").
if (alc.length) { const a = alc.map(r => T.calc(r).abv);
  soft(a.filter(x => x < 10).length >= 8, `≥ 8 alcoholic under 10% ABV (have ${a.filter(x => x < 10).length})`);
  soft(a.filter(x => x >= 10 && x <= 15).length >= 8, `≥ 8 alcoholic at 10–15% (have ${a.filter(x => x >= 10 && x <= 15).length})`);
  soft(a.filter(x => x > 15).length >= 4, `≥ 4 Spiked Slush Max over 15% (have ${a.filter(x => x > 15).length})`); }
if (na.length) {
  soft(na.filter(r => r.tw).length >= 6, `≥ 6 kid twins (have ${na.filter(r => r.tw).length})`);
  soft(na.filter(r => ['Frappé', 'Milkshake'].includes(r.preset)).length >= 4, `≥ 4 creamy frappés or milkshakes (have ${na.filter(r => ['Frappé', 'Milkshake'].includes(r.preset)).length})`);
  soft(na.filter(r => /caffeine/i.test(r.no + ' ' + r.de)).length >= 3, `≥ 3 coffee or tea ones, marked caffeine (have ${na.filter(r => /caffeine/i.test(r.no + ' ' + r.de)).length})`); }

// 5. Twins point at a real recipe in the other set, and each pair points both ways.
{ const name = new Map(all.map(r => [r.n.toLowerCase(), r]));
  const bad = all.filter(r => r.tw && (!name.get(String(r.tw).toLowerCase()) || name.get(String(r.tw).toLowerCase()).sl === r.sl)).map(r => `${r.n} → ${r.tw}`);
  ok(!bad.length, 'every twin names a recipe in the other set' + (bad.length ? ': ' + bad.join(', ') : ''));
  const oneWay = all.filter(r => r.tw && name.get(String(r.tw).toLowerCase()) && String(name.get(String(r.tw).toLowerCase()).tw || '').toLowerCase() !== r.n.toLowerCase()).map(r => r.n);
  soft(!oneWay.length, 'twins point at each other' + (oneWay.length ? ': ' + oneWay.join(', ') : '')); }

// 6. Once merged, recipes.json matches the source files (no mix, same numbers, twins as ids).
{ const box = JSON.parse(fs.readFileSync(path.join(ROOT, 'recipes.json'), 'utf8')); const inBox = box.filter(r => r.sl);
  if (!inBox.length) soft(false, 'slushies merged into recipes.json (node tools/slushies.js merge)');
  else {
    const byId = new Map(box.map(r => [r.id, r]));
    const off = all.filter(r => { const b = byId.get(r.id); return !b || b.mix || b.abv !== r.abv || b.sug !== r.sug || b.preset !== r.preset || b.n !== r.n || JSON.stringify(b.i) !== JSON.stringify(r.i); }).map(r => r.n);
    ok(!off.length && inBox.length === all.length, `recipes.json matches the source files (${inBox.length} in the box)` + (off.length ? ': out of date for ' + off.join(', ') : ''));
    const tw = inBox.filter(r => r.tw && !byId.get(r.tw)).map(r => r.n);
    ok(!tw.length, 'merged twins are ids of real recipes'); }
}
console.log(failed ? `${failed} failed` : `all passed${warned ? ` (${warned} warnings, --partial)` : ''}`);
process.exit(failed ? 1 : 0);
