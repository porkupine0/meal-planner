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
| NA-21 | Cranberry Orange Slush | 4 | 4 | 5 | 4 | 5 | keep |
| NA-22 | Peach Melba Slush | 4 | 4 | 4 | 4 | 3 | keep |
| NA-23 | Tropical Punch Slush | 4 | 4 | 5 | 4 | 4 | keep |
| NA-24 | Cucumber Melon Slush | 4 | 4 | 4 | 4 | 3 | keep |
| NA-25 | Kiwi Apple Slush | 4 | 4 | 4 | 4 | 3 | keep |
| NA-26 | Blueberry Pomegranate Slush | 4 | 4 | 4 | 4 | 4 | keep |
| NA-27 | Maple Cinnamon Cider Slush | 4 | 5 | 3 | 4 | 4 | **fix** |
| NA-28 | Ruby Grapefruit Honey Slush | 3 | 4 | 4 | 2 | 4 | **fix** |
| NA-29 | Hibiscus Raspberry Slush | 4 | 4 | 4 | 4 | 4 | keep |
| NA-30 | Ginger Pear Slush | 4 | 4 | 5 | 4 | 4 | keep |

**Non-alcoholic totals: 23 keep, 7 fix, 0 replace.**

## Summary: alcoholic (30)

"Std" is standard drinks per stated pour (0.6 fl oz alcohol each), from the recipe's `abv` and the pour in `s`.

| # | Recipe | ABV | Pour | Std | Bal | Clar | Tex | Acc | Prac | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| ALC-1 | Frozen Margarita | 10.2 | 6 oz | 1.02 | 5 | 5 | 5 | 4 | 4 | keep |
| ALC-2 | Frozen Strawberry Daiquiri | 7.7 | 8 oz | 1.03 | 4 | 5 | 5 | 4 | 4 | keep |
| ALC-3 | Frozen Piña Colada | 7.0 | 8 oz | 0.93 | 4 | 5 | 4 | 4 | 5 | keep |
| ALC-4 | Frozen Mojito | 7.7 | 8 oz | 1.03 | 4 | 5 | 5 | 4 | 4 | keep |
| ALC-5 | Mango Margarita Slush | 8.5 | 8 oz | 1.13 | 4 | 5 | 4 | 4 | 3 | keep |
| ALC-6 | Painkiller Slush | 8.2 | 8 oz | 1.09 | 4 | 5 | 4 | 4 | 4 | keep |
| ALC-7 | Frosé | 6.4 | 8 oz | 0.85 | 4 | 5 | 4 | 5 | 5 | keep |
| ALC-8 | Bushwhacker Slush | 11.3 | 6 oz | 1.13 | 3 | 4 | 3 | 4 | 4 | **fix** |
| ALC-9 | Frozen Paloma | 8.5 | 8 oz | 1.13 | 4 | 5 | 5 | 4 | 4 | keep |
| ALC-10 | Frozen Aperol Spritz | 8.8 | 8 oz | 1.17 | 3 | 4 | 3 | 4 | 4 | **fix** |
| ALC-11 | Lemon Drop Slush | 13.6 | 6 oz | 1.36 | 4 | 5 | 5 | 4 | 4 | **fix** (pour) |
| ALC-12 | Frozen Negroni | 13.9 | 6 oz | 1.39 | 4 | 5 | 5 | 4 | 5 | **fix** (pour) |
| ALC-13 | Frozen Hurricane | 15.7 | 5 oz | 1.31 | 4 | 5 | 4 | 5 | 4 | **fix** (pour) |
| ALC-14 | Frozen Mai Tai | 16.5 | 5 oz | 1.38 | 3 | 4 | 4 | 3 | 4 | **fix** |
| ALC-15 | Espresso Martini Slush | 16.2 | 5 oz | 1.35 | 4 | 5 | 4 | 4 | 3 | **fix** |
| ALC-16 | Frozen Long Island Iced Tea | 17.4 | 5 oz | 1.45 | 4 | 4 | 3 | 5 | 3 | **fix** |
| ALC-17 | Limoncello Basil Slush | 15.3 | 5 oz | 1.28 | 4 | 5 | 5 | 4 | 4 | **fix** (pour) |
| ALC-18 | Smoky Pineapple Mezcal Slush | 10.2 | 6 oz | 1.02 | 4 | 5 | 5 | 4 | 4 | keep |
| ALC-19 | Blood Orange Reposado Slush | 10.2 | 6 oz | 1.02 | 4 | 5 | 5 | 4 | 3 | keep |
| ALC-20 | Horchata Reposado Slush | 10.2 | 6 oz | 1.02 | 4 | 4 | 4 | 4 | 4 | keep |
| ALC-21 | Lemon Shandy Slush | 5.7 | 8 oz | 0.76 | 4 | 4 | 3 | 4 | 3 | **fix** |
| ALC-22 | Red Sangria Slush | 9.5 | 8 oz | 1.27 | 4 | 5 | 4 | 4 | 4 | **fix** (pour) |
| ALC-23 | Peach Bellini Slush | 6.1 | 8 oz | 0.81 | 4 | 5 | 3 | 4 | 4 | **fix** |
| ALC-24 | Amaretto Sour Slush | 11.7 | 6 oz | 1.17 | 4 | 5 | 5 | 4 | 5 | keep |
| ALC-25 | Toasted Almond Slush | 11.8 | 6 oz | 1.18 | 4 | 5 | 4 | 5 | 5 | keep |
| ALC-26 | Frozen Grasshopper | 8.3 | 6 oz | 0.83 | 4 | 5 | 4 | 4 | 5 | keep |
| ALC-27 | Spiced Rum Eggnog Slush | 10.2 | 6 oz | 1.02 | 4 | 5 | 3 | 4 | 3 | **fix** |
| ALC-28 | Blackberry Bramble Slush | 10.4 | 6 oz | 1.04 | 4 | 5 | 5 | 4 | 4 | **fix** (rule) |
| ALC-29 | Cranberry Mule Slush | 10.2 | 6 oz | 1.02 | 4 | 5 | 3 | 4 | 3 | **fix** |
| ALC-30 | Elderflower Cucumber Gin Slush | 10.6 | 6 oz | 1.06 | 4 | 5 | 5 | 4 | 4 | keep |

