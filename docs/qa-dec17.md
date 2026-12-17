# QA pass, Dec 17 round

Phone-first pass at 390×844 (isMobile, hasTouch), clock pinned to 2026-12-18 09:00 CST, Firebase/Google/Anthropic hosts blocked, `?debug&nosw`. Light mode first, then the key screens in dark. Each screenshot was looked at. No app code or tests were changed.

Screenshots are 80–440 KB each, so they are **not committed**; names below are the files I looked at (kept in the session scratchpad, `shots/`). Each has a `-dark` twin where I took one.

The "Family sync isn't connected" banner on every screen comes from blocking Firebase for the test. It is not a finding.

## Problems

### 1. Liquor gets Walmart controls and is counted as a Walmart item — Medium
- **Steps:** Settings → turn on drinks. Plan → add an alcoholic slushie (e.g. Frozen Mojito) to a night. Groceries → Check products → scroll to *Beer, Wine & Spirits*.
- **Expected:** Liquor never goes in the cart, so it has no Walmart product picker or Buy stepper and is not counted as a Walmart line.
- **Actual:**
  - The "White rum" row has a `−  Buy 1  +` stepper and a dashed "+ Walmart" button that opens the "Choose the exact Walmart product" dialog.
  - The store chips read "All 51 · Walmart 50 · Sam's Club 1", so the liquor line is counted as Walmart.
  - The cart explainer says "41 products in your cart · 1 with no product picked", which is the liquor line.
  - The cart link itself did not contain it (no product is picked). I did not get far enough to see whether saving a product from that dialog would put it in the cart; my test paste was rejected.
- **Screenshots:** `17-liquor-check-products(.dark)`, `18-liquor-list`, `19-rum-walmart-pick`.

### 2. Dropping today with Change days moves "This week" out from under you — Low/Medium
- **Steps:** Today is Fri Dec 18, the first night of the week. Plan → Change days → "Drop Fri". Then reload.
- **Expected:** Either the plan stays on the week you were editing, or the screen explains why it moves.
- **Actual:**
  - Before the reload the screen says "Next week Dec 19 – 24", with the toast "Friday moved to the previous week · Undo".
  - After the reload the app lands on "This week Dec 11 – 18 · 8 nights · days changed for this week", full of past nights reading "No dinner was planned for this night."
  - Anyone who drops the current night to start the week later sees an empty past week on the next open.
  - The drinks-only night's drinks did move correctly with the night (the previous week held `2026-12-18` with its two drinks).
- **Screenshots:** `42-after-drop(.dark)`, `43-after-reload(.dark)`.

### 3. Drink defaults are a full machine batch — Low (worth a product decision)
- A single slushie is a full machine batch of 11–23 servings. Frozen Margarita is 15 servings of 6 oz; Espresso Martini is 23 servings of 4 oz.
- One margarita plus one colada makes the list say **Limes 19, Buy 19**. A mojito and a colada gave 18 limes and 5 clamshells of mint.
- The math is right, since the recipes call for 12 limes of juice. But a family planning "a drink" gets a 90 oz base with nothing hinting that ½× exists. The batch selector is there; nothing on the plan or the list says the default is that large.
- **Screenshots:** `10-grocery-top`, `07-drink2`.

### 4. Settings help text doesn't match the drinks switch — Low
- Under the three "Other meals" checkboxes one paragraph reads "Adds breakfast and lunch to each day on the Plan, and up to two drinks a night (slushies included)…". It shows whichever boxes are ticked.
- With only the drinks box ticked, the text still says it adds breakfast and lunch.
- **Screenshot:** `04-settings-on`.

### 5. Drink rows crowd the Dinner label — Low (cosmetic)
- With two drinks on a night, drink 2's line sits directly on top of the "DINNER" label with no gap. Drink 1 and drink 2 also both say "DRINK" with the same weight. It reads as cramped next to the generous spacing on the rest of the card.
- **Screenshots:** `07-drink2`, `40-drinks-only-night(.dark)`.

