# Slushies review: chef and mixologist rubric (Dec 17, 2026)

**This is an AI review, not a professional or human one.** An AI chat (the "Reviewer") read both recipe files and scored them against the "Chef and mixologist rubric" in `docs/SLUSHIES-PLAN.md`. No person has tasted, made or checked these recipes.

- **Reviewed:** `tools/slushies-src/na.json` (30) and `tools/slushies-src/alc.json` (30), from `claude/slushies-int` at `db0c9ec`.
- **Machine facts:** `docs/slushie-machine.md` on `claude/slushies-facts` (every fact there is from search summaries only, none from an opened page).
- **Numbers:** volume, ABV and sugar come from `node tools/slushies.js check`. Where I quote "real" sugar after a table correction, I recomputed it with the tool's own `calc()` and only the one table value changed. Acidity figures (for example "about 0.8% acid") are my estimates from typical juice acidity (lemon and lime juice about 5.5–6%, orange about 0.9%, pineapple about 0.8%, grapefruit about 1.3%). Use them to compare recipes, not as lab values.
- **Standard drink:** 0.6 fl oz of pure alcohol (US).

## How to read the scores

Each recipe gets 1–5 on five lines. 5 is best; for **texture**, 5 means low risk in the machine.

| Column | Meaning |
|---|---|
| Bal | Balance of sweet and acid (rubric: most fruit and citrus slushes about 14–18% sugar with clear acidity; creamy ones can be sweeter) |
| Clar | Flavor clarity: does it taste like its name? |
| Tex | Texture risk in the machine: sugar, alcohol, dairy, pulp, carbonation, hot ingredients |
| Acc | Accuracy: classics against accepted specs scaled to the batch; for new recipes, whether the written amounts and steps actually produce the stated batch |
| Prac | Practicality: ingredients, steps, garnish |

**Rule from the brief:** any score under 4 on Bal or Acc, and any machine-rule problem, is a **fix** or **replace**. I also marked as **fix** a few recipes that score fine but have a concrete error a family would trip on (a wrong quantity, a pour size, a banned bottle).

---

## Summary: non-alcoholic (30)

| # | Recipe | Bal | Clar | Tex | Acc | Prac | Verdict |
|---|---|---|---|---|---|---|---|
| NA-1 | Virgin Piña Colada Slush | 4 | 5 | 4 | 4 | 5 | keep |
| NA-2 | Strawberry Lime Slush | 4 | 5 | 5 | 5 | 4 | keep |
| NA-3 | No-Rita Lime Slush | 4 | 4 | 5 | 4 | 3 | keep |
| NA-4 | Mint Limeade Slush | 4 | 4 | 5 | 4 | 4 | keep |
| NA-5 | Mango Lime Slush | 4 | 5 | 4 | 3 | 3 | **fix** |
| NA-6 | Pineapple Orange Coconut Slush | 4 | 4 | 4 | 4 | 5 | keep |
| NA-7 | Cherry Limeade Slush | 4 | 5 | 5 | 4 | 4 | keep |
| NA-8 | Blue Raspberry Slush | 4 | 4 | 5 | 4 | 5 | keep |
| NA-9 | Classic Lemonade Slush | 5 | 5 | 5 | 5 | 4 | keep |
| NA-10 | Fresh Watermelon Slush | 4 | 5 | 4 | 4 | 4 | keep |

| NA-11 | Arnold Palmer Slush | 4 | 5 | 5 | 5 | 4 | keep |
| NA-12 | Strawberry Lemonade Slush | 4 | 5 | 5 | 5 | 4 | keep |
| NA-13 | Orange Creamsicle Milkshake | 4 | 5 | 3 | 4 | 4 | keep |
| NA-14 | Concord Grape Slush | 4 | 5 | 4 | 5 | 5 | keep |
| NA-15 | Root Beer Float Milkshake | 4 | 4 | 4 | 3 | 3 | **fix** |
| NA-16 | Frozen Hot Chocolate | 4 | 5 | 3 | 4 | 4 | **fix** |
| NA-17 | Banana Pudding Milkshake | 4 | 5 | 4 | 3 | 3 | **fix** |
| NA-18 | Mocha Frappé | 4 | 5 | 4 | 4 | 5 | keep |
| NA-19 | Vietnamese Coffee Frappé | 4 | 4 | 4 | 3 | 3 | **fix** |
| NA-20 | Vanilla Chai Frappé | 4 | 4 | 4 | 4 | 5 | keep |
<!-- NA-21..30 rows are added in a later commit -->