**Alcoholic totals: 15 keep, 15 fix, 0 replace.** Most alcoholic fixes are small: eight are pour sizes, five are the flattening step, and only ALC-8, ALC-10 and ALC-14 change the balance.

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

### NA-21 Cranberry Orange Slush: keep
- **Bal 4:** About 0.8% acid against 14.6% sugar: tart-sweet, holiday-bright.
- **Clar 4:** Cranberry first, orange second. The zest syrup helps.
- **Tex 5:** Clear juices.
- **Acc 4:** Amounts add up.
- **Prac 5:** Bottled juices plus a syrup.

### NA-22 Peach Melba Slush: keep
- **Bal 4:** About 0.9% acid against 15% sugar.
- **Clar 4:** Peach with raspberry and vanilla reads as peach Melba. Raspberry is the louder fruit, so 12 oz is the right ceiling.
- **Tex 4:** Two strained purées; raspberry seeds must all go (stated).
- **Acc 4:** Fine.
- **Prac 3:** Two purées to blend and strain plus nectar.
- **Optional:** the description says "swirled with raspberry", but the raspberry is blended into the base. Change `de` to "Juicy peach blended with raspberry and a hint of vanilla …", or tell people to drizzle a spoon of extra raspberry purée into each glass.

### NA-23 Tropical Punch Slush: keep
- **Bal 4:** About 1% acid against 14.1% sugar; a little tart for "fruit punch", but frozen it reads as fresh.
- **Clar 4:** Tropical punch, with guava and passion fruit giving it more character than the red-drink kind.
- **Tex 5:** Clear nectars.
- **Acc 4:** Amounts add up.
- **Prac 4:** Passion fruit nectar is in the Hispanic aisle (Goya maracuyá) at most big stores, not every store. Add "or more guava nectar" as a fallback.

### NA-24 Cucumber Melon Slush: keep
- **Bal 4:** Low acid (about 0.55%) against 15.7% sugar, right for delicate melon.
- **Clar 4:** Honeydew and cucumber, spa-water style. Depends heavily on a ripe melon.
- **Tex 4:** Strained purée.
- **Acc 4:** Amounts add up.
- **Prac 3:** A whole honeydew and English cucumbers to blend and strain.
- **Optional:** add "Taste the melon first: if it's bland, add up to 2 oz more syrup in place of the water."

### NA-25 Kiwi Apple Slush: keep
- **Bal 4:** About 0.95% acid against 15.5% sugar: sour-apple-candy territory, as described.
- **Clar 4:** Apple juice is the bigger part (40 oz vs 24 oz kiwi), but kiwi is assertive enough to come through.
- **Tex 4:** Strained.
- **Acc 4:** Amounts add up; the "don't crack the seeds" tip is right.
- **Prac 3:** Peeling 12 kiwis is tedious; suggest "halve and scoop with a spoon".
- **Optional:** kiwi's green turns khaki next to amber apple juice within an hour. Say so in `de`, or use clear (filtered) apple juice and serve soon.

### NA-26 Blueberry Pomegranate Slush: keep
- **Bal 4:** About 1% acid against 14.9% sugar; tart and tannic, labeled "a little grown-up", which is honest.
- **Clar 4:** Pomegranate leads.
- **Tex 4:** Blueberry purée is thick with pectin and strains slowly, but it works.
- **Acc 4:** Amounts add up.
- **Prac 4:** Fine; the stain warning is useful.

### NA-27 Maple Cinnamon Cider Slush: **fix**
- **Bal 4:** Cider plus maple and a little lemon; sweet-leaning (about 0.5% acid to 14.9% sugar), right for a cozy drink.
- **Clar 5:** Mulled cider, frozen.
- **Tex 3:** **Hot-ingredient rule.** 84 oz of simmered cider "cooled completely" and then "chill until cold, at least 1 hour" won't be fridge-cold in an hour; that volume takes 4+ hours in a fridge.
- **Acc 4:** Amounts add up.
- **Prac 4:** Fresh cider is seasonal (roughly September–December in most US stores).
- **Fix:** step 1 → "… simmer for 10 minutes, then take it off the heat. Let it cool to room temperature, strain out the spices and measure 10 1/2 cups." Step 2 → "Stir in the maple syrup and lemon juice. Refrigerate until fridge-cold, at least 4 hours or overnight. Never pour a warm base into the machine." Add to the ingredient line: "or 100% apple juice when cider isn't in season". Optional shortcut: mull only 3 cups of the cider and stir it into the other 7 1/2 cups cold, so it cools far faster.

### NA-28 Ruby Grapefruit Honey Slush: **fix**
- **Bal 3:** Grapefruit (about 1.3% acid) plus 4 oz lime gives roughly 1.1% acid against 15.1% sugar, the sourest ratio in the set, on top of grapefruit's bitterness. And because of the error below, the real batch has only 12.5% sugar, which is clearly too sour and will run icy.
- **Clar 4:** Grapefruit and honey, as named.
- **Tex 4:** Fine once fixed.
- **Acc 2:** **The honey syrup amount is wrong.** "2 1/4 cups (18 oz) honey syrup (3/4 cup honey stirred with 3/4 cup warm water)": 3/4 cup + 3/4 cup is 1 1/2 cups, which is 12 oz, not 18. Following the line gives an 86 oz batch at 12.5% sugar (checked with `calc()`).
- **Prac 4:** "Or bottled" needs a warning: many bottled "ruby red grapefruit" drinks are sweetened juice cocktails with about 25% more sugar.
- **Fix:**
  - Honey line → "2 1/4 cups (18 oz) honey syrup (1 1/8 cups honey stirred with 1 1/8 cups warm water)".
  - Drop the lime: delete the lime line and change water 10 → 14 oz. Grapefruit doesn't need it. Sugar stays 15.1%, 92 oz.
  - Grapefruit line → "… (fresh from about 8 grapefruits, or bottled 100% juice, not 'juice cocktail')".

