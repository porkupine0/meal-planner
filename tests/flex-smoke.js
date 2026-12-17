// Flexed weeks ("Change days"): moving a night between neighboring weeks, through the real screens.
// Needs the app served on :8800 (python3 -m http.server 8800). Exits 1 if a check fails.
const { chromium } = require('playwright');
let failed = 0; const ok = (c, m) => { if (!c) { failed++; console.log('FAIL', m); } else console.log('ok  ', m); };
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 390, height: 844 } });
  await c.route(/firebase|gstatic|googleapis|anthropic/, r => r.abort());
  const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8800/?debug&nosw'); await p.waitForSelector('.tab'); await p.waitForTimeout(400);
  // plan the week on screen and the week after it
  await p.click('[data-act="generate"]'); await p.waitForTimeout(400);
  const info = () => p.evaluate(() => { const T = __T, S = T.S, st = T.curStart(), iso = d => d.toISOString().slice(0, 10);
    const id = k => { const x = new Date(st); x.setDate(x.getDate() + k); return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`; };
    const W = id(0), N = id(7), w = T.getWeek(st), nx = new Date(st); nx.setDate(nx.getDate() + 7);
    return { W, N, nights: Object.keys(w.days).sort(), shown: T.weekDates(st).length, flex: S.settings.weekFlex || null,
      next: Object.keys(T.getWeek(nx).days).sort(), nextSaved: !!S.weeks[N], nextDays: (S.weeks[N] || {}).days || {}, days: w.days, total: T.groceryModel().total,
      cards: document.querySelectorAll('.days .day').length }; });
  const a = await info();
  ok(a.nights.length === 7 && a.shown === 7 && a.cards === 7, 'a usual week has 7 nights');
  ok(await p.$eval('.flex-note', e => /7 nights/.test(e.textContent)), 'the line under the week says 7 nights');
  const last = a.nights[6], lastRid = a.days[last].rid;
  await p.click('[data-act="flexopen"]'); await p.waitForTimeout(200);
  ok(await p.$('.flex-panel') !== null, 'Change days opens the panel');
  await p.click(`[data-act="flex"][data-b="${a.N}"][data-d="-1"]`); await p.waitForTimeout(300);
  const b1 = await info();
  ok(b1.nights.length === 6 && !b1.nights.includes(last) && b1.cards === 6, 'Drop the last night: this week has 6 nights');
  ok(b1.next.length === 8 && b1.next[0] === last, 'next week now starts with that night');
  ok(b1.flex && b1.flex[a.N] === -1, 'saved as weekFlex[next week] = -1');
  if (lastRid) { ok(b1.nextSaved && b1.nextDays[last] && b1.nextDays[last].rid === lastRid, 'its dinner moved with it'); ok(b1.total <= a.total, 'this week\'s grocery list no longer counts it'); }
  ok(await p.$eval('.toast', e => /moved to the next week/.test(e.textContent)), 'toast says where it went');
  // undo puts everything back
  await p.click('.toast [data-act="undo"]'); await p.waitForTimeout(300);
  const u = await info();
  ok(u.nights.length === 7 && !u.flex && u.days[last] && u.days[last].rid === lastRid, 'Undo puts the night and its dinner back');
  ok(!u.nextSaved || !u.nextDays[last], 'Undo takes it out of next week');
  // the holiday case: drop Wed and Thu (the last two nights); next week's grocery list must gain them
  const nextTotal = () => p.evaluate(() => { __T.S.weekOffset++; const t = __T.groceryModel().total; __T.S.weekOffset--; return t; });
  await p.click('[data-act="wk"][data-n="1"]'); await p.waitForTimeout(200);
  if (await p.$('[data-act="generate"]')) { await p.click('[data-act="generate"]'); await p.waitForTimeout(300); }
  await p.click('[data-act="wk"][data-n="-1"]'); await p.waitForTimeout(200);
  if (!(await p.$('.flex-panel'))) { await p.click('[data-act="flexopen"]'); await p.waitForTimeout(200); }
  const nt0 = await nextTotal();
  await p.click(`[data-act="flex"][data-b="${a.N}"][data-d="-1"]`); await p.waitForTimeout(250);
  await p.click(`[data-act="flex"][data-b="${a.N}"][data-d="-1"]`); await p.waitForTimeout(250);
  const c2 = await info();
  ok(c2.nights.length === 5 && c2.next.length === 9, 'drop two nights: 5 this week, 9 next week');
  const wed = a.nights[5], wedRid = a.days[wed].rid;
  ok(!!wedRid && c2.nextSaved && c2.nextDays[wed] && c2.nextDays[wed].rid === wedRid, 'a planned dinner moves with its night');
  ok(c2.total < a.total, 'this week\'s grocery list got smaller');
  ok(await nextTotal() > nt0, 'next week\'s grocery list gained the moved dinner');
  // "Save as my usual week" on a 5-night week keeps Wed and Thu in the usual week
  const pat0 = await p.evaluate(() => JSON.stringify(__T.S.settings.pattern));
  await p.evaluate(() => document.querySelector('[data-act="savepattern"]').click()); await p.waitForTimeout(200);
  const pat1 = await p.evaluate(() => __T.S.settings.pattern);
  ok(pat1[3] === JSON.parse(pat0)[3] && pat1[4] === JSON.parse(pat0)[4] && Object.keys(pat1).length === 7, 'Save as usual week keeps the nights this week doesn\'t cover');
  // on next week, "Drop" the first night gives it back
  await p.click('[data-act="wk"][data-n="1"]'); await p.waitForTimeout(300);
  const n1 = await info();
  ok(n1.cards === 9 || n1.shown === 9, 'next week shows 9 nights');
  ok(await p.$eval('.flex-note', e => /9 nights · days changed/.test(e.textContent)), 'next week says it was changed');
  await p.click(`[data-act="flex"][data-b="${n1.W}"][data-d="1"]`); await p.waitForTimeout(300);
  const n2 = await info();
  ok(n2.shown === 8 && n2.W === n1.W, 'give one back: next week 8 nights, and the screen stays on next week');
  ok(await p.screenshot({ path: process.env.SHOT || '/tmp/flex.png' }), 'screenshot');
  // a reload keeps it (saved on the phone)
  await p.reload(); await p.waitForSelector('.tab'); await p.waitForTimeout(400);
  const r = await p.evaluate(() => __T.S.settings.weekFlex);
  ok(r && Object.values(r).includes(-1), 'kept after reload');
  // past nights can't move: on this week, "Add" from the week before is off when that night is past
  await p.evaluate(() => { __T.S.weekOffset = 0; }); await p.click('[data-act="wk0"]').catch(() => {}); await p.waitForTimeout(200);
  if (!(await p.$('.flex-panel'))) { await p.click('[data-act="flexopen"]'); await p.waitForTimeout(200); }
  const dis = await p.$eval('.flex-row [data-d="-1"]', e => e.disabled).catch(() => null);
  ok(dis === true, 'taking a past night from last week is turned off');
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close(); process.exit(failed ? 1 : 0);
})();