---

## Per-recipe notes: non-alcoholic

### NA-1 Virgin Piña Colada Slush: keep
- **Bal 4:** 17.1% sugar suits a creamy drink; the 4 oz lime is a good brightener for kids who find coladas cloying.
- **Clar 5:** Unmistakably piña colada: pineapple first, coconut second.
- **Tex 4:** Coconut fat plus 17% sugar freezes soft and smooth. The whisking step for cream of coconut is the right call; lumps of coconut fat are the only risk.
- **Acc 4:** Pineapple to coconut is about 1.6 : 1 (48 oz juice to 30 oz cream of coconut plus coconut milk), close to the 2 : 1 most virgin coladas use. Lime isn't in the classic but does no harm.
- **Prac 5:** Supermarket ingredients, one pitcher.
- **Twin check:** tastes like the grown-up Frozen Piña Colada (same pineapple, cream of coconut and lime). The kid version also has 12 oz coconut milk the grown-up one doesn't, so it is a bit creamier. That's fine.

### NA-2 Strawberry Lime Slush: keep
- **Bal 4:** About 0.8% acid against 15.8% sugar is a proper sweet-tart daiquiri balance. The tool's strawberry sugar value is high (see the set-level notes); the real sugar is about 14.8%, still fine.
- **Clar 5:** Strawberry daiquiri without the rum.
- **Tex 5:** Strained purée, no dairy, no fizz.
- **Acc 5:** Almost exactly the grown-up daiquiri with the 18 oz rum replaced by 16 oz water. A model twin.
- **Prac 4:** 10 limes and straining 2 3/4 lb strawberries is real work, but normal for a fresh slush.

### NA-3 No-Rita Lime Slush: keep
- **Bal 4:** Tart on purpose (about 1.1–1.2% acid against 15.2% sugar, close to a real margarita). The pinch of salt rounds it. Kids who like sour candy will love it; others may want the optional tweak below.
- **Clar 4:** Reads as a margarita: lime, orange note, salt rim.
- **Tex 5:** All clear liquids.
- **Acc 4:** Fair margarita profile without tequila. The limeade concentrate gives the "frozen margarita mix" taste many people expect.
- **Prac 3:** Five sweet/sour components (agave syrup, zest steep, 12 limes, limeade concentrate, OJ). It works, but it is the fussiest kids' recipe in the set.
- **Optional:** if the family finds it too sour, change lime juice 12 → 10 oz and water 44 → 46 oz.

### NA-4 Mint Limeade Slush: keep
- **Bal 4:** About 0.8% acid against 14.8% sugar; bright and not cloying.
- **Clar 4:** Mojito without rum. Fresh blended mint helps; the cooked mint syrup alone would taste like tea.
- **Tex 5:** Clear and strained. Club soda only in the glass, correctly stated in `no`.
- **Acc 4:** Mirrors the grown-up Frozen Mojito closely (syrup 26 vs 24, lime 12 vs 14).
- **Prac 4:** Two mint preparations, but both are simple.