### NA-29 Hibiscus Raspberry Slush: keep
- **Bal 4:** About 1% acid against 15.5% sugar; hibiscus is tart, and the syrup is sized for it.
- **Clar 4:** Agua de jamaica with raspberry. The infusion (1 cup flowers to 5 1/2 cups water) is about twice the usual agua fresca strength, which is right once it's diluted and frozen.
- **Tex 4:** Strained, clear.
- **Acc 4:** Amounts add up.
- **Prac 4:** Dried hibiscus is in the Hispanic aisle at most big stores.
- **Optional:** hibiscus can lower blood pressure and is often avoided in pregnancy. A short line in `no` would be a kind touch.

### NA-30 Ginger Pear Slush: keep
- **Bal 4:** About 0.65% acid against 14.5% sugar.
- **Clar 4:** Ginger leads; pear is gentle and could fade behind 22 oz of water.
- **Tex 5:** Clear.
- **Acc 4:** Amounts add up. The ginger syrup is simmered 10 minutes, so it comes out a little stronger than plain simple syrup; harmless.
- **Prac 4:** Fine.
- **Optional (more pear):** pear nectar 48 → 60 oz, ginger syrup 14 → 12 oz, water 22 → 12 oz. Sugar goes from 14.5% to 14.9% (checked with `calc()`).

---

## Per-recipe notes: alcoholic

### ALC-1 Frozen Margarita: keep
- **Bal 5:** About 0.75% acid against 14.6% sugar: bright, not too sweet, as promised.
- **Clar 5:** Classic frozen margarita.
- **Tex 5:** Clear; 10.2% ABV sits comfortably in Spiked Slush.
- **Acc 4:** Tequila : Cointreau : lime is 3 : 1 : 2, a cross between the 2 : 1 : 1 classic and Tommy's (agave instead of most of the orange liqueur). The 40 oz of water stands in for blender ice, which is the right idea. Fine.
- **Prac 4:** 12 limes.
- **Twin check:** the No-Rita covers the orange note with OJ and the "margarita mix" taste with limeade concentrate. Close enough to feel like the same drink.

### ALC-2 Frozen Strawberry Daiquiri: keep
- **Bal 4:** About 0.7% acid against 14.8% sugar (about 13.9% with the corrected strawberry value; still fine with 7.7% ABV helping softness).
- **Clar 5:** Strawberry daiquiri.
- **Tex 5:** Strained, clear of seeds.
- **Acc 4:** Per 8 oz glass: 1.6 oz rum, 0.9 oz lime, about 1.9 oz syrup. Sweeter than the 2 : 1 : 0.75 sour spec, which is standard for a frozen strawberry version.
- **Prac 4:** Straining 2 1/2 lb strawberries.

### ALC-3 Frozen Piña Colada: keep
- **Bal 4:** 17.7% sugar is the sweetest of the fruit drinks, fine for a creamy one.
- **Clar 5:** Piña colada.
- **Tex 4:** Coconut fat plus high sugar; soft but should hold in Spiked Slush.
- **Acc 4:** Rum : cream of coconut : pineapple is 1 : 1.1 : 3.4, in line with the Coco López ratio. 1.45 oz rum per glass is a bit lighter than the 2 oz classic pour, but that keeps it at one standard drink.
- **Prac 5:** Easy.

### ALC-4 Frozen Mojito: keep
- **Bal 4:** About 0.9% acid against 13.6% sugar: lime-forward. Rum helps it stay soft.
- **Clar 5:** Mojito, with real green mint flavor from the blended mint water.
- **Tex 5:** Clear; soda only in the glass.
- **Acc 4:** Close to the 2 : 1 : 0.75 spec once you account for the 1 : 1 syrup.
- **Prac 4:** 14 limes and 3 packed cups of mint (about three supermarket clamshells). Say "about 3 bunches" so the shopping list is clear.

### ALC-5 Mango Margarita Slush: keep
- **Bal 4:** About 0.7% acid against 15.1% sugar.
- **Clar 5:** Mango margarita.
- **Tex 4:** Strained mango.
- **Acc 4:** Fine for a modern classic with no fixed spec.
- **Prac 3:** The mango wording is loose: the ingredient line asks for "4 1/2 cups (36 oz) mango purée", but step 2 blends "the mango" with the water as if starting from chunks. It also says 2 lb of frozen chunks, where the kid twin says 2 1/4 lb for the same 4 1/2 cups.
- **Optional:** step 2 → "Blend the mango (about 2 1/4 lb chunks) until silky and strain; measure 4 1/2 cups. Stir in the water and the remaining ingredients …", and change "2 lb" to "2 1/4 lb" in the ingredient line.

### ALC-6 Painkiller Slush: keep
- **Bal 4:** Sweet and round (about 0.5% acid against 15.6% sugar), true to the drink.
- **Clar 5:** Painkiller, with nutmeg.
- **Tex 4:** Cream of coconut fat, handled well.
- **Acc 4:** Rum : pineapple : OJ : cream of coconut is 1.5 : 4 : 1 : 1.2 against the Soggy Dollar 2 : 4 : 1 : 1. Slightly lighter on rum. Good.
- **Prac 4:** Pusser's isn't stocked everywhere. Add "or any dark or gold rum (80-proof drops it to about 7.8% ABV)".

### ALC-7 Frosé: keep
- **Bal 4:** About 0.75% acid against 13.7% sugar (13.3% corrected).
- **Clar 5:** Frosé.
- **Tex 4:** 13.3% sugar plus 6.4% ABV is on the icy side of fine.
- **Acc 5:** Per bottle of rosé this is nearly the widely copied Bon Appétit frosé (syrup, strawberries, lemon).
- **Prac 5:** Easy.

### ALC-8 Bushwhacker Slush: **fix**
- **Bal 3:** 20.8% sugar is the highest in either file: cream of coconut, coffee liqueur and crème de cacao all stack sugar. With chocolate and coconut on top, it will read as cloying.
- **Clar 4:** Chocolate-coffee-coconut milkshake, as named.
- **Tex 3:** High sugar plus 11.3% ABV plus milk fat. My rough freezing-point estimate puts it at about the same "hard to freeze" level as a 15% ABV fruit slush, at the top of what Spiked Slush is meant for. Expect a soft, slow freeze, possibly the "ADD WATER" alert.
- **Acc 4:** The Pensacola build (dark rum, Kahlúa, dark crème de cacao, cream of coconut, milk) is all there; it just runs heavier on milk than the 1 : 1 : 1 : 2 : 2 bar spec, which is fine for the machine.
- **Prac 4:** Fine.
- **Fix:** cream of coconut 16 → 12 oz, whole milk 40 → 44 oz. Sugar drops from 20.8% to 18.5%, ABV stays 11.3%, volume stays 92 oz (checked with `calc()`). Update the ingredient lines to "1 1/2 cups (12 oz) cream of coconut" and "5 1/2 cups (44 oz) cold whole milk".

