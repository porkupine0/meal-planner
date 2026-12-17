# Code review, Dec 17 round

Independent review of two branches against base `8271b69`. No app code or tests were changed. Each finding is
labeled **CONFIRMED** (reproduced by a run or a concrete trace) or **PLAUSIBLE** (follows from the code, not reproduced).
Review-only scripts lived in a scratch folder and are not committed; the commands are given so the results can be reproduced.

---

## Branch 1: `claude/slushies-ui` (head `ae1c296`)

Tests run on this branch: `tests/drinks-smoke.js` all passed; `tests/meals-smoke.js` passed; `node tests/grocery.js`
matches the golden file; sync `drink-both` and `drink-vs-reroll` 8/8 runs with nothing lost (`MOCKFILE=fbmock2f.js`).

### U1. Two phones that both tap "Add a drink" on the same night lose one drink (Medium, CONFIRMED)
- **Where:** `mealLines` (the `free` slot), `case 'mealtext'` and the `data-choose` handler, `#plan-drink` change handler.
- **What goes wrong:** both phones render "Add a drink" with `data-slot="dr1"` (the first free slot on that phone).
  Both write `days.<night>.dr1`, so the second write replaces the first. The `drink-both` scenario passes only because it
  forces phone B to `dr2` (its own comment says so); the real button never sends a phone to `dr2` until it has seen drink 1.
  The two-field design exists to stop exactly this case, so the guarantee in the plan doesn't hold for the real flow.
- **Reproduced:** a review-only scenario where both phones click the real button (`drink-both-real`, same setup as
  `drink-both`, no slot forced) lost a drink in **6 of 8 runs** (for example "Iced tea 2026-11-15").
  The slot is also chosen when the picker *opens*: if the other phone's drink 1 arrives while this phone's picker is
  open, choosing a drink still writes `dr1` and replaces it, even though this phone already has the other drink by then.
- **Fix:** choose the slot when saving, not when the picker opens: inside the `editWeek` callback, if `m.slot` is a
  drink slot and `d[m.slot]` is already filled, use the other free one (or toast "already has two drinks"). Do the same
  in the `#plan-drink` handler (it reads `d0` outside `editWeek`). This covers every case except two writes within the
  same sync round trip. To cover that too, the first drink on a phone could go to `dr1` or `dr2` by a per-device bit
  (a random choice stored in localStorage), with the line order sorted for display. Then add the real-button variant to
  `tests/sync/scen.js`.

### U2. "Start this week over" no longer shows the setup screen, and keeps hidden slots the user can't see (Medium, CONFIRMED)
- **Where:** `case 'replan'`.
- **What goes wrong:** if any night has a breakfast, lunch or drink, the week stays saved with every dinner empty.
  The user sees seven "No match for this category" cards and **Fill open days** instead of the Step 1 to 3 setup screen
  ("What needs to be used up?", the categories, **Make my plan**). `kept` counts every slot, including ones whose
  switch is off in Settings, so a family that tried breakfast once and turned it off gets an empty plan with no visible
  reason, and a toast saying "Breakfast, lunch and drinks kept" about things that aren't on screen.
- **Reproduced:** plan a week, add a breakfast, turn "Plan breakfast too" off, then Start this week over:
  `{setup: false, fill: true, empties: 7, mealLines: 0, toast: "Week cleared. Breakfast, lunch and drinks kept."}`.
- **Is keeping b/l safe?** For data, yes: the new week is written with `writeWeek(old, new)`, so each removed dinner,
  check-off, extra (and, once merged, each `buy` number) is sent as a field delete, and Undo restores the snapshot.
  Nothing is lost that the user wanted. The cost is the screen: the user doesn't get Step 1 to 3 back and has to find
  **Fill open days** (which does still plan around "Use up first" items through `pick`). With visible slots that's a
  reasonable trade-off if the toast says so; with hidden slots it looks broken.
