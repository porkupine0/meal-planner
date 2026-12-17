# Slushies numbers audit (Dec 17, 2026)

**Status: 60 of 60 recipes audited so far (complete).** Independent check of every number a family relies on, on `claude/slushies-int` at `c00d3e4`. No recipe or code file was edited; this document is the only output.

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
| NA-16 | Frozen Hot Chocolate | 92 / 92 | none | 17.2 / 17.18 | 11×8 oz / 11.50, want 8 | 335 vs 320 (+5%); 53 g vs 47 g (+12%) | Frappé | note: cocoa not in `mix` |
| NA-17 | Banana Pudding Milkshake | 92 / 92 | none | 14 / 14.01 | 11×8 oz / 11.50, want 8 | 280 vs 282 (-1%); 42 g vs 36 g (+16%) | Milkshake | pass |
| NA-18 | Mocha Frappé | 92 / 92 | none | 16.8 / 16.84 | 11×8 oz / 11.50, want 8 | 250 vs 223 (+12%); 51 g vs 45 g (+12%) | Frappé | pass |
| NA-19 | Vietnamese Coffee Frappé | 92 / 92 | none | 16.3 / 16.30 | 11×8 oz / 11.50, want 8 | 280 vs 265 (+6%); 43 g vs 43 g (-1%) | Frappé | pass |
| NA-20 | Vanilla Chai Frappé | 92 / 92 | none | 14.8 / 14.77 | 11×8 oz / 11.50, want 8 | 195 vs 204 (-4%); 39 g vs 39 g (+1%) | Frappé | note: vanilla not in `mix` |
| NA-21 | Cranberry Orange Slush | 92 / 92 | none | 14.6 / 14.61 | 11×8 oz / 11.50, want 8 | 170 vs 160 (+6%); 42 g vs 38 g (+9%) | Slush | pass |
| NA-22 | Peach Melba Slush | 92 / 92 | none | 15 / 15.01 | 11×8 oz / 11.50, want 8 | 175 vs 184 (-5%); 45 g vs 45 g (+1%) | Slush | pass |
| NA-23 | Tropical Punch Slush | 92 / 92 | none | 14.1 / 14.06 | 11×8 oz / 11.50, want 8 | 165 vs 156 (+6%); 42 g vs 37 g (+13%) | Slush | pass |
| NA-24 | Cucumber Melon Slush | 92 / 92 | none | 15.7 / 15.72 | 11×8 oz / 11.50, want 8 | 175 vs 185 (-6%); 45 g vs 45 g (+0%) | Slush | pass |
| NA-25 | Kiwi Apple Slush | 92 / 92 | none | 15.5 / 15.46 | 11×8 oz / 11.50, want 8 | 190 vs 180 (+6%); 48 g vs 43 g (+11%) | Slush | pass |
| NA-26 | Blueberry Pomegranate Slush | 92 / 92 | none | 14.9 / 14.91 | 11×8 oz / 11.50, want 8 | 175 vs 170 (+3%); 44 g vs 41 g (+7%) | Slush | pass |
| NA-27 | Maple Cinnamon Cider Slush | 92 / 92 | none | 14.9 / 14.93 | 11×8 oz / 11.50, want 8 | 175 vs 166 (+6%); 43 g vs 39 g (+9%) | Slush | pass |
| NA-28 | Ruby Grapefruit Honey Slush | 92 / 92 | none | 15.1 / 15.11 | 11×8 oz / 11.50, want 8 | 175 vs 165 (+6%); 44 g vs 40 g (+11%) | Slush | pass |
| NA-29 | Hibiscus Raspberry Slush | 92 / 92 | none | 15.5 / 15.48 | 11×8 oz / 11.50, want 8 | 180 vs 177 (+2%); 46 g vs 44 g (+5%) | Slush | pass |
| NA-30 | Ginger Pear Slush | 92 / 92 | none | 14.9 / 14.89 | 11×8 oz / 11.50, want 8 | 175 vs 164 (+7%); 44 g vs 39 g (+12%) | Slush | note: syrup yield |
| ALC-1 | Frozen Margarita | 94 / 94 | 10.2 / 10.21 | 14.6 / 14.63 | 15×6 oz / 15.66, want 6 | 220 vs 219 (+1%); 28 g vs 28 g (-1%) | Spiked Slush | pass |
| ALC-2 | Frozen Strawberry Daiquiri | 94 / 94 | 7.7 / 7.66 | 13.9 / 13.88 | 11×8 oz / 11.75, want 8 | 270 vs 271 (+0%); 39 g vs 40 g (-2%) | Spiked Slush | pass |
| ALC-3 | Frozen Piña Colada | 92 / 92 | 7 / 6.96 | 17.7 / 17.67 | 11×8 oz / 11.50, want 8 | 350 vs 331 (+6%); 48 g vs 46 g (+3%) | Spiked Slush | pass |
| ALC-4 | Frozen Mojito | 94 / 94 | 7.7 / 7.66 | 13.6 / 13.60 | 11×8 oz / 11.75, want 8 | 250 vs 252 (-1%); 36 g vs 36 g (+0%) | Spiked Slush | pass |
| ALC-5 | Mango Margarita Slush | 94 / 94 | 8.5 / 8.51 | 15.1 / 15.06 | 11×8 oz / 11.75, want 8 | 290 vs 298 (-3%); 41 g vs 44 g (-6%) | Spiked Slush | pass |
| ALC-6 | Painkiller Slush | 92 / 92 | 8.2 / 8.22 | 15.6 / 15.58 | 11×8 oz / 11.50, want 8 | 330 vs 315 (+5%); 42 g vs 41 g (+4%) | Spiked Slush | pass |
| ALC-7 | Frosé | 94 / 94 | 6.4 / 6.38 | 13.3 / 13.30 | 11×8 oz / 11.75, want 8 | 245 vs 237 (+3%); 39 g vs 37 g (+7%) | Spiked Slush | pass |
| ALC-8 | Bushwhacker Slush | 92 / 92 | 11.3 / 11.30 | 18.5 / 18.52 | 15×6 oz / 15.33, want 6 | 325 vs 316 (+3%); 36 g vs 35 g (+1%) | Spiked Slush | note: Kahlúa sugar value |
| ALC-9 | Frozen Paloma | 94 / 94 | 8.5 / 8.51 | 16.2 / 16.19 | 11×8 oz / 11.75, want 8 | 295 vs 296 (+0%); 44 g vs 43 g (+2%) | Spiked Slush | pass |
| ALC-10 | Frozen Aperol Spritz | 94 / 94 | 8.8 / 8.78 | 14 / 13.98 | 11×8 oz / 11.75, want 8 | 275 vs 270 (+2%); 39 g vs 37 g (+6%) | Spiked Slush | pass |
| ALC-11 | Lemon Drop Slush | 94 / 94 | 13.6 / 13.62 | 15.7 / 15.68 | 18×5 oz / 18.80, want 5 | 220 vs 218 (+1%); 25 g vs 25 g (-2%) | Spiked Slush | pass |
| ALC-12 | Frozen Negroni | 92 / 92 | 13.9 / 13.91 | 15.3 / 15.28 | 18×5 oz / 18.39, want 5 | 215 vs 213 (+1%); 25 g vs 24 g (+4%) | Spiked Slush | pass |
| ALC-13 | Frozen Hurricane | 92 / 92 | 15.7 / 15.65 | 13.5 / 13.49 | 23×4 oz / 23.00, want 4 | 170 vs 171 (+0%); 17 g vs 17 g (+3%) | Spiked Slush Max | pass |
| ALC-14 | Frozen Mai Tai | 92 / 92 | 16.5 / 16.52 | 14.8 / 14.82 | 23×4 oz / 23.00, want 4 | 180 vs 182 (-1%); 18 g vs 18 g (-2%) | Spiked Slush Max | **flag**: syrup line leaves 1/4 cup over |
| ALC-15 | Espresso Martini Slush | 94 / 94 | 16.2 / 16.17 | 16.1 / 16.11 | 23×4 oz / 23.50, want 4 | 190 vs 189 (+0%); 20 g vs 20 g (-1%) | Spiked Slush Max | note: Kahlúa sugar; caffeine unverified |
| ALC-16 | Frozen Long Island Iced Tea | 92 / 92 | 17.4 / 17.39 | 15 / 14.96 | 23×4 oz / 23.00, want 4 | 185 vs 189 (-2%); 18 g vs 18 g (-2%) | Spiked Slush Max | pass |
| ALC-17 | Limoncello Basil Slush | 94 / 94 | 15.3 / 15.32 | 14.1 / 14.08 | 23×4 oz / 23.50, want 4 | 175 vs 174 (+1%); 18 g vs 18 g (+2%) | Spiked Slush Max | note: 15.3% is 0.2 over the preset line |
| ALC-18 | Smoky Pineapple Mezcal Slush | 94 / 94 | 10.2 / 10.21 | 14.4 / 14.39 | 15×6 oz / 15.66, want 6 | 220 vs 220 (+0%); 28 g vs 28 g (+0%) | Spiked Slush | pass |
| ALC-19 | Blood Orange Reposado Slush | 94 / 94 | 10.2 / 10.21 | 13.8 / 13.85 | 15×6 oz / 15.66, want 6 | 215 vs 215 (+0%); 27 g vs 27 g (+1%) | Spiked Slush | pass |
| ALC-20 | Horchata Reposado Slush | 92 / 92 | 10.2 / 10.22 | 17.2 / 17.17 | 15×6 oz / 15.33, want 6 | 295 vs 294 (+0%); 33 g vs 33 g (+1%) | Spiked Slush | note: RumChata sugar; syrup yield |
| ALC-21 | Lemon Shandy Slush | 94 / 94 | 5.7 / 5.74 | 14.6 / 14.59 | 11×8 oz / 11.75, want 8 | 265 vs 240 (+10%); 45 g vs 39 g (+14%) | Spiked Slush | pass |
| ALC-22 | Red Sangria Slush | 94 / 94 | 9.5 / 9.47 | 14.8 / 14.85 | 15×6 oz / 15.66, want 6 | 220 vs 214 (+3%); 31 g vs 29 g (+7%) | Spiked Slush | note: 9.5% is 0.5 over the pour line |
| ALC-23 | Peach Bellini Slush | 94 / 94 | 5.9 / 5.87 | 14 / 13.95 | 11×8 oz / 11.75, want 8 | 245 vs 241 (+2%); 40 g vs 39 g (+3%) | Spiked Slush | pass |
| ALC-24 | Amaretto Sour Slush | 94 / 94 | 11.7 / 11.74 | 15.5 / 15.51 | 15×6 oz / 15.66, want 6 | 240 vs 242 (-1%); 30 g vs 30 g (-1%) | Spiked Slush | pass |
| ALC-25 | Toasted Almond Slush | 92 / 92 | 11.8 / 11.83 | 16.6 / 16.63 | 15×6 oz / 15.33, want 6 | 315 vs 315 (+0%); 32 g vs 32 g (+1%) | Spiked Slush | note: Kahlúa sugar value |
| ALC-26 | Frozen Grasshopper | 92 / 92 | 8.3 / 8.35 | 15.3 / 15.27 | 11×8 oz / 11.50, want 8 | 375 vs 376 (+0%); 40 g vs 40 g (+1%) | Spiked Slush | pass |
| ALC-27 | Spiced Rum Eggnog Slush | 92 / 92 | 10.2 / 10.22 | 14.7 / 14.75 | 15×6 oz / 15.33, want 6 | 310 vs 301 (+3%); 28 g vs 28 g (+1%) | Spiked Slush | pass |
| ALC-28 | Blackberry Bramble Slush | 94 / 94 | 10.4 / 10.38 | 14.1 / 14.13 | 15×6 oz / 15.66, want 6 | 225 vs 232 (-3%); 28 g vs 31 g (-9%) | Spiked Slush | note: liqueur choice |
| ALC-29 | Cranberry Mule Slush | 94 / 94 | 10.2 / 10.21 | 14 / 13.97 | 15×6 oz / 15.66, want 6 | 215 vs 215 (+0%); 27 g vs 27 g (+0%) | Spiked Slush | **flag**: ginger beer can count |
| ALC-30 | Elderflower Cucumber Gin Slush | 94 / 94 | 10.6 / 10.64 | 14.1 / 14.14 | 15×6 oz / 15.66, want 6 | 220 vs 223 (-1%); 28 g vs 28 g (+0%) | Spiked Slush | note: elderflower sugar value |

