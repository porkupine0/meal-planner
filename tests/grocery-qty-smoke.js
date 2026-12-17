// Grocery amounts changed for this week (w.buy): the −/+ stepper in Check products, the Buy chip, Reset and 0 = skip,
// checked against the real Walmart cart link, the Sam's list button and Send list. Also checks the "6 garlic cloves" parser fix.
// Needs the app served on :8800 (python3 -m http.server 8800). Exits 1 if a check fails.
// Screenshots (light and dark, 390 px) go to $SHOTS or the current folder.
const { chromium } = require('playwright');
const path = require('path');
let failed = 0; const ok = (c, m) => { if (!c) { failed++; console.log('FAIL', m); } else console.log('ok  ', m); };
const BIRRIA = 'new-92dac1964d'; // 1 bunch cilantro, "6 garlic cloves" and "2 garlic cloves, minced"
const CILANTRO = '160597260'; // Fresh Cilantro, 1 bunch
const SHOTS = process.env.SHOTS || '.';
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, timezoneId: 'America/Chicago', serviceWorkers: 'block' });
  await c.route(/firebase|gstatic|googleapis|anthropic/, r => r.abort());
  const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.clock.setFixedTime(new Date('2026-12-18T09:00:00-06:00')); // a Friday: the first night of the default week
  await p.goto('http://localhost:8800/?debug&nosw'); await p.waitForSelector('.tab'); await p.waitForTimeout(300);
  await p.click('[data-act="generate"]'); await p.waitForTimeout(300);
  // Friday (the only dinner planned) is a double batch of the birria for a household of six, so the list wants more than one bunch of cilantro
  await p.evaluate(id => { const T = __T; T.S.settings.family = 6; localStorage.setItem('sb.app/settings', JSON.stringify(T.S.settings)); T.editWeek(w => { const ks = Object.keys(w.days).sort(), d = ks[0]; for (const k of ks.slice(1)) Object.assign(w.days[k], { rid: null, side: null, sideText: '' }); /* only the birria, so no other line shares the cilantro product */ Object.assign(w.days[d], { rid: id, cat: w.days[d].cat || 'any', scale: 2, locked: true }); }); T.S.view = 'grocery'; T.render(); }, BIRRIA);
  await p.waitForTimeout(200);
  const st = () => p.evaluate(() => { const T = __T, m = T.groceryModel(), g = Object.values(m.groups).find(g => g.core === 'cilantro');
    const a = document.querySelector('a[data-wmcart]'); const url = a ? a.getAttribute('href') : '';
    const items = Object.fromEntries((url.split('items=')[1] || '').split(',').filter(Boolean).map(x => x.split('|')));
    return { auto: g && T.buyAuto(g), n: g && T.buyCount(g, m.w), buy: m.w.buy || {}, items, k: g && g.k,
      garlicCloves: Object.values(m.groups).some(g => /garlic clove/.test(g.name)), garlicPantry: m.pantryHits.has('garlic') };
  });
  const s0 = await st();
  ok(s0.auto > 1, `the list wants ${s0.auto} bunches of cilantro`);
  ok(+s0.items[CILANTRO] === s0.auto, `the Walmart cart link has cilantro × ${s0.items[CILANTRO]}`);
  ok(!s0.garlicCloves && s0.garlicPantry, '"6 garlic cloves" joins garlic and follows the garlic pantry setting (no "Garlic cloves" line)');
  ok(await p.evaluate(() => /Buy 2/.test(document.querySelector('[data-act="buyopen"][data-key="s:sandwich bread"]')?.textContent || '') && /Sandwich bread — buy 2/.test(__T.groceryText())), 'sandwich bread for a household of six shows Buy 2 on the list and in Send list, like the cart');
  // the Buy chip on the list opens the stepper
  const chip = '[data-act="buyopen"][data-key="i:cilantro"]';
  ok(!!await p.$(chip), 'cilantro shows a tappable Buy chip');
  await p.click(chip); await p.waitForTimeout(150);
  ok(!!await p.$('[data-act="buy"][data-key="i:cilantro"]'), 'tapping the Buy chip opens the −/+ stepper');
  // Check products: step cilantro down to 1
  await p.click('[data-act="wmedit"]'); await p.waitForTimeout(150);
  ok((await p.$$('.buy-step')).length >= 5, 'Check products shows a stepper on each row');
  for (let i = 0; i < s0.auto - 1; i++) { await p.click('[data-act="buy"][data-key="i:cilantro"][aria-label^="Buy one less"]'); await p.waitForTimeout(80); }
  const note = await p.$eval(`[data-check="${s0.k}"]`, e => e.closest('li').querySelector('.it-buy').textContent.replace(/\s+/g, ' ').trim());
  ok(/Buy 1/.test(note) && new RegExp("list says " + s0.auto, "i").test(note) && /Reset/.test(note), `the row says "${note}"`);
  if (process.env.SHOTS !== '0') await p.screenshot({ path: path.join(SHOTS, 'grocery-qty-light.png'), fullPage: false });
  await p.click('[data-act="wmedit"]'); await p.waitForTimeout(150);
  const s1 = await st();
  ok(s1.buy['i:cilantro'] === 1 && s1.n === 1, 'saved as w.buy["i:cilantro"] = 1');
  ok(+s1.items[CILANTRO] === 1, 'the Walmart cart link now has cilantro × 1');
  ok(await p.evaluate(() => /Cilantro \([^)]*\)(?! — buy)/.test(__T.groceryText())), 'Send list no longer says "buy 3" for cilantro');
  ok(await p.$eval(`[data-check="${s0.k}"]`, e => /Buy 1\s*· list says/.test(e.closest('li').textContent.replace(/\s+/g, ' '))), 'the normal list shows "Buy 1 · list says …" too');
  // a reload keeps it
  await p.reload(); await p.waitForSelector('.tab'); await p.evaluate(() => { __T.S.view = 'grocery'; __T.render(); }); await p.waitForTimeout(200);
  const s2 = await st();
  ok(s2.buy['i:cilantro'] === 1 && +s2.items[CILANTRO] === 1, 'after a reload cilantro is still 1 in the cart link');
  // Reset brings the computed count back
  await p.click('[data-act="buyreset"][data-key="i:cilantro"]'); await p.waitForTimeout(150);
  const s3 = await st();
  ok(!('i:cilantro' in s3.buy) && +s3.items[CILANTRO] === s0.auto, `Reset puts the cart back to × ${s0.auto} and clears the edit`);
  // 0 = skip this week: off the cart, still on the list, marked Skipped, and not in Send list
  await p.click('[data-act="wmedit"]'); await p.waitForTimeout(100);
  for (let i = 0; i < s0.auto; i++) { await p.click('[data-act="buy"][data-key="i:cilantro"][aria-label^="Buy one less"]'); await p.waitForTimeout(80); }
  ok(await p.$eval('[data-act="buy"][data-key="i:cilantro"][aria-label^="Buy one less"]', e => e.disabled), 'the − button stops at 0');
  await p.click('[data-act="wmedit"]'); await p.waitForTimeout(150);
  const s4 = await st();
  ok(s4.buy['i:cilantro'] === 0 && !(CILANTRO in s4.items), '0 takes cilantro out of the Walmart cart link');
  const li = await p.$eval(`[data-check="${s0.k}"]`, e => ({ cls: e.closest('li').className, txt: e.closest('li').textContent }));
  ok(/\bskip\b/.test(li.cls) && /Skipped/.test(li.txt), 'cilantro stays on the list, marked Skipped');
  ok(await p.evaluate(() => !/Cilantro/.test(__T.groceryText()) && /Garlic|Groceries/.test(__T.groceryText())), 'Send list leaves out the skipped cilantro');
  // Sam's list: moving the skipped cilantro to Sam's doesn't add it to the Sam's list (the week may already have other Sam's items)
  const samsCount = () => p.evaluate(() => { const e = document.querySelector('[data-act="sendsams"]'); return e ? +e.textContent.replace(/\D/g, '') : 0; });
  const samsBefore = await samsCount();
  await p.selectOption(`[data-store="i:cilantro"]`, 'sams'); await p.waitForTimeout(150);
  ok(await samsCount() === samsBefore, `a skipped item at Sam's isn't counted on the Sam's list button (${samsBefore} before and after)`);
  ok(await p.evaluate(() => !/Cilantro/.test(__T.groceryText('sams'))), "the Sam's list text leaves out the skipped cilantro");
  await p.selectOption(`[data-store="i:cilantro"]`, 'walmart'); await p.waitForTimeout(150);
  // dark mode screenshot of the stepper
  await p.click('[data-act="buyreset"][data-key="i:cilantro"]'); await p.waitForTimeout(100);
  await p.click('[data-act="wmedit"]'); await p.waitForTimeout(100);
  await p.click('[data-act="buy"][data-key="i:cilantro"][aria-label^="Buy one less"]'); await p.waitForTimeout(100);
  await p.evaluate(() => { document.documentElement.dataset.theme = 'dark'; });
  const y = await p.$eval(`[data-check="${s0.k}"]`, e => e.closest('li').getBoundingClientRect().top + scrollY);
  await p.evaluate(y => scrollTo(0, y - 300), y); await p.waitForTimeout(100);
  if (process.env.SHOTS !== '0') await p.screenshot({ path: path.join(SHOTS, 'grocery-qty-dark.png') });
  await p.evaluate(() => { document.documentElement.dataset.theme = 'light'; }); await p.waitForTimeout(50);
  if (process.env.SHOTS !== '0') await p.screenshot({ path: path.join(SHOTS, 'grocery-qty-light.png') });
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= 390), 'no sideways scroll at 390 px');
  ok(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await b.close();
  console.log(failed ? `${failed} check(s) failed` : 'All checks passed'); process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
