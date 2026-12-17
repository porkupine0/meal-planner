# Slushies numbers audit (Dec 17, 2026)

**Status: 15 of 60 recipes audited so far.** Independent check of every number a family relies on, on `claude/slushies-int` at `c00d3e4`. No recipe or code file was edited; this document is the only output.

## What was checked and how

- **Recompute from the `i` lines only.** A script (not `mix`) read each ingredient line: the oz in parentheses (or the cup/tbsp measure when no oz is given), the proof ("80-proof" or "12% ABV", with proof = 2 × ABV), and a sugar key I assigned myself from the ingredient wording. Total oz, ABV = Σ(oz × abv) ÷ Σ oz, and sugar % = Σ(oz × g/oz) ÷ Σ(oz × 29.5735 × density) were then computed with the **SUGAR table in `tools/slushies.js`** and compared with the stored `abv`/`sug` and with `mix`. I also confirmed that `recipes.json` equals the source files (all 60 records identical apart from `mix`, and `tw` turned into an id).
- **Cup vs oz:** every line with both a cup/tbsp/tsp measure and an oz figure was checked (8 oz = 1 cup; 2 tbsp = 1 oz; 6 tsp = 1 oz). **Proof vs abv:** each stated proof against the `mix` abv.
- **Directions:** read each recipe's steps and added up every measured amount (divided amounts, "measure N cups", syrup/purée/infusion yields against the sugar or fruit quantities stated).
- **Servings and pour:** N from "About N servings (P oz)" against batch ÷ P; P against the pour rule (under 9% ABV → 8 oz, 9–12% → 6, 12–15% → 5, over 15% → 4); the dispense step and `nu`'s "1 of N servings".
- **Machine rules:** batch 88–96 oz, sugar ≥ 6% (warn under 10%), preset against ABV (2.8–15.0 Spiked Slush, 15.1–20.0 Spiked Slush Max; NA: Slush, Frappé, Milkshake, Frozen Juice), nothing hot going in, carbonation flattened.
- **Nutrition:** `nu` kcal and carbs per serving against a hand estimate: sugar g ÷ N × 4 kcal, plus alcohol g × 7 kcal (ethanol 0.789 g/ml), plus fat × 9 and protein × 4 for dairy, coconut, eggnog, RumChata and fruit (typical label values per fl oz), plus fiber carbs for purées. `tools/nutrition.js` was **not** used: its estimator needs `parsed-lines.json` (a Playwright run of the app's parser) and is built for the 700 dinner recipes, so a by-hand estimate from the known mix was more reliable here.
- **Provenance of the label checks:** values marked *search* come from a web search summary run on Dec 17 (retailer and database pages, not an opened manufacturer page); values marked *known* are USDA or label figures I know from memory and did not look up today. Nothing was verified from an opened manual.

**Table columns.** *oz* and *abv* and *sugar* are written **stored / recomputed**. *Servings and pour* is "N×P oz / batch ÷ P, want pour". *nu* is stored vs my estimate, with the percent difference (flag threshold ±25%). Passing means every check above passed; **note** means a number is correct but something is worth knowing; **flag** means a correction is needed (details below the table).

| # | Recipe | oz | ABV % | Sugar % | Servings and pour | nu kcal; carbs per serving | Preset | Result |
|---|---|---|---|---|---|---|---|---|
| NA-1 | Virgin Piña Colada Slush | 92 / 92 | none | 17.1 / 17.11 | 11×8 oz / 11.50, want 8 | 330 vs 282 (+17%); 52 g vs 45 g (+15%) | Slush | pass |
| NA-2 | Strawberry Lime Slush | 92 / 92 | none | 14.8 / 14.76 | 11×8 oz / 11.50, want 8 | 175 vs 174 (+1%); 45 g vs 42 g (+7%) | Slush | pass |
| NA-3 | No-Rita Lime Slush | 92 / 92 | none | 15.2 / 15.18 | 11×8 oz / 11.50, want 8 | 175 vs 163 (+7%); 44 g vs 40 g (+10%) | Slush | pass |
| NA-4 | Mint Limeade Slush | 92 / 92 | none | 14.8 / 14.82 | 11×8 oz / 11.50, want 8 | 160 vs 157 (+2%); 41 g vs 39 g (+5%) | Slush | pass |
| NA-5 | Mango Lime Slush | 92 / 92 | none | 14.1 / 14.14 | 11×8 oz / 11.50, want 8 | 155 vs 169 (-8%); 40 g vs 41 g (-2%) | Slush | pass |
| NA-6 | Pineapple Orange Coconut Slush | 92 / 92 | none | 15.2 / 15.21 | 11×8 oz / 11.50, want 8 | 235 vs 200 (+17%); 45 g vs 40 g (+13%) | Slush | pass |
| NA-7 | Cherry Limeade Slush | 92 / 92 | none | 15 / 14.99 | 11×8 oz / 11.50, want 8 | 175 vs 166 (+5%); 44 g vs 41 g (+8%) | Slush | pass |
| NA-8 | Blue Raspberry Slush | 92 / 92 | none | 15 / 15.04 | 11×8 oz / 11.50, want 8 | 170 vs 160 (+6%); 42 g vs 40 g (+6%) | Slush | pass |
| NA-9 | Classic Lemonade Slush | 92 / 92 | none | 15.9 / 15.94 | 11×8 oz / 11.50, want 8 | 170 vs 170 (+0%); 44 g vs 42 g (+4%) | Slush | pass |
| NA-10 | Fresh Watermelon Slush | 92 / 92 | none | 14.5 / 14.54 | 11×8 oz / 11.50, want 8 | 165 vs 162 (+2%); 42 g vs 40 g (+4%) | Slush | pass |
| NA-11 | Arnold Palmer Slush | 92 / 92 | none | 15.9 / 15.93 | 11×8 oz / 11.50, want 8 | 170 vs 169 (+0%); 44 g vs 42 g (+5%) | Slush | pass |
| NA-12 | Strawberry Lemonade Slush | 92 / 92 | none | 15.3 / 15.31 | 11×8 oz / 11.50, want 8 | 175 vs 175 (+0%); 45 g vs 43 g (+5%) | Slush | pass |
| NA-13 | Orange Creamsicle Milkshake | 92 / 92 | none | 14.4 / 14.36 | 11×8 oz / 11.50, want 8 | 260 vs 257 (+1%); 40 g vs 35 g (+13%) | Milkshake | pass |
| NA-14 | Concord Grape Slush | 92 / 92 | none | 13.9 / 13.93 | 11×8 oz / 11.50, want 8 | 150 vs 154 (-3%); 38 g vs 36 g (+4%) | Frozen Juice | **flag**: line 0 wording |
| NA-15 | Root Beer Float Milkshake | 92 / 92 | none | 13.3 / 13.26 | 11×8 oz / 11.50, want 8 | 230 vs 245 (-6%); 34 g vs 32 g (+7%) | Milkshake | pass |

## Flags and notes, with the exact correction

### NA-14 Concord Grape Slush: flag
Line `[0]` reads "178 tbsp (89 oz) 100% Concord grape juice … (one 64-oz bottle plus about 3 cups)". 178 tbsp is arithmetically 89 oz but nobody measures grape juice in tablespoons, and "64 oz plus about 3 cups" is 88 oz, not 89. Replace with **"11 1/8 cups (89 oz) 100% Concord grape juice, such as Welch's, chilled (one 64-oz bottle plus 3 1/8 cups)"** and the lemon line with **"3/8 cup (3 oz) fresh lemon juice (about 2 lemons)"**. Totals stay 89 + 3 = 92 oz; `mix` unchanged.