## Flags and notes, with the exact correction

### NA-14 Concord Grape Slush: flag
Line `[0]` reads "178 tbsp (89 oz) 100% Concord grape juice … (one 64-oz bottle plus about 3 cups)". 178 tbsp is arithmetically 89 oz but nobody measures grape juice in tablespoons, and "64 oz plus about 3 cups" is 88 oz, not 89. Replace with **"11 1/8 cups (89 oz) 100% Concord grape juice, such as Welch's, chilled (one 64-oz bottle plus 3 1/8 cups)"** and the lemon line with **"3/8 cup (3 oz) fresh lemon juice (about 2 lemons)"**. Totals stay 89 + 3 = 92 oz; `mix` unchanged.

### NA-16 Frozen Hot Chocolate: note
`i[0]` "1/3 cup unsweetened cocoa powder" and `i[5]` vanilla/salt are in `i` but not in `mix`. They are dry and dissolve into the milk (about 1 oz of volume, under 1 g of sugar), so the 92 oz and 17.2% are unaffected. No change needed. `nu` carbs are +12% over my estimate (cocoa fiber is not counted as sugar); inside the 25% limit.

### NA-20 Vanilla Chai Frappé: note
`i[3]` "1 tbsp vanilla extract" is 0.5 oz and is not in `mix` or the 92 oz total (batch would be 92.5 oz; sugar unchanged). Harmless; if exactness matters, either drop 1/2 oz of milk or leave as is.

