// Hy-Vee pickup, chosen per item: moving an item to Hy-Vee and back, the Hy-Vee section and its links (saved product or search),
// the copied Hy-Vee list, the Hy-Vee product picker (save, bad link, remove), the filter chip, and that the Walmart cart and
// the Sam's list don't change. Phone width (390 px).
// Needs the app served on :8800 (python3 -m http.server 8800). Exits 1 if a check fails.
// Screenshots go to $SHOTS (set SHOTS=0 to skip; default: the current folder).
const { chromium } = require('playwright');
const path = require('path');
let failed = 0; const ok = (c, m) => { if (!c) { failed++; console.log('FAIL', m); } else console.log('ok  ', m); };
const SHOTS = process.env.SHOTS || '.';
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, timezoneId: 'America/Chicago', serviceWorkers: 'block', permissions: ['clipboard-read', 'clipboard-write'] });
  await c.route(/firebase|gstatic|googleapis|anthropic/, r => r.abort());
  const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.clock.setFixedTime(new Date('2026-12-18T09:00:00-06:00'));
  await p.goto('http://localhost:8800/?debug&nosw'); await p.waitForSelector('.tab'); await p.waitForTimeout(300);
  await p.click('[data-act="generate"]'); await p.waitForTimeout(300);
  await p.evaluate(() => { __T.S.view = 'grocery'; __T.render(); }); await p.waitForTimeout(200);
  // the share sheet isn't there in headless Chromium, so Copy goes to the clipboard
  await p.evaluate(() => { try { delete navigator.share; Object.defineProperty(navigator, 'share', { value: undefined, configurable: true }); } catch {} });
  const before = await p.evaluate(() => ({ cart: document.querySelector('a[data-wmcart]')?.getAttribute('href') || '', sams: __T.groceryText('sams') }));
  // two recipe items with a Walmart product in the cart
  // (two recipe lines with a product no other line shares, so the cart drops it outright)
  const keys = await p.evaluate(() => { const g = __T.groceryModel(), m = __T.walmartModel(g); const ids = Object.values(g.groups).map(x => (__T.wmPick('i:' + x.core, x.name, x.parts) || {}).id).filter(Boolean);
    return m.mapped.filter(x => x.key.startsWith('i:') && ids.filter(i => i === x.p.id).length === 1).slice(0, 2).map(x => ({ key: x.key, name: x.name, id: x.p.id })); });
  ok(keys.length === 2, `two Walmart cart items to move: ${keys.map(k => k.name).join(', ')}`);
  ok(await p.$eval(`select[data-store="${keys[0].key}"]`, s => [...s.options].some(o => o.value === 'hyvee' && /Hy-Vee/.test(o.textContent))), 'the store picker offers Hy-Vee');
  ok(!await p.$('#hv-box'), 'no Hy-Vee section while nothing is at Hy-Vee');
  for (const k of keys) { await p.selectOption(`select[data-store="${k.key}"]`, 'hyvee'); await p.waitForTimeout(150); }
  const s1 = await p.evaluate(ks => ({ stores: __T.S.walmart.stores, saved: JSON.parse(localStorage.getItem('sb.app/walmart')).stores, cart: document.querySelector('a[data-wmcart]')?.getAttribute('href') || '',
    pick: document.querySelector(`select[data-store="${ks[0].key}"]`).closest('label').textContent.trim(), box: !!document.querySelector('#hv-box'),
    rows: [...document.querySelectorAll('#hv-box li')].map(li => ({ t: li.textContent.replace(/\s+/g, ' '), href: li.querySelector('a').getAttribute('href') })),
    order: document.querySelector('[data-act="hvjump"]')?.textContent || '', chip: [...document.querySelectorAll('[data-act="storeview"]')].map(x => x.dataset.v) }), keys);
  ok(keys.every(k => s1.stores[k.key] === 'hyvee' && s1.saved[k.key] === 'hyvee'), 'both items are saved at Hy-Vee');
  // another line can share a product (the same item id), so the count for that id drops instead of going away
  const cartItems = u => Object.fromEntries((u.split('items=')[1] || '').split(',').filter(Boolean).map(x => x.split('|')).map(([i, n]) => [i, +n]));
  const c0 = cartItems(before.cart), c1 = cartItems(s1.cart);
  ok(keys.every(k => !(k.id in c1) && k.id in c0), 'Hy-Vee items leave the Walmart cart');
  ok(/^Hy-Vee/.test(s1.pick), `the row's store chip reads "${s1.pick}"`);
  ok(s1.box && s1.rows.length === 2, 'the Hy-Vee section lists both items');
  ok(s1.rows.every(r => r.href.startsWith('https://www.hy-vee.com/aisles-online/search?search=') && /Search/.test(r.t)), 'with no product picked, each item links to a Hy-Vee search');
  ok(/Hy-Vee · 2/.test(s1.order), `the order row has "${s1.order.trim()}"`);
  ok(s1.chip.includes('hyvee'), 'the store filter has a Hy-Vee chip');
  ok(await p.$eval('#hv-box a[href="https://www.hy-vee.com/aisles-online"]', a => /Open Hy-Vee/.test(a.textContent)), 'an Open Hy-Vee link');
  // the Hy-Vee filter shows only Hy-Vee rows
  await p.click('[data-act="storeview"][data-v="hyvee"]'); await p.waitForTimeout(120);
  ok(await p.evaluate(() => [...document.querySelectorAll('.aisle select[data-store]')].every(s => s.value === 'hyvee') && document.querySelectorAll('.aisle select[data-store]').length === 2), 'the Hy-Vee filter shows just the two Hy-Vee rows');
  await p.click('[data-act="storeview"][data-v="all"]'); await p.waitForTimeout(120);
  // a number set for this week stays in effect when the item's Hy-Vee product changes the computed count
  await p.evaluate(k => { const g = Object.values(__T.groceryModel().groups).find(x => 'i:' + x.core === k); const a = __T.buyAuto(g); __T.editWeek(w => { w.buy ||= {}; w.buy[k] = {n: 5, was: a}; }); }, keys[0].key);
  // pick a Hy-Vee product for the first item
  await p.click(`#hv-box [data-act="hvset"][data-key="${keys[0].key}"]`); await p.waitForSelector('#hv-url');
  ok(await p.$eval('.modal a[href^="https://www.hy-vee.com/aisles-online/search?search="]', a => !!a), 'the picker links to a Hy-Vee search');
  await p.fill('#hv-url', 'https://www.walmart.com/ip/12345678'); await p.click('[data-act="hvsave"]'); await p.waitForTimeout(100);
  ok(/isn't a Hy-Vee product link/.test(await p.$eval('#hv-err', e => e.textContent)), 'a Walmart link is refused with a clear message');
  // share text from the app, with the link at the end
  await p.fill('#hv-url', 'Check out Hy-Vee Test Product at Hy-Vee! https://www.hy-vee.com/aisles-online/p/3138833/Hy-Vee-Test-Product?x=1#top'); await p.fill('#hv-qty', '2'); await p.fill('#hv-label', 'Hy-Vee Test Product 16 oz');
  if (SHOTS !== '0') await p.screenshot({ path: path.join(SHOTS, 'hyvee-modal.png') });
  await p.click('[data-act="hvsave"]'); await p.waitForTimeout(200);
  const s2 = await p.evaluate(k => ({ hv: __T.S.walmart.hyvee, saved: JSON.parse(localStorage.getItem('sb.app/walmart')).hyvee, href: document.querySelector(`#hv-box [data-act="hvset"][data-key="${k}"]`).closest('li').querySelector('a').getAttribute('href'), txt: document.querySelector(`#hv-box [data-act="hvset"][data-key="${k}"]`).closest('li').textContent }), keys[0].key);
  ok(s2.hv[keys[0].key] && s2.hv[keys[0].key].url === 'https://www.hy-vee.com/aisles-online/p/3138833/Hy-Vee-Test-Product?x=1' && s2.hv[keys[0].key].qty === 2 && s2.hv[keys[0].key].label === 'Hy-Vee Test Product 16 oz', 'the product is saved to walmart.hyvee as {url, label, qty}');
  ok(s2.saved && s2.saved[keys[0].key], 'and saved on the phone');
  ok(await p.evaluate(k => { const g = Object.values(__T.groceryModel().groups).find(x => 'i:' + x.core === k); return __T.buyCount(g, __T.groceryModel().w) === 5; }, keys[0].key), 'the Buy 5 set for this week is still in effect after saving the product');
  ok(s2.href === s2.hv[keys[0].key].url && /Open/.test(s2.txt) && /Hy-Vee Test Product/.test(s2.txt), 'the item now links to its Hy-Vee product');
  if (SHOTS !== '0') { await p.$eval('#hv-box', e => e.scrollIntoView()); await p.screenshot({ path: path.join(SHOTS, 'hyvee-section.png') });
    await p.emulateMedia({ colorScheme: 'dark' }); await p.screenshot({ path: path.join(SHOTS, 'hyvee-section-dark.png') }); await p.emulateMedia({ colorScheme: 'light' }); }
  // copy the Hy-Vee list
  await p.click('[data-act="sendhyvee"]'); await p.waitForTimeout(200);
  const clip = await p.evaluate(() => navigator.clipboard.readText().catch(() => ''));
  const txt = clip || await p.evaluate(() => __T.groceryText('hyvee'));
  ok(/^Hy-Vee list /.test(txt) && keys.every(k => txt.toLowerCase().includes(k.name.toLowerCase())) && /· Hy-Vee Test Product 16 oz/.test(txt), 'Copy Hy-Vee list copies both items and the picked product');
  ok(txt.split('\n').filter(l => l.startsWith('☐')).length === 2, 'and nothing else');
  const full = await p.evaluate(() => __T.groceryText());
  ok(/\nHY-VEE\n/.test(full) && keys.every(k => full.split('\nHY-VEE\n')[1].toLowerCase().includes(k.name.toLowerCase())), 'Send list has a HY-VEE section');
  // no page overflow at phone width
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= 390), 'no sideways scroll at 390 px');
  // Check products shows the Hy-Vee button on Hy-Vee rows
  await p.click('[data-act="wmedit"]'); await p.waitForTimeout(120);
  ok(await p.$eval(`.aisle [data-act="hvset"][data-key="${keys[0].key}"]`, x => /Hy-Vee ✓/.test(x.textContent)), 'Check products shows Hy-Vee ✓ on the item');
  await p.click('[data-act="wmedit"]'); await p.waitForTimeout(120);
  // remove it
  await p.click(`#hv-box [data-act="hvset"][data-key="${keys[0].key}"]`); await p.waitForSelector('#hv-url');
  await p.click('[data-act="hvremove"]'); await p.waitForTimeout(150);
  ok(await p.evaluate(k => !(__T.S.walmart.hyvee || {})[k], keys[0].key), 'Remove clears the Hy-Vee product');
  // a weekly staple at Hy-Vee buys the "how many" saved with its product
  const stp = await p.$eval('.aisle select[data-store^="s:"]', x => x.dataset.store), stpName = await p.$eval(`.aisle select[data-store="${stp}"]`, x => x.closest('li').querySelector('.it-name').textContent.trim());
  await p.selectOption(`select[data-store="${stp}"]`, 'hyvee'); await p.waitForTimeout(120);
  await p.click(`#hv-box [data-act="hvset"][data-key="${stp}"]`); await p.waitForSelector('#hv-url');
  await p.fill('#hv-url', '684539'); await p.fill('#hv-qty', '3'); await p.click('[data-act="hvsave"]'); await p.waitForTimeout(150);
  ok(await p.evaluate(([k, n]) => __T.groceryText('hyvee').includes(n + ' — buy 3') && /aisles-online\/p\/684539$/.test(__T.S.walmart.hyvee[k].url), [stp, stpName]), `a staple (${stpName}) at Hy-Vee with How many = 3 says buy 3 (a bare product number is saved as a link)`);
  await p.selectOption(`select[data-store="${stp}"]`, 'walmart'); await p.waitForTimeout(120);
  // with the Hy-Vee filter on, moving the last Hy-Vee items back doesn't leave a blank list
  await p.click('[data-act="storeview"][data-v="hyvee"]'); await p.waitForTimeout(120);
  await p.evaluate(() => __T.editWeek(w => { delete w.buy; })); // the Buy 5 from above
  // move both back to Walmart
  for (const k of keys) { await p.selectOption(`select[data-store="${k.key}"]`, 'walmart'); await p.waitForTimeout(150); }
  const after = await p.evaluate(() => ({ cart: document.querySelector('a[data-wmcart]')?.getAttribute('href') || '', sams: __T.groceryText('sams'), box: !!document.querySelector('#hv-box'), stores: __T.S.walmart.stores }));
  ok(after.cart === before.cart, 'back at Walmart, the cart link is the same as before');
  ok(after.sams === before.sams, "the Sam's list never changed");
  ok(!after.box && keys.every(k => !after.stores[k.key] && !(k.key in after.stores)), 'the Hy-Vee section is gone and the items are back at Walmart');
  ok(await p.evaluate(() => document.querySelectorAll('.aisle select[data-store]').length > 10), 'the Hy-Vee filter left on with no Hy-Vee items shows the whole list');
  ok(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await b.close();
  console.log(failed ? `${failed} check(s) failed` : 'All Hy-Vee checks passed'); process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