### ALC-9 Frozen Paloma: keep
- **Bal 4:** About 1% acid against 16.2% sugar; the salt is a nice touch.
- **Clar 5:** Paloma.
- **Tex 5:** Clear; soda only on top.
- **Acc 4:** Tequila to grapefruit is about 1 : 2.2, matching a fresh-juice paloma.
- **Prac 4:** Fine.
- **Optional:** add the grapefruit-medication note that NA-28 already has ("Grapefruit interacts with some medications, such as certain statins").

### ALC-10 Frozen Aperol Spritz: **fix**
- **Bal 3:** Only about 0.4% acid against 14.2% sugar. A spritz leans on bitterness, but freezing mutes bitterness, so this will taste flat and sweet. Most frozen spritz recipes add lemon.
- **Clar 4:** Aperol spritz flavor and color.
- **Tex 3:** **Carbonation.** "Stir it gently for a minute or two until the bubbles die down" will not flatten 50 oz of prosecco; it keeps releasing CO2 for an hour or more, more so as the auger churns it. The plan's rule is that carbonation goes in flat.
- **Acc 4:** Prosecco : Aperol is 2 : 1, a little lighter on Aperol than the 3 : 2 spec. Fine.
- **Prac 4:** Fine.
- **Fix:**
  - Orange juice 7 → 4 oz and add "1/4 cup plus 2 tbsp (3 oz) fresh lemon juice" (new `mix` item, `s: "lemon juice"`). Sugar 14.2% → 14.0%, ABV unchanged at 8.8%.
  - Use the standard flattening step from the set-level findings.

### ALC-11 Lemon Drop Slush: **fix** (pour)
- **Bal 4:** About 0.8% acid against 15.7% sugar; the sugar rim adds more.
- **Clar 5:** Lemon drop.
- **Tex 5:** Clear; 13.6% is fine for Spiked Slush.
- **Acc 4:** Per 2 oz vodka: 0.67 oz Cointreau, 1.2 oz lemon, 2 oz 1 : 1 syrup. More lemon and syrup than the 2 : 0.75 : 0.75 spec, which is right for a frozen version.
- **Prac 4:** Fine.
- **Fix (pour):** a 6 oz glass at 13.6% is 1.36 standard drinks, a third more than the margarita next to it. Change `s` to "About 18 servings (5 oz)" (1.13 std), step 5 to "about 5 oz each", and rescale `nu` to 1 of 18.

### ALC-12 Frozen Negroni: **fix** (pour)
- **Bal 4:** Low acid (about 0.3%), but a Negroni is about bitterness, and 15.3% sugar keeps Campari from being harsh when frozen.
- **Clar 5:** Negroni, with orange.
- **Tex 5:** Clear.
- **Acc 4:** Equal parts gin, Campari and sweet vermouth: correct. Orange juice and syrup are the usual frozen-Negroni additions.
- **Prac 5:** Easy.
- **Rule check:** sweet vermouth is fortified wine, which is allowed.
- **Fix (pour):** 6 oz at 13.9% is 1.39 standard drinks. Change `s` to "About 18 servings (5 oz)" (1.16 std), the step to "about 5 oz each", and `nu` to 1 of 18.

### ALC-13 Frozen Hurricane: **fix** (pour)
- **Bal 4:** About 0.8% acid against 13.5% sugar; the lowest sugar of the strong drinks, so the rum is noticeable. Acceptable for a "strong" drink.
- **Clar 5:** Hurricane: passion fruit, two rums, grenadine.
- **Tex 4:** 15.7% ABV with 13.5% sugar is fine for Spiked Slush Max.
- **Acc 5:** Scaled ÷9 it is 2 oz light rum, 2 oz dark rum, 2.7 oz passion fruit, 1.3 oz OJ, 0.9 oz lime, 0.7 oz each grenadine and syrup: within a hair of the modern Pat O'Brien's spec.
- **Prac 4:** Passion fruit nectar is in the Hispanic aisle.
- **Fix (pour):** 5 oz at 15.7% is 1.31 standard drinks, even though `no` says the pours are "small on purpose". Change `s` to "About 23 servings (4 oz)" (1.05 std), the step to "about 4 oz each", and `nu` to 1 of 23.

### ALC-14 Frozen Mai Tai: **fix**
- **Bal 3:** 14 oz orgeat plus 6 oz syrup against only 12 oz lime: almond-sweet and soft where a Mai Tai should be tart.
- **Clar 4:** Reads as a Mai Tai, but almond comes through louder than lime.
- **Tex 4:** 16.5% ABV with 15.4% sugar is fine for Spiked Slush Max.
- **Acc 3:** Trader Vic's spec per 2 oz rum: 1 oz lime, 1/2 oz orange curaçao, 1/4–1/2 oz orgeat, 1/4 oz rock-candy syrup. Scaled to this batch's 32 oz rum, that's 16 oz lime and 4–8 oz orgeat. Here lime is 12 and orgeat is 14, nearly double.
- **Prac 4:** Fine.
- **Rule problem:** "Cointreau **or orange curaçao**". Some popular orange curaçaos are built on brandy (Pierre Ferrand Dry Curaçao, the bartender favorite for Mai Tais, is cognac-based), the same reason Grand Marnier is banned. Say Cointreau or triple sec only.
- **Fix:**
  - Lime 12 → 16 oz ("2 cups (16 oz) fresh lime juice (about 16 limes)"), orgeat 14 → 10 oz ("1 1/4 cups (10 oz)"), simple syrup 6 → 10 oz ("1 1/4 cups (10 oz)"), water 22 → 18 oz ("2 1/4 cups (18 oz)"). ABV stays 16.5%, sugar 15.4% → 14.8%, volume 92 oz (checked with `calc()`).
  - Orange line → "3/4 cup (6 oz) Cointreau or another triple sec, 80-proof" (if a cheaper 60-proof triple sec is used, ABV drops a little). Don't write the banned brand names into the recipe: the checker scans `i`, `d`, `no` and `de` for "cognac", "brandy" and "Grand Marnier", so even a warning would fail the test.
  - Pour: `s` → "About 23 servings (4 oz)" (1.10 std), the step to "about 4 oz each", `nu` to 1 of 23.