### NA-30 Ginger Pear Slush: note
`i[1]` "1 1/2 cups (12 oz) ginger syrup (1 cup each of sugar and water, simmered with the ginger…)". 1 cup sugar + 1 cup water makes about 12 oz, but a 10-minute simmer plus the ginger soaking up liquid leaves nearer 10–11 oz. Add to step 1: **"Top up with water to 1 1/2 cups (12 oz) after straining."** (Same wording point applies to ALC-20 cinnamon syrup and ALC-29 ginger syrup.)

### ALC-8 Bushwhacker Slush: note
All numbers match. The `coffee liqueur` table entry (10.7 g/oz) looks low against label and USDA figures (14.7–16 g per fl oz; see "SUGAR table check"). With 15 g/oz the sugar is about 19.5% instead of 18.5%, which stays well inside the rules.

### ALC-14 Frozen Mai Tai: flag
`i[5]` reads "1 1/4 cups (10 oz) simple syrup (1 cup sugar dissolved in 1 cup hot water, cooled; makes about 1 1/2 cups)". The batch needs 10 oz, but the line and step 1 never say to set the extra 2 oz aside; a cook who pours in all of it makes a 94 oz batch at 16.2% ABV and 15.6% sugar (still legal, but not the numbers on the card). Change `i[5]` to **"1 1/4 cups (10 oz) simple syrup (1 cup sugar dissolved in 1 cup hot water makes about 1 1/2 cups; measure out 1 1/4 cups and save the rest)"** and step 1 to **"…then cool it completely. Measure out 1 1/4 cups (10 oz) for the batch."** `mix` unchanged.

