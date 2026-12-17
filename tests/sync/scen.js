const H = require('./h'); const { sleep, rnd, clone } = H; const fs = require('fs');
const WID = 'weeks/2026-11-13';
const PROFILES = { low: { up: [5, 40], down: [5, 40] }, mid: { up: [40, 250], down: [40, 250] }, high: { up: [150, 900], down: [150, 900] } };
const go = (P, v) => P.ev(v => { __T.S.view = v; __T.S.weekOffset = 0; __T.render(); }, v);
const click = (P, sel) => P.ev(s => { const e = document.querySelector(s); if (!e) throw new Error('missing ' + s); e.click(); }, sel);
const setSel = (P, sel, val) => P.ev(([s, v]) => { const e = document.querySelector(s); if (!e) throw new Error('missing ' + s); e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })); }, [sel, val]);
const setIn = (P, sel, val) => P.ev(([s, v]) => { const e = document.querySelector(s); e.value = v; }, [sel, val]);
const keys = (P, sel) => P.ev(s => [...document.querySelectorAll(s)].map(e => e.dataset.check || e.dataset.store), sel);
const q = k => '[data-check="' + k.replace(/"/g, '\\"') + '"]';
const qs = k => '[data-store="' + k.replace(/"/g, '\\"') + '"]';
const shuffle = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const week = R => R.store[WID];
const par = async (fa, fb, maxOff = 800) => { const off = rnd([0, maxOff]), first = Math.random() < .5; await Promise.all([first ? fa() : sleep(off).then(fa), first ? sleep(off).then(fb) : fb()]); };
const seq = async (arr, gap = [60, 200]) => { for (const f of arr) { await f(); await sleep(rnd(gap)); } };
const missing = (have, want) => want.filter(x => !have.includes(x));

const SC = {};
SC['check-diff'] = async ({ A, B, R }) => {
  await go(A, 'grocery'); await go(B, 'grocery'); const ks = shuffle(await keys(A, '[data-check]')); const ka = ks.slice(0, 3), kb = ks.slice(3, 6);
  await par(() => seq(ka.map(k => () => click(A, q(k)))), () => seq(kb.map(k => () => click(B, q(k)))), 500);
  await H.quiesce(R); return { lost: missing(Object.keys(week(R).checked || {}), [...ka, ...kb]) };
};
SC['check-same'] = async ({ A, B, R }) => {
  await go(A, 'grocery'); await go(B, 'grocery'); const k = shuffle(await keys(A, '[data-check]'))[0];
  const tap = P => P.ev(s => { const e = document.querySelector(s); if (e && !e.checked) e.click(); }, q(k)); // a person would not tap an item that already shows as checked
  await par(() => tap(A), () => tap(B), 300); await H.quiesce(R);
  return { lost: week(R).checked?.[k] ? [] : [k] };
};
SC['check-vs-uncheck'] = async ({ A, B, R, docs }) => {
  // pre-checked item on the shared board; A unchecks it while B checks another
  await go(A, 'grocery'); await go(B, 'grocery'); const ks = shuffle(await keys(A, '[data-check]')); const k1 = ks[0], k2 = ks[1];
  await click(A, q(k1)); await H.quiesce(R, 600); await go(A, 'grocery'); await go(B, 'grocery');
  await par(() => click(A, q(k1)), () => click(B, q(k2)), 500); await H.quiesce(R);
  const c = week(R).checked || {}; const lost = []; if (c[k1]) lost.push('uncheck ' + k1); if (!c[k2]) lost.push('check ' + k2); return { lost };
};
SC['extras-diff'] = async ({ A, B, R }) => {
  await go(A, 'grocery'); await go(B, 'grocery'); const id = Math.random().toString(36).slice(2, 5);
  const add = (P, n) => async () => { await setIn(P, '#extra-in', n); await click(P, '[data-act="addextra"]'); };
  const na = ['AA1' + id, 'AA2' + id], nb = ['BB1' + id, 'BB2' + id];
  await par(() => seq(na.map(n => add(A, n)), [100, 500]), () => seq(nb.map(n => add(B, n)), [100, 500]), 600); await H.quiesce(R);
  return { lost: missing((week(R).extras || []).map(e => e.name), [...na, ...nb]) };
};
SC['sams-vs-checks'] = async ({ A, B, R }) => {
  await go(A, 'grocery'); await go(B, 'grocery'); const ik = shuffle((await keys(A, '[data-store]')).filter(k => k.startsWith('i:'))); const mv = ik[0]; const cks = shuffle(await keys(B, '[data-check]')).slice(0, 4);
  await par(() => setSel(A, qs(mv), 'sams'), () => seq(cks.map(k => () => click(B, q(k))), [80, 250]), 500); await H.quiesce(R);
  const lost = missing(Object.keys(week(R).checked || {}), cks); if (R.store['app/walmart']?.stores?.[mv] !== 'sams') lost.push('sams ' + mv); return { lost };
};
SC['sams-both'] = async ({ A, B, R }) => {
  await go(A, 'grocery'); await go(B, 'grocery'); const ik = shuffle((await keys(A, '[data-store]')).filter(k => k.startsWith('i:'))); const [a, b] = ik;
  await par(() => setSel(A, qs(a), 'sams'), () => setSel(B, qs(b), 'sams'), 700); await H.quiesce(R);
  const st = R.store['app/walmart']?.stores || {}; return { lost: [a, b].filter(k => st[k] !== 'sams') };
};
SC['pantry-vs-checks'] = async ({ A, B, R }) => {
  await go(A, 'grocery'); await go(B, 'grocery'); const ik = shuffle((await keys(A, '[data-store]')).filter(k => k.startsWith('i:'))); const mv = ik[0].slice(2); const cks = shuffle(await keys(B, '[data-check]')).slice(0, 4);
  await par(() => setSel(A, qs(ik[0]), 'pantry'), () => seq(cks.map(k => () => click(B, q(k))), [80, 250]), 500); await H.quiesce(R);
  const lost = missing(Object.keys(week(R).checked || {}), cks); if (!(R.store['app/settings'].pantry || []).some(p => p.name === mv && p.on)) lost.push('pantry ' + mv); return { lost };
};
SC['pantry-both'] = async ({ A, B, R }) => {
  await go(A, 'grocery'); await go(B, 'grocery'); const ik = shuffle((await keys(A, '[data-store]')).filter(k => k.startsWith('i:'))); const [a, b] = [ik[0].slice(2), ik[1].slice(2)];
  await par(() => setSel(A, qs(ik[0]), 'pantry'), () => setSel(B, qs(ik[1]), 'pantry'), 700); await H.quiesce(R);
  const pn = R.store['app/settings'].pantry || []; return { lost: [a, b].filter(n => !pn.some(p => p.name === n && p.on)) };
};
SC['settings-both'] = async ({ A, B, R }) => { // A changes household size, B toggles a staple
  await go(A, 'settings'); await go(B, 'settings');
  await par(() => setSel(A, '#fam', '6'), () => click(B, '[data-staple="6"]'), 700); await H.quiesce(R);
  const s = R.store['app/settings']; const lost = []; if (s.family !== 6) lost.push('family'); if (!s.staples.find(x => x.name === 'Shredded cheese').on) lost.push('staple6'); return { lost };
};
SC['settings-iron'] = async ({ A, B, R }) => { // A sets the Iron week start date, B toggles a staple
  await go(A, 'settings'); await go(B, 'settings');
  await par(() => setSel(A, '#iron-start', '2027-01-04'), () => click(B, '[data-staple="6"]'), 700); await H.quiesce(R);
  const s = R.store['app/settings']; const lost = []; if (s.ironStart !== '2027-01-04') lost.push('ironStart'); if (!s.staples.find(x => x.name === 'Shredded cheese').on) lost.push('staple6'); return { lost };
};
SC['settings-vs-shopping'] = async ({ A, B, R }) => {
  await go(A, 'settings'); await go(B, 'grocery'); const cks = shuffle(await keys(B, '[data-check]')).slice(0, 4);
  await par(() => setSel(A, '#fam', '5'), () => seq(cks.map(k => () => click(B, q(k))), [80, 250]), 500); await H.quiesce(R);
  const lost = missing(Object.keys(week(R).checked || {}), cks); if (R.store['app/settings'].family !== 5) lost.push('family'); return { lost };
};
SC['weekstart-vs-shopping'] = async ({ A, B, R }) => {
  await go(A, 'settings'); await go(B, 'grocery'); const cks = shuffle(await keys(B, '[data-check]')).slice(0, 3);
  const tap = k => () => B.ev(s => { const e = document.querySelector(s); if (e) e.click(); }, q(k)); // B's screen may already have changed under it
  await par(() => setSel(A, '#ws', '1'), () => seq(cks.map(tap), [80, 250]), 600); await H.quiesce(R);
  const wk = Object.entries(R.store).filter(([p]) => p.startsWith('weeks/')); const allChecked = wk.flatMap(([, w]) => Object.keys(w.checked || {}));
  const lost = missing(allChecked, cks); if (R.store[WID] && R.store['app/settings'].weekStart === 1) lost.push('ghost old week ' + WID); return { lost };
};
const dayIds = P => P.ev(() => Object.keys(__T.getWeek(__T.curStart()).days).sort());
SC['reroll-vs-lock'] = async ({ A, B, R }) => {
  await go(A, 'plan'); await go(B, 'plan'); const w0 = clone(week(R)); const cook = Object.keys(w0.days).sort().filter(d => w0.days[d].rid && !w0.days[d].locked && d > '2026-11-13'); const [d1, d2] = shuffle(cook);
  await par(() => click(A, `[data-act="reroll"][data-day="${d1}"]`), () => click(B, `[data-act="lock"][data-day="${d2}"]`), 600); await H.quiesce(R);
  const w = week(R); const lost = []; if (w.days[d1].rid === w0.days[d1].rid) lost.push('reroll ' + d1); if (!w.days[d2].locked) lost.push('lock ' + d2); return { lost };
};
SC['meal-vs-reroll'] = async ({ A, B, R }) => {
  await go(A, 'plan'); await go(B, 'plan'); const w0 = clone(week(R)); const today = new Date().toISOString().slice(0, 10); const d = shuffle(Object.keys(w0.days).filter(d => w0.days[d].rid && !w0.days[d].locked && d >= today))[0];
  await go(A, 'settings'); await click(A, '[data-meal-slot="b"]'); await H.quiesce(R); await go(A, 'plan');
  await par(async () => { await click(A, `[data-act="meal"][data-slot="b"][data-day="${d}"]`); await A.ev(() => { document.querySelector('#meal-text').value = 'Pancakes'; document.querySelector('[data-act="mealtext"]:not([data-text])').click(); }); }, () => click(B, `[data-act="reroll"][data-day="${d}"]`), 300); await H.quiesce(R);
  const w = week(R); const lost = []; if (!(w.days[d].b && w.days[d].b.t === 'Pancakes')) lost.push('breakfast ' + d); if (w.days[d].rid === w0.days[d].rid) lost.push('reroll ' + d); return { lost };
};
SC['reroll-same'] = async ({ A, B, R }) => {
  await go(A, 'plan'); await go(B, 'plan'); const w0 = clone(week(R)); const d = shuffle(Object.keys(w0.days).filter(d => w0.days[d].rid && d > '2026-11-13'))[0];
  await par(() => click(A, `[data-act="reroll"][data-day="${d}"]`), () => click(B, `[data-act="reroll"][data-day="${d}"]`), 500); await H.quiesce(R);
  const same = await Promise.all([A, B].map(P => P.ev(([id, d]) => __T.S.weeks[id].days[d].rid, [WID.slice(6), d])));
  return { lost: [], converged: same[0] === same[1] && same[0] === week(R).days[d].rid };
};
SC['generate-vs-lock'] = async ({ A, B, R }) => {
  await go(A, 'plan'); await go(B, 'plan'); const w0 = clone(week(R)); const d = shuffle(Object.keys(w0.days).filter(d => w0.days[d].rid && !w0.days[d].locked && d > '2026-11-13'))[0]; const rid0 = w0.days[d].rid;
  await par(() => click(A, '[data-act="rerollall"]'), () => click(B, `[data-act="lock"][data-day="${d}"]`), 500); await H.quiesce(R);
  const w = week(R); const lost = []; if (!w.days[d].locked) lost.push('lock ' + d + ' (rid kept: ' + (w.days[d].rid === rid0) + ')'); return { lost };
};
SC['generate-vs-rate'] = async ({ A, B, R }) => { // B rates a night's dinner (day.rate) while A rerolls everything
  await go(A, 'plan'); await go(B, 'plan'); const w0 = clone(week(R)); const d = shuffle(Object.keys(w0.days).filter(d => w0.days[d].rid && !w0.days[d].locked && d > '2026-11-13'))[0];
  const ok = await B.ev(d => !!document.querySelector(`[data-act="rateday"][data-day="${d}"]`), d); if (!ok) return { lost: [], skip: 'no rate button' };
  await par(() => click(A, '[data-act="rerollall"]'), () => click(B, `[data-act="rateday"][data-day="${d}"][data-n="5"]`), 500); await H.quiesce(R);
  return { lost: week(R).days[d].rate === 5 ? [] : ['rate ' + d] };
};
const offlineScenario = (mode) => async ({ A, B, R }) => {
  await go(B, 'grocery'); await go(A, 'plan'); const ks = shuffle(await keys(B, '[data-check]')).slice(0, 15); await B.setOnline(false);
  for (const k of ks) { await click(B, q(k)); await sleep(30); }
  await sleep(500);
  const w0 = clone(week(R)); let rer = [];
  if (mode === 'reroll') { const cook = shuffle(Object.keys(w0.days).filter(d => w0.days[d].rid && !w0.days[d].locked && d > '2026-11-13')).slice(0, 3); for (const d of cook) { await click(A, `[data-act="reroll"][data-day="${d}"]`); await sleep(100); } rer = cook; }
  if (mode === 'replan') { await click(A, '[data-act="replan"]'); await click(A, '[data-act="replan"]'); await sleep(300); await click(A, '[data-act="generate"]'); }
  if (mode === 'clear') { await click(A, '[data-act="replan"]'); await click(A, '[data-act="replan"]'); }
  await H.quiesce(R, 800); await B.setOnline(true); await H.quiesce(R, 1500);
  const w = week(R); const lost = [];
  if (!w) { if (mode !== 'clear') lost.push('week doc gone'); } else {
    if (mode !== 'clear') lost.push(...missing(Object.keys(w.checked || {}), ks).map(k => 'check ' + k)); // after "clear week" on the other phone, checks on the old plan have nowhere to go
    if (mode === 'reroll') for (const d of rer) if (w.days[d].rid === w0.days[d].rid) lost.push('A reroll ' + d + ' reverted');
    if (mode === 'clear' && Object.values(w.days).some(d => d.rid)) lost.push("A's clear undone: old plan resurrected");
    if (mode === 'replan' && Object.keys(w.days).some(d => w.days[d].rid !== w0.days[d].rid) === false) lost.push("A's replan reverted");
  }
  return { lost };
};
SC['offline15-reroll'] = offlineScenario('reroll'); SC['offline15-replan'] = offlineScenario('replan'); SC['offline15-clear'] = offlineScenario('clear');
const openFirstRecipe = async P => { await go(P, 'recipes'); await P.page.waitForSelector('#app [data-open]'); const id = await P.ev(() => document.querySelector('#app [data-open]').dataset.open); return id; };
SC['recipe-rate-edit'] = async ({ A, B, R }) => {
  await go(A, 'recipes'); const id = await A.ev(() => document.querySelector('#app [data-open]').dataset.open);
  for (const P of [A, B]) { await go(P, 'recipes'); await P.ev(i => document.querySelector(`#app [data-open="${i}"]`).click(), id); await P.page.waitForSelector('#m-t', { state: 'attached' }); }
  const cur = await A.ev(i => __T.S.byId[i].r || 0, id), rv = cur === 5 ? 4 : 5;
  await par(() => click(A, `[data-rate="${rv}"]`), async () => { await setIn(B, '#m-t', '47'); await B.ev(() => document.querySelector('#m-t').dispatchEvent(new Event('change', { bubbles: true }))); }, 700); await H.quiesce(R);
  const o = R.store['overrides/' + id] || {}; const lost = []; if (o.r !== rv) lost.push('rating'); if (o.t !== 47) lost.push('time'); return { lost };
};
SC['recipe-notes-vs-rate'] = async ({ A, B, R }) => {
  await go(A, 'recipes'); const id = await A.ev(() => document.querySelector('#app [data-open]').dataset.open);
  for (const P of [A, B]) { await go(P, 'recipes'); await P.ev(i => document.querySelector(`#app [data-open="${i}"]`).click(), id); await P.page.waitForSelector('#m-notes', { state: 'attached' }); }
  const cur = await A.ev(i => __T.S.byId[i].r || 0, id), rv = cur === 4 ? 3 : 4;
  await par(() => click(A, `[data-rate="${rv}"]`), async () => { await setIn(B, '#m-notes', 'less cayenne'); await B.ev(() => document.querySelector('#m-notes').dispatchEvent(new Event('change', { bubbles: true }))); }, 700); await H.quiesce(R);
  const o = R.store['overrides/' + id] || {}; const lost = []; if (o.r !== rv) lost.push('rating'); if (o.no !== 'less cayenne') lost.push('notes'); return { lost };
};
SC['fridge-both'] = async ({ A, B, R }) => {
  await go(A, 'plan'); await go(B, 'plan'); const hasIn = await A.ev(() => !!document.querySelector('#fridge-in')); if (!hasIn) { await go(A, 'settings'); await go(B, 'settings'); }
  const add = (P, n) => async () => { await setIn(P, '#fridge-in', n); await click(P, '[data-act="addfridge"]'); };
  await par(add(A, 'spinach'), add(B, 'leftover ham'), 700); await H.quiesce(R);
  const it = (R.store['app/fridge']?.items || []).map(x => x.name); return { lost: missing(it, ['spinach', 'leftover ham']) };
};
SC['leftover-link-vs-fridge'] = async ({ A, B, R }) => {
  await go(A, 'plan'); await go(B, 'plan'); const sel = await A.ev(() => { const s = document.querySelector('[data-lofrom]'); return s ? [s.dataset.lofrom, [...s.options].map(o => o.value).filter(Boolean)[0]] : null; });
  if (!sel) return { lost: [], skip: 'no LO day' };
  const add = async () => { await go(B, 'plan'); await setIn(B, '#fridge-in', 'cooked rice'); await click(B, '[data-act="addfridge"]'); };
  await par(() => setSel(A, `[data-lofrom="${sel[0]}"]`, sel[1]), add, 600); await H.quiesce(R);
  const lost = []; if (week(R).days[sel[0]].from !== sel[1]) lost.push('leftover link'); if (!(R.store['app/fridge']?.items || []).some(x => x.name === 'cooked rice')) lost.push('fridge item'); return { lost };
};
// Flexed weeks: one phone moves Thursday into next week while the other checks off groceries.
SC['flex-vs-shopping'] = async ({ A, B, R }) => {
  await go(A, 'plan'); await go(B, 'grocery'); const cks = shuffle(await keys(B, '[data-check]')).slice(0, 4);
  await par(() => click(A, '[data-act="flex"][data-b="2026-11-20"][data-d="-1"]').catch(() => A.ev(() => __T.flexBoundary('2026-11-20', -1))), () => seq(cks.map(k => () => click(B, q(k))), [80, 250]), 500); await H.quiesce(R);
  const w = week(R), lost = missing(Object.keys(w.checked || {}), cks);
  if ((R.store['app/settings'].weekFlex || {})['2026-11-20'] !== -1) lost.push('weekFlex');
  if (w.days['2026-11-19']) lost.push('Thu still in this week');
  for (const P of [A, B]) if (await P.ev(() => __T.weekDates(__T.curStart()).length) !== 6) lost.push(P.name + ' still shows 7 nights');
  return { lost };
};
// Both phones flex different weeks at once: both changes are kept (weekFlex is synced key by key).
SC['flex-both'] = async ({ A, B, R }) => {
  await go(A, 'plan'); await go(B, 'plan');
  await par(() => A.ev(() => __T.flexBoundary('2026-11-20', -1)), () => B.ev(() => { __T.S.weekOffset = 1; __T.flexBoundary('2026-11-27', -1); }), 600); await H.quiesce(R);
  const f = R.store['app/settings'].weekFlex || {}, lost = [];
  if (f['2026-11-20'] !== -1) lost.push('A flex'); if (f['2026-11-27'] !== -1) lost.push('B flex');
  for (const P of [A, B]) { const g = await P.ev(() => __T.S.settings.weekFlex || {}); if (g['2026-11-20'] !== -1 || g['2026-11-27'] !== -1) lost.push(P.name + ' sees ' + JSON.stringify(g)); }
  return { lost };
};
// Grocery amounts for this week (w.buy), synced key by key like checks.
const checkProducts = P => P.ev(() => { __T.S.view = 'grocery'; __T.S.weekOffset = 0; __T.S.wmEdit = true; __T.render(); });
const plusBtns = P => P.ev(() => [...document.querySelectorAll('[data-act="buy"][aria-label^="Buy one more"]')].map(e => [e.dataset.key, +e.dataset.n]).filter(([k]) => k.startsWith('i:')));
const qb = k => '[data-act="buy"][aria-label^="Buy one more"][data-key="' + k.replace(/"/g, '\\"') + '"]';
const bn = v => v && typeof v === 'object' ? v.n : v; // an amount edit is stored as {n, was}
SC['buy-both'] = async ({ A, B, R }) => { // two phones change the amount of different items at once
  await checkProducts(A); await checkProducts(B); const [a, b] = shuffle(await plusBtns(A));
  await par(() => click(A, qb(a[0])), () => click(B, qb(b[0])), 600); await H.quiesce(R);
  const buy = week(R).buy || {}, lost = []; if (bn(buy[a[0]]) !== a[1]) lost.push('A ' + a[0] + '=' + bn(buy[a[0]])); if (bn(buy[b[0]]) !== b[1]) lost.push('B ' + b[0] + '=' + bn(buy[b[0]]));
  for (const P of [A, B]) { const pb = await P.ev(() => __T.getWeek(__T.curStart()).buy || {}); if (bn(pb[a[0]]) !== a[1] || bn(pb[b[0]]) !== b[1]) lost.push(P.name + ' sees ' + JSON.stringify(pb)); }
  return { lost };
};
SC['buy-vs-checks'] = async ({ A, B, R }) => { // one phone changes an amount twice while the other checks off groceries
  await checkProducts(A); await go(B, 'grocery'); const [a] = shuffle(await plusBtns(A)); const cks = shuffle(await keys(B, '[data-check]')).slice(0, 4);
  await par(() => seq([() => click(A, qb(a[0])), () => click(A, qb(a[0]))], [80, 250]), () => seq(cks.map(k => () => click(B, q(k))), [80, 250]), 500); await H.quiesce(R);
  const w = week(R), lost = missing(Object.keys(w.checked || {}), cks); if (bn((w.buy || {})[a[0]]) !== a[1] + 1) lost.push('buy ' + a[0] + '=' + bn((w.buy || {})[a[0]]) + ' want ' + (a[1] + 1));
  return { lost };
};
// Specialty drinks: A adds drink 1 and B adds drink 2 to the same night at the same moment. dr1 and dr2 are separate fields, so both survive.
// (B's picker is opened for dr2 directly: on screen, "Add another drink" shows once B's phone has seen a first drink.)
const drinkSetup = async (A, B, R) => {
  await go(A, 'settings'); await click(A, '[data-meal-slot="d"]'); await H.quiesce(R, 600); await go(A, 'plan'); await go(B, 'plan');
  const w0 = clone(week(R)); return { w0, d: shuffle(Object.keys(w0.days).filter(d => w0.days[d].rid && !w0.days[d].locked && d > '2026-11-13'))[0] };
};
const addDrink = (P, d, slot, text) => async () => {
  await P.ev(([d, slot]) => { const e = document.querySelector(`[data-act="meal"][data-day="${d}"]`); if (!e) throw new Error('no drink button'); e.dataset.slot = slot; e.click(); }, [d, slot]);
  await P.ev(t => { document.querySelector('#meal-text').value = t; document.querySelector('[data-act="mealtext"]:not([data-text])').click(); }, text);
};
SC['drink-both'] = async ({ A, B, R }) => {
  const { d } = await drinkSetup(A, B, R); if (!d) return { lost: [], skip: 'no future night' };
  await par(addDrink(A, d, 'dr1', 'Lemonade'), addDrink(B, d, 'dr2', 'Iced tea'), 300); await H.quiesce(R);
  const day = week(R).days[d], lost = []; if (day.dr1?.t !== 'Lemonade') lost.push('dr1 ' + d); if (day.dr2?.t !== 'Iced tea') lost.push('dr2 ' + d);
  if (R.store['app/settings'].mealD !== true) lost.push('mealD');
  for (const P of [A, B]) if (await P.ev(d => document.querySelectorAll(`[data-act="unmeal"][data-day="${d}"]`).length, d) !== 2) lost.push(P.name + ' does not show both drinks');
  return { lost };
};
// A adds a drink while B rerolls that night's dinner: the drink and the new dinner both stay.
SC['drink-vs-reroll'] = async ({ A, B, R }) => {
  const { w0, d } = await drinkSetup(A, B, R); if (!d) return { lost: [], skip: 'no future night' };
  await par(addDrink(A, d, 'dr1', 'Lemonade'), () => click(B, `[data-act="reroll"][data-day="${d}"]`), 300); await H.quiesce(R);
  const day = week(R).days[d], lost = []; if (day.dr1?.t !== 'Lemonade') lost.push('drink ' + d); if (day.rid === w0.days[d].rid) lost.push('reroll ' + d); return { lost };
};
// The real flow, nothing forced: both phones tap the real "Add a drink" button on the same empty night (both are offered drink 1),
// then each types a drink and saves. The slot is chosen at save time, so a phone that has received the other's drink by then saves to drink 2.
// drink-both-real: both pickers are open at once and the saves land 2-3 s apart (the second phone's picker is still open when the first drink arrives).
// drink-both-instant: the saves land within 0.8 s, faster than the network carries the first drink across. This is the documented known limit.
const openDrink = (P, d) => P.ev(d => { const e = document.querySelector(`[data-act="meal"][data-day="${d}"]`); if (!e) throw new Error('no drink button'); if (e.dataset.slot !== 'dr1') throw new Error('expected drink 1, got ' + e.dataset.slot); e.click(); }, d);
const saveDrink = (P, text) => P.ev(t => { document.querySelector('#meal-text').value = t; document.querySelector('[data-act="mealtext"]:not([data-text])').click(); }, text);
const drinkReal = gap => async ({ A, B, R }) => {
  const { d } = await drinkSetup(A, B, R); if (!d) return { lost: [], skip: 'no future night' };
  await par(() => openDrink(A, d), () => openDrink(B, d), 300);
  const [P1, P2] = Math.random() < .5 ? [A, B] : [B, A];
  await saveDrink(P1, 'Lemonade'); await sleep(rnd(gap)); await saveDrink(P2, 'Iced tea'); await H.quiesce(R);
  const day = week(R).days[d], have = [day.dr1?.t, day.dr2?.t], lost = ['Lemonade', 'Iced tea'].filter(x => !have.includes(x)).map(x => x + ' ' + d);
  for (const P of [A, B]) if (await P.ev(d => document.querySelectorAll(`[data-act="unmeal"][data-day="${d}"]`).length, d) !== 2 - lost.length) lost.push(P.name + ' shows a different number of drinks');
  return { lost };
};
SC['drink-both-real'] = drinkReal([2000, 3000]);
SC['drink-both-instant'] = drinkReal([0, 800]);
module.exports = { SC, PROFILES, WID };
