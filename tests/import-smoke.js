// Import a recipe from photos or a web address, with the Claude call stubbed (no API key in CI).
// Serve the repo with `python3 -m http.server 8800`, then `node tests/import-smoke.js`. SHOTS=<dir> saves screenshots.
const {chromium} = require('playwright');
const fail = []; const ok = (c, msg) => { if (!c) fail.push(msg); console.log((c ? 'ok   ' : 'FAIL ') + msg); };
const RECIPE = {name: 'Baked Ziti Night', description: 'A cheesy baked pasta.', categories: ['P', 'nope'], total_minutes: 50, hands_on_minutes: 15, servings: '6',
  ingredients: ['1 lb ziti', '1 jar (24 oz) marinara sauce', '2 cups shredded mozzarella cheese', '1 cup ricotta cheese'],
  steps: ['Boil the ziti until just tender.', 'Stir in the marinara and ricotta, top with mozzarella and bake at 375°F for 25 minutes.']};
const text = t => ({content: [{type: 'text', text: t}], stop_reason: 'end_turn'});
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({viewport: {width: 390, height: 844}, hasTouch: true, isMobile: true});
  await c.route(/firebase|gstatic|googleapis|anthropic/, r => r.abort());
  let png; await c.route('https://img.test/**', r => /gone/.test(r.request().url()) ? r.fulfill({status: 404, body: ''}) : r.fulfill({status: 200, contentType: 'image/png', body: png}));
  await c.addInitScript(() => { try { if (!sessionStorage.getItem('__k')) { localStorage.setItem('sb.anthropicKey', 'sk-test'); sessionStorage.setItem('__k', '1'); } } catch {} });
  const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8800/?debug&nosw'); await p.waitForSelector('.tab'); await p.waitForTimeout(800);
  // a big photo (3000x2000) and a small one, made in the page
  const mk = (w, h, col) => p.evaluate(([w, h, col]) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'); g.fillStyle = col; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(w / 4, h / 4, w / 2, h / 2); for (let i = 0; i < 400; i++) { g.fillStyle = `hsl(${i * 37 % 360},70%,50%)`; g.fillRect((i * 97) % w, (i * 53) % h, 30, 30); } return cv.toDataURL('image/png').split(',')[1]; }, [w, h, col]).then(s => Buffer.from(s, 'base64'));
  const big = await mk(3000, 2000, '#c33'), small = await mk(800, 600, '#3a3'); png = small;
  // the Claude stub: replies come from a queue, requests are kept
  await p.evaluate(() => { window.__calls = []; window.__replies = []; __T.setAsk(async (content, opts = {}) => { window.__calls.push({content, tools: opts.tools}); const r = window.__replies.shift(); if (r instanceof Error || r?.code) throw r; return r; }); });
  const queue = r => p.evaluate(r => window.__replies.push(r), r);
  const shot = async n => { if (process.env.SHOTS) await p.screenshot({path: `${process.env.SHOTS}/import-${n}.png`}); };
  const noHScroll = () => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll('.modal')].every(m => m.scrollWidth <= m.clientWidth + 1));
  await p.$eval('.tab[data-view="recipes"]', e => e.click()); await p.waitForTimeout(300);

  // 1. photos: two pictures, the second shows the dish
  await p.click('[data-act="newrecipe"]'); await p.waitForSelector('#newform');
  ok(await p.$('[data-act="impphoto"]') && await p.$('[data-act="impurl"]'), 'Add a recipe offers both imports');
  await shot('add'); ok(await noHScroll(), 'Add form fits 390 px');
  await p.click('[data-act="impphoto"]'); await p.waitForSelector('#imp-files', {state: 'attached'});
  ok(await p.$eval('[data-act="impgo"]', e => e.disabled), 'Read recipe is off until a photo is chosen');
  await p.setInputFiles('#imp-files', [{name: 'page.png', mimeType: 'image/png', buffer: big}, {name: 'dish.png', mimeType: 'image/png', buffer: small}]);
  await p.waitForFunction(() => document.querySelectorAll('.imp-ph').length === 2);
  await shot('photos'); ok(await noHScroll(), 'photo picker fits 390 px');
  await queue(text(JSON.stringify({...RECIPE, dish_photo: 2, dish_box: [200, 150, 600, 450]})));
  await p.click('[data-act="impgo"]'); await p.waitForSelector('#newform');
  const call = await p.evaluate(() => { const c = __calls[0].content; return {imgs: c.filter(b => b.type === 'image').map(b => [b.source.type, b.source.media_type, b.source.data.length > 1000]), prompt: c[c.length - 1].text, tools: __calls[0].tools}; });
  ok(call.imgs.length === 2 && call.imgs.every(([t, m, big]) => t === 'base64' && m === 'image/jpeg' && big), 'both photos sent as JPEG image blocks in one request');
  ok(/Photo 1 is 1600x1067 pixels\. Photo 2 is 800x600 pixels\./.test(call.prompt), 'big photo downscaled to 1600 px: ' + (call.prompt.match(/Photo 1 is \S+/) || [])[0]);
  ok(!call.tools, 'no tools for photos');
  const form = await p.evaluate(() => { const nf = id => document.getElementById(id).value; return {n: nf('nf-n'), t: nf('nf-t'), h: nf('nf-h'), s: nf('nf-s'), i: nf('nf-i'), d: nf('nf-d'), u: nf('nf-u'), c: [...document.querySelectorAll('.nf-c:checked')].map(x => x.value), im: document.querySelector('.imp-pic img')?.src || '', tips: [...document.querySelectorAll('.modal .tip')].map(x => x.textContent), title: document.querySelector('.modal-h h2').textContent}; });
  ok(form.title === 'Check the imported recipe', 'review form opens');
  ok(form.n === RECIPE.name && form.t === '50' && form.h === '15' && form.s === '6' && form.i === RECIPE.ingredients.join('\n') && form.d === RECIPE.steps.join('\n\n') && form.u === '', 'review form prefilled');
  ok(form.c.join() === 'P', 'categories prefilled, unknown codes dropped');
  ok(form.im.startsWith('data:image/jpeg;base64,') && form.im.length <= 40000, `dish picture cut from photo 2 (${form.im.length} chars)`);
  ok(form.tips.some(t => /Red sauce/.test(t)), 'red-sauce note on the review form');
  const dims = await p.evaluate(src => new Promise(r => { const i = new Image(); i.onload = () => r([i.naturalWidth, i.naturalHeight]); i.src = src; }), form.im);
  ok(dims.join('x') === '320x240', 'dish picture is 320x240');
  await shot('review-photo'); ok(await noHScroll(), 'review form fits 390 px');
  await p.fill('#nf-n', 'Baked Ziti Night (Grandma)');
  await p.click('#newform [type="submit"]'); await p.waitForTimeout(400);
  let rec = await p.evaluate(() => Object.values(__T.S.custom).find(r => /Grandma/.test(r.n)));
  ok(rec && rec.src === 'From photos' && rec.u === '' && rec.im === form.im && !('pl' in rec) && rec.imp === 'photo', 'photo recipe saved with src, im and no pl');
  ok(rec && rec.red === 'pasta' && !rec.sf && rec.de === RECIPE.description && rec.i.length === 4 && rec.c.join() === 'P', 'kept as written, red sauce detected (pasta), not seafood');
  ok(await p.$eval('.modal img.hero', (e, im) => e.getAttribute('src') === im, rec.im).catch(() => false), 'recipe opens with its picture as the hero');
  ok(await p.evaluate(() => /White-sauce swap/.test(document.querySelector('.modal').textContent)), 'white-sauce swap tip shows');
  await shot('saved-photo');
  await p.click('[data-act="close"]'); await p.fill('#rq', 'Grandma'); await p.waitForTimeout(400);
  ok(await p.$eval(`.rcard[data-open="${rec.id}"] img.thumb`, (e, im) => e.getAttribute('src') === im, rec.im).catch(() => false), 'recipe card thumbnail uses im');
  await p.fill('#rq', ''); await p.waitForTimeout(200);

  // 2. web address: preamble text with braces, a picture, product links (two good, two dropped)
  await p.click('[data-act="newrecipe"]'); await p.click('[data-act="impurl"]'); await p.waitForSelector('#imp-url');
  await shot('url'); ok(await noHScroll(), 'web address form fits 390 px');
  const ING = ['2 lb boneless skinless chicken thighs', '1 cup heavy cream', '1/2 cup grated parmesan cheese', '3 cloves garlic, minced'];
  await queue({stop_reason: 'end_turn', content: [{type: 'text', text: "I'll read the page {first}."}, {type: 'server_tool_use', id: 'srv_1', name: 'web_fetch', input: {url: 'https://www.allrecipes.com/recipe/123/tuscan-chicken/'}},
    {type: 'web_fetch_tool_result', tool_use_id: 'srv_1', content: {type: 'web_fetch_result', url: 'https://www.allrecipes.com/recipe/123/tuscan-chicken/', content: {type: 'document'}}},
    {type: 'text', text: JSON.stringify({name: 'Creamy Garlic Chicken', description: 'Chicken thighs in a parmesan cream sauce.', categories: ['MP'], total_minutes: 35, hands_on_minutes: 15, servings: '4 to 6', ingredients: ING, steps: ['Brown the chicken.', 'Add garlic, cream and parmesan and simmer 10 minutes.'],
      site: 'Allrecipes', image: 'https://img.test/tuscan.jpg', product_links: [{ingredient: ING[1], url: 'https://www.walmart.com/ip/Great-Value-Heavy-Whipping-Cream-32-oz/10450114'}, {ingredient: ING[2], url: 'https://www.hy-vee.com/aisles-online/p/12345/Hy-Vee-Grated-Parmesan'},
        {ingredient: 'salt', url: 'https://www.walmart.com/ip/salt/1'}, {ingredient: ING[3], url: 'https://www.amazon.com/dp/B000'}]})}]});
  await p.fill('#imp-url', 'www.allrecipes.com/recipe/123/tuscan-chicken/'); await p.press('#imp-url', 'Enter'); await p.waitForSelector('#newform');
  const ucall = await p.evaluate(() => ({prompt: __calls[1].content, tools: __calls[1].tools}));
  ok(typeof ucall.prompt === 'string' && ucall.prompt.includes('https://www.allrecipes.com/recipe/123/tuscan-chicken/'), 'https:// added and the address is in the prompt');
  ok(ucall.tools?.length === 1 && ucall.tools[0].type === 'web_fetch_20260318' && ucall.tools[0].name === 'web_fetch', 'web fetch server tool sent');
  const uf = await p.evaluate(() => ({n: document.getElementById('nf-n').value, u: document.getElementById('nf-u').value, im: document.querySelector('.imp-pic img')?.getAttribute('src'), note: document.querySelector('.modal').textContent}));
  ok(uf.n === 'Creamy Garlic Chicken' && uf.u === 'https://www.allrecipes.com/recipe/123/tuscan-chicken/', 'review form prefilled from the page, link filled in');
  ok(uf.im === 'https://img.test/tuscan.jpg' && /from Allrecipes/.test(uf.note) && /2 products/.test(uf.note), 'page picture, site name and 2 product links shown');
  await shot('review-url');
  // edit the parmesan line: its link no longer matches a saved line, so it's dropped
  await p.fill('#nf-i', [ING[0], ING[1], '1/2 cup shredded parmesan cheese', ING[3]].join('\n'));
  await p.click('#newform [type="submit"]'); await p.waitForTimeout(400);
  rec = await p.evaluate(() => Object.values(__T.S.custom).find(r => r.n === 'Creamy Garlic Chicken'));
  ok(rec && rec.src === 'Allrecipes' && rec.u === 'https://www.allrecipes.com/recipe/123/tuscan-chicken/' && rec.im === 'https://img.test/tuscan.jpg' && rec.imp === 'url', 'web recipe saved with src, u and im');
  ok(rec && JSON.stringify(rec.pl) === JSON.stringify([{i: ING[1], url: 'https://www.walmart.com/ip/Great-Value-Heavy-Whipping-Cream-32-oz/10450114'}]), 'pl keeps only links whose line was saved as is: ' + JSON.stringify(rec?.pl));
  ok(rec && rec.red === null && !rec.sf, 'no red sauce, no seafood');
  ok(await p.$eval('.modal img.hero', e => e.getAttribute('src')).catch(() => '') === 'https://img.test/tuscan.jpg', 'hero uses the page picture');
  ok(await p.evaluate(r => __T.thumbHTML(r).includes('src="https://img.test/tuscan.jpg"'), rec), 'thumbHTML uses im');
  await p.click('[data-act="close"]');
  // a picture that won't load falls back to the tile
  await p.evaluate(id => { __T.S.custom[id].im = 'https://img.test/gone.jpg'; __T.rebuildRecipes(); __T.render(); }, rec.id);
  await p.fill('#rq', 'Creamy Garlic'); await p.waitForTimeout(1500);
  ok(await p.$(`.rcard[data-open="${rec.id}"] .thumb.tile`), 'broken web picture shows the tile instead');
  await p.fill('#rq', '');

  // 3. junk, no recipe, unreadable page, seafood, bad address
  const tryUrl = async (reply, url = 'https://example.com/r') => { await p.click('[data-act="newrecipe"]'); await p.click('[data-act="impurl"]'); await p.waitForSelector('#imp-url'); if (reply) await queue(reply); await p.fill('#imp-url', url); await p.click('[data-act="impgo"]'); await p.waitForTimeout(300); const r = await p.evaluate(() => ({err: document.getElementById('imp-err')?.textContent || '', form: !!document.getElementById('newform'), title: document.querySelector('.modal-h h2')?.textContent})); return r; };
  let r = await tryUrl(text('Sorry, I made soup instead.'));
  ok(/didn't come back as a recipe/.test(r.err) && !r.form, 'junk reply: clear message, stays on the import screen');
  await p.click('[data-act="close"]');
  r = await tryUrl(text('{"error": "no_recipe"}'));
  ok(/didn't find a recipe on that page/.test(r.err), 'no-recipe reply: clear message');
  await p.click('[data-act="close"]');
  r = await tryUrl({stop_reason: 'end_turn', content: [{type: 'server_tool_use', id: 's', name: 'web_fetch', input: {}}, {type: 'web_fetch_tool_result', tool_use_id: 's', content: {type: 'web_fetch_tool_error', error_code: 'url_not_accessible'}}, {type: 'text', text: 'I could not open that page.'}]});
  ok(/couldn't read that page/.test(r.err), 'page that could not be fetched: clear message');
  await p.click('[data-act="close"]');
  r = await tryUrl(null, 'not a web address');
  ok(/doesn't look like a web address/.test(r.err), 'bad address caught before calling Claude');
  await p.click('[data-act="close"]');
  r = await tryUrl(text(JSON.stringify({...RECIPE, name: 'Shrimp Scampi', ingredients: ['1 lb shrimp', '1 lb linguine', '4 Tbsp butter'], site: '', image: 'javascript:alert(1)', product_links: []})));
  ok(r.form && await p.evaluate(() => /Seafood/.test(document.querySelector('.modal').textContent) && !document.querySelector('.imp-pic')), 'seafood note shows, unsafe picture URL ignored');
  await p.click('#newform [type="submit"]'); await p.waitForTimeout(300);
  rec = await p.evaluate(() => Object.values(__T.S.custom).find(r => r.n === 'Shrimp Scampi'));
  ok(rec && rec.sf === true && rec.src === 'example.com' && !('im' in rec), 'seafood flagged, site name from the address');
  await p.click('[data-act="close"]');
  // a dessert from a photo: type kept; unticking the picture and clearing a field survive a redraw (a sync update)
  await p.click('[data-act="newrecipe"]'); await p.click('[data-act="impphoto"]');
  await p.setInputFiles('#imp-files', [{name: 'cookies.png', mimeType: 'image/png', buffer: small}]); await p.waitForSelector('.imp-ph');
  await queue(text(JSON.stringify({...RECIPE, name: 'Snickerdoodles', type: 'dessert', categories: [], dish_photo: 1, dish_box: null}))); await p.click('[data-act="impgo"]'); await p.waitForSelector('#newform');
  ok(await p.$eval('#nf-k', e => e.value) === 'dessert', 'dish type from Claude prefills Type');
  await p.uncheck('#nf-im'); await p.fill('#nf-s', ''); await p.evaluate(() => __T.render()); await p.waitForTimeout(100);
  ok(await p.evaluate(() => !document.getElementById('nf-im').checked && document.getElementById('nf-s').value === '' && document.getElementById('nf-n').value === 'Snickerdoodles'), 'a redraw keeps the unticked picture and the cleared field');
  await p.click('#newform [type="submit"]'); await p.waitForTimeout(300);
  rec = await p.evaluate(() => Object.values(__T.S.custom).find(r => r.n === 'Snickerdoodles'));
  ok(rec && rec.k === 'dessert' && rec.s === '' && !('im' in rec), 'saved as a dessert, without the picture or the cleared serving size');
  await p.click('[data-act="close"]');
  r = await tryUrl({code: 'paused'});
  ok(/took too long/.test(r.err), 'a turn still paused: clear message');
  await p.click('[data-act="close"]');
  // photos with no recipe in them
  await p.click('[data-act="newrecipe"]'); await p.click('[data-act="impphoto"]');
  await p.setInputFiles('#imp-files', [{name: 'cat.png', mimeType: 'image/png', buffer: small}]); await p.waitForSelector('.imp-ph');
  await queue(text('{"error":"no_recipe"}')); await p.click('[data-act="impgo"]'); await p.waitForTimeout(300);
  ok(/didn't find a recipe in those photos/.test(await p.$eval('#imp-err', e => e.textContent).catch(() => '')), 'photos without a recipe: clear message');
  // remove a photo
  await p.click('[data-act="impdrop"]'); ok(!(await p.$('.imp-ph')), 'a photo can be removed');
  await p.click('[data-act="close"]');
  // no key
  await p.evaluate(() => localStorage.removeItem('sb.anthropicKey'));
  await p.click('[data-act="newrecipe"]'); await p.click('[data-act="impurl"]'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => /add an Anthropic API key in Settings/.test(document.querySelector('.modal').textContent) && !!document.querySelector('.modal [data-view="settings"]')), 'no key: points to Settings');
  await p.click('[data-act="close"]');
  ok(!errs.length, 'no page errors: ' + errs.join(' | '));

  // 4. claude.ai copy (sample mode): web addresses need the key; photos only where images are allowed
  const c2 = await b.newContext({viewport: {width: 390, height: 844}, hasTouch: true, isMobile: true});
  await c2.route(/firebase|gstatic|googleapis|anthropic/, r => r.abort());
  await c2.addInitScript(() => { const sample = async () => ({text: ''}); sample.json = async (prompt, o) => { window.__sampled = {prompt, images: (o?.images || []).length, isBlob: (o?.images || []).every(x => x instanceof Blob)}; return window.__sampleReply; }; sample.limits = async () => window.__limits || {}; window.claude = {use: async k => k === 'sample' ? sample : null}; });
  const q = await c2.newPage(); const errs2 = []; q.on('pageerror', e => errs2.push(e.message));
  await q.goto('http://localhost:8800/?debug&nosw'); await q.waitForSelector('.tab'); await q.waitForTimeout(1200);
  ok(await q.evaluate(() => !!__T.S.sample), 'sample mode on in the claude.ai stub');
  await q.$eval('.tab[data-view="recipes"]', e => e.click()); await q.waitForTimeout(200);
  await q.click('[data-act="newrecipe"]'); await q.click('[data-act="impurl"]'); await q.waitForTimeout(200);
  ok(await q.evaluate(() => /needs your Claude key on the phone app/.test(document.querySelector('.modal').textContent)), 'claude.ai copy: web address import says it needs the phone app key');
  await q.click('[data-act="close"]'); await q.click('[data-act="newrecipe"]'); await q.click('[data-act="impphoto"]'); await q.waitForTimeout(300);
  ok(await q.evaluate(() => /needs your Claude key on the phone app/.test(document.querySelector('.modal').textContent)), 'claude.ai copy without images: photo import says it needs the phone app key');
  await q.click('[data-act="close"]');
  await q.evaluate(r => { window.__limits = {images: {maxCount: 5}}; window.__sampleReply = r; }, {...RECIPE, dish_photo: null});
  await q.click('[data-act="newrecipe"]'); await q.click('[data-act="impphoto"]'); await q.waitForSelector('#imp-files', {state: 'attached'});
  await q.setInputFiles('#imp-files', [{name: 'a.png', mimeType: 'image/png', buffer: small}]); await q.waitForSelector('.imp-ph');
  await q.click('[data-act="impgo"]'); await q.waitForSelector('#newform');
  ok(await q.evaluate(() => __sampled.images === 1 && __sampled.isBlob && document.getElementById('nf-n').value === 'Baked Ziti Night' && !document.querySelector('.imp-pic')), 'claude.ai copy with images: photo sent as a Blob, form prefilled, no picture');
  ok(!errs2.length, 'no page errors in the claude.ai copy: ' + errs2.join(' | '));
  // 5. the real request code, with a fake SDK served in place of the CDN one: a paused turn is resumed with its container, and a fetch that failed before the pause still counts
  const c3 = await b.newContext({viewport: {width: 390, height: 844}});
  await c3.route(/firebase|gstatic|googleapis|anthropic\.com/, r => r.abort());
  await c3.route(/cdn\.jsdelivr\.net\/npm\/@anthropic-ai\/sdk/, r => r.fulfill({status: 200, contentType: 'text/javascript', body: 'export default class { constructor(o) { window.__sdkKey = o.apiKey; this.beta = {messages: {create: async q => window.__sdk(q)}}; } }'}));
  await c3.addInitScript(() => { localStorage.setItem('sb.anthropicKey', 'sk-test'); window.__reqs = []; window.__sdk = async q => { __reqs.push(JSON.parse(JSON.stringify(q))); return __reqs.length === 1
    ? {stop_reason: 'pause_turn', container: {id: 'cont_1'}, content: [{type: 'server_tool_use', id: 's1', name: 'web_fetch', input: {url: 'https://blocked.example/r'}}, {type: 'web_fetch_tool_result', tool_use_id: 's1', content: {type: 'web_fetch_tool_error', error_code: 'url_not_accessible'}}]}
    : {stop_reason: 'end_turn', content: [{type: 'text', text: 'I was not able to open that page.'}]}; }; });
  const u = await c3.newPage(); const errs3 = []; u.on('pageerror', e => errs3.push(e.message));
  await u.goto('http://localhost:8800/?debug&nosw'); await u.waitForSelector('.tab'); await u.waitForTimeout(800);
  await u.$eval('.tab[data-view="recipes"]', e => e.click()); await u.click('[data-act="newrecipe"]'); await u.click('[data-act="impurl"]');
  await u.fill('#imp-url', 'https://blocked.example/r'); await u.click('[data-act="impgo"]'); await u.waitForSelector('#imp-err');
  const reqs = await u.evaluate(() => __reqs);
  ok(/couldn't read that page/.test(await u.$eval('#imp-err', e => e.textContent)), 'real request code: failed fetch before a pause still reads as an unreadable page');
  ok(reqs.length === 2 && reqs[1].container === 'cont_1' && reqs[1].messages.length === 2 && reqs[1].messages[1].role === 'assistant' && !reqs[0].container, 'paused turn resumed with the container and the paused reply');
  ok(reqs[0].tools?.[0]?.type === 'web_fetch_20260318' && reqs[0].output_config?.effort === 'medium' && reqs[0].fallbacks === 'default' && await u.evaluate(() => __sdkKey) === 'sk-test', 'request carries the web fetch tool, effort, fallbacks and the key');
  ok(!errs3.length, 'no page errors with the fake SDK: ' + errs3.join(' | '));
  await b.close();
  console.log(fail.length ? `\n${fail.length} failed` : '\nall passed'); process.exit(fail.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
