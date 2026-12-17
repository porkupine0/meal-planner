# Slushies plan (round starting Dec 17, 2026, 5 AM Central)

> Preset names were superseded on Dec 17: the panel reads Slush, Spiked, Spiked Max, Milkshake, Frozen Juice (no Frappé). See docs/slushie-machine.md.

**This round also includes the grocery-edit chat in `docs/GROCERY-QTY-PLAN.md`.** Read it too. Its "Rules for every child chat" apply to the slushies chats as well.

Two new recipe groups for the Ninja SLUSHi Max: **30 slushies** (no alcohol) and **30 alcoholic slushies**.
The coordinator session reads this file first when the scheduled run fires.

## What the user asked for (Dec 16)
- Balanced recipes with a good spread: classics and new ones, sweet, fruity, tart/acidic, creamy.
- Alcoholic ones show ABV to 0.1%, worked out by code, never by hand.
- Machine: Ninja SLUSHi Max, up to 20% alcohol.
- One full machine batch per recipe.
- **Alcohol allowed:** clear spirits (vodka, gin, blanco tequila, mezcal), aged tequila, **all rum**, wine, prosecco and other sparkling wine, beer, coffee liqueur, amaretto and other nut liqueurs, and fruit and herbal liqueurs.
- **Alcohol not allowed:** whiskey, bourbon, rye, scotch, brandy, cognac, armagnac, pisco, and **liqueurs built on them**: Baileys and other Irish cream, Grand Marnier (use Cointreau or triple sec instead), Fireball, Southern Comfort, Drambuie, B&B. RumChata is fine because it's rum-based.
- **Non-alcoholic mix:** fruit and juice slushies, creamy frappés, coffee and tea ones for adults, and kid twins of some alcoholic recipes (virgin piña colada, for example).
- Quality comes before saving tokens.
- The "chef review" is an independent AI chat acting as a professional chef and mixologist with the rubric below. **No human has reviewed these.** Say so to the user and never call it a professional review.

## Machine facts (from web search summaries, not an opened manual)
Sources: the SharkNinja support article "Alcohol Requirements – Ninja SLUSHi Max FS600 series", the FS605 owner's manual copies on manuals.plus, and the SharkNinja FS605 product pages.
- **Vessel:** 150 oz. **Max liquid fill:** 112 oz. One Target listing says 96 oz max fill, so **size every batch at 88–96 oz of liquid**, which is safe under both figures.
- **Sugar:** every input needs **at least 4.5% sugar** (older manuals say 4%). Our tool requires an **estimated ≥ 6%** for margin, and warns below 10% because those may come out icy or thin.
- **Alcohol:** **SPIKED** takes 2.8–15% ABV (one guide says 16%; use 15). **SPIKED MAX** takes up to 20%. No alcoholic recipe may be below 2.8% or above 20.0%.
- **Presets:** Slush, Spiked Slush, Spiked Slush Max, Frappé, Milkshake, Frozen Juice, and SlushAssist. The names vary by region.
- **Practical rules:** no ice; whole fruit is blended and strained into the base; carbonation is added flat or poured on top after dispensing. Verify these against the manual during the run if a search turns up specifics.

## Data shape (drafts and the final recipes)
Each recipe is an app recipe object, the same format as `recipes.json`:

```json
{"id":"new-<10 hex>","n":"Frozen Strawberry Daiquiri","k":"drink","c":[],"t":10,"h":10,"s":"About 11 servings (8 oz)",
 "r":0,"i":["..."],"d":"...","no":"","de":"...","src":"Added by Claude","u":"","nu":"Calories: ...\nProtein: ...\nCarbohydrate: ...\nFat: ...\nServing Size: 1 of 11 servings",
 "red":null,"img":false,"nw":1,
 "sl":"alc","abv":11.4,"sug":14.2,"preset":"Spiked Slush","tw":"<id of twin, optional>",
 "mix":[{"n":"white rum, 80 proof","oz":16,"abv":40},{"n":"strawberry purée","oz":24,"sug":"strawberry puree"}]}
```

- `sl` is `"na"` or `"alc"`. `abv` is for `alc` only, with one decimal. `sug` is estimated sugar %, one decimal. `preset` is the machine program to use.
- `mix` lists every liquid that goes into the vessel, in fl oz. ABV and sugar are computed from it.
- Every `mix` entry must match an ingredient line in `i`. Spirits name their proof in `i` ("80-proof vodka").
- Optional garnishes and toppers poured after dispensing are not in `mix`, and the instructions say they are optional.
- `mix` stays in `tools/slushies-src/*.json` (the source of truth). The merge script drops it from `recipes.json` but keeps `abv`, `sug` and `preset`.
- **ABV** = Σ(oz × abv) ÷ Σ oz over the whole vessel, rounded once to 0.1. There's no ice and no dilution.
- **Preset** must agree with the ABV: 2.8–15.0 → Spiked Slush; 15.1–20.0 → Spiked Slush Max; non-alcoholic → Slush, Frappé, Milkshake or Frozen Juice.
- **Sugar:** grams of sugar per fl oz come from a table in the tool. Sugar % = sugar g ÷ total weight g, with density from the table (default 1.03 g/ml).