### ALC-15 Espresso Martini Slush: note
Numbers match. (1) `coffee liqueur` at 15 g/oz instead of 10.7 would give about 18.3% sugar instead of 16.1% (16 oz of it) and about 23 g carbs per serving instead of 20 (+13%, still inside 25%). (2) The `no` line says "about 80 mg caffeine per 4–5 oz glass". I could not verify it: it depends on the concentrate brand (24 oz of concentrate in a 94 oz batch is about 1 oz of concentrate per 4 oz glass), and many concentrates are about 30–40 mg per fl oz. Consider "about 40–80 mg depending on the concentrate".

### ALC-17 Limoncello Basil Slush: note
Numbers match (15.32% rounds to 15.3 → Spiked Slush Max, 4 oz pours). But 60-proof limoncello is a high-end bottle: Pallini and Luxardo are about 52–54 proof. With 52-proof limoncello the ABV is 13.96% (Spiked Slush, 5 oz pours). The `no` line already says a different proof changes the ABV; add to it: **"If your limoncello is under 59-proof, the batch drops below 15.1% ABV: use Spiked Slush and 5 oz pours."** (Threshold: 32 oz × L% + 12 oz × 40% ≥ 15.1% × 94 oz → L ≥ 29.8% ABV.)

### ALC-20 Horchata Reposado Slush: note
Numbers match. (1) `rumchata` is 9.0 g sugar/oz in the table; the search summary label is about 10 g sugars (16 g carbs) per 1.5 oz, i.e. 6.7 g/oz sugars, so sugar may be nearer 15.9% than 17.2% (and `nu` carbs, which use the sugar figure, are about 1–2 g low per serving). (2) Cinnamon syrup is simmered 5 minutes, so it yields a little under the stated 12 oz; add "top up with water to 1 1/2 cups (12 oz)". (3) `i[5]` vanilla (1 tsp, 0.17 oz) is not in `mix`; negligible.

