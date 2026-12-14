// "Log in Fuel Log" sheet: open it, pick 1½, copy, check the clipboard payload. Needs the app on :8800 (python3 -m http.server 8800).
const { chromium } = require('playwright');
let failed = 0; const ok = (c, m) => { if (!c) { failed++; console.log('FAIL', m); } else console.log('ok  ', m); };
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true, permissions: ['clipboard-read', 'clipboard-write'] });
  await c.route(/firebase|gstatic|googleapis|anthropic/, r => r.abort());
  const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8800/?debug&nosw'); await p.waitForSelector('.tab'); await p.waitForTimeout(400);
  await p.click('[data-act="generate"]'); await p.waitForTimeout(500);
  // make tonight a recipe that has readable nutrition
  const rid = await p.evaluate(() => { const T = __T; const r = [...new Set(Object.values(T.S.byId))].find(r => r.k === 'main' && T.nuOf(r) && T.nuOf(r).kcal); const today = new Date(); const id = new Date(today - today.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    T.editWeek(w => { w.days[id] = { cat: (r.c || [])[0] || 'CH', rid: r.id, locked: true }; }); return r.id; });
  await p.waitForTimeout(400);
  ok(await p.$('.tonight [data-act="fuel"]') !== null, 'tonight card has the Fuel Log button');
  await p.click('.tonight [data-act="fuel"]'); await p.waitForTimeout(200);
  ok(await p.$('.fl-sheet') !== null, 'sheet opens');
  ok(await p.getAttribute('.fl-q[data-n="1"]', 'aria-pressed') === 'true', '1 serving preselected');
  const box = await p.$eval('.fl-sheet', e => { const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, sw: document.documentElement.scrollWidth }; });
  ok(box.l >= 0 && box.r <= 390 && box.sw <= 390, 'sheet fits 390 px');
  await p.screenshot({ path: process.env.FL_SHOT || '/tmp/fl-sheet.png' });
  await p.click('.fl-q[data-n="1.5"]');
  await p.click('#fl-copy'); await p.waitForTimeout(300);
  ok((await p.textContent('#fl-msg')).startsWith('Copied. Open Fuel Log and tap Paste from Supper Board.'), 'copied message');
  const clip = await p.evaluate(() => navigator.clipboard.readText());
  const [l1, l2, ...rest] = clip.split('\n');
  ok(rest.length === 0 && /^Supper Board → Fuel Log: 1½ servings of .+ \(dinner\)$/.test(l1), 'readable first line: ' + l1);
  const m = l2.match(/^SBFL1:(\{.*\})\s*$/); ok(!!m, 'SBFL1 line matches the contract regex');
  const pl = JSON.parse(m[1]);
  const per = await p.evaluate(id => { const n = __T.nuOf(__T.S.byId[id]); return n; }, rid);
  ok(pl.v === 1 && pl.servingsEaten === 1.5 && pl.meal === 'dinner' && pl.recipeId === rid, 'payload basics');
  ok(pl.perServing.kcal === per.kcal && pl.perServing.carbs === per.carb && pl.ingredients === null, 'per-serving numbers, carb→carbs, no ingredients');
  ok(Math.round(pl.perServing.kcal * 1.5) === +(await p.textContent('#fl-kcal')) || Math.abs(pl.perServing.kcal * 1.5 - +(await p.textContent('#fl-kcal'))) < 0.11, 'shown total kcal = 1.5 × per serving');
  ok(/^[0-9a-f-]{36}$/.test(pl.id) && /^\d{4}-\d\d-\d\d$/.test(pl.date) && !isNaN(Date.parse(pl.sentAt)), 'id, date, sentAt');
  // custom amount, validation
  await p.fill('#fl-n', '25'); ok(await p.$eval('#fl-copy', e => e.disabled), 'over 20 disables Copy');
  await p.fill('#fl-n', '0.75'); ok(!(await p.$eval('#fl-copy', e => e.disabled)), 'decimals ok');
  await p.keyboard.press('Escape'); ok(await p.$('.fl-sheet') === null, 'Escape closes');
  // free-text lunch: no numbers, nothing synced
  await p.evaluate(() => { const T = __T; T.S.settings.mealL = true; const today = new Date(); const id = new Date(today - today.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); T.editWeek(w => { w.days[id].l = { t: 'Grilled cheese' }; }); });
  await p.waitForTimeout(300);
  await p.click('[data-act="fuel"][data-slot="l"]'); await p.waitForTimeout(200);
  ok((await p.textContent('#fl-totals')).includes('Fuel Log will estimate this one'), 'free-text meal says Fuel Log will estimate');
  await p.click('#fl-copy'); await p.waitForTimeout(300);
  const pl2 = JSON.parse((await p.evaluate(() => navigator.clipboard.readText())).split('SBFL1:')[1]);
  ok(pl2.meal === 'lunch' && pl2.recipeId === null && pl2.perServing === null && pl2.ingredients === null && pl2.name === 'Grilled cheese', 'free-text lunch payload');
  ok(errs.length === 0, 'no page errors ' + errs.join('|'));
  await b.close(); process.exit(failed ? 1 : 0);
})();