### NA-5 Mango Lime Slush: **fix**
- **Bal 4:** About 0.75% acid against 14.1% sugar suits a low-acid fruit like mango.
- **Clar 5:** Mango and lime, clear and tropical.
- **Tex 4:** Mango is fibrous; straining is in the steps.
- **Acc 3:** **The method as written makes 84 oz, not 92.** Step 2 says to blend the mango with 1 cup of the water and then "measure 4 1/2 cups of purée (count the cup of water as part of the 3 cups below)". If the 4 1/2 cups includes that cup of water, the cook ends up with 28 oz of mango and 2 cups of water left to add: 28 + 8 + 16 + 14 + 10 + 8 = 84 oz, and the recipe card is wrong.
- **Prac 3:** That step will confuse people even if they get it right.
- **Fix (step 2):** replace it with: "Blend the mango with 1 cup of the water until silky, then press through a fine strainer. Measure 5 1/2 cups (this is the 4 1/2 cups of mango plus the cup of water). Stir in the remaining 2 cups of water, the syrup, lime juice, orange juice and salt (about 11 1/2 cups, 92 oz)." No `mix` change.

### NA-6 Pineapple Orange Coconut Slush: keep
- **Bal 4:** 15.2% sugar with low acid (about 0.5%). Sweet and round, which is what a painkiller is.
- **Clar 4:** Pineapple-orange-coconut with nutmeg reads as a painkiller. Very close to NA-1 (see near-duplicates).
- **Tex 4:** Cream of coconut fat, well handled.
- **Acc 4:** Pineapple : OJ : cream of coconut is 3.1 : 1 : 1 against the classic 4 : 1 : 1, so slightly more orange and coconut. Fine.
- **Prac 5:** Easy.
- **Optional:** the 1/4 tsp ground nutmeg whisked into the base won't dissolve and will settle in the vessel. Either drop it from the base and keep the grated nutmeg on top, or note "it may speckle the first glasses".

### NA-7 Cherry Limeade Slush: keep
- **Bal 4:** About 0.9% acid against 15% sugar: proper drive-in pucker.
- **Clar 5:** Cherry limeade exactly.
- **Tex 5:** Strained, clear.
- **Acc 4:** The drive-in version is cherry syrup plus limeade; real cherry purée is an upgrade.
- **Prac 4:** Cherry syrup (Torani) is in most supermarkets' coffee aisle; the frozen cherries take a strain.

### NA-8 Blue Raspberry Slush: keep
- **Bal 4:** Sweeter than the rest (about 0.5% acid to 15% sugar), which is right for this candy flavor. Torani's blue raspberry syrup already has citric acid.
- **Clar 4:** Tastes like the gas-station slush; "blue raspberry" was never real raspberry.
- **Tex 5:** Syrup and water.
- **Acc 4:** Fine for the style.
- **Prac 5:** The easiest recipe in the set.

### NA-9 Classic Lemonade Slush: keep
- **Bal 5:** About 0.85% acid against 15.9% sugar; textbook frozen lemonade.
- **Clar 5:** Lemonade. The zest syrup gives real lemon aroma.
- **Tex 5:** Clear.
- **Acc 5:** Lemon at 15% of the batch matches the classic 1 cup lemon : 1 cup sugar : 5 cups water.
- **Prac 4:** 9 lemons plus zesting.

### NA-10 Fresh Watermelon Slush: keep
- **Bal 4:** 13.5% sugar with a little lime; watermelon wants low acid, so this is right. It sits just under the rubric's 14–18% range.
- **Clar 5:** Pure watermelon.
- **Tex 4:** 13.5% sugar can run slightly icy; strained pulp is fine.
- **Acc 4:** Amounts add up (64 + 16 + 8 + 4 = 92 oz).
- **Prac 4:** Needs a whole melon and batch blending.
- **Optional:** for a softer slush, change simple syrup 16 → 18 oz and water 4 → 2 oz (sugar 13.5% → 14.5%, checked with `calc()`).

### NA-11 Arnold Palmer Slush: keep
- **Bal 4:** About 0.75% acid against 15.9% sugar; tea tannin adds grip.
- **Clar 5:** Half tea, half lemonade, as promised.
- **Tex 5:** Clear liquids. Tea is brewed hot, then the generic "chill" line covers it.
- **Acc 5:** The lemonade half (28 syrup + 12 lemon + 8 water) and the tea half (44 oz) are a true 1 : 1.
- **Prac 4:** Brew, cool, make syrup: three waits.
- **Caffeine:** "about 30 mg per serving" checks out (8 bags at roughly 40–45 mg ÷ 11). The decaf tip for kids is good.