### ALC-22 Red Sangria Slush: note
Numbers match. The 6 oz pour (9–12%) depends on the stated 13% wine. A 12% bottle gives 8.9% ABV, which the rule maps to 8 oz pours. The `no` line could add: "With 12% wine the batch is 8.9% ABV: pour 8 oz."

### ALC-25 Toasted Almond Slush: note
Numbers match. With Kahlúa at 15 g/oz the sugar is about 18.8% instead of 16.6% and carbs about 36 g per serving instead of 32 (+12%); both inside the rules.

### ALC-28 Blackberry Bramble Slush: note
Numbers match. `mix[1]` is named "blackberry liqueur" but uses the `raspberry liqueur` sugar key (12 g/oz), and the line allows a swap to Razzmatazz (30-proof, 15%) which would give 10.3% instead of 10.4%. No change needed; mention only so the line is not read as an exact figure.

### ALC-29 Cranberry Mule Slush: flag
`i[2]` reads "2 1/2 cups (20 oz) ginger beer (about two 12-oz cans)". Two 12-oz cans are 24 oz, not 20 oz. A cook who opens both and pours both in makes a 98 oz batch at 9.8% ABV (over the 96 oz limit). Change to **"2 1/2 cups (20 oz) ginger beer (one and two-thirds 12-oz cans: open two, flatten, measure 20 oz and keep the rest for the glass)"** and step 2 to **"…Measure 2 1/2 cups (20 oz) of the flat ginger beer."** Also: the ginger syrup is simmered 10 minutes, so the line's "measure 1 3/4 cups" instruction is the right one and should be kept (see NA-30 for the same top-up wording).

### ALC-30 Elderflower Cucumber Gin Slush: note
Numbers match. The `elderflower liqueur` entry (5.3 g/oz) is the producer's 180 g/L; retailer and government labels give about 340–380 g/L (about 10 g/oz). At 10 g/oz sugar is about 15.8% rather than 14.1% and carbs about 31 g instead of 28 g per serving (+11%).

## Set-level results

**Flagged (need a correction): 3 of 60.** NA: 1 of 30 (NA-14). ALC: 2 of 30 (ALC-14, ALC-29). **Notes (numbers correct, worth knowing): 11** (NA-16, NA-20, NA-30; ALC-8, ALC-15, ALC-17, ALC-20, ALC-22, ALC-25, ALC-28, ALC-30). The other 46 pass with nothing to add.

What passed for all 60 recipes:

