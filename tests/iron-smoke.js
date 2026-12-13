// Iron week: date core and Settings panel. Needs the app served on :8800 (python3 -m http.server 8800).
const { chromium } = require('playwright');
let failed = 0; const ok = (c, m) => { if (!c) { failed++; console.log('FAIL', m); } else console.log('ok  ', m); };
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const tz of ['America/Chicago', 'Pacific/Auckland']) {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, timezoneId: tz });
    await c.route(/firebase|gstatic|googleapis|anthropic/, r => r.abort());
    const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.clock.setFixedTime(new Date('2027-01-02T10:00:00-06:00'));
    await p.goto('http://localhost:8800/?debug&nosw'); await p.waitForSelector('.tab'); await p.waitForTimeout(400);
    const is = d => p.evaluate(d => __T.isIronDay(d), d);
    const setIron = v => p.evaluate(v => { __T.S.settings.ironStart = v; __T.S.settings.ironEvery = 28; __T.S.settings.ironDays = 5; }, v);
    await setIron(null);
    ok(!(await is('2027-01-05')) && !(await is('2026-12-07')), `${tz}: off everywhere`);
    await setIron('2027-01-04');
    for (const d of ['2027-01-04', '2027-01-05', '2027-01-06', '2027-01-07', '2027-01-08', '2027-03-29', '2027-04-01', '2026-12-07']) ok(await is(d), `${tz}: ${d} is an iron day`);
    for (const d of ['2027-01-03', '2027-01-09', '2027-03-28', '2027-04-03']) ok(!(await is(d)), `${tz}: ${d} is not`);
    if (tz === 'America/Chicago') {
      await p.evaluate(() => { __T.S.view = 'settings'; __T.render(); });
      await p.waitForSelector('#iron-start');
      ok(await p.$('#iron-preview') !== null, 'preview shows with a date set');
      const prev = await p.textContent('#iron-preview'); ok(prev.includes('Jan 4') && prev.includes('Feb 1'), 'preview: ' + prev);
      await p.fill('#iron-start', '2027-01-04'); await p.waitForTimeout(200);
      const prev2 = await p.textContent('#iron-preview'); ok(prev2.includes('Jan 4') && prev2.includes('Feb 1'), 'typed date shows preview');
      await p.selectOption('#iron-every', '30'); await p.waitForTimeout(200);
      ok(await p.evaluate(() => __T.S.settings.ironEvery) === 30, 'repeat setting saved');
      await p.selectOption('#iron-len', '3'); await p.waitForTimeout(200);
      ok(await p.evaluate(() => __T.S.settings.ironDays) === 3, 'length setting saved');
      ok(await p.evaluate(() => 'ironStart' in __T.S.settings && !('ironStart' in JSON.parse(JSON.stringify({})))), 'sanity');
      await p.screenshot({ path: '/tmp/claude-0/s/408757750968/scratchpad/iron-settings.png', fullPage: true });
      ok(await p.evaluate(() => document.documentElement.scrollWidth <= 390), 'settings fits 390 px');
      await p.evaluate(() => document.querySelector('[data-act="ironoff"]').click()); await p.waitForTimeout(200);
      ok(await p.evaluate(() => __T.S.settings.ironStart === null) && !(await is('2027-01-05')), 'Turn off writes null and disables');
      ok(await p.$('#iron-preview') === null, 'preview hidden when off');
      await p.fill('#iron-start', '2027-01-04'); await p.waitForTimeout(200);
      await p.fill('#iron-start', ''); await p.waitForTimeout(200);
      ok(await p.evaluate(() => __T.S.settings.ironStart === null), 'clearing the date turns it off (null)');
    }
    if (tz === 'America/Chicago') {
      // Planner bias, statistically: Mon-start week Jan 4-10, iron nights Mon-Fri. 150 weeks on, 150 off.
      const st = await p.evaluate(() => {
        const T = __T, S = T.S; S.settings.weekStart = 1; S.weekOffset = 1; S.settings.ironEvery = 28; S.settings.ironDays = 5;
        const NOCOOK = new Set(['LO', 'OUT', 'TBD', 'SKIP']);
        // Seeded so the on/off comparison is repeatable from run to run.
        const seeded = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
        const rnd0 = Math.random;
        const run = on => {
          S.settings.ironStart = on ? '2027-01-04' : null; Math.random = seeded(20270104);
          const out = {iron: [], wkend: [], nulls: 0, badCat: [], badPlan: [], beef3: 0, samples: []};
          for (let n = 0; n < 150; n++) {
            const w = structuredClone(T.getWeek(T.curStart())); T.generateWeek(w, {});
            const keys = Object.keys(w.days).sort(); const beefRun = []; let run3 = false, streak = 0;
            for (const k of keys) {
              const d = w.days[k]; const cook = d.cat && !NOCOOK.has(d.cat);
              if (cook && !d.rid) out.nulls++;
              const r = d.rid && S.byId[d.rid]; const dow = new Date(k + 'T12:00').getDay();
              const ironDay = k >= '2027-01-04' && k <= '2027-01-08';
              if (r && ironDay) {
                out.iron.push(T.ironScore(r));
                if (!T.inCat(r, d.cat)) out.badCat.push(k + ' ' + d.cat + ' ' + r.n);
                if (dow === 5 && !T.inCat(r, 'PZ')) out.badCat.push('Fri not PZ ' + r.n);
                if (dow === 3 && !T.inCat(r, 'P')) out.badCat.push('Wed not P ' + r.n);
                if (!T.plannable(r)) out.badPlan.push(r.n);
              }
              if (r && (dow === 6 || dow === 0)) out.wkend.push(T.ironTier(r));
              if (ironDay && r && T.proteinOf(r) === 'beef') { if (++streak >= 3) run3 = true; } else streak = 0;
            }
            if (run3) out.beef3++;
            if (on && out.samples.length < 5) out.samples.push(keys.filter(k => k <= '2027-01-08').map(k => { const d = w.days[k]; const r = d.rid && S.byId[d.rid]; return new Date(k + 'T12:00').toDateString().slice(0, 3) + ': ' + (r ? r.n : d.cat); }).join(' | '));
          }
          const share = a => a.filter(x => x >= 3).length / a.length * 100, mean = a => a.reduce((x, y) => x + y, 0) / a.length;
          return {hi: share(out.iron), mean: mean(out.iron), wk: out.wkend.filter(x => x === 2).length / out.wkend.length * 100, nulls: out.nulls, badCat: out.badCat.slice(0, 5), badPlan: out.badPlan.slice(0, 5), beef3: out.beef3 / 150 * 100, samples: out.samples};
        };
        const off = run(false), on = run(true); Math.random = rnd0;
        S.settings.ironStart = '2027-01-04';
        return {on, off};
      });
      const {on, off} = st, f = x => x.toFixed(1);
      console.log(`     iron nights, ironScore >= 3: off ${f(off.hi)}%  on ${f(on.hi)}%   mean off ${f(off.mean)} on ${f(on.mean)}`);
      console.log(`     Sat/Sun high tier: off ${f(off.wk)}%  on ${f(on.wk)}%   null nights off ${off.nulls} on ${on.nulls}   beef 3 in a row: off ${f(off.beef3)}% on ${f(on.beef3)}%`);
      ok(on.hi - off.hi >= 20, 'iron-rich share rises >= 20 points');
      ok(on.mean > off.mean, 'mean iron score rises');
      ok(!on.badCat.length, 'every iron night stays in its category ' + on.badCat.join('; '));
      ok(!on.badPlan.length, 'every iron night is plannable ' + on.badPlan.join('; '));
      ok(on.nulls === off.nulls, 'same number of empty nights');
      ok(Math.abs(on.wk - off.wk) < 10, 'Sat/Sun barely change');
      ok(on.beef3 < 15, 'beef on 3 iron nights in a row in < 15% of weeks');
      on.samples.forEach(x => console.log('     ' + x));
      // The chip shows on iron nights only, and the picker lists iron-rich dinners first on an iron night.
      const ui = await p.evaluate(async () => { const T = __T, S = T.S; S.view = 'plan';
        T.editWeek(w => T.generateWeek(w, {})); await new Promise(r => setTimeout(r, 100));
        const chipDays = [...document.querySelectorAll('.chip.iron')].map(c => c.closest('article')?.querySelector('[data-day]')?.dataset.day || '?');
        S.settings.ironStart = null; T.render(); const offChips = document.querySelectorAll('.chip.iron').length;
        S.settings.ironStart = '2027-01-04'; T.render();
        return {chipDays, offChips};
      });
      ok(ui.chipDays.length > 0 && ui.chipDays.every(d => d >= '2027-01-04' && d <= '2027-01-08'), 'Iron-rich chip only on iron nights: ' + ui.chipDays.join(','));
      ok(ui.offChips === 0, 'no Iron-rich chip with the feature off');
      for (const [day, want] of [['2027-01-05', true], ['2027-01-09', false]]) {
        await p.evaluate(d => { __T.S.modal = {type: 'pick', day: d}; __T.render(); }, day);
        await p.waitForSelector('.picklist'); await p.waitForTimeout(100);
        const r = await p.evaluate(() => { const ids = [...document.querySelectorAll('.picklist [data-choose]')].slice(0, 8).map(b => b.dataset.choose);
          return {tiers: ids.map(id => __T.ironTier(__T.S.byId[id])), chips: document.querySelectorAll('.picklist .chip.iron').length}; });
        if (want) ok(r.tiers[0] === 2 && r.chips > 0, `picker on iron night lists iron-rich first (${r.tiers.join(',')})`);
        else ok(r.chips === 0, 'picker on a non-iron night shows no Iron-rich chip');
        await p.evaluate(() => { __T.S.modal = null; document.getElementById('modal-root').innerHTML = ''; document.body.style.overflow = ''; });
      }
    }
    if (tz === 'America/Chicago') {
      // Stage 3: banner, night marker, vitamin C hint. Today is Sat Jan 2 2027.
      const SP = '/tmp/claude-0/s/408757750968/scratchpad/';
      const cfg = (ws, off, start) => p.evaluate(([ws, off, start]) => { const S = __T.S; S.settings.weekStart = ws; S.weekOffset = off; S.autoNext = false; S.view = 'plan'; S.modal = null;
        S.settings.ironStart = start; S.settings.ironEvery = 28; S.settings.ironDays = 5; __T.render(); }, [ws, off, start]);
      const banner = async () => p.evaluate(() => document.querySelector('.iron-note')?.innerText.replace(/\s+/g, ' ') || null);
      const reset = () => p.evaluate(() => { const S = __T.S; S.modal = null; document.getElementById('modal-root').innerHTML = ''; document.body.style.overflow = ''; });
      await cfg(5, 0, '2027-01-04');
      let t = await banner(); console.log('     [wk5 cur Jan 1-7] ' + t);
      ok(t && t.includes('starts Monday') && t.includes('Mon–Thu'), 'Fri-start current week: starts Monday');
      ok(await p.evaluate(() => document.querySelector('.pattern').innerText.split('🥩').length - 1) === 4, 'setup grid shows 4 iron markers');
      await p.screenshot({ path: SP + 'iron-setup.png', fullPage: true });
      ok(await p.evaluate(() => document.documentElement.scrollWidth <= 390), 'setup fits 390 px');
      await p.evaluate(() => { __T.S.settings.ironStart = null; __T.render(); });
      ok(await banner() === null && await p.evaluate(() => !document.querySelector('.pattern').innerText.includes('🥩')), 'feature off: no banner, no markers');
      await p.screenshot({ path: SP + 'iron-setup-off.png', fullPage: true });
      await cfg(5, 0, '2027-01-04');
      await p.click('[data-act="generate"]'); await p.waitForSelector('.day'); await p.waitForTimeout(300);
      t = await banner(); console.log('     [wk5 cur planned] ' + t);
      ok(t && t.includes('starts Monday'), 'banner still present after Make my plan');
      ok(await p.$$eval('.day.iron', a => a.length) === 4, '4 .day.iron after planning');
      ok(await p.$$eval('.day.iron', a => a.every(x => x.title === 'Iron night' && x.querySelector('.vh') && x.querySelector('[data-day]'))), 'iron cards have title, hidden text, data-day');
      ok(await p.evaluate(() => { const n = document.querySelector('.iron-note'), t = document.querySelector('.tonight, [data-tonight]') || document.querySelector('.days'); return !!n && (n.compareDocumentPosition(t) & 4) !== 0; }), 'banner sits before the day cards');
      // Vitamin C hint
      const hint = () => p.evaluate(() => [...document.querySelectorAll('.day')].filter(a => a.querySelector('.iron-c')).map(a => a.querySelector('[data-day]').dataset.day));
      let h = await hint();
      ok(h.length > 0 && h.every(d => d >= '2027-01-04' && d <= '2027-01-07'), 'vitamin C hint on iron nights only: ' + h.join(','));
      const target = h[0];
      await p.evaluate(d => { __T.editWeek(w => { w.days[d].side = null; w.days[d].sideText = null; }); }, target); await p.waitForTimeout(150);
      await p.evaluate(d => { __T.S.modal = {type: 'pick', day: d, side: true}; __T.render(); }, target);
      await p.waitForSelector('[data-act="sidetext"]'); await p.waitForTimeout(100);
      const labels = await p.$$eval('.modal [data-act="sidetext"], #modal-root [data-act="sidetext"]', a => a.map(x => x.textContent.trim()));
      ok(['Bell peppers', 'Broccoli', 'Sliced tomatoes', 'Orange slices', 'Strawberries'].every(x => labels.includes(x)) && (await p.content()).includes('Vitamin C sides help with iron'), 'side picker shows vitamin C label and chips');
      await p.screenshot({ path: SP + 'iron-side.png' });
      ok(await p.evaluate(() => document.documentElement.scrollWidth <= 390), 'side picker fits 390 px');
      await p.click('[data-act="sidetext"][data-text="Broccoli"]'); await p.waitForTimeout(250);
      h = await hint(); ok(!h.includes(target), 'hint gone after choosing Broccoli');
      await p.evaluate(d => { const e = document.querySelector(`[data-day="${d}"]`).closest('article'); e.scrollIntoView(); }, target);
      // Non-iron night: no side, still no hint
      const nonIron = await p.evaluate(() => { const d = [...document.querySelectorAll('.day:not(.iron):not(.past)')].find(a => a.querySelector('.meal')); return d ? d.querySelector('[data-day]').dataset.day : null; });
      ok(nonIron && !(await hint()).includes(nonIron), 'no hint on non-iron night ' + nonIron);
      await p.evaluate(() => { __T.render(); window.scrollTo(0, 0); });
      await p.screenshot({ path: SP + 'iron-plan.png', fullPage: true });
      ok(await p.evaluate(() => document.documentElement.scrollWidth <= 390), 'plan fits 390 px');
      // Day header vs feature off
      const hdr = () => p.evaluate(() => [...document.querySelectorAll('.day-h')].map(h => Math.round(h.getBoundingClientRect().height)));
      const hOn = await hdr(); await p.evaluate(() => { __T.S.settings.ironStart = null; __T.render(); }); const hOff = await hdr();
      await p.screenshot({ path: SP + 'iron-plan-off.png', fullPage: true });
      ok(hOn.every((x, i) => x <= hOff[i]), `day header height not worse (on ${hOn.join(',')} off ${hOff.join(',')})`);
      ok(await p.$$eval('.day.iron, .iron-note, .iron-c', a => a.length) === 0, 'feature off: no iron UI on the plan');
      // Dark theme
      await p.evaluate(() => { __T.S.settings.ironStart = '2027-01-04'; document.documentElement.dataset.theme = 'dark'; __T.render(); });
      await p.screenshot({ path: SP + 'iron-dark.png', fullPage: true });
      ok(await p.evaluate(() => document.documentElement.scrollWidth <= 390), 'dark plan fits 390 px');
      await p.evaluate(() => { delete document.documentElement.dataset.theme; });
      // Next week, Fri-start: Jan 8-14, Friday only
      await cfg(5, 1, '2027-01-04'); t = await banner(); console.log('     [wk5 next Jan 8-14] ' + t);
      ok(t && t.includes('Friday') && !t.includes('Mon') && !t.includes('starts'), 'next week shows Friday only');
      await cfg(5, 2, '2027-01-04'); ok(await banner() === null, 'non-iron week: no banner');
      await cfg(5, -1, '2027-01-04'); ok(await banner() === null, 'past week: no banner');
      // Mon-start
      await cfg(1, 0, '2027-01-04'); t = await banner(); console.log('     [wk1 cur Dec 28-Jan 3] ' + t);
      ok(t && t.includes('next week') && t.includes('starting Monday'), 'Mon-start current week: next-week one-liner');
      await cfg(1, 1, '2027-01-04'); t = await banner(); console.log('     [wk1 next Jan 4-10] ' + t);
      ok(t && t.includes('starts Monday') && t.includes('Mon–Fri'), 'Mon-start next week: starts Monday, Mon-Fri');
      await cfg(1, 1, null); ok(await banner() === null, 'feature off: no banner');
      await reset();
    }
    await c.close();
  }
  ok(errs.length === 0, 'no page errors ' + errs.join('|'));
  await b.close(); process.exit(failed ? 1 : 0);
})();
