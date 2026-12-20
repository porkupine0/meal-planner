// Find links: product links for items that have none, first from the recipe's own links (r.pl from recipe import), then from one
// batched Claude request with web search (stubbed here with canned replies: there is no API key in the test). Checks the no-key and
// claude.ai-copy messages, that recipe links are used before any search, that answers are flagged "Found automatically, tap to check",
// that a made-up item number is refused, that a product a person chose is never replaced, the recipe screen's button, and 390 px.
// Needs the app served on :8800 (python3 -m http.server 8800). Exits 1 if a check fails.
// Screenshots go to $SHOTS (set SHOTS=0 to skip; default: the current folder).
const { chromium } = require('playwright');
const path = require('path');
let failed = 0; const ok = (c, m) => { if (!c) { failed++; console.log('FAIL', m); } else console.log('ok  ', m); };
const SHOTS = process.env.SHOTS || '.';
const shot = async (p, n) => { if (SHOTS !== '0') await p.screenshot({ path: path.join(SHOTS, n) }); };
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, timezoneId: 'America/Chicago', serviceWorkers: 'block' });
  await c.route(/firebase|gstatic|googleapis|anthropic/, r => r.abort());
  const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.clock.setFixedTime(new Date('2026-12-18T09:00:00-06:00'));
  await p.goto('http://localhost:8800/?debug&nosw'); await p.waitForSelector('.tab'); await p.waitForTimeout(300);
  await p.click('[data-act="generate"]'); await p.waitForTimeout(300);
  // The week's first dinner gets three new lines, each with a product link from "its recipe page" (the shape recipe import saves):
  // black garlic (Walmart), dragon fruit (Hy-Vee, and the item is moved to Hy-Vee) and saffron (Walmart, but the person picks their own first).
  const seed = await p.evaluate(() => {
    const T = __T, w = T.groceryModel().w, d = Object.keys(w.days).sort().find(k => w.days[k].rid); const r = T.S.byId[w.days[d].rid];
    const lines = ['1 jar black garlic', '2 cups frozen dragon fruit chunks', '1 jar saffron threads'];
    r.i = [...r.i, ...lines];
    r.pl = [{ i: lines[0], url: 'https://www.walmart.com/ip/Black-Garlic-Whole-Bulbs-8-oz/111222333' }, { i: lines[1], url: 'https://www.hy-vee.com/aisles-online/p/7654321/Hy-Vee-Frozen-Dragon-Fruit-Chunks-16-oz' }, { i: lines[2], url: 'https://www.walmart.com/ip/Saffron/999000111' }, { i: 'a line no longer in the recipe', url: 'https://www.walmart.com/ip/Gone/123123123' }];
    const keys = T.findEntsRecipe(r).filter(e => /black garlic|dragon|saffron/.test(e.name)).map(e => [e.name, e.key]);
    return { rid: r.id, name: r.n, keys: Object.fromEntries(keys.map(([n, k]) => [/black garlic/.test(n) ? 'garlic' : /dragon/.test(n) ? 'dragon' : 'saffron', k])) };
  });
  ok(seed.keys.garlic && seed.keys.dragon && seed.keys.saffron, `seeded ${seed.name} with three linked lines: ${JSON.stringify(seed.keys)}`);
  await p.evaluate(() => { __T.S.view = 'grocery'; __T.render(); }); await p.waitForTimeout(150);
  // three things added to the list that have no built-in product
  for (const n of ['Paper towels', 'Birthday candles', 'Dish soap']) { await p.fill('#extra-in', n); await p.click('[data-act="addextra"]'); await p.waitForTimeout(80); }
  await p.selectOption(`select[data-store="${seed.keys.dragon}"]`, 'hyvee'); await p.waitForTimeout(120);
  // the person's own Walmart pick for saffron
  await p.click('[data-act="wmedit"]'); await p.waitForTimeout(100);
  await p.click(`[data-act="wmset"][data-key="${seed.keys.saffron}"]`); await p.waitForSelector('#wm-url');
  await p.fill('#wm-url', 'https://www.walmart.com/ip/My-Saffron/55555555'); await p.click('[data-act="wmsave"]'); await p.waitForTimeout(150);
  await p.click('[data-act="wmedit"]'); await p.waitForTimeout(100);
  const need0 = await p.evaluate(() => __T.findEntsWeek().filter(__T.needsLink).map(e => e.key));
  ok(['x:paper towels', 'x:birthday candles', 'x:dish soap'].every(k => need0.includes(k)) && need0.includes(seed.keys.garlic) && need0.includes(seed.keys.dragon) && !need0.includes(seed.keys.saffron), `${need0.length} items need a link (not saffron: it has the person's pick)`);
  ok(await p.$eval('[data-act="findlinks"]', x => new RegExp('Find links · ' + x.textContent.match(/\d+/)[0]).test(x.textContent)), 'the Groceries order row has a Find links button with a count');
  // a stubbed Claude: records each call and answers from the item list in the prompt
  await p.evaluate(() => {
    window.__calls = [];
    __T.setAsk(async (content, opts = {}) => {
      window.__calls.push({ content, tools: opts.tools }); await new Promise(r => setTimeout(r, 700));
      const items = [...String(content).matchAll(/^(\d+)\. (Walmart|Hy-Vee) \| ([^|\n]+)/gm)].map(m => ({ n: +m[1], store: m[2], name: m[3].trim().toLowerCase() }));
      const res = [{ type: 'web_search_result', url: 'https://www.walmart.com/ip/Great-Value-Paper-Towels-6-Rolls/100200300', title: 'Great Value Paper Towels' }];
      const reply = items.map(x => /paper towels/.test(x.name) ? { n: x.n, url: 'https://www.walmart.com/ip/Great-Value-Paper-Towels-6-Rolls/100200300', label: 'Great Value Paper Towels, 6 rolls' }
        : /birthday candles/.test(x.name) ? { n: x.n, url: 'https://www.walmart.com/ip/Made-Up-Candles/400500600', label: 'Not in the results' } // a made-up item number
        : /dish soap/.test(x.name) ? { n: x.n, url: 'https://evil.example/x.walmart.com/ip/Foo/100200300', label: 'Not walmart.com' } // the right number on another site
        : /^chicken|^onion|^butter/.test(x.name) && x.store === 'Walmart' ? { n: x.n, url: 'https://www.walmart.com/ip/x/' + (700000000 + x.n), label: 'Should not be asked' }
        : { n: x.n, none: true });
      return { content: [{ type: 'server_tool_use', id: 'srv_1', name: 'web_search', input: { query: 'walmart great value paper towels' } }, { type: 'web_search_tool_result', tool_use_id: 'srv_1', content: res },
        { type: 'text', text: JSON.stringify({ items: reply }) }], stop_reason: 'end_turn' };
    });
  });
  // 1) no key: the recipe's own links are used, no search, and a clear message
  await p.click('[data-act="findlinks"]'); await p.waitForTimeout(300);
  const s1 = await p.evaluate(k => ({ calls: window.__calls.length, wm: __T.S.walmart.map, hv: __T.S.walmart.hyvee || {}, body: document.querySelector('.modal')?.textContent.replace(/\s+/g, ' ') || '', settings: !!document.querySelector('.modal [data-view="settings"]') }), seed.keys);
  ok(s1.calls === 0, 'without a key nothing is sent to Claude');
  ok(s1.wm[seed.keys.garlic]?.id === '111222333' && s1.wm[seed.keys.garlic].auto === 1 && /Black Garlic Whole Bulbs 8 oz/.test(s1.wm[seed.keys.garlic].label), "black garlic gets the recipe's Walmart link, flagged auto, named from the link");
  ok(/7654321/.test(s1.hv[seed.keys.dragon]?.url || '') && s1.hv[seed.keys.dragon].auto === 1, "dragon fruit (at Hy-Vee) gets the recipe's Hy-Vee link, flagged auto");
  ok(s1.wm[seed.keys.saffron]?.id === '55555555' && !s1.wm[seed.keys.saffron].auto, "the person's own saffron pick is kept, not replaced by the recipe's link");
  ok(!Object.values(s1.wm).some(x => x && x.id === '123123123'), 'a link for a line no longer in the recipe is ignored');
  ok(/From the recipe's own links 2/.test(s1.body) && /add your Anthropic API key in Settings/.test(s1.body) && s1.settings, 'the result lists the 2 recipe links and says to add a key, with a Settings button');
  await shot(p, 'findlinks-nokey.png');
  await p.click('.modal [data-act="close"]'); await p.waitForTimeout(120);
  ok(await p.evaluate(k => !!document.querySelector(`button.chip.found[data-key="${k}"]`) && /Found automatically, tap to check/.test(document.querySelector(`button.chip.found[data-key="${k}"]`).textContent), seed.keys.garlic), 'the black garlic row on the list says "Found automatically, tap to check"');
  ok(await p.evaluate(k => { const a = document.querySelector('a[data-wmcart]')?.getAttribute('href') || ''; return a.includes('111222333|'); }), 'the found black garlic goes in the Walmart cart');
  // 2) the claude.ai copy (sample mode) can't search the web: a clear message, nothing sent
  await p.evaluate(() => { __T.S.sample = { json: async () => { throw new Error('should not be called'); } }; });
  await p.click('[data-act="findlinks"]'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => window.__calls.length === 0 && /isn't available in this copy/.test(document.querySelector('.modal').textContent)), "in the claude.ai copy it says searching isn't available there");
  await p.click('.modal [data-act="close"]'); await p.evaluate(() => { __T.S.sample = null; });
  // 3) with a key: one batched request with web search, for the items still without a product
  await p.evaluate(() => localStorage.setItem('sb.anthropicKey', 'sk-ant-test'));
  await p.click('[data-act="findlinks"]'); await p.waitForTimeout(250);
  ok(await p.evaluate(() => /Claude is searching for \d+ products/.test(document.querySelector('.modal').textContent) && !!document.querySelector('.modal .spin')), 'a progress message shows while Claude searches');
  await shot(p, 'findlinks-searching.png');
  // closing the window and tapping again while it searches reopens the same search instead of sending a second request
  await p.click('.modal [data-act="close"]'); await p.waitForTimeout(80); await p.click('[data-act="findlinks"]'); await p.waitForTimeout(80);
  ok(await p.evaluate(() => window.__calls.length === 1 && /Claude is searching/.test(document.querySelector('.modal')?.textContent || '')), 'tapping Find links again mid-search reopens it, with no second request');
  await p.waitForFunction(() => /Found by Claude|Not found/.test(document.querySelector('.modal')?.textContent || ''), null, { timeout: 5000 });
  const s3 = await p.evaluate(() => ({ calls: window.__calls, wm: __T.S.walmart.map, saved: JSON.parse(localStorage.getItem('sb.app/walmart')).map, body: document.querySelector('.modal').textContent.replace(/\s+/g, ' '),
    search: [...document.querySelectorAll('.modal a[href*="walmart.com/search"]')].map(a => a.getAttribute('href')) }));
  ok(s3.calls.length === 1, 'exactly one Claude request');
  ok(s3.calls[0].tools && s3.calls[0].tools[0].type === 'web_search_20260318' && s3.calls[0].tools[0].name === 'web_search', 'it uses the web search tool');
  const pr = String(s3.calls[0].content);
  ok(/Paper towels/i.test(pr) && /Birthday candles/i.test(pr) && /Dish soap/i.test(pr), 'the prompt asks for the three added items');
  ok(!/black garlic|dragon fruit|saffron/i.test(pr.split('Items (')[1] || ''), 'items with a recipe link or a person\'s pick are not searched');
  ok(/store brand/.test(pr) && /package size/.test(pr) && /JSON/.test(pr), 'the prompt asks for store brands, a fitting pack size and JSON');
  ok(s3.wm['x:paper towels']?.id === '100200300' && s3.wm['x:paper towels'].auto === 1 && s3.saved['x:paper towels']?.auto === 1, 'paper towels: found, saved with auto: 1');
  ok(!s3.wm['x:birthday candles'], 'a made-up item number (not in the search results) is not saved');
  ok(!s3.wm['x:dish soap'] && s3.search.some(u => /Dish%20soap|dish%20soap/i.test(u)), 'dish soap: an answer on another site (with walmart.com in its path) is refused, and it stays as a search link');
  ok(/Found by Claude 1/.test(s3.body) && /Not found \d+/.test(s3.body) && /Birthday candles/.test(s3.body.split('Not found')[1]) && /Dish soap/.test(s3.body.split('Not found')[1]), 'the result lists 1 found, and birthday candles and dish soap under Not found');
  await shot(p, 'findlinks-done.png');
  ok(await p.evaluate(k => __T.S.walmart.map[k].id === '55555555' && !__T.S.walmart.map[k].auto, seed.keys.saffron), "the person's own saffron pick is still there after the search");
  // 4) tap to check: the product window says it was found automatically; Save makes it the person's own
  await p.click('.modal [data-act="close"]'); await p.waitForTimeout(100);
  await p.click('button.chip.found[data-key="x:paper towels"]'); await p.waitForSelector('#wm-url');
  ok(/Found automatically, please check it/.test(await p.$eval('.modal', x => x.textContent)), 'the Walmart product window says "Found automatically, please check it"');
  await shot(p, 'findlinks-check.png');
  await p.click('[data-act="wmsave"]'); await p.waitForTimeout(150);
  ok(await p.evaluate(() => __T.S.walmart.map['x:paper towels'].id === '100200300' && !__T.S.walmart.map['x:paper towels'].auto && !document.querySelector('button.chip.found[data-key="x:paper towels"]')), 'Save keeps it as the person\'s own pick and the chip goes away');
  // the Hy-Vee box shows the found Hy-Vee link the same way
  ok(await p.evaluate(k => /Found automatically, tap to check/.test(document.querySelector(`#hv-box [data-key="${k}"]`)?.closest('li').textContent || ''), seed.keys.dragon), 'the Hy-Vee box marks the found dragon fruit link');
  // a second Find links doesn't ask again for what's already found (only what's still missing)
  await p.click('[data-act="findlinks"]'); await p.waitForFunction(() => /Found by Claude|Not found|Nothing/.test(document.querySelector('.modal')?.textContent || ''), null, { timeout: 5000 });
  const pr2 = String((await p.evaluate(() => window.__calls))[1]?.content || '');
  ok(!/Paper towels/i.test(pr2) && /Dish soap/i.test(pr2), 'a second search only asks for items still without a product');
  await p.click('.modal [data-act="close"]');
  // 5) the recipe screen: Find links for that recipe's ingredients
  await p.evaluate(rid => { delete __T.S.walmart.map[__T.findEntsRecipe(__T.S.byId[rid]).find(e => /black garlic/.test(e.name)).key]; __T.saveWalmart(); window.__calls = []; }, seed.rid);
  await p.evaluate(rid => { __T.S.view = 'recipes'; __T.render(); document.querySelector('[data-open]')?.removeAttribute('data-x'); }, seed.rid);
  await p.evaluate(rid => { const b = document.createElement('button'); b.dataset.open = rid; b.id = 'open-seed'; document.body.appendChild(b); }, seed.rid);
  await p.evaluate(() => document.getElementById('open-seed').click()); await p.waitForSelector('.modal [data-act="findlinks"]');
  const rb = await p.$eval('.modal [data-act="findlinks"]', x => x.closest('.row').textContent.replace(/\s+/g, ' '));
  ok(/Find links/.test(rb) && /ingredients? with no store product yet/.test(rb), `the recipe screen has "${rb.trim()}"`);
  await shot(p, 'findlinks-recipe.png');
  await p.click('.modal [data-act="findlinks"]'); await p.waitForFunction(() => /From the recipe's own links|Found by Claude|Not found|Nothing/.test(document.querySelector('.modal')?.textContent || ''), null, { timeout: 5000 });
  const s5 = await p.evaluate(rid => ({ wm: __T.S.walmart.map, calls: window.__calls, title: document.querySelector('.modal h2, .modal .m-title, .modal header')?.textContent || '' }), seed.rid);
  ok(s5.wm[seed.keys.garlic]?.id === '111222333' && s5.wm[seed.keys.garlic].auto === 1, "the recipe's own black garlic link is used again");
  ok(s5.calls.length <= 1 && !/black garlic|Paper towels/i.test(String(s5.calls[0]?.content || '').split('Items (')[1] || ''), 'the recipe search asks only for that recipe\'s ingredients without a product');
  await p.click('.modal [data-act="close"]').catch(() => {});
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= 390), 'no sideways scroll at 390 px');
  ok(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await b.close();
  console.log(failed ? `${failed} check(s) failed` : 'All Find links checks passed'); process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