- **Batch size:** every recipe recomputes to 92 or 94 oz (limit 88–96), and the stored oz equals the `i` lines and `mix`.
- **ABV (30 ALC):** every stored `abv` equals the ABV recomputed from the `i` proofs to 0.1% (largest rounding gap 0.00 after rounding; unrounded values range 5.74–17.39). Every proof on an `i` line equals 2 × the `mix` abv (RumChata 27.5-proof = 13.75%, spiced rum 70-proof = 35%, Campari 48-proof = 24%, Aperol 22-proof = 11%, limoncello 60-proof = 30%).
- **Sugar:** every stored `sug` equals the sugar % recomputed from the `i` lines with the table to 0.1 (lowest 13.3%, so no recipe is near the 6% floor or the 10% warning).
- **`mix` vs `i`:** every `mix` item points at the right `i` line with the same oz and the same ingredient; nothing in `mix` is missing from `i`. The only `i` items with no `mix` entry are zest, mint/basil leaves, spices, salt and vanilla extract (at most 0.5 oz each, under 0.6% of any batch) and cocoa powder in NA-16 (dry; dissolves).
- **Cup vs oz:** no line disagrees with its cup measure (checked all lines, including "plus 2 tbsp" forms). The only wording problem is NA-14's tablespoons.
- **Presets:** all 30 ALC presets match the ABV (the three Spiked Slush Max recipes just over 15.0 are ALC-13 at 15.65, ALC-17 at 15.32 and ALC-15 at 16.17; ALC-14 and ALC-16 are 16.5 and 17.4). NA presets are all Slush, Frappé, Milkshake or Frozen Juice.
- **Servings and pour:** every pour P follows the rule for its recomputed ABV; every "About N servings" is the whole number of P-oz pours in the batch (rounded down, so it is always at most 6% under batch ÷ P, e.g. ALC-2 11.75 → 11); the dispense step's "about P oz each" equals P in all 30 ALC recipes; `nu`'s "1 of N servings" equals N in all 60.
- **Nothing hot goes in:** every syrup, tea, coffee, mulled cider and the NA-16 warm milk is cooled or refrigerated before the vessel. **Carbonation:** root beer (NA-15), prosecco (ALC-10, ALC-23), cola (ALC-16), beer (ALC-21) and ginger beer (ALC-29) are flattened first; club soda and other fizz are only added in the glass.
- **Directions arithmetic:** every "divided" or "measure N cups" step adds back to its ingredient line (NA-5 and NA-17 now count the cup of water or milk correctly). Syrup yields are physically plausible except the leftover in ALC-14, the can count in ALC-29, and the simmered syrups noted at NA-30.
- **Nutrition:** all `nu` calories and carbs are within ±25% of my estimate (range for kcal −8% to +17%, carbs −9% to +16%). The two largest are NA-1 and NA-6 (+17% kcal) and NA-17 (+16% carbs), all from my estimate being low on coconut fat and banana fiber, not from `nu` errors: Coco López is 5–6 g fat per fl oz on its label, which reproduces NA-1's 14 g fat. The alcoholic `nu` values match to within 6% except ALC-21 (+10% kcal, +14% carbs; my estimate counts no sugar in the beer).
- **Caffeine labels:** the NA tea, coffee and chai recipes and ALC-8, ALC-15 and ALC-25 all say so. Spot check of NA-11 (about 30 mg: 8 tea bags in 92 oz, 8 oz serving) and NA-18 (about 50 mg) is consistent; ALC-15 is flagged as a note.

## SUGAR table check against label values

Provenance: *search* = web search summary run Dec 17 (retailer or database listings, not an opened manufacturer page); *known* = a label or USDA figure I know, not looked up today. "Off" means more than about 15% away from the label figure.