## Files
- `tools/slushies.js`: the conversion and ABV/sugar tables, `node tools/slushies.js check <file>` (prints each recipe's ABV, sugar, volume and any problems), and `merge` (adds checked drafts to `recipes.json`).
- `tests/slushies.js`: recomputes ABV and sugar for every recipe and checks:
  - counts of 30 + 30
  - unique names, none already in the catalog
  - total volume of 88–96 oz
  - sugar estimate ≥ 6%
  - ABV between 2.8 and 20.0
  - the preset matches the ABV
  - the banned-liquor list (name and ingredient check)
  - every `mix` item appears in `i`
- `tools/slushies-src/na.json` and `tools/slushies-src/alc.json`, written by the writer chats. **Writer chats never edit `recipes.json` or `index.html`.**

## App changes (UI chat)
- **Don't add these to `CATS` or `TAGS`.** Those feed the dinner-night categories.
- Keep `k:'drink'`. The Recipe box gets two chips, **Slushies** and **Boozy slushies**, next to Sides and Desserts. They filter on `sl`. `filteredRecipes` currently hides drinks unless you search, so let these chips through. Add them to the mains-toggle list (the `['side','dessert','hidden']` line).
- Cards and the recipe modal show an **ABV chip** ("11.4% ABV") and the machine preset.
- **Alcoholic slushies never show up in the side, breakfast or lunch pickers.** The non-alcoholic ones may.
- Twins link to each other in the modal ("Kid version: …" / "Grown-up version: …").
- Add the new fields to the data-shape notes in the README.
- Check at 390 px. Bump `APP_VERSION`. Run all tests.

## Kid twins (exact names, fixed by the coordinator on Dec 17)
The writers work on separate branches, so these names are fixed here. Each recipe's `tw` holds its twin's exact name, and `merge` turns it into an id.

| Alcoholic (Writer ALC) | Kid version (Writer NA) |
|---|---|
| Frozen Piña Colada | Virgin Piña Colada Slush |
| Frozen Strawberry Daiquiri | Strawberry Lime Slush |
| Frozen Margarita | No-Rita Lime Slush |
| Frozen Mojito | Mint Limeade Slush |
| Mango Margarita Slush | Mango Lime Slush |
| Painkiller Slush | Pineapple Orange Coconut Slush |

Writers may add more pairs only by agreeing on names through the coordinator.

## Tools (built Dec 17, 5 AM)
- `node tools/slushies.js check tools/slushies-src/alc.json` prints each recipe's oz, ABV and sugar, with every error. `table` prints the sugar table. An ingredient missing from it gets a new key in `SUGAR`, with a comment saying where the number came from.
- `node tests/slushies.js --partial` runs while you're still writing; the full run needs 30 + 30.
- `tests/fixtures/alc-example.json` is a complete recipe that passes. Copy its shape: each `mix` item has `line` pointing at its `i` line, that line states "<oz> oz", and a spirit's line states its proof.

## Specialty drink slot (UI chat; the user asked on Dec 16)
**User's answer: an optional switch; when it's on, each night's card can hold a specialty drink, plus one more ("+ Add another drink"), so up to two drinks per night.** Build it on the breakfast/lunch slot pattern (`MEALS`, `mealOn`, `daySlots`, `mealLines`, `case 'meal'`).
- **Data:**
  - `day.dr1` and `day.dr2`, each `{t, r, s}` like `b` and `l`. Use two fields, not an array: `writeWeek` sends each changed field of a night separately, so two phones adding drinks to the same night both keep theirs.
  - Add `mealD: false` to `DEFAULT_SETTINGS`, with a Settings switch next to the breakfast and lunch switches.
  - Show "+ Add another drink" only after drink 1 is filled. Cap it at two.
- **Traps:**
  - **`mealOn`** is `k === 'b' ? 'mealB' : 'mealL'`, so a new key would follow the lunch switch. Change it to an explicit key-to-setting map.
  - **Hard-coded `d.b || d.l` checks** would lose a night that has only drinks. Write one helper, `hasPlan(d)`, from the slot keys and use it in `migrateWeekStart` (a drinks-only week must survive a week-start change) and in `has()` inside `flexBoundary` (Change days must carry a drinks-only night). Grep for any other `.b ||` or `d.l` checks.
  - **Picker:** for a drink slot, show only `k === 'drink'` recipes, slushies included. **Alcoholic slushies are allowed here and nowhere else** (not in the side, breakfast or lunch pickers). The slot line shows the ABV chip. A drink can also be typed as free text, like other slots.
  - **Keep drinks when the dinner changes:** Clear night, Reroll, Fill and Start this week over keep drinks the same way they keep `b` and `l`.
  - **Groceries:** `famScale` returns 1 for non-mains, so a slushie counts as one machine batch, and the batch selector works like the other slots. Check that `slotMeals`, the grocery heading and the shared menu (Send this week's menu) read sensibly with drinks.
  - **Fuel Log:** check what the `fuel` handler does with a drink slot key. If it doesn't work cleanly, hide the button for drinks.
- **Tests:**
  - `tests/drinks-smoke.js` at 390 px, with the date pinned by `page.clock.setFixedTime` (the run lands on the last night of a week, which breaks unpinned tests). Check that:
    - the switch is off by default
    - two drinks can be added and a third can't
    - the drink's ingredients appear on the list
    - Clear and Reroll keep the drinks
    - Change days moves a drinks-only night
    - a reload keeps everything
  - Sync scenario `drink-both`: two phones add `dr1` and `dr2` on the same night at the same moment, and both drinks survive.
- **README:** the switch and the slot. **Report note:** liquor shows on the grocery list but has no default Walmart product (on purpose), so it's bought separately.

## Chats (models and effort chosen for quality first)
| Chat | Task | Model / effort | Branch |
|---|---|---|---|
| Coordinator (this session) | Build `tools/slushies.js` and `tests/slushies.js` first, push, spawn the chats, verify, merge the drafts, run the final checks | Opus 5.5 | `claude/eloquent-hypatia-efg8oz` |
| UI | App changes above **and the specialty drink slot below** | Opus 5.5, high | `claude/slushies-ui` |
| Writer NA | 30 non-alcoholic slushies, including ≥ 6 kid twins of alcoholic recipes (coordinate names through the plan list below) | Opus 5.5, high | `claude/slushies-na` |
| Writer ALC | 30 alcoholic slushies | Opus 5.5, high | `claude/slushies-alc` |
| Reviewer | Independent chef and mixologist review of both drafts against the rubric, written to `docs/slushies-review.md` | Opus, high (Fable needs usage credits this account lacks) | `claude/slushies-review` |
| Fix pass | Each writer fixes the reviewer's findings in its own file | same writer chats | same branches |
| Machine facts | Runs first. Verify the Ninja SLUSHi Max facts above (max and min fill, sugar floor, ABV limits per preset, presets, rules on dairy, pulp, carbonation and caffeine) from SharkNinja pages and manual copies. Write `docs/slushie-machine.md`, saying for each fact whether it came from an opened page or a search summary. If anything differs from this plan, the coordinator updates `tools/slushies.js` limits before the writers start. | Sonnet 5.5, medium | `claude/slushies-facts` |
| Code reviewer | Independent correctness review of the UI and Grocery edit branches once they're done: sync safety, the cart and Buy counts agreeing, drinks-only nights, alcoholic drinks kept out of other pickers, regressions. Findings go to `docs/code-review-dec17.md`; the coordinator sends them back to the owning chats for fixes. It doesn't edit code. | Opus, high (Fable needs usage credits this account lacks) | `claude/round-code-review` |
| Numbers audit | After the recipe fix pass: recompute ABV and sugar for every recipe by hand from the `i` lines (not from `mix`), check that `mix` matches `i`, check servings and pour sizes, and sanity-check `nu` calories and carbs per serving against the ingredients (`tools/nutrition.js` estimator). Findings go back to the writers. | Sonnet 5.5, high | `claude/slushies-audit` |
| Grocery and Walmart matching | After the recipe fix pass: run every new ingredient line through the parser and the Walmart matcher (`node tests/grocery.js` prints them). Fix wrong aisles, bad matches (like Oaxaca matching Fiesta blend) and missing products for the non-alcoholic ingredients, by adding parser rules or Walmart defaults in index.html's Walmart sections only. Liquor stays without a Walmart product. | Opus 5.5, medium | `claude/slushies-walmart` |
| QA | After the coordinator merges everything: use the merged app like the family would, on an emulated iPhone (Playwright device), with the date pinned. Cover planning a week, the Recipe box chips, opening slushies, adding drinks to nights, editing grocery amounts, the Walmart cart link, Change days, dark mode and a reload. Report bugs with steps and screenshots in `docs/qa-dec17.md`; fixes go to the owning chat. | Opus 5.5, medium | `claude/round-qa` |

### Order (this is the authority for the run)
1. **Start, all at once:** the coordinator builds `tools/slushies.js` and `tests/slushies.js`, pushes, then starts **Machine facts**, **UI**, **Grocery edit**, **Writer NA** and **Writer ALC**. The writers don't wait for Machine facts, because the plan's limits are already the safe side of every source. A stricter rule from Machine facts goes into the fix pass.
2. **Recipe integration branch:** when both writers report, the coordinator creates `claude/slushies-int` from the base, merges both writer branches into it, pushes, and starts the **Reviewer** with `source_revision: claude/slushies-int`.
3. **Code review:** when UI and Grocery edit report, start the **Code reviewer**. It diffs `claude/slushies-ui` and `claude/grocery-qty` against the base. Send findings back to those chats for a fix pass.
4. **Recipe fix pass:** send the Reviewer's findings, plus any Machine facts changes, to the writers. When they report, merge their fixes and the **Grocery edit** branch (it carries the garlic parser fix) into `claude/slushies-int`, run `node tools/slushies.js merge` into `recipes.json`, and push. Then start **Numbers audit** and **Grocery and Walmart matching** from `claude/slushies-int`. Walmart matching must start after Grocery edit is merged, since both touch parsing. Run a second short fix pass if needed.
5. **Integrate:** merge everything into the base branch (UI, Grocery edit, `claude/slushies-int`, Walmart matching), then run the golden update and every test.
6. **QA** on the merged base branch, then fixes.
7. Advisor sign-off, archive every finished child chat, and report to the user.

### Keeping the run moving
- **Every child prompt ends with:** "When done (and after each fix pass), use `send_message` to session `session_01PZsg8qP1QLWADa3hv81YHT` with your branch, what you ran and what passed." Every child prompt also says to follow "Rules for every child chat" in `docs/GROCERY-QTY-PLAN.md`, since each chat starts cold.
- **Fallback:** the coordinator schedules a `send_later` check-in about every 25 minutes. Each check-in reads `get_session` for every child (look at `status_bucket`), advances the Order, and schedules the next one, until the report goes out.
- **Models:** pass `opus`, `sonnet`, or `claude-fable-5-2` for the Fable chats. After spawning, check each chat's `list_events` once for a `model_fallback` or an error.
- **Golden file:** the coordinator accepts only new slushie lines, the garlic lines, and the exact list of existing lines that the Walmart matching chat reports changing (with reasons). Anything else is investigated before `--update`.

A chat that finishes early stays open for fix passes and is archived only after its work is merged and signed off.


## Recipe spread (writers aim for this; the reviewer checks it)
- **Alcoholic (30):**
  - about 12 classics: frozen margarita, strawberry daiquiri, piña colada, frosé, frozen mojito, bushwhacker, painkiller, frozen paloma, mango margarita, frozen Aperol spritz, lemon drop, frozen negroni-style (gin)
  - about 18 new ones
  - flavor mix: at least 8 sweet/fruity, 8 tart/citrus, 4 creamy, 3 coffee or nut, 3 wine/prosecco/beer, 2 mezcal or aged tequila
  - ABV spread: at least 8 under 10%, at least 8 between 10 and 15%, and at least 4 Spiked Slush Max (15.1–20%)
- **Non-alcoholic (30):**
  - about 8 classics: cherry limeade, blue raspberry, lemonade, watermelon, Arnold Palmer, virgin piña colada, strawberry lemonade, creamsicle
  - at least 6 kid twins
  - at least 4 creamy frappés or milkshakes
  - at least 3 coffee or tea ones, labeled as having caffeine
  - the rest fruity, tart or new
- **Family rules:** no seafood (it doesn't come up here). Note common allergens (nuts, dairy, coconut) in `no`.

## Chef and mixologist rubric (reviewer)
For each recipe, the reviewer scores 1–5 and writes one line on each of these:
1. Balance: sweet and acid. Most fruit and citrus slushes land around 14–18% sugar with clear acidity; creamy ones can be sweeter.
2. Flavor clarity: is it a recognizable drink, does it taste like its name, does it deliver what it promises?
3. Texture risk in the machine: sugar too low means icy; sugar too high or too much alcohol means it won't freeze; dairy, pulp and carbonation handling.
4. Accuracy of classics: proportions close to accepted specs, scaled to a batch.
5. Practicality: easy-to-find ingredients, clear steps, sensible garnish.

Across the set, the reviewer also checks the spread above and looks for near-duplicates. Any recipe scoring under 4 on balance or accuracy goes back for a fix, and so does any machine-rule violation. The reviewer must not change the files; it writes findings only.

## Finish
1. All tests pass: `tests/slushies.js`, `tests/grocery.js` (new lines only, then `--update`), `tests/flex-smoke.js`, the claude-artifact smoke test, and the sync scenarios that touch settings.
2. Spot-check 5 random recipes by hand against `tools/slushies.js check`.
3. Advisor sign-off. Archive each child chat once its work is merged and signed off.
4. Report to the user. **Don't push to main without the user's OK.**
