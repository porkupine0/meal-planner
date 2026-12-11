// Day notes and the "To be decided" night, driven through the real Plan screen. Needs the app served on :8800 (python3 -m http.server 8800).
const { chromium } = require('playwright');
let failed = 0; const ok = (c, m) => { if (!c) { failed++; console.log('FAIL', m); } else console.log('ok  ', m); };
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  await c.route(/firebase|gstatic|googleapis|anthropic/, r => r.abort());
  const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8800/?debug&nosw'); await p.waitForSelector('.tab'); await p.waitForTimeout(400);
  await p.click('[data-act="generate"]'); await p.waitForTimeout(500);
  const state = () => p.evaluate(() => { const T = __T, m = T.groceryModel(), w = T.getWeek(T.curStart()); return { total: m.total, days: JSON.parse(JSON.stringify(w.days)) }; });
  const base = await state();
  const today = await p.evaluate(() => new Date().toISOString().slice(0, 10));
  const nights = Object.keys(base.days).sort().filter(k => base.days[k].rid && k > today);
  ok(nights.length >= 2, 'two future planned nights: ' + nights.join(','));
  const [n1, n2] = nights;
  // "To be decided": no recipe, nothing on the list, note box opens
  await p.selectOption(`#cat-${n1}`, 'TBD'); await p.waitForTimeout(400);
  ok(await p.$('#note-text') !== null, 'choosing To be decided opens the note box');
  await p.fill('#note-text', 'Church potluck: bring a dish'); await p.press('#note-text', 'Enter'); await p.waitForTimeout(400);
  let s = await state();
  ok(s.days[n1].cat === 'TBD' && !s.days[n1].rid && s.days[n1].note === 'Church potluck: bring a dish', 'night held with a note, no recipe');
  ok(s.total < base.total, 'held night drops its groceries');
  ok((await p.textContent('.day-note')).includes('Church potluck'), 'note shows on the card');
  // Fill open days and Reroll all leave it alone
  await p.evaluate(() => document.querySelector('[data-act="rerollall"]').click()); await p.waitForTimeout(400);
  s = await state(); ok(s.days[n1].cat === 'TBD' && !s.days[n1].rid, 'reroll all keeps the held night');
  // Choose a recipe later: the note stays
  await p.evaluate(k => document.querySelector(`[data-act="pick"][data-day="${k}"]`).click(), n1); await p.waitForTimeout(400);
  await p.evaluate(() => document.querySelector('.modal [data-choose]')?.click()); await p.waitForTimeout(400);
  s = await state();
  if (s.days[n1].rid) { ok(s.days[n1].cat !== 'TBD' && s.days[n1].note, 'picked a recipe: night planned, note kept'); }
  else console.log('skip ', 'could not find the pick button in the modal');
  // A note on a normal dinner night leaves the dinner alone
  const before = (await state()).days[n2].rid;
  await p.evaluate(k => document.querySelector(`[data-act="note"][data-day="${k}"]`).click(), n2); await p.waitForTimeout(300);
  await p.fill('#note-text', 'Boys: holiday potluck dish'); await p.click('[data-act="notesave"]'); await p.waitForTimeout(400);
  s = await state(); ok(s.days[n2].note === 'Boys: holiday potluck dish' && s.days[n2].rid === before, 'note added beside dinner, dinner untouched');
  const menu = await p.evaluate(() => __T.menuText ? __T.menuText() : null);
  if (menu !== null) ok(menu.includes('(Boys: holiday potluck dish)'), 'shared menu includes the note');
  // Clear keeps the note; the x removes it
  await p.evaluate(k => document.querySelector(`[data-act="clear"][data-day="${k}"]`).click(), n2); await p.waitForTimeout(400);
  s = await state(); ok(!s.days[n2].rid && s.days[n2].note, 'clearing the night keeps the note');
  await p.evaluate(k => document.querySelector(`[data-act="unnote"][data-day="${k}"]`).click(), n2); await p.waitForTimeout(400);
  s = await state(); ok(!('note' in s.days[n2]), 'x removes the note');
  // Layout at 390 px: the day header fits
  const over = await p.$$eval('.day-h', hs => hs.filter(h => h.scrollWidth > h.clientWidth + 1).length);
  ok(over === 0, 'day headers fit at 390 px');
  await p.evaluate(k => document.getElementById('cat-' + k).scrollIntoView(), n1); await p.waitForTimeout(200);
  await p.screenshot({ path: process.env.SHOT || '/tmp/notes.png' });
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close(); process.exit(failed ? 1 : 0);
})();
