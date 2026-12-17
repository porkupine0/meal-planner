# Grocery edit plan (same 5 AM run as the slushies, Dec 17, 2026)

The user wants to **edit amounts on the grocery list before adding them to the Walmart cart**. From their screenshot: 3 bunches of cilantro when 1 is enough, and too much garlic.
**Decision (user, Dec 16): edits apply to this week only.** Nothing is remembered for future weeks.

## Root causes found while planning (fix or report; don't hide them under the editor)
1. **Garlic parser bug (fix it).** About 40 lines in 36 recipes say "N garlic cloves" instead of "N cloves garlic", including two in the Birria Grilled Cheese added Dec 17. They parse as an item named "garlic cloves" with no unit. That item:
   - shows as a separate line next to "Garlic"
   - skips the garlic pantry setting
   - is counted as one bulb per clove ("30 Garlic cloves · Buy 24")

   **Fix:** in parsing, map "garlic clove(s)" to the name `garlic` with the unit `clove`, so the existing clove-to-bulb pack rule applies. Before `--update`, confirm the grocery-test diff shows only those garlic lines changing.
2. **Friday's birria is exactly 3×** (cilantro 1 → 3, limes 2 → 6, jalapeños 2 → 6, red onion 1 → 3). That's household size (`famScale` gives 1.5×) times a double batch on that night. It isn't a bug. Tell the user in the report that lowering Friday's batch fixes every line at once.

## The editor
- **Data:** an optional per-week map, `w.buy = {key: n}` (number of packs to buy). If it's missing, the computed count is used. Use the same key the cart aggregates by: read `walmartModel` and `groceryEntries` (around lines 2621 and 2700) to confirm it's `'i:' + g.core`.
- **One helper,** `buyCount(g, w)`, replaces both `g.opt ? 1 : packsFor(...)` call sites (the row's Buy chip around line 2740, and `groceryEntries` around line 2621). The chip, the Walmart cart URL quantities, the Sam's list and the Send list text all go through it, so they can't disagree.
- **UI:**
  - A −/+ stepper on each row in **Check products**, which is already the "before Walmart" step.
  - Tapping the Buy chip on the normal list opens the same stepper.
  - **0 = skip this week:** the item leaves the cart and the Sam's list but stays visible on the list, marked "Skipped".
  - When the edit differs from the computed count, show "Buy 1 · list says 3" with **Reset**. That way a later reroll, Change days or batch change can't quietly leave the user short.
  - Items with no Buy chip today (1 pack) can still be edited up or down from Check products.
- **Sync:**
  - `writeWeek` diffs only `checked` key by key; any other map is sent whole. Add `buy` to that per-key branch.
  - Carry `buy` through `migrateWeekStart` like `checked`.
  - Change days needs no change, since keys are per item.
- **Tests:**
  - `tests/grocery-qty-smoke.js` at 390 px checks four things: setting cilantro to 1 lowers that product's quantity in the cart URL; a reload keeps it; Reset restores the computed count; 0 removes it from the cart.
  - Sync scenarios `buy-both` (two phones edit different items) and `buy-vs-checks` (one phone edits while the other checks off), run with `MOCKFILE=fbmock2f.js`.
- **Docs:** add to the README (Walmart section), plus a line in KNOWN-ISSUES if anything is left.

## Chat
| Chat | Model / effort | Branch |
|---|---|---|
| Grocery edit | Opus 5.5, high (it touches sync and the cart) | `claude/grocery-qty` |

## Rules for every child chat this round (also apply to the slushies chats)
- Don't bump `APP_VERSION`; the coordinator does it once.
- Don't edit the one-line `window.__T = {...}` export. Add a separate `Object.assign(window.__T || {}, {...})` line inside the same `?debug` check.
- Don't commit `tests/grocery-golden.json`. Once everything is merged, the coordinator runs `--update` a single time, after checking that the diff is only new slushie lines and the garlic lines.
- Push only to your own branch. Report what you ran and what passed.
