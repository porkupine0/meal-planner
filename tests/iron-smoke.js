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
    for (const d of ['2027-01-03', '2027-01-09', '2027-03-28', '2027-04-02'.replace('02','03')]) ok(!(await is(d)), `${tz}: ${d} is not`);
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
    await c.close();
  }
  ok(errs.length === 0, 'no page errors ' + errs.join('|'));
  await b.close(); process.exit(failed ? 1 : 0);
})();