### ALC-15 Espresso Martini Slush: **fix**
- **Bal 4:** 16.1% sugar against coffee bitterness; the pinch of salt is smart.
- **Clar 5:** Espresso martini, minus the foam (unavoidable in a slush).
- **Tex 4:** Fine for Spiked Slush Max.
- **Acc 4:** Per 2 oz vodka: about 1.1 oz Kahlúa, 1.6 oz espresso, 1.2 oz syrup. Sweeter and more coffee than the bar spec (2 : 0.5 : 1 : 0.25), which suits frozen.
- **Prac 3:** 24 oz of espresso is about 24 double shots. Most families will use cold-brew concentrate, so lead with that.
- **Caffeine:** `no` says only "has caffeine". 24 oz of espresso is roughly 1,500 mg, about **80 mg per 5 oz glass, like a cup of coffee**, which matters for an after-dinner drink. The NA coffee recipes give a number; this one should too.
- **Fix:**
  - Ingredient line → "3 cups (24 oz) cold-brew concentrate (such as Starbucks or Stok), or strong espresso, chilled".
  - `no` → add "About 80 mg caffeine per 4–5 oz glass, about a cup of coffee."
  - Pour: `s` → "About 23 servings (4 oz)" (1.08 std), the step to "about 4 oz each", `nu` to 1 of 23.

### ALC-16 Frozen Long Island Iced Tea: **fix**
- **Bal 4:** About 0.85% acid against 15% sugar: matches the classic's sweet-sour.
- **Clar 4:** It's a Long Island; flat cola gives the color and a hint of cola. The "no tea in it" note is helpful.
- **Tex 3:** **Carbonation.** "Stir the cola in a pitcher until it stops fizzing" takes a long time with cola; most people will stop too early. Use the standard flattening step from the set-level findings.
- **Acc 5:** Exactly the IBA proportions scaled (equal spirits, 0.875 lemon and 1.1 syrup per half ounce of each spirit, cola to top).
- **Prac 3:** Five bottles to buy, plus flattening.
- **Fix:** flattening step as in the set-level findings. Pour: 5 oz at 17.4% is **1.45 standard drinks**, the strongest pour in the set. Change `s` to "About 23 servings (4 oz)" (1.16 std), the step to "about 4 oz each", `nu` to 1 of 23.

### ALC-17 Limoncello Basil Slush: **fix** (pour)
- **Bal 4:** About 0.8% acid against 14.1% sugar.
- **Clar 5:** Lemon and basil, clean and herbal.
- **Tex 5:** Clear.
- **Acc 4:** Amounts add up. Limoncello strength varies (Pallini 26%, Villa Massa 30%); the "different proof changes it" line covers that.
- **Prac 4:** Fine.
- **Near-duplicate:** close to ALC-11 Lemon Drop (both vodka and lemon). The basil and limoncello keep it distinct enough; see set-level.
- **Fix (pour):** 5 oz at 15.3% is 1.28 standard drinks. Change `s` to "About 23 servings (4 oz)" (1.02 std), the step to "about 4 oz each", `nu` to 1 of 23.

### ALC-18 Smoky Pineapple Mezcal Slush: keep
- **Bal 4:** About 1% acid against 14.4% sugar; pineapple's sweetness carries the smoke.
- **Clar 5:** Smoky, tropical, bright.
- **Tex 5:** Clear.
- **Acc 4:** No fixed spec; amounts add up.
- **Prac 4:** 20 oz mezcal is most of a bottle and the priciest base here.
- **Optional:** for families new to mezcal, add "or half mezcal, half blanco tequila for a gentler smoke".

### ALC-19 Blood Orange Reposado Slush: keep
- **Bal 4:** About 1% acid against 13.8% sugar; on the tart side but still a margarita.
- **Clar 5:** Blood orange margarita.
- **Tex 5:** Clear.
- **Acc 4:** No fixed spec; amounts add up.
- **Prac 3:** 16 blood oranges, and 100% bottled blood orange juice is hard to find in the US. The season note and regular-OJ fallback help.

### ALC-20 Horchata Reposado Slush: keep
- **Bal 4:** 17.2% sugar for a creamy dessert drink.
- **Clar 4:** Cinnamon-vanilla-milk reads as horchata; the rice character comes only from RumChata.
- **Tex 4:** Dairy at 10.2% ABV; no acid, so no curdling.
- **Acc 4:** No fixed spec; amounts add up.
- **Prac 4:** Fine.
- **Rule check:** RumChata is rum-based (allowed); reposado is aged tequila (allowed).

### ALC-21 Lemon Shandy Slush: **fix**
- **Bal 4:** About 1% acid against 14.6% sugar, with beer bitterness. Lemonade-forward, which is what a shandy slush should be.
- **Clar 4:** Shandy (radler). All the water comes from the beer, so the lemonade is about 1.5× normal strength; it will taste more like lemonade than beer.
- **Tex 3:** **Carbonation.** "Stir it gently for a few minutes until the foam and fizz die down" won't flatten 60 oz of beer, and stirring cold beer in a pitcher foams over.
- **Acc 4:** Fine; the vodka splash keeps a lighter beer above 2.8%, though with a 5% beer the batch would be 3.4% without it.
- **Prac 3:** Flattening five bottles is a chore.
- **Fix:** use the standard flattening step from the set-level findings ("Pour the beer slowly down the side of a large bowl …").