### 6. Slushie ingredient amounts are plain text, unlike the rest of the app — Low
- Slushie ingredients read "3 1/2 cups (28 oz) amaretto", "1 3/4 cups", "2 1/4 cups". The batch buttons and the grocery list use ½/¼ glyphs ("2¼ cups Blanco tequila").
- It stays readable, but it differs between the recipe and the list that came from it.
- **Screenshots:** `33-alc-recipe-top`, `34-alc-recipe-bottom`.

### 7. The "Spiked Slush" preset chip has no label — Low
- On cards and the recipe header, "Spiked Slush", "Slush" and "Spiked Slush Max" appear as bare chips beside "11.7% ABV". A new cook might not know they are Ninja SLUSHi presets until they reach the Directions.
- **Screenshots:** `32-boozy-chip`, `33-alc-recipe-top`.

### 8. Possible low contrast on the amber chip in light mode — Low (pre-existing, unconfirmed)
- My contrast scan flagged the "Start in the morning" chip (orange on cream) at about 2.3:1, along with "A little spicy:" and the rating chip. It is probably an artefact of my background estimate, and it predates this round. Everything on the new screens passed 4.5:1 in dark mode.
- **Screenshot:** `07-drink2`.

## Read-as-a-cook notes (not defects)
I read Frozen Margarita, Amaretto Sour, Espresso Martini, Mint Limeade and Mocha Frappé.
- Volumes add up in every one I checked (e.g. Margarita 18+6+12+18+40 = 94 oz for 15 × 6 oz; Mocha 36+32+16+8 = 92 oz).
- ABVs recompute correctly (Margarita 10.2%, Amaretto Sour 11.7%, Espresso Martini 16.2%).
- Steps are in a sensible order, they repeat "nothing warm goes in" and "fill between MIN and MAX", and the serving line and "Serving Size: 1 of N" agree. The Mint Limeade steps are slightly long but clear.
- The only awkward bit: Espresso Martini is 16.2% ABV in 4 oz pours. That is a lot more than the margarita and has no "strong" hint.

## What worked
- **Settings and the drink slot:** Drinks switch is off by default and turns on. "Add a drink" → "Add another drink" after the first → nothing after the second. Removing drink 1 works. The "Add as a drink" refusal for a third was not exercised in this pass.
- **Boozy slushies stay out of meals:** Dinner (Choose), side, breakfast and lunch pickers offered **0** of the 30 boozy slushies. Searching "Margarita" in each found nothing. The drink picker lists slushies first, with an ABV chip.
- **Grocery list:**
  - The heading reads "6 meals · 2 drinks", and drinks are labelled "Sun drink · …" in each line's "for" text.
  - Liquor sits under "Beer, Wine & Spirits" in the list and in Send list, and nothing liquor was in the Walmart cart link.
  - Lime and lemon are whole fruit ("19 Limes", "Fresh Lime, each").
- **Check products:** −/+ stepper. Set to 0 → "Skipped · List says 16 · Reset", the cart and the "to get" count both drop by one, the Send list text omits it, Reset restores it. A cilantro stepper was already at 1 by default.
- **Stale edit:** Set avocado to 3, then double the dinner that uses it. The row says "List changed · you set 3 when it said 1 · now 2" with Use 3 / Keep 2. Use 3 saves {n:3, was:2}.
- **Recipe box:** "Slushies" (30) and "Boozy slushies" (30) chips swap rather than stack. The ABV, preset and "Kid version: No-Rita Lime Slush" link to its twin and back ("Grown-up version: Frozen Margarita") all work.
- **Start over / Undo:** "Start this week over" asks "Tap again to clear this week", then returns to the setup screen with the drinks setting kept. Undo restores the week with both drinks.
- **Drinks-only night:** A night with 2 drinks and no dinner showed "Choose a category above, or pick a recipe", was counted as 2 drinks, and moved with Change days. Reload kept the drinks setting and the drink rows.
- **Layout:** No sideways scroll (scrollWidth 390) on Plan, Groceries, Check products, Recipe box, recipe modal, Settings, light or dark. No page errors in any run. Dark mode is legible and the new chips and stepper pass contrast.
