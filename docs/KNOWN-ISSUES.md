# Known issues and follow-ups (from the team reviews)

Not fixed yet, from the bug sweep:
- Changing the week start day on one phone while the other phone is checking off items can lose some of those check-offs (rare; changing it re-dates the week).
- Offline cold start: the Firebase SDK is not cached, so a first open with no signal runs in local mode.
- The service worker never refreshes index.html on a slow connection, so the update banner can loop.
- Tests: `tests/meals-smoke.js` fails on the last night of a week (the app opens next week, then the week-start step sends it back to this week, so the night it planned isn't on screen). `tests/sync/h.js` defaults to `fbmock2.js`, which isn't in the repo; run the sync tests with `MOCKFILE=fbmock2f.js`. The `meal-vs-reroll` sync scenario crashes on start (seen Dec 17).
- Change days: there's no one-tap "back to the usual week"; undo it with the opposite Add / Drop. Changing the week start day clears all changed days.

Garlic: "1 garlic bulb" (or "garlic bulbs") is still its own "Garlic bulb" line that skips the garlic pantry setting; only "N garlic cloves" was fixed (Dec 17). Garlic in cloves never adds bulbs: any number of cloves is 1 bulb in the cart (change it with − / + if you need more).

Grocery amounts (`buy` on a week): a phone still on an older app version that changes the week start day rebuilds the weeks without `buy`, so that week's changed amounts are lost (the lines go back to the computed counts). The version bump covers it once every phone updates. Change days leaves a moved night's amount edits in the old week; they don't apply there once its list changes.

Walmart: about 130 names have no default on purpose (alcohol, fish, starters, non-product names) or have no confirmed product (hummus, French onion dip, ground veal, protein powder).

From the four-week test (not fixed yet):
- "Use up first" items now stop steering the plan after a week (and say so), but never leave the list until you remove them.
- Milk and sandwich bread are doubled for 5 or more eaters (the list shows Buy 2, and the cart, Send list and Sam's list agree), but not when a recipe that week also needs milk or bread: the staple joins that line and follows the recipe amount. Other staples don't scale.
- With the white-sauce swap on, cook mode's steps still say "spread the pizza sauce" while the banner says making it white.
- Lettuce lines don't always merge (iceberg and romaine).

Other open items:
- Two phones switching different pantry items on or off at the very same moment can keep only one change (the list keeps its order instead).
- Offline cold start (first open with no signal runs in local mode) and the update banner looping on a slow connection are not fixed.
- Walmart: the existing ~890 product matches were not audited one by one, and about 77 junk ingredient names from badly written recipe lines were not cleaned up.
- Not built from the product roadmap: the white-sauce note on cook steps (docs/ROADMAP.md item 5).

- The "Beef again" style note and the planner's protein variety rule use a best guess of each recipe's main protein, read from its name and first 12 ingredient lines (broth, stock, gravy and optional add-on lines are ignored). A few can still be off (for example Cincinnati Chili reads as meatless). The sturdier fix, if it bothers you, is to show the note only when the recipe name carries the protein word.
- Under 12 g protein is hidden on the chip but still counts as low in the planner's 28 g preference.

- Protein numbers copied from recipe sites are sometimes wrong. The estimator (tools/nutrition.js) puts these favorites well above the site number, so they got no add-on: 5 Minute Buffalo Chicken Wraps (site 20 g, estimate 42), Bacon Cheeseburger Ground Beef Pasta Skillet (26 vs 44), Chicken Sausage and Peppers Macaroni Casserole (19 vs 30), Croque Madame Sandwich (15 vs 47), Pesto Rice with Chicken, Tomatoes and Spinach (22 vs 47), Sailor Sandwiches (20 vs 39). In most of these the site also lists far fewer calories, so it is probably counting a smaller serving. Eight favorites under 12 g (for example Antipasto Sliders, Roasted Tomato Basil Soup) and six with no number were left alone.
- BBQ Chicken Sliders has no add-on: a serving is one slider.
- Add-ons exist for catalog favorites rated 4 or 5 stars only; recipes you rate later don't get one automatically.

Breakfast and lunch (added Nov 17):
- Typed meals ("pancakes") put nothing on the grocery list, unlike typed sides; they show under "Meals without a recipe" as a reminder. "Leftovers" and "... out" don't appear there.
- A recipe used at breakfast or lunch is not scaled to the household size the way dinners are; use its batch size picker. Cook mode opened from a breakfast or lunch row shows 1x amounts.
- Red-sauce recipes picked for breakfast or lunch get no white-sauce swap.
- Rows appear once the week is planned, not on the "not planned yet" setup screen.
- An old version of the app (before this update) removes that day's breakfast and lunch if you press Clear on that night.

Specialty drinks (added Dec 17):
- A phone still on the version before drinks drops them: its Clear night removes that night's drinks, Change days doesn't carry a night that has only drinks, and changing the week's first day deletes a week that has only drinks. The Update bar from the version bump fixes it; update both phones.
- Two phones that save a drink to the same empty night within about a second of each other (before either has received the other's drink) both write drink 1, and one is lost. A phone that has already received the other's drink, even with its picker still open, saves into drink 2.

Iron week:
- Iron is estimated mostly from ingredients; the source nutrition text lists iron on only about 27 recipes.
- The Claude recipe creator, "What can I make tonight?" and the breakfast and lunch picks are not iron-aware.
- The iron-rich guess can misread some dishes the same way the protein guess does.

Groceries and slushies (Dec 17):
- Blueberries by the pound buy one "Fresh Blueberries, 1 pint" (the product label has no size), so 1 3/4 lb puts 1 pint in the cart. Raise it with + in Check products.
- Slushie ingredients now have default Walmart products (Dec 18, `WM_DRINK_DEFAULTS`). The IDs come from walmart.com product URLs in web search results; the pages themselves were not opened, because walmart.com blocks automated loads. A product that has since been discontinued or relisted will fail to add; pick another in Check products. Several of these (Goya passion fruit nectar, the hibiscus, the Torani syrups) are sold by outside sellers, so price and stock vary.
- The Great Value frozen limeade and lemonade concentrates are now sweetened with a sugar and stevia blend, roughly half the sugar of regular concentrate (from the listing's 80 calories a serving). The slushie sugar figures assume regular concentrate. With the Great Value cans, the Lemon Shandy drops from 14.6% to about 8% sugar, which is under our 10% comfort line (still above the machine's 4.5% minimum), so it may freeze hard. No-Rita and Cherry Limeade drop to about 13% and are fine. For the Lemon Shandy, buy a full-sugar lemonade concentrate if you can find one.
- Frozen peaches and raspberries for slushie purées are bought frozen, but the store list still files them under Produce.
- The recipe window opened from a drink at ½× (or any batch) shows the full-batch amounts; the grocery list does scale. 1½× and 2× are more than one machine fill (the machine holds one batch).
- Sugar % on the alcoholic slushies uses a sugar table that differs from some labels (coffee liqueur, grenadine, RumChata, elderflower liqueur): stored sugar can be off by up to about 2 points. No ABV, preset or pour changes.

Recipe import (Dec 20):
- Not tried against the real Claude API yet (no key in the build container); the tests feed canned replies. The request format (image blocks, the `web_fetch_20260318` tool, resuming a paused turn) follows the Claude API docs bundled with the coding tools; no web pages were opened for it.
- Web fetch hands Claude the page's text, which may not include the JSON-LD block or the og:image tag, so some imports may come back without a picture or product links.
- Web pictures are shown straight from the recipe site, not copied. A site that blocks this, or moves the photo, shows the tile instead. Any https image address the page names is accepted, so a hostile page could point it at a tracking image.
- Photo pictures are stored inside the recipe (about 15 to 30 KB each). Without family sync that is in the browser's own storage, which holds a few MB in all.
- Editing an ingredient line on the review form drops that line's product link (links must match a saved line exactly).
- The claude.ai copy can't import from a web address, and imports photos only if the artifact is republished with `sample: {images: true}`.

Hy-Vee pickup (Dec 20): Hy-Vee has no public add-to-cart or list-import link, so its items go out as a copied list plus a link per item, not a one-tap cart. The URL patterns (`/aisles-online/p/<number>` for a product, `/aisles-online/search?search=` for a search) come from web search summaries, because hy-vee.com is blocked from the build machine; if Hy-Vee changes them, the search links break first. A phone still on an older version shows a Hy-Vee item with Walmart's menu and leaves it out of its cart and lists (the store and product are kept when it saves).

Find links (Dec 20):
- Not tried against the real Claude API yet (no key in the build container); the test stubs Claude's reply. The web search tool type is `web_search_20260318`. Answers are only saved when the item number appears in what the search returned, so if the search tool's results don't carry product addresses, fewer items will be found than expected.
- Hy-Vee product pages may not be indexed well by web search, so Hy-Vee items are likelier to come back as "Not found" (search links).
- Removing a found Walmart product (Remove in the product window) makes the item "no product" again, so the next Find links may find the same one. Pick your own, or use Don't add from Walmart where a default exists.
- Pre-existing, seen while testing: "sunflower seed butter" matches the Great Value salted butter default.