- **Fix:** count only slots whose switch is on (`mealOn(k)`) toward `kept`, and leave hidden ones out of the new week
  (or keep them but don't let them keep the week saved). For visible slots, either show the setup screen when a saved
  week has no dinner on any night (`!Object.values(w.days).some(d => d.rid || NOCOOK.some(...))`), with **Make my plan**
  committing over the kept slots, or add **Make my plan** to the plan actions in that state. Make the toast name what was
  actually kept ("Drinks kept").

### U3. Old app versions drop drinks (Low, PLAUSIBLE, same family as a known issue)
- A phone still on the previous version treats a drinks-only night as empty: its `migrateWeekStart` deletes a
  drinks-only week, its `flexBoundary` doesn't carry a drinks-only night, and its Clear night sends a delete for
  `dr1`/`dr2` (it rebuilds the night keeping only `b`, `l` and `note`). KNOWN-ISSUES already lists this for breakfast and
  lunch ("An old version … removes that day's breakfast and lunch if you press Clear"). **Fix:** add drinks to that line;
  the coordinator's single `APP_VERSION` bump makes phones show the Update bar.

### U4. Small things (Low)
- **Typed drinks show as "Meals without a recipe"** on the grocery list (CONFIRMED, the smoke test asserts it). Quick
  chips like "Milk", "Sparkling water" and "Lemonade" read oddly there, and "Milk" is also a staple. Consider skipping
  typed drinks in `noRecipe`, or labeling them "Drinks without a recipe".
- **Alcoholic slushie modal still has "Log in Fuel Log"** with `data-meal="dinner"`, and shows the **Quick** chip
  (CONFIRMED in the screenshot). The plan line hides Fuel Log for drinks; the modal doesn't.
- **"Use for <day>"** is hidden for alcoholic slushies but still shown for non-alcoholic drinks, and sets the drink as
  that night's dinner (`d.rid`). That was already possible before for `k:'drink'` recipes (PLAUSIBLE, pre-existing).

### Checked and fine (branch 1)
- Alcoholic slushies are kept out of: `plannable` (so `pick`, `generateWeek`, reroll, Fill, Reroll unlocked nights and
  "What can I make tonight?"), the dinner/side/breakfast/lunch pickers (`!isBoozy` plus `k` filters), the useUp
  suggestions and the Claude prompts (`k === 'main'`), "Plan for…" and "Use for <day>" (hidden for boozy), the course
  toggle (hidden). No kid-facing list (kid buttons, Kid-loved filter) can reach them without a manual rating.
- Every "is this night empty" check: `migrateWeekStart` and `flexBoundary` use `hasPlan`; the rest (`openDays`,
  `planned`, `recentIds`, history, `tonightCard`, `tomorrowCard`, `leftoverClaims`) are deliberately about dinners. Clear,
  Reroll, Fill, `generateWeek` and recipe delete keep or clean up drinks through the generic `MEALS` loops.
- Save format: `dr1`/`dr2` and `mealD` are additive; old weeks and settings load with them missing. `mealD` is a
  top-level settings key, so `persistDiff` sends it on its own.
- `writeWeek` sends `dr1` and `dr2` as separate fields (drink-vs-reroll 8/8). Removing a drink sends a field delete.
- XSS: `twinLine`, `slushChips`, the drink line, the aria-label and `menuText` all escape recipe strings (`abvText` is a
  number). Layout at 390 px: plan card with two drinks, the picker and the modal look right in the screenshots.
- `mealOn` now uses `MEAL_SETTING`; the Settings switch writes `mealD`; the Fuel handler returns early for drink slots.

---

## Branch 2: `claude/grocery-qty` (head `a40a185`)

Tests run on this branch: `tests/grocery-qty-smoke.js` all passed; `node tests/grocery.js` differs from the golden file
in **32 lines, all "garlic clove(s)" lines** going from `garlic cloves | 6` to `garlic | 6 clove` (as the plan asks;
golden not updated, per the round rules); sync `buy-both`, `buy-vs-checks` and `check-diff` 8/8 with nothing lost.

### G1. Optional lines: the stepper says "Buy 1" but the cart has none, and 1 can never be put in the cart (Medium, CONFIRMED)
- **Where:** `buyAuto` (`g.opt ? 1 : …`), `walmartModel` (`!g.opt || buyEdit(...) > 0`), `case 'buy'` (`n === auto` deletes the edit).
- **What goes wrong:** for an optional line (`g.opt`), the computed count is 1, so Check products shows
  "− Buy 1 +" while the cart leaves it out (optional lines only go in when an edit is set). Tapping **+** gives 2 and the
  cart gets 2. Tapping **−** back to 1 equals the computed 1, so the edit is deleted and the item leaves the cart again.
  There's no way to put exactly one of an optional item in the cart, and the untouched row disagrees with the cart.
- **Reproduced** (review script, planned week, optional "everything bagel seasoning" with a Walmart product):
  untouched `{cart: 0, row: "−Buy 1+"}`; after + `{cart: 2, buy: 2}`; after − `{cart: 0, row: "−Buy 1+"}`.
- **Fix:** make the computed count for an optional line 0 everywhere ("Optional · not in cart", + gives 1), or keep
  any explicit number for optional lines instead of deleting it when it equals 1. Then the Send list should keep listing
  optional lines with "(optional)" even at 0 (today `groceryText` drops `packs === 0` lines, which would hide them).
  Add an optional line to `grocery-qty-smoke.js`.

### G2. A stale number can still quietly cut an item when the list grows under it (Low to Medium, PLAUSIBLE, by design)
- **Where:** `w.buy` keyed by `'i:' + core` and never pruned; `buyEdit`.
- **Scenario:** on Monday the user sets sour cream to 0 (Skipped) because Tuesday's tacos use a little and there's some
  at home. Tuesday is rerolled; later Thursday gets a dinner needing 16 oz of sour cream. The line comes back "Skipped",
  and **Walmart cart · N** leaves it out. The same happens when a batch is doubled or Change days moves a night in
  (cilantro set to 1 when the list said 3 now says 6). The row does show "Skipped · list says 1 · Reset", which is what
  the plan chose, but nothing near the cart button says an edit is overriding a changed list. A removed extra or a
  line that left the list and comes back later inherits the old number too.
- **Fix (small):** store the computed count with the edit (`w.buy[k] = {n, was: auto}`; the field is new, so the format
  can still change), and ignore the edit (or show it at the top, next to the cart button) once `auto` no longer equals
  `was`. Cheaper alternative: show "N changed amounts" on the order row whenever any edit differs from its computed count.

### G3. Citrus juice by the cup buys one lime (Medium for slushies, CONFIRMED, pre-existing, made worse by the merge)
- **Where:** `packNeed` / `packsFrom` for "each" products (Fresh Lime, Fresh Lemon).
- **What goes wrong:** a volume of juice isn't turned into a count, so "1 cup (8 oz) fresh lime juice", "½ cup lime
  juice" and "2 tablespoons lime juice" all put **1 lime** in the cart; "¾ cup lemon juice" is 1 lemon. Dinners rarely
  use more than a couple of tablespoons, but the slushie recipes (margaritas, mojitos, limeades, lemonades) use a cup or
  more per batch, so with the drink slot on, the cart is short by 6 to 10 limes and the Buy chip agrees with it.
  ("6 limes, juiced" correctly gives 6.)
- **Fix:** in `packNeed`, when the product is sold each and the name is `lime juice` / `lemon juice`, convert volume to
  fruit (about 2 tbsp per lime, 3 tbsp per lemon), or map juice over ½ cup to a bottled juice product. Add the slushie
  lines to the grocery golden when the coordinator updates it.

### G4. Small things (Low)
- **Skipped lines still count as "left"** (CONFIRMED by trace): `groceryModel.remaining` counts every unchecked key,
  so the Groceries tab badge and the progress never reach 0 unless the shopper also checks off the skipped lines.
  Leave `buy === 0` lines out of `remaining` (they still show, marked Skipped).
- **Old app versions** don't know `buy`: their `migrateWeekStart` rebuilds weeks without it (all edits lost on a
  week-start change made from an old phone). Same family as U3; the version bump covers it.