### ALC-22 Red Sangria Slush: **fix** (pour)
- **Bal 4:** About 0.7% acid against 14.8% sugar.
- **Clar 5:** Sangria. Replacing the traditional brandy with Cointreau respects the family rule and fits the flavor.
- **Tex 4:** The "soft, fruity red" tip is exactly right: tannic wines turn harsh when frozen.
- **Acc 4:** Fine.
- **Prac 4:** Fine.
- **Fix (pour):** 8 oz at 9.5% is 1.27 standard drinks, while every other 8 oz pour is under 9%. Change `s` to "About 15 servings (6 oz)" (0.95 std), the step to "about 6 oz each", `nu` to 1 of 15.

### ALC-23 Peach Bellini Slush: **fix**
- **Bal 4:** Low acid (about 0.5%) against 13.4% sugar. A Bellini isn't sour, so it's fine; the lemon is there to keep the peach from browning.
- **Clar 5:** Bellini.
- **Tex 3:** **Carbonation**: same "stir gently until the bubbles die down" step as ALC-10. 13.4% sugar with 6.1% ABV is also on the icy side.
- **Acc 4:** Prosecco : peach is about 1.6 : 1, more peach than Harry's Bar's 2 : 1, which suits a slush.
- **Prac 4:** Leaves a quarter bottle of prosecco to top the glasses, a nice touch.
- **Fix:** use the standard flattening step. Optional: lemon 1 → 2 oz, syrup 15 → 16 oz, prosecco 44 → 42 oz (sugar 13.4% → 14.0%, ABV 6.1% → 5.9%).

### ALC-24 Amaretto Sour Slush: keep
- **Bal 4:** About 0.8% acid against 15.5% sugar.
- **Clar 5:** Amaretto sour.
- **Tex 5:** Clear.
- **Acc 4:** The modern Morgenthaler spec uses cask-proof bourbon for backbone. Swapping it for vodka respects the family rule and keeps the structure (amaretto : spirit : lemon about 1.5 : 0.4 : 0.75). Good thinking.
- **Prac 5:** Easy.
- **Allergen note:** the `no` line handles the almond/apricot-kernel question well.

### ALC-25 Toasted Almond Slush: keep
- **Bal 4:** 16.6% sugar, creamy dessert level.
- **Clar 5:** Toasted almond.
- **Tex 4:** Dairy with no acid at 11.8% ABV; fine.
- **Acc 5:** Equal amaretto and Kahlúa with cream (plus vodka, the "roasted toasted almond" variant): correct.
- **Prac 5:** Easy.

### ALC-26 Frozen Grasshopper: keep
- **Bal 4:** 15.3% sugar; minty-sweet.
- **Clar 5:** Grasshopper, pale green.
- **Tex 4:** Dairy, no acid; 8.3% ABV.
- **Acc 4:** The classic is 1 : 1 : 1 with cream; here the dairy is doubled and is mostly milk, which suits the machine. The supper-club frozen version uses ice cream, so this is in the family.
- **Prac 5:** Two liqueurs and dairy.
- **Note:** the 30-proof crème de menthe warning is good; at 30-proof the batch is about 6.8% ABV, still in range.

### ALC-27 Spiced Rum Eggnog Slush: **fix**
- **Bal 4:** 14.7% sugar; store eggnog plus syrup restores the sweetness the rum dilutes.
- **Clar 5:** Rum eggnog.
- **Tex 3:** Store eggnog is thick (gums, about 8% fat); with 10.2% ABV it may freeze heavy and dispense slowly. Fine on Spiked Slush, but it's the thickest base in the set.
- **Acc 4:** Rum eggnog is a recognized classic; amounts add up.
- **Prac 3:** Store eggnog is only on shelves from about November to early January. More important, "store-bought eggnog" can also mean the **pre-spiked bottles** sold next to the liquor (several are whiskey-based, which breaks the family rule and the ABV math).
- **Fix:** ingredient line → "7 1/4 cups (58 oz) cold store-bought dairy eggnog, non-alcoholic (from the dairy case, not the liquor aisle; most of a half-gallon)". Add to `no`: "Eggnog is in stores from about November to early January."

### ALC-28 Blackberry Bramble Slush: **fix** (rule)
- **Bal 4:** About 1.05% acid against 14.1% sugar; tart and jammy as promised.
- **Clar 5:** Blackberry-gin bramble.
- **Tex 5:** Strained.
- **Acc 4:** Gin : lemon is about 1.8 : 1 against Dick Bradsell's 2 : 1. The purée stands in for the crème de mûre drizzle. Good.
- **Prac 4:** Fine.
- **Rule problem:** **Chambord is made with cognac** (its maker describes it as black raspberries and blackberries with XO cognac and vanilla). The family rule bans liqueurs built on brandy or cognac. The checker passed it only because "Chambord" isn't in `BANNED`.
- **Fix:**
  - Liqueur line → "3/4 cup (6 oz) blackberry liqueur (crème de mûre, such as Giffard) or raspberry liqueur (such as DeKuyper Razzmatazz), about 32- to 33-proof". Update the `mix` ABV to the stated proof (16–16.5%; the ABV moves by less than 0.1).
  - Don't write "Chambord" or "blackberry brandy" anywhere in the recipe; the second is a brandy-based product and the checker would reject the word anyway.
  - Optional: simple syrup 18 → 20 oz, water 8 → 6 oz (sugar 14.1% → 15.2%) if the family finds it too tart.

### ALC-29 Cranberry Mule Slush: **fix**
- **Bal 4:** About 0.8% acid against 13.1% sugar, the lowest sugar among the 10%-ABV drinks; on the tart, slightly icy side.
- **Clar 5:** Cranberry mule, with real ginger.
- **Tex 3:** **Carbonation**: "Stir the ginger beer in a pitcher until it stops fizzing" has the same problem as the others.
- **Acc 4:** Fine; a mule's ginger beer is here, flattened, and the ginger syrup restores the bite.
- **Prac 3:** Ginger syrup plus flattening.
- **Fix:** use the standard flattening step. Also ginger syrup 12 → 14 oz and cranberry juice cocktail 30 → 28 oz (sugar 13.1% → 14.0%, ABV unchanged at 10.2%, checked with `calc()`).

### ALC-30 Elderflower Cucumber Gin Slush: keep
- **Bal 4:** About 0.75% acid against 14.1% sugar.
- **Clar 5:** Cucumber, elderflower and gin; clean and floral.
- **Tex 5:** Strained.
- **Acc 4:** No fixed spec; amounts add up.
- **Prac 4:** St-Germain is pricey; any elderflower liqueur works.