### NA-12 Strawberry Lemonade Slush: keep
- **Bal 4:** About 0.8% acid against 16.1% sugar (about 15.3% with the corrected strawberry value).
- **Clar 5:** Pink lemonade with real berries.
- **Tex 5:** Strained, clear.
- **Acc 5:** Classic proportions.
- **Prac 4:** Straining strawberries.
- **Near-duplicate:** very close to NA-2 Strawberry Lime Slush (44 oz strawberry with lime vs 32 oz strawberry with lemon). Both are on the plan's list, so keep both, but see the set-level note for an easy way to set them apart.

### NA-13 Orange Creamsicle Milkshake: keep
- **Bal 4:** 15.6% sugar by the table, about 14.4% after correcting the ice cream value (see set-level). Orange plus vanilla is balanced.
- **Clar 5:** Creamsicle exactly.
- **Tex 3:** Two real risks. (1) Orange juice is acidic enough (around 0.65% acid in the base) to thicken or curdle milk protein, more so while it churns for 30+ minutes. Orange Julius proves it can work, but it is the riskiest dairy combination in the set. (2) Softened ice cream still holds air, so 28 oz "measured soft" melts down to less liquid and the batch lands under 92 oz.
- **Acc 4:** Fine for the style.
- **Prac 4:** Fine.
- **Optional polish:** add to step 2: "Whisk the orange juice into the dairy last, right before it goes in the machine. If the base looks slightly grainy, that's the orange meeting the milk; it smooths out as it freezes." Consider swapping the 18 oz whole milk for half-and-half (more fat protects against curdling; sugar barely changes).

### NA-14 Concord Grape Slush: keep
- **Bal 4:** 13.5% sugar, all from juice. Concord juice is already fairly tart, so the 6 oz lemon pushes it toward sour once frozen (cold mutes sweetness more than acid).
- **Clar 5:** The purple slushie.
- **Tex 4:** 13.5% is slightly below the rubric range; Frozen Juice preset is the right choice.
- **Acc 5:** Amounts add up; the bottle math (64 oz + 2 3/4 cups) is right.
- **Prac 5:** Two ingredients.
- **Optional:** lemon 6 → 3 oz, grape juice 86 → 89 oz (sugar 13.5% → 13.9%). It stays "no added sugar".

### NA-15 Root Beer Float Milkshake: **fix**
- **Bal 4:** No acid needed; 14.7% by the table, about 13.3% after correcting the ice cream value. A milkshake at 13% is on the thin side but fine.
- **Clar 4:** Root beer at about half the base reads clearly; the fizzy top is a nice touch.
- **Tex 4:** The flattening method (whisk, then an hour in the fridge until no bubbles rise) is the best one in either file. Same softened-ice-cream volume caveat as NA-13.
- **Acc 3:** **The bottle count is wrong.** "6 cups (48 oz) root beer, flattened (from two 2-liter bottles or a 12-pack)": one 2-liter is 67.6 oz, so two bottles is almost three times what's needed, and the shopping list will say so.
- **Prac 3:** An hour of flattening plus softening ice cream.
- **Fix:** ingredient line → "6 cups (48 oz) root beer, flattened (one 2-liter bottle, with some left fizzy for the tops; see step 1)". Keep the A&W / Mug / Barq's caffeine note; it's a good catch.

### NA-16 Frozen Hot Chocolate: **fix**
- **Bal 4:** 17.2% sugar suits a rich chocolate drink; the pinch of salt helps.
- **Clar 5:** Frozen hot chocolate.
- **Tex 3:** **Hot-ingredient rule.** Step 1 heats 2 cups of milk "until steaming", and step 2 only says "chill until cold, at least 1 hour". A 92 oz pitcher with 16 oz of near-boiling milk in it will still be cool-to-lukewarm after an hour in a fridge, not fridge-cold. The manual's safety text is "DO NOT add hot ingredients to the unit."
- **Acc 4:** Amounts add up (60 + 16 + 12 + 4 = 92 oz).
- **Prac 4:** Fine.
- **Fix:** step 1 → "Warm 2 cups of the milk just until steaming, then whisk in the cocoa powder until completely smooth (no dry lumps, which can clog the spout)." Step 2's last sentence → "Refrigerate until fridge-cold, at least 4 hours or overnight. Never pour a warm base into the machine." Optional: make a cocoa paste with 1/2 cup of the warm milk instead of 2 cups, so there's far less heat to remove.

