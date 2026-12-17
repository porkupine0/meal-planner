// Specialty drink slot and the Recipe box slushie chips, driven through the real screens at 390 px.
// Needs the app served on :8800 (python3 -m http.server 8800). Exits 1 if a check fails.
// The date is pinned (a run on the last night of a week would have no future nights to test with).
// Slushie recipes are fixtures added to recipes.json as it is served, so they survive a reload; recipes.json itself is not changed.
// SHOTS=<dir> saves light and dark screenshots of the plan card, the drink picker, the Recipe box and a slushie.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
let failed = 0; const ok = (c, m) => { if (!c) { failed++; console.log('FAIL', m); } else console.log('ok  ', m); };
const TIME = '2026-11-13T09:00:00-06:00'; // a Friday, the default first day of the week: the whole week is ahead
const ALC = { ...JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/alc-example.json'), 'utf8'))[0], tw: 'new-fx00000002' };
delete ALC.mix; // the merge drops mix from recipes.json
const NA = { id: 'new-fx00000002', n: 'Example Strawberry Lime Slush', k: 'drink', c: [], t: 10, h: 10, s: 'About 11 servings (8 oz)', r: 0,
  i: ['5 cups (40 oz) strawberry purée', '2 cups (16 oz) simple syrup', '1 cup (8 oz) fresh lime juice', '4 cups (32 oz) cold water'],
  d: 'Stir everything together and pour into the Ninja SLUSHi Max.\n\nRun the Slush preset and dispense into chilled glasses.',
  no: '', de: 'The kid version of the strawberry daiquiri.', src: 'Added by Claude', u: '', nu: 'Calories: 90\nServing Size: 1 of 11 servings',
  red: null, img: false, nw: 1, sl: 'na', sug: 14.1, preset: 'Slush', tw: ALC.id };
const ALC2 = { ...ALC, id: 'new-fx00000003', n: 'Example Frozen Margarita', abv: 15.6, preset: 'Spiked Slush Max', tw: undefined, i: ['2 cups (16 oz) blanco tequila, 80-proof', '1 cup (8 oz) lime juice', '1 cup (8 oz) triple sec'] };
const FIX = [ALC, NA, ALC2];

(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, timezoneId: 'America/Chicago', serviceWorkers: 'block' });
  await c.route(/firebase|gstatic|googleapis|anthropic/, r => r.abort());
  await c.route(/\/recipes\.json/, async r => { const res = await r.fetch(); const list = await res.json(); r.fulfill({ response: res, contentType: 'application/json', body: JSON.stringify([...list, ...FIX]) }); });
  const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.clock.setFixedTime(new Date(TIME));
  await p.goto('http://localhost:8800/?debug&nosw'); await p.waitForSelector('.tab'); await p.waitForFunction(() => __T.S.byId['new-fx00000002']);
  const go = v => p.evaluate(v => { __T.S.view = v; __T.render(); }, v);
  const st = () => p.evaluate(() => { const T = __T, w = T.getWeek(T.curStart()), m = T.groceryModel();
    return { days: JSON.parse(JSON.stringify(w.days)), saved: !!T.S.weeks[w.start], start: w.start, mealD: T.S.settings.mealD,
      fix: Object.values(m.groups).filter(g => [...g.recipes].some(n => /^Example /.test(n))).map(g => g.core), drinks: m.slotDrinks, total: m.total }; });
  const closeM = () => p.evaluate(() => document.querySelector('#modal-root [data-act="close"]')?.click());
  const picks = () => p.$$eval('.modal .pick', a => a.map(e => e.dataset.choose));
  const shots = process.env.SHOTS; const shot = async n => { if (shots) { fs.mkdirSync(shots, { recursive: true }); await p.screenshot({ path: path.join(shots, n + '.png') }); } };

  await go('plan'); await p.click('[data-act="generate"]'); await p.waitForTimeout(500);
  const s0 = await st(); const nights = Object.keys(s0.days).sort(); const night = nights.find(k => s0.days[k].rid && k > '2026-11-13');
  ok(!!night, 'a future planned night exists: ' + night);
  // 1. the switch is off by default
  ok(s0.mealD === false, 'mealD is off by default');
  ok(await p.$$eval('[data-act="meal"][data-slot^="dr"]', a => a.length) === 0, 'off: no drink rows on the Plan');
  await go('settings'); ok(await p.$eval('[data-meal-slot="d"]', e => !e.checked), 'Settings switch shows off');
  await p.$eval('[data-meal-slot="d"]', e => e.click()); await p.waitForTimeout(200);
  ok((await st()).mealD === true, 'switch turns mealD on');
  await go('plan');
  ok(await p.$$eval(`[data-act="meal"][data-day="${night}"]`, a => a.map(e => e.dataset.slot + ':' + e.textContent.trim()).join()) === 'dr1:Add a drink', 'on: one "Add a drink" button, no second drink yet');
  // 2. the drink picker lists drinks only, alcoholic slushies included
  await p.click(`[data-act="meal"][data-slot="dr1"][data-day="${night}"]`); await p.waitForTimeout(300);
  const dp = await picks();
  ok(dp.length > 0 && await p.evaluate(ids => ids.every(id => __T.S.byId[id].k === 'drink'), dp), 'drink picker shows only drinks (' + dp.length + ')');
  ok(dp.includes(ALC.id) && dp.includes(NA.id), 'drink picker includes both slushies');
  // Real slushies are in the catalog too, so check the rule, not positions: every slushie comes before every other drink.
  ok(await p.evaluate(ids => { const sl = ids.map(id => !!__T.S.byId[id].sl), last = sl.lastIndexOf(true), first = sl.indexOf(false); return last >= 0 && (first < 0 || last < first); }, dp), 'slushies sort to the top of the drink picker');
  ok(await p.$eval(`.modal [data-choose="${ALC.id}"]`, e => /7\.0% ABV/.test(e.textContent)), 'drink picker shows the ABV chip');
  await shot('drink-picker-light');
  await p.click(`.modal [data-choose="${ALC.id}"]`); await p.waitForTimeout(300);
  let s = await st(); ok(s.days[night].dr1 && s.days[night].dr1.r === ALC.id, 'drink 1 saved as day.dr1 = {r}');
  ok(s.days[night].rid === s0.days[night].rid, 'dinner untouched');
  ok(await p.$eval(`[data-day="${night}"][data-act="unmeal"][data-slot="dr1"]`, e => /7\.0% ABV/.test(e.closest('.meal-line').textContent)), 'the drink line shows the ABV chip');
  ok(await p.$(`[data-act="fuel"][data-slot="dr1"]`) === null, 'no Fuel Log button on a drink');
  const more = await p.$$eval(`[data-act="meal"][data-day="${night}"]`, a => a.map(e => e.dataset.slot + ':' + e.textContent.trim()).join());
  ok(more === 'dr2:Add another drink', '"Add another drink" appears once drink 1 is filled');
  // 3. a second drink, then no third
  await p.click(`[data-act="meal"][data-slot="dr2"][data-day="${night}"]`); await p.waitForTimeout(300);
  await p.click(`.modal [data-choose="${NA.id}"]`); await p.waitForTimeout(300);
  s = await st(); ok(s.days[night].dr2 && s.days[night].dr2.r === NA.id, 'drink 2 saved as day.dr2');
  ok(await p.$$eval(`[data-act="meal"][data-day="${night}"]`, a => a.length) === 0, 'no button for a third drink');
  await p.evaluate(id => document.querySelector(`.day [data-open="${id}"]`).click(), ALC.id); await p.waitForTimeout(300);
  await p.selectOption('#plan-drink', night); await p.waitForTimeout(300);
  s = await st(); ok(s.days[night].dr1.r === ALC.id && s.days[night].dr2.r === NA.id && /already has two drinks/.test(await p.$eval('.toast', e => e.textContent)), '"Add as a drink" from the recipe refuses a third');
  await closeM(); await p.evaluate(k => document.querySelector(`[data-mscale="${k}|dr1"]`).scrollIntoView({block: 'center'}), night);
  await shot('plan-drinks-light');
  // 4. groceries: the drinks' ingredients are on the list, counted as drinks, with a batch selector
  ok(s.fix.length >= 4, 'drink ingredients are on the grocery list (' + s.fix.join(', ') + ')');
  ok(s.drinks === 2, 'grocery model counts 2 drinks');
  await go('grocery'); ok(await p.$eval('.section-h .label', e => /· 2 drinks/.test(e.textContent)), 'grocery heading says 2 drinks');
  await go('plan'); const before = (await st()).total;
  await p.selectOption(`[data-mscale="${night}|dr1"]`, '2'); await p.waitForTimeout(300);
  ok((await st()).days[night].dr1.s === 2, 'drink batch selector saves a 2x batch');
  ok(/Drink: Example Strawberry Daiquiri Slush \(7\.0% ABV\)/.test(await p.evaluate(() => __T.menuText())), 'shared menu lists the drink with its ABV');
  // 5. alcoholic slushies stay out of the dinner, side, breakfast and lunch pickers
  await go('settings'); await p.$eval('[data-meal-slot="b"]', e => e.click()); await p.$eval('[data-meal-slot="l"]', e => e.click()); await go('plan');
  for (const [sel, what] of [[`[data-act="meal"][data-slot="b"][data-day="${night}"]`, 'breakfast'], [`[data-act="meal"][data-slot="l"][data-day="${night}"]`, 'lunch'], [`[data-act="pick"][data-day="${night}"]`, 'dinner'], [`[data-act="side"][data-day="${night}"]`, 'side']]) {
    const el = await p.$(sel); if (!el) { ok(false, what + ' picker button missing'); continue; }
    await p.evaluate(s => document.querySelector(s).click(), sel); await p.waitForTimeout(250);
    await p.fill('#pick-q', 'example');
    await p.waitForTimeout(250); const ids = await picks();
    ok(!ids.includes(ALC.id) && !ids.includes(ALC2.id), `no alcoholic slushie in the ${what} picker`);
    await closeM();
  }
  ok(await p.evaluate(ids => ids.every(id => !__T.plannable(__T.S.byId[id])), [ALC.id, ALC2.id]), 'alcoholic slushies are never plannable as dinner');
  await go('settings'); await p.$eval('[data-meal-slot="b"]', e => e.click()); await p.$eval('[data-meal-slot="l"]', e => e.click()); await go('plan');
  // 6. Clear, Reroll and Fill keep the drinks
  const drinksOf = d => JSON.stringify([d.dr1, d.dr2]); const want = drinksOf((await st()).days[night]);
  await p.click(`[data-act="reroll"][data-day="${night}"]`); await p.waitForTimeout(300);
  s = await st(); ok(drinksOf(s.days[night]) === want, 'Reroll keeps the drinks');
  await p.click(`[data-act="clear"][data-day="${night}"]`); await p.waitForTimeout(300);
  s = await st(); ok(drinksOf(s.days[night]) === want && !s.days[night].rid, 'Clear night keeps the drinks');
  await p.selectOption(`#cat-${night}`, 'any'); await p.waitForTimeout(200);
  if (await p.$('[data-act="fill"]')) { await p.click('[data-act="fill"]'); await p.waitForTimeout(300); }
  s = await st(); ok(drinksOf(s.days[night]) === want && !!s.days[night].rid, 'Fill open days keeps the drinks');
  // 7. Start this week over clears everything, drinks included, and goes back to the setup screen; Undo brings it back
  await p.click('details.more summary'); await p.click('[data-act="replan"]'); await p.click('[data-act="replan"]'); await p.waitForTimeout(300);
  s = await st(); ok(!s.saved && !s.days[night].dr1 && !s.days[night].dr2 && Object.values(s.days).every(d => !d.rid), 'Start this week over clears dinners and drinks');
  ok(await p.$('[data-act="generate"]') !== null, 'Start this week over shows the setup screen');
  await p.click('.toast [data-act="undo"]'); await p.waitForTimeout(300);
  s = await st(); ok(s.saved && drinksOf(s.days[night]) === want, 'Undo brings the week and its drinks back');
  // the drink slot is chosen when saving: the other phone's drink landing while this picker is open sends this one to drink 2
  const n2 = nights.find(k => k > night && !s.days[k].dr1 && !s.days[k].dr2 && k !== nights[nights.length - 1]);
  await p.click(`[data-act="meal"][data-slot="dr1"][data-day="${n2}"]`); await p.waitForTimeout(200);
  await p.evaluate(k => { const w = __T.S.weeks[__T.getWeek(__T.curStart()).start]; w.days[k].dr1 = {t: 'Other phone'}; }, n2);
  await p.fill('#meal-text', 'Iced tea'); await p.press('#meal-text', 'Enter'); await p.waitForTimeout(300);
  s = await st(); ok(s.days[n2].dr1?.t === 'Other phone' && s.days[n2].dr2?.t === 'Iced tea', 'a drink saved after the slot filled elsewhere goes to drink 2');
  await p.click(`[data-act="unmeal"][data-slot="dr1"][data-day="${n2}"]`); await p.waitForTimeout(150); await p.click(`[data-act="unmeal"][data-slot="dr2"][data-day="${n2}"]`); await p.waitForTimeout(200);
  // 8. Change days moves a drinks-only night
  const last = nights[nights.length - 1], nextStart = '2026-11-20';
  if ((await st()).days[last].rid) { await p.click(`[data-act="clear"][data-day="${last}"]`); await p.waitForTimeout(300); }
  await p.click(`[data-act="meal"][data-slot="dr1"][data-day="${last}"]`); await p.waitForTimeout(250);
  await p.fill('#meal-text', 'Lemonade'); await p.press('#meal-text', 'Enter'); await p.waitForTimeout(300);
  s = await st(); ok(s.days[last].dr1 && s.days[last].dr1.t === 'Lemonade' && !s.days[last].rid, 'typed drink on a night with no dinner: ' + last);
  ok(await p.evaluate(() => !__T.groceryModel().noRecipe.some(x => x.text === 'Lemonade')), 'typed drink stays off "Meals without a recipe"');
  await p.click('[data-act="flexopen"]'); await p.waitForTimeout(150);
  await p.click(`[data-act="flex"][data-b="${nextStart}"][data-d="-1"]`); await p.waitForTimeout(400);
  const moved = await p.evaluate(([n, k]) => { const w = __T.S.weeks[n]; return w && w.days[k] && w.days[k].dr1; }, [nextStart, last]);
  ok(moved && moved.t === 'Lemonade', 'Change days carries a drinks-only night into the next week');
  ok(await p.evaluate(k => !__T.getWeek(__T.curStart()).days[k], last), 'and it left this week');
  ok(await p.evaluate(() => __T.hasPlan({dr2: {t: 'Tea'}}) && !__T.hasPlan({cat: 'any', rid: null})), 'hasPlan counts a drinks-only night');
  // 9. a reload keeps everything
  await p.reload(); await p.waitForSelector('.tab'); await p.waitForFunction(() => __T.S.byId['new-fx00000002']); await go('plan'); await p.waitForTimeout(300);
  s = await st(); ok(s.mealD === true && drinksOf(s.days[night]) === want, 'reload keeps the switch and both drinks');
  ok(await p.evaluate(([n, k]) => __T.S.weeks[n]?.days[k]?.dr1?.t === 'Lemonade', [nextStart, last]), 'reload keeps the moved drinks-only night');
  // 10. a drinks-only week survives a change of the week's first day (migrateWeekStart)
  await go('settings'); await p.selectOption('#ws', '1'); await p.waitForTimeout(400);
  const after = await p.evaluate(() => Object.values(__T.S.weeks).flatMap(w => Object.values(w.days).flatMap(d => [d.dr1, d.dr2].filter(Boolean).map(x => x.r || x.t))));
  ok(after.includes('Lemonade') && after.includes(ALC.id) && after.includes(NA.id), 'week-start change keeps every drink (' + after.length + ')');

  // ---- Recipe box: Slushies and Boozy slushies chips, ABV and preset, twins ----
  await go('recipes'); await p.waitForTimeout(200);
  const cards = () => p.$$eval('.rgrid .rcard', a => a.map(e => e.dataset.open));
  ok(!(await cards()).includes(ALC.id), 'Recipe box: slushies hidden while "Dinners only" is on');
  await p.click('[data-tag="slush"]'); await p.waitForTimeout(200);
  const slOf = ids => p.evaluate(ids => ids.map(id => __T.S.byId[id]?.sl), ids);
  let cs = await cards(); ok(cs.length > 0 && (await slOf(cs)).every(x => x === 'na') && (cs.includes(NA.id) || cs.length >= 20), 'Slushies chip shows non-alcoholic slushies only, with no search (' + cs.length + ')');
  ok(await p.$eval('[data-toggle-mains]', e => e.checked), 'Slushies chip turns on "Include sides & desserts"');
  ok(await p.$eval(`.rcard[data-open="${NA.id}"]`, e => /Slush/.test(e.textContent) && !/ABV/.test(e.textContent)), 'non-alcoholic card shows the preset and no ABV');
  await shot('recipes-slushies-light');
  await p.click('[data-tag="boozy"]'); await p.waitForTimeout(200);
  cs = await cards(); ok(cs.length > 0 && (await slOf(cs)).every(x => x === 'alc') && ((cs.includes(ALC.id) && cs.includes(ALC2.id)) || cs.length >= 20), 'Boozy slushies chip shows alcoholic slushies only (' + cs.length + ')');
  ok(await p.$eval(`.rcard[data-open="${ALC.id}"]`, e => /7\.0% ABV/.test(e.textContent) && /Spiked Slush/.test(e.textContent)), 'card shows "7.0% ABV" and the preset');
  ok(await p.$eval(`.rcard[data-open="${ALC2.id}"]`, e => /15\.6% ABV/.test(e.textContent) && /Spiked Slush Max/.test(e.textContent)), 'card shows "15.6% ABV" and Spiked Slush Max');
  await p.click('[data-tag="boozy"]'); await p.waitForTimeout(200);
  ok(!(await cards()).includes(ALC.id) && !(await p.$eval('[data-toggle-mains]', e => e.checked)), 'unselecting the chip goes back to dinners only');
  await p.click('[data-toggle-mains]'); await p.waitForTimeout(200);
  ok((await cards()).length > 0 && await p.evaluate(() => __T.filteredRecipes().some(r => r.sl) && !__T.filteredRecipes().some(r => r.k === 'drink' && !r.sl)), 'with sides included, slushies show without a search; other drinks still need one');
  await p.click('[data-toggle-mains]'); await p.waitForTimeout(100);
  // modal: ABV, preset, twin links both ways
  await p.click('[data-tag="boozy"]'); await p.waitForTimeout(150); await p.click(`.rcard[data-open="${ALC.id}"]`); await p.waitForTimeout(300);
  ok(await p.$eval('.modal', e => /7\.0% ABV/.test(e.textContent) && /Spiked Slush/.test(e.textContent)), 'recipe modal shows the ABV chip and preset');
  ok(await p.$eval('.modal .twin', e => /Kid version: Example Strawberry Lime Slush/.test(e.textContent)), 'modal links the kid version');
  ok(await p.$('.modal #plan-day') === null && await p.$('.modal #plan-drink') !== null, 'a slushie is added as a drink, never planned as dinner');
  ok(await p.$('.modal [data-course]') === null, 'no "Dinner" course toggle on an alcoholic slushie');
  ok(await p.$('.modal [data-act="fuel"]') === null && await p.$('.modal .chip.quick') === null, 'slushie modal has no Fuel Log button and no Quick chip');
  await shot('recipe-modal-light');
  await p.click(`.modal .twin [data-open="${NA.id}"]`); await p.waitForTimeout(300);
  ok(await p.$eval('.modal .twin', e => /Grown-up version: Example Strawberry Daiquiri Slush/.test(e.textContent)), 'twin modal links the grown-up version');

  if (shots) { // dark mode copies of the same screens
    await p.evaluate(() => { document.querySelector('#modal-root [data-act="close"]')?.click(); document.documentElement.dataset.theme = 'dark'; __T.S.view = 'plan'; __T.S.weekOffset = 0; __T.render(); });
    await p.evaluate(n => { const e = document.querySelector(`[data-mscale^="${n}|dr"]`); if (e) e.scrollIntoView({block: 'center'}); }, night); await shot('plan-drinks-dark');
    await p.evaluate(() => { __T.S.view = 'recipes'; __T.S.rf.tag = 'boozy'; __T.S.rf.mains = false; __T.render(); window.scrollTo(0, 0); }); await p.waitForTimeout(200); await shot('recipes-boozy-dark');
    await p.click(`.rcard[data-open="${ALC.id}"]`); await p.waitForTimeout(300); await shot('recipe-modal-dark');
  }
  ok(errs.length === 0, 'no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await b.close(); console.log(failed ? `${failed} FAILED` : 'all passed'); process.exit(failed ? 1 : 0);
})();