---

## Set-level findings

### 1. Spread targets: all met

**Non-alcoholic**

| Target | Found | Result |
|---|---|---|
| About 8 classics | 8: cherry limeade, blue raspberry, lemonade, watermelon, Arnold Palmer, virgin piña colada, strawberry lemonade, creamsicle | met |
| At least 6 kid twins | 6, names match the plan's table | met |
| At least 4 creamy frappés or milkshakes | 7 (NA-13, 15, 16, 17, 18, 19, 20) | met |
| At least 3 coffee or tea, labeled caffeine | 4 (Arnold Palmer, Mocha, Vietnamese, Chai), all say "caffeine" | met |

**Alcoholic**

| Target | Found | Result |
|---|---|---|
| About 12 listed classics | All 12 present | met |
| At least 8 sweet/fruity | About 10 (daiquiri, colada, mango marg, painkiller, frosé, hurricane, bellini, sangria, mezcal pineapple, blood orange) | met |
| At least 8 tart/citrus | About 11 (margarita, mojito, paloma, lemon drop, limoncello, amaretto sour, bramble, mule, elderflower, mai tai, shandy) | met |
| At least 4 creamy | 6 (colada, bushwhacker, horchata, toasted almond, grasshopper, eggnog) | met |
| At least 3 coffee or nut | 5 (bushwhacker, espresso martini, toasted almond, amaretto sour, mai tai) | met |
| At least 3 wine/prosecco/beer | 5 (frosé, Aperol spritz, shandy, sangria, bellini) | met |
| At least 2 mezcal or aged tequila | 3 (mezcal pineapple, blood orange reposado, horchata reposado) | met |
| At least 8 under 10% ABV | 12 | met |
| At least 8 at 10–15% | 13 | met |
| At least 4 Spiked Slush Max | 5 | met |

**Soft note:** the plan asked for "about 18 new ones". Only about 8 are new creations (limoncello basil, mezcal pineapple, blood orange reposado, horchata reposado, eggnog, bramble slush, cranberry mule, elderflower cucumber). The other 10 non-listed recipes are established cocktails (Hurricane, Mai Tai, Espresso Martini, Long Island, Amaretto Sour, Toasted Almond, Grasshopper, Bellini, Sangria, Shandy). That's a reasonable reading of "new to the catalog", and these are crowd-pleasers, so I don't recommend changing it; just flagging it in case the user meant original recipes.

### 2. Near-duplicates

- **NA-2 Strawberry Lime vs NA-12 Strawberry Lemonade.** Both are strawberry plus citrus plus syrup. Keep both (one is a twin, one is a listed classic). To set them apart, make NA-12 the lemony one: use the lemon-zest syrup method from NA-9 for its 24 oz syrup.
- **NA-1 Virgin Piña Colada vs NA-6 Pineapple Orange Coconut** (and ALC-3 vs ALC-6). Both pairs are pineapple plus cream of coconut, but all four are fixed by the plan (two classics and their twins). The orange and nutmeg are enough difference; no change.
- **ALC-11 Lemon Drop vs ALC-17 Limoncello Basil.** Both are vodka and lemon. Basil and limoncello make the second herbal and candied-lemon; acceptable.
- **Tequila-and-lime cluster:** margarita, mango margarita, blood orange reposado, paloma and mezcal pineapple are five lime-and-agave drinks out of 30. Each has its own fruit, so I'd keep them, but no more should be added.
- Six alcoholic recipes land at exactly 10.2% ABV. That's not a problem, just a sign they were tuned to the same target.

### 3. No-brown-liquor rule