- **Change days** leaves a moved night's edits in the old week (keys are per week). Harmless while G2's note shows, but
  worth a line in KNOWN-ISSUES.

### Checked and fine (branch 2)
- `writeWeek` sends `buy` key by key; the first edit on a week with no `buy` map is a field path write that creates it
  (both phones' first edits survive in `buy-both`); Reset and "back to the computed count" send a field delete.
  `createWeek` skips an empty map. `migrateWeekStart` carries `buy` into the week that keeps most of the nights.
- Old weeks without `buy` load and behave as before (`buyEdit` returns null for missing, negative or non-numbers; 24 cap).
- One number per line: the Buy chip, the stepper, `groceryEntries.packs` (Send list and Sam's list), the Sam's button
  count and the cart all go through `buyCount` / `buyEdit`, for recipe lines, staples (Buy 2 for milk and bread in a big
  house now matches the cart), extras and skipped lines. Lines sharing one product: an edited line adds exactly its
  number, unedited ones still pool, so the cart equals the sum of the numbers shown (pooling only ever lowered it before).
  A skipped line with no Walmart product leaves the "missing" list too.
- Garlic: only the 32 "garlic clove(s)" golden lines change; "2 chopped garlic cloves" and "4-6 fresh, small garlic
  clove" also parse to cloves; "minced garlic about 3 garlic cloves" stays tablespoons (fine).
- XSS: every key and name in `buyLine` and the Buy chip goes through `esc`; numbers are numbers. Layout: the smoke test
  checks no sideways scroll at 390 px.

---

## Trial merge (`slushies-ui` + `grocery-qty`, done locally, not pushed)

**Conflicts (3, all "keep both"):**
1. `index.html`, the debug `Object.assign(window.__T …)` line: keep both lines (or merge the lists).
2. `README.md`, the two test paragraphs: keep both.
3. `tests/sync/scen.js`, the drink and buy scenarios: keep both, **but** the shared closing `};` ends up after the buy
   block, so a plain keep-both leaves `SC['drink-vs-reroll']` unclosed and the file doesn't parse
   ("Unexpected end of input"). Add `};` after drink-vs-reroll's `return { lost };`.

Everything else (groceryModel, viewGrocery's heading and order row, migrateWeekStart with both `hasPlan` and `buy`,
writeWeek) merged cleanly and reads right: the heading says "· N meals · 2 drinks", Start this week over clears `buy`
through `writeWeek` while keeping the slots.

**Tests on the merged tree:** drinks-smoke, grocery-qty-smoke and meals-smoke all pass; grocery golden differs only by
the same 32 garlic lines; sync drink-both, drink-vs-reroll, buy-both, buy-vs-checks 6/6 each with nothing lost.

**Semantics once combined:**
- Drink-slot ingredients join the list and the amount editor like any other line. Liquor (rum, tequila, triple sec,
  prosecco), cream of coconut and espresso have no Walmart product, so they sit in "no product yet" and can be set to 0
  to drop them from that reminder (as the slushies plan expects: bought separately). Water and ice are pantry items.
- G3 (lime and lemon juice by the cup) is where the two features meet badly: slushie batches are the main source of
  big juice volumes.
- U2's kept slots and G2's stale numbers don't interact: Start over deletes every `buy` key.

---

## Summary, most severe first
| # | Branch | Finding | Severity | Label |
|---|---|---|---|---|
| U1 | slushies-ui | Two phones tapping "Add a drink" both write `dr1`; one drink lost (6/8 runs) | Medium | CONFIRMED |
| G1 | grocery-qty | Optional lines: stepper says Buy 1, cart has 0; 1 can't be put in the cart | Medium | CONFIRMED |
| G3 | both (pre-existing) | Lime/lemon juice by the cup buys one fruit; slushies make it matter | Medium | CONFIRMED |
| U2 | slushies-ui | Start over keeps the week saved (no setup screen), counting hidden slots; misleading toast | Medium | CONFIRMED |
| G2 | grocery-qty | Stale `buy` number (esp. 0) silently applies when the list grows | Low–Medium | PLAUSIBLE |
| merge | both | scen.js keep-both leaves drink-vs-reroll unclosed | Low | CONFIRMED |
| U3, G4 | both | Old app versions drop drinks / `buy`; skipped lines count as "left"; Change days leaves edits behind | Low | PLAUSIBLE / CONFIRMED |
| U4 | slushies-ui | Typed drinks under "Meals without a recipe"; Fuel Log and Quick chip on boozy modal | Low | CONFIRMED |

No XSS, no save-format break, no lost history found on either branch.