| Table key | Table (g/oz, density) | Label or reference (g/fl oz) | Source | Off by | Verdict and suggested value |
|---|---|---|---|---|---|
| `coffee liqueur` (Kahlúa) | 10.7, 1.10 | 14.7 (CalorieKing, 1 fl oz); 16.0 (24 g per 1.5 oz); USDA generic 53-proof 16.2; 1 fl oz = 34.8 g (density 1.18) | search | −27% to −34% | **Off.** Use **15.0 g/oz, density 1.18.** Used in ALC-8, 15, 25 (sugar +0.9, +2.1, +2.2 points). US bottles are still 20% ABV / 40 proof per Kahlúa's US page and retailer listings (16% bottles are sold in the UK and Canada); at 16% ALC-15 would be 15.5%, ALC-25 11.1%, ALC-8 10.8%, so no preset or pour changes. |
| `grenadine` | 26.0, 1.30 | Rose's: 20 g per 2 tbsp (1 fl oz), 80 kcal; 18 g on the 25-oz bottle | search | +30% | **Off.** Use **20.0 g/oz, density 1.25.** Used in NA-23 and ALC-13 (sugar −1.1 and −1.2 points: NA-23 14.1 → 12.9, ALC-13 13.5 → 12.3; `nu` carbs about 8–10% high). |
| `flavoring syrup` (Torani-style) | 19.0, 1.28 | Torani raspberry 22 g per 1 fl oz (90 kcal), vanilla 23; blue raspberry and cherry not found | search | −14% to −17% | **Borderline off.** Use **22.0 g/oz.** Used in NA-7 and NA-8 (+1.2 and +1.6 points; NA-8 15.0 → 16.8). |
| `rumchata` | 9.0, 1.05 | 1.5 oz: 140 kcal, 16 g carbs, **10 g sugars** (6.7 g/oz sugars, 10.7 g/oz carbs) | search | +35% vs sugars; −16% vs carbs | **Off if sugars are what the tool means.** Use **6.7 g/oz.** ALC-20 17.2 → 15.9. Its `nu` carbs would then be about 1–2 g higher than the sugar-only figure. |
| `elderflower liqueur` (St-Germain) | 5.3, 1.05 | Producer figure 180 g/L (5.3 g/oz) vs retailer and government labels 340–380 g/L (about 10 g/oz) | search | 0% vs producer; −47% vs labels | **Sources disagree by 2×.** Table matches the low one. Safer: **10.0 g/oz.** ALC-30 14.1 → 15.8. |
| `chai concentrate` | 3.5, 1.04 | Tazo Classic: 24 g per 3/4 cup (6 fl oz) = 4.0 g/oz (the table comment "8 fl oz = 25 g" misreads the 3/4-cup serving) | search | −12% | Within tolerance; update to **4.0** and fix the comment. NA-20 14.8 → 15.5. |
| `cream of coconut` | 19.0, 1.20 | Coco López 2 tbsp (39 g) = 18 g sugar, 130 kcal, 5–6 g fat | search | +5% (sugar); density 1.32 vs 1.20 (+10%) | OK. Optionally **18.0, 1.30.** NA-1, NA-6, ALC-3, ALC-6, ALC-8 drop 0.6–0.9 points. |
| `frozen lemonade concentrate` | 18.0, 1.25 | Minute Maid: 27 g sugars per 1.5 fl oz = 18.0 g/oz | search | 0% | OK. (Limeade and pink lemonade share the figure; not separately checked.) |
| `eggnog` | 4.8, 1.05 | 19–20 g sugars per 1/2 cup (4 fl oz) on several store brands; 9 g fat per 1/2 cup | search | 0–4% | OK. |
| `amaretto` | 9.0, 1.08 | Third-party figures range 12–17 g per 1.5 oz (8–11.3 g/oz); no manufacturer label found | search | within range | OK, cannot narrow further. |
| `campari` | 7.0, 1.05 | Third-party figures from 11 to 26 g per 100 ml (3.3–7.7 g/oz); no manufacturer label found | search | within range | Unverified; ALC-12 only (Campari 16 oz; a swing of ±2 g/oz moves sugar about ±1 point). |
| `lemon juice`, `lime juice` | 0.3, 0.2 | USDA raw juice about 2.5 and 1.7 g sugar per 100 g = 0.77 and 0.5 g/oz | known | low by about 0.3–0.5 g/oz | Low in relative terms; at most +0.3 points in any recipe. Suggest 0.8 and 0.5. |
| `simple syrup` 16.4 / `rich simple syrup` 24.2 | – | 1 cup sugar (200 g) + 1 cup water dissolves to about 12.3 fl oz = 16.3 g/oz; 2:1 about 24 | known (physical) | 0% | OK. The recipes' stated cup yields also work out (e.g. 2 1/4 cups of each makes about 27.6 oz vs the 26–28 oz written). |
| `agave nectar` 32 / `agave syrup` 21 | – | 1 tbsp (21 g) = 16 g sugar → 32 g/fl oz; thinned 2:1 = 21 | known | 0% | OK. |
| `maple syrup` 26 | – | 1/4 cup = about 53 g sugar → 26–27 | known | 0% | OK. |
| `sweetened condensed milk` 22, `chocolate syrup` 20 | – | Eagle Brand 2 tbsp = 22 g; Hershey's 2 tbsp = about 20 g | known | 0% | OK. |
| `cola` 3.25, `cranberry juice cocktail` 3.8, `grape juice` 4.5, `pomegranate juice` 4.0, `orange juice` 2.6, `pineapple juice` 3.1, `whole milk` 1.5 | – | 39 g/12 oz; Ocean Spray 30 g/8 oz; Welch's 36 g/8 oz; POM 32 g/8 oz; 21–22 g/8 oz; 25–26 g/8 oz; 12 g/8 oz | known | within 5% | OK. `root beer` 3.4 vs A&W about 3.75 (−9%) and `grapefruit juice` 2.2 vs about 2.5 (−12%) are within tolerance. |
| fruit purées (strawberry 1.5, banana 3.7, blueberry 3.0, cherry 3.9, mango 4.3 …) | – | USDA fruit sugars per 100 g × density (strawberry 4.9, banana 12.2, blueberry 10, sweet cherry 12.8, mango 13.7) | known | within 5% | OK (the review already corrected strawberry). |
| `vanilla ice cream` 5.3 at 0.85 | – | about 21% sugar by weight (Breyers 14 g per 65 g; premium 21 g per 100 g) | known | 0% | OK as a mass fraction; the volume measure of softened ice cream is loose (see the review). |