- **Violation: ALC-28 uses Chambord, which is made with cognac.** Fix given above.
- **Loophole: ALC-14 says "Cointreau or orange curaçao".** Some curaçaos, including the one most often recommended for Mai Tais, are cognac-based. Fix given above.
- **Loophole: ALC-27 "store-bought eggnog"** could be read as a pre-spiked bottle (several are whiskey-based). Fix given above.
- **Checker gap (for the coordinator; I didn't touch code):** `BANNED` in `tools/slushies.js` doesn't include `chambord`, so the test passed it. Consider adding `chambord`. Also note that `BANNED` scans `i`, `d`, `no` and `de`, so writers can't name a banned bottle even as a warning ("not Grand Marnier"); they should phrase substitutions positively ("Cointreau or triple sec only").
- **Checked and fine:** all rums (white, gold, dark, navy, spiced, RumChata), reposado and mezcal, Kahlúa (rum-based), Cointreau and triple sec, amaretto, crème de cacao, crème de menthe, peach schnapps, Aperol, Campari, sweet vermouth (fortified wine), limoncello, elderflower liqueur. Sangria correctly drops its traditional brandy for Cointreau, and the Amaretto Sour correctly swaps bourbon for vodka.

### 4. Allergens and caffeine

- **Covered well:** coconut (all six coconut recipes), dairy, tree nuts (Mai Tai orgeat, Amaretto Sour, Toasted Almond), eggs (eggnog), wheat/gluten (shandy, wafer topping), honey under age 1, kiwi sensitivity, grapefruit with medications (NA-28), caffeine-free root beer brands.
- **Gaps:**
  - ALC-9 Paloma: add the grapefruit-medication line NA-28 has.
  - ALC-15 Espresso Martini: give a caffeine number (about 80 mg per glass); it's the most caffeinated drink in either file.
  - NA-19 Vietnamese: update to about 100 mg after the brewing fix.
  - NA-20 Chai: "about 25–45 mg depending on the brand".
  - Food dyes: only Blue Raspberry mentions coloring. Grenadine, maraschino cherries, green crème de menthe and blue syrup all use dyes (Red 40, Blue 1, Yellow 5). Optional, one short line each, if anyone in the family avoids dyes.
- **For the UI chat:** non-alcoholic slushies can appear in the side, breakfast and lunch pickers, which kids may browse. "Arnold Palmer" and "Vanilla Chai" don't sound caffeinated. A small "caffeine" chip on cards (driven by the same `CAFFEINE` regex the tool already uses) would prevent a surprise.

### 5. Kid twins taste like their grown-up versions

All six pairs pass. ALC-2/NA-2 (daiquiri) and ALC-4/NA-4 (mojito) are almost ingredient-for-ingredient, with rum swapped for water. Mango and Painkiller replace the orange liqueur or rum with OJ and water and keep the same fruit, citrus and garnish. The piña colada kid version adds coconut milk and is a bit creamier; the No-Rita adds limeade concentrate for the "margarita mix" taste. Both read as the same drink. The rims and garnishes match across pairs, which kids will notice.

### 6. Pour sizes against ABV

Most recipes pour about one standard drink (0.93–1.18). Eight pour more:

| Recipe | ABV | Now | Std now | Change to | Std after | Servings after |
|---|---|---|---|---|---|---|
| ALC-16 Long Island | 17.4 | 5 oz | 1.45 | 4 oz | 1.16 | 23 |
| ALC-12 Negroni | 13.9 | 6 oz | 1.39 | 5 oz | 1.16 | 18 |
| ALC-14 Mai Tai | 16.5 | 5 oz | 1.38 | 4 oz | 1.10 | 23 |
| ALC-11 Lemon Drop | 13.6 | 6 oz | 1.36 | 5 oz | 1.13 | 18 |
| ALC-15 Espresso Martini | 16.2 | 5 oz | 1.35 | 4 oz | 1.08 | 23 |
| ALC-13 Hurricane | 15.7 | 5 oz | 1.31 | 4 oz | 1.05 | 23 |
| ALC-17 Limoncello Basil | 15.3 | 5 oz | 1.28 | 4 oz | 1.02 | 23 |
| ALC-22 Red Sangria | 9.5 | 8 oz | 1.27 | 6 oz | 0.95 | 15 |

**Rule of thumb for the writers:** under 9% → 8 oz; 9–12% → 6 oz; 12–15% → 5 oz; over 15% → 4 oz. Each change touches `s`, the "about N oz each" step and the `nu` serving count. The `no` line on the strong ones ("the pours are small on purpose") is true only after this change.

### 7. Carbonation: one standard flattening step

The plan's rule is that carbonation goes in flat. NA-15 Root Beer Float does this properly (whisk, then an hour in the fridge until no bubbles rise). Five alcoholic recipes only "stir gently until the bubbles die down": **ALC-10 (prosecco), ALC-16 (cola), ALC-21 (beer), ALC-23 (prosecco), ALC-29 (ginger beer).** Use this wording in all six:

> Pour the [prosecco / beer / cola / ginger beer] slowly down the side of a large bowl (it will foam). Whisk gently for 1–2 minutes, then refrigerate it uncovered for at least 1 hour, stirring once or twice, until stirring raises no bubbles. Or open the bottles or cans and refrigerate them overnight. Carbonation must not go in the machine.

(The machine-facts chat could not confirm a carbonation rule in the manual, so this follows the plan's precaution.)

### 8. Hot ingredients

The manual's safety text says not to add hot ingredients. Every syrup, tea and coffee is cooled before mixing, which is good. Two recipes heat a large share of the base and then allow only "at least 1 hour" to chill: **NA-16 Frozen Hot Chocolate** and **NA-27 Maple Cinnamon Cider**. Fixes are given above ("fridge-cold, at least 4 hours or overnight; never pour a warm base into the machine").

### 9. Sugar-table values in `tools/slushies.js`

Most values check out against typical labels and USDA data (simple and rich syrup by dissolved volume, agave, Torani syrups, cream of coconut, condensed milk, juices, sodas, Cointreau, Kahlúa, Aperol, Campari, limoncello, eggnog). Two are noticeably high:

| Key | Table | Suggested | Why | Effect |
|---|---|---|---|---|
| `strawberry puree` | 2.2 g/oz | **1.5 g/oz** | USDA strawberries are about 4.9 g sugar per 100 g, which is 1.5 g per fl oz of purée. 2.2 is about 45% high. | Sugar drops about 1 point: NA-2 15.8 → 14.8, NA-12 16.1 → 15.3, ALC-2 14.8 → 13.9, ALC-7 13.7 → 13.3. All still fine. |
| `vanilla ice cream` | 6.5 g/oz at density 0.85 | **about 5.3 g/oz** at 0.85 | 6.5 g/oz at 0.85 g/ml means 26% sugar by weight; vanilla ice cream is about 20–22%. | NA-13 15.6 → 14.4, NA-15 14.7 → 13.3, NA-17 15.3 → 14.0. Still fine. |

A minor one: `heavy cream` at 0.4 g/oz is low (cream has about 3% lactose, about 0.9 g/oz), but no recipe uses it.

**Ice cream volume:** the three ice cream recipes measure softened ice cream by the cup. Softened ice cream still holds a lot of air, so it melts down to noticeably less liquid, and the batch lands under 92 oz (probably 80–86 oz). That's safe for the machine (its minimum is about 24 oz) but gives fewer servings. Easy fix for NA-13, NA-15 and NA-17: after the whisking step, add "Top up with cold milk to 11 1/2 cups (92 oz)."

### 10. Things a family might find confusing

- **Preset names are unconfirmed.** Every alcoholic recipe says "Select Spiked Slush", and the NA ones name Slush, Frappé, Milkshake and Frozen Juice. The machine-facts chat found a snippet suggesting the US panel may read "Frozen Cocktail" and "Frozen Cocktail Max" instead. Someone with the machine should check the panel before merge; if it differs, it's a find-and-replace in both files plus `PRESETS_NA` and `PRESETS_ALC`.
- **"Measure the purée including the water" steps** (NA-5, NA-17, and loosely ALC-5) are the most likely to go wrong in a real kitchen. Fixes are given above.
- **Bottle and can counts** should match what the shopping list shows: NA-15's "two 2-liter bottles" is wrong; the others (Aperol one bottle, two bottles of rosé, red wine and prosecco, five beers, two cans of lemonade concentrate) check out.
- **Lime and lemon counts are generous but fine** (about 1 oz per lime, 1 1/2 oz per lemon). Several recipes need 10–16 limes; a note in the README or `no` that bottled 100% lime juice works in a pinch would save a store run, though fresh is better.