### NA-17 Banana Pudding Milkshake: **fix**
- **Bal 4:** 15.3% by the table, about 14.0% after the ice cream correction. Good for a dessert shake.
- **Clar 5:** Banana, vanilla, wafers on top: banana pudding.
- **Tex 4:** Banana purée is smooth; serve promptly (stated).
- **Acc 3:** **Same volume bug as NA-5.** "Blend the bananas with 1 cup of the milk …; measure 2 1/2 cups of purée and count that cup of milk toward the 4 3/4 cups below." If the 2 1/2 cups includes the milk, the batch has only 12 oz banana and comes to 84 oz, not 92.
- **Prac 3:** Same confusing step.
- **Fix (step 2):** "Blend the bananas with 1 cup of the milk until completely smooth, with no lumps. Measure 3 1/2 cups (this is the 2 1/2 cups of banana plus the cup of milk)." Step 3: "… whisk the ice cream, the banana mixture, the remaining 3 3/4 cups of milk, the syrup and the vanilla …". No `mix` change.

### NA-18 Mocha Frappé: keep
- **Bal 4:** 16.8% sugar against coffee bitterness: coffeehouse-sweet.
- **Clar 5:** Mocha frappé.
- **Tex 4:** Milk plus chocolate syrup; fine on Frappé.
- **Acc 4:** About 40% coffee, in line with a bottled-base frappé.
- **Prac 5:** Store-bought cold brew makes it easy.
- **Caffeine:** "about 50 mg per serving" is in the right range for ready-to-drink cold brew.

### NA-19 Vietnamese Coffee Frappé: **fix**
- **Bal 4:** 16.3% sugar; condensed milk against dark coffee is right.
- **Clar 4:** Reads as cà phê sữa đá, though the extra 24 oz of whole milk moves it toward bạc xỉu (the milkier version). Fine for a frappé, but worth knowing.
- **Tex 4:** Fine on Frappé.
- **Acc 3:** **The brewing math doesn't match the words.** "About twice as strong as usual (roughly 1 1/4 cups ground coffee for 6 cups water)": standard strength for 6 cups (48 oz) is about 1 cup of grounds (2 tbsp per 6 oz), so 1 1/4 cups is 1.25×, not 2×. Also, grounds hold back water: 6 cups of water through 1 1/4 cups of grounds yields only about 5 1/4 cups of coffee, so the batch comes up short of 48 oz.
- **Prac 3:** Most US kitchens have a drip machine, not a phin; the recipe needs to work with that.
- **Fix:** step 1 → "Brew the coffee extra strong: about 2 cups of ground dark-roast (or coffee-and-chicory, like Café du Monde) with 7 cups of water, which yields about 6 cups. Cool it completely." Then set the caffeine line in `no` to "about 100 mg per serving, about a cup of coffee" (2× strength drip at 48 oz is roughly 1,100 mg ÷ 11).

### NA-20 Vanilla Chai Frappé: keep
- **Bal 4:** 14.8% sugar; chai concentrate is already sweetened, so 14 oz extra syrup is about right.
- **Clar 4:** Chai latte, frozen. Vanilla is subtle.
- **Tex 4:** Fine; the oat-milk swap works on Frappé.
- **Acc 4:** Fine.
- **Prac 5:** Two store items and a syrup.
- **Optional:** the caffeine figure is low. Tazo and Oregon Chai concentrates run roughly 45–95 mg per 8 oz of concentrate, so 40 oz ÷ 11 servings is about 20–45 mg. Change "about 25 mg" to "about 25–45 mg depending on the brand".
