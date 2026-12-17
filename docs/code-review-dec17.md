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
  check-off and extra is sent as a field delete, and Undo restores the snapshot. Nothing is lost that the user wanted.
  The risk is the screen: the user loses the planned-around-leftovers start (Fill uses `pick` per night, not
  `generateWeek`, so "Use up first" items aren't planned around; only "Reroll unlocked nights" does that).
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