**Effect of using the label-based values** (Kahlúa 15.0/1.18, grenadine 20.0/1.25, flavoring syrup 22, RumChata 6.7, cream of coconut 18.0/1.30, chai 4.0, elderflower 10.0, lemon 0.8, lime 0.5): the largest sugar changes are **ALC-25 +2.2, ALC-15 +2.1, NA-8 +1.8, ALC-30 +1.7, NA-7 +1.3, ALC-20 −1.3, ALC-13 −1.2, NA-23 −1.1** points; every other recipe moves less than 1 point. The lowest result would be ALC-13 at 12.3% and NA-23 at 12.9%, so **no recipe approaches the 10% warning or the 6% floor, and no ABV, preset, pour or batch size changes.** The stored `sug` and `nu` carbs are therefore within about ±2 points and ±13% of the label-based truth for every recipe; no recipe needs rework, but updating the six table entries marked "Off" or "Borderline" would make the stored numbers honest.

## Corrections in one place

| # | Recipe | Correction |
|---|---|---|
| 1 | NA-14 | `i[0]` → "11 1/8 cups (89 oz) 100% Concord grape juice … (one 64-oz bottle plus 3 1/8 cups)"; `i[1]` → "3/8 cup (3 oz) fresh lemon juice (about 2 lemons)". |
| 2 | ALC-14 | `i[5]` → "1 1/4 cups (10 oz) simple syrup (1 cup sugar dissolved in 1 cup hot water makes about 1 1/2 cups; measure out 1 1/4 cups and save the rest)"; step 1 adds "Measure out 1 1/4 cups (10 oz) for the batch." |
| 3 | ALC-29 | `i[2]` → "2 1/2 cups (20 oz) ginger beer (one and two-thirds 12-oz cans: open two, flatten, measure 20 oz and keep the rest for the glass)"; step 2 ends "Measure 2 1/2 cups (20 oz) of the flat ginger beer." |
| 4 | Table (`tools/slushies.js`) | `coffee liqueur` 10.7→15.0 (density 1.18); `grenadine` 26.0→20.0 (1.25); `flavoring syrup` 19.0→22.0; `rumchata` 9.0→6.7; `elderflower liqueur` 5.3→10.0; `chai concentrate` 3.5→4.0 and its comment. Optional: `cream of coconut` 19.0→18.0 (density 1.30), `lemon juice` 0.3→0.8, `lime juice` 0.2→0.5. Changing these means re-running the build so the stored `sug` and `nu` follow (largest shifts: ALC-25 +2.2, ALC-15 +2.1 points); no ABV, preset or pour changes. |
| 5 | Notes only | NA-30, ALC-20, ALC-29 syrup top-up wording; ALC-17 and ALC-22 pour/preset advisory lines; ALC-15 caffeine wording; NA-16/NA-20 vanilla and cocoa are not in `mix` (harmless). |
