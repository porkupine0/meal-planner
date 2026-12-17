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

<!-- NA-11..30 rows are added in later commits -->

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
