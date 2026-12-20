# Supper Board

A weekly family meal planner. It runs entirely in the browser: open `index.html` from a web server (GitHub Pages works).

## What it does

- **Plan:** pick a category for each day (Pasta, Soup, Quick & Easy, Leftovers, Eat Out, Surprise Me and more), then fill the week. Reroll, lock or hand-pick any day, and add a side. Rerolling never changes nights you've already eaten (or tonight), and big changes have an Undo.
- **Variety:** the planner avoids the same main protein or two soups on back-to-back nights and caps chicken nights per week (Settings). Single-serving recipes and ones without directions are never planned, and recipes that need a marinade or overnight rise aren't planned for tonight or tomorrow.
- **Groceries:** builds a list from the week's meals, sorted by store aisle with amounts combined (cups and tablespoons add up, cans and ounces add up by weight). Each item shows the nights that use it. Mid-week, the list covers tonight onward (tap **Whole week** for everything). Pantry staples stay off the list, weekly staples are added every week (a skipped staple can be added back), optional and "for serving" items are marked, and you check items off as you shop or copy the list as text. Check-offs sync item by item, so two people can shop at once.
- **White-sauce swap:** on a red-sauce night the plan says how to make it white, and the grocery list leaves out the marinara or tomatoes and buys Alfredo (or green enchilada sauce, cream, green chiles) instead. Tap **Keep the red sauce** to buy it as written.
- **Household size:** set how many you cook for. Recipes that serve fewer are scaled up on the plan, cook view and grocery list; party-size recipes are halved.
- **Cook once, eat twice:** point a Leftovers night at an earlier dinner and that dinner becomes a double batch.
- **Week setup:** each new week starts with a short setup: list what needs to be used up, confirm each night's category, then make the plan. The first meals of the week are chosen to clear out those leftovers.
- **Change days (holidays, a different pickup day):** under the week's dates, **Change days** lets a week take a night from the week next to it or give one away (Add / Drop at the start or the end). A night that moves takes its dinner, notes, meals and groceries with it, so the next week's list includes it. Example: pickup moves from Friday to Wednesday, so this week drops Wed and Thu and next week runs Wed through the following Thu (9 nights). Nights already past can't move. Saved as `settings.weekFlex` (a week's usual first day → days earlier or later it really starts), synced key by key; changing the week start day clears it.
- **Sides:** pick a side recipe or just type one, like "fruit" or "chips", and it goes on the grocery list.
- **Create with Claude:** describe what you're in the mood for, match a night's category, or ask for something new, and Claude writes a recipe that follows the family rules (no seafood, no red sauce). On this GitHub site it needs an Anthropic API key, which you add in Settings and which is stored only in your browser.
- **Import a recipe:** Recipes → **Add** → **Import from photos** (take or choose one or more photos of a cookbook page, a recipe card or a screenshot) or **Import from a web address** (paste a recipe page's link). Claude reads it and the Add form opens filled in so you can fix anything before saving. The recipe is kept as written; seafood and red sauce are flagged the same way as other recipes, so the white-sauce swap shows. Needs the Anthropic API key, like Create with Claude.
- **Use up first:** track leftover ingredients from the Plan page. The planner favors recipes that use them early in the week.
- **One meal from your leftovers:** Claude writes a single recipe that uses every leftover you've listed, checks which ones it used, and lets you plan it for any night.
- **Busy nights:** mark nights as busy (in Settings for every week, or per week) and they get a quick or slow cooker meal.
- **Notes and "To be decided":** tap the note button on any night to type a note ("Potluck: bring a dish"). Pick **To be decided** in the category list to hold a night with no recipe and nothing on the grocery list, then tap **Choose** when you decide. Notes stay when the dinner changes or the night is cleared, and they show in the shared menu.
- **Ratings:** rate past nights with stars and a separate "the kids loved it / not a hit." Both steer future plans.
- **Batch size:** make a half, 1½ or double batch on any night; the recipe and grocery amounts adjust, including ranges like "2-3 cloves" and the number of servings.
- **Cook view:** big checkable ingredients and steps, the screen stays on, and any "simmer 20 minutes" in a step becomes a tap-to-start timer.
- **What can I make tonight?** and **History and stats** are in the ••• menu: dinners ranked by how little you'd need to buy, a month calendar, most-made meals and favorites you haven't made lately.
- **Tonight and tomorrow:** the Plan page shows tonight's dinner with a Cook button, plus reminders for tomorrow (thaw the meat, start the slow cooker).
- **Usual sides:** sides you've paired with a meal before are suggested first.
- **Send:** share the grocery list or the week's menu by text.
- **Recipes:** 723 recipes (no seafood) with ratings, times and categories, all editable, plus a way to add your own. Includes pizzas, takeout favorites, mild curries, BBQ, holiday mains, air fryer, meatless dinners, sides and desserts. Recipes without a photo get an illustrated tile. The **Slushies** and **Boozy slushies** chips list the Ninja SLUSHi Max drinks (no search needed); their cards and recipe window show the machine preset, alcoholic ones show an ABV chip ("11.4% ABV"), and a drink with a kid twin links to it ("Kid version: …" / "Grown-up version: …"). Alcoholic slushies are never planned as dinner and never offered as a side, breakfast or lunch; they can only go in a night's drink slot.
- **Settings:** week start day (default Friday; changing it moves your planned meals into the new weeks), your usual week, red-sauce handling, household size, chicken nights per week, the no-repeat window, pantry staples (searchable) and appearance (Light, Dark or Match my phone).
- **Works offline:** after the first visit the app, recipes and your list open without signal (handy in the store).

## Files

- `index.html`: the whole app (HTML, CSS and JavaScript, no build step)
- `recipes.json`: recipe data
- `thumbs.json`: recipe photo thumbnails
- `icons/` and `manifest.webmanifest`: app logo and home-screen icon
- `sw.js`: offline support (keeps a copy of the app and recipes on the phone)

## Breakfast, lunch and drinks

Settings → Other meals has two switches, **Plan breakfast too** and **Plan lunch too**, both off by default. When on, every day on the Plan gets breakfast and lunch rows above dinner. Tap **Add breakfast** (or lunch) to type what you're having ("pancakes"), tap a quick choice, or pick a recipe from the box. A recipe adds its ingredients to the grocery list (with a batch size for a bigger crowd); typed meals have no ingredients, so they appear under "Meals without a recipe" on the Groceries tab and in the sent list as a reminder. Breakfast and lunch are never planned automatically, and turning a switch off only hides them: what you entered is kept. The switches are shared by both phones. Clearing a night, Reroll and Fill open days keep breakfast, lunch and drinks. **Start this week over** clears everything, breakfast, lunch and drinks included, and goes back to the setup screen (Undo brings it all back).

**Plan specialty drinks too** (same Settings section, off by default) adds a **Drink** row to every night. Tap **Add a drink** to type one ("lemonade", or a quick choice) or pick a drink recipe; only drinks are listed, slushies first, and alcoholic slushies are allowed here and nowhere else. Once a drink is filled, **Add another drink** offers a second, up to two per night. The slot is chosen when you save, so if the other phone added a drink to that night a moment earlier, yours goes in as the second one. A slushie recipe counts as one machine batch (the batch selector doubles it), its ingredients go on the grocery list, and the Groceries heading counts drinks separately ("5 meals · 2 drinks"). Typed drinks stay on the plan card only (they don't appear under "Meals without a recipe"). The shared menu lists drinks after dinner, with the ABV for alcoholic ones. Liquor shows on the grocery list but has no default Walmart product, on purpose, so it's bought separately. Drinks and slushie recipes have no Log in Fuel Log button (the Fuel Log handoff has no drink kind), and slushies don't show the dinner "Quick" chip. A recipe window for a drink offers **Add as a drink…** instead of **Plan for…**. A night that holds only drinks still counts as planned, so Change days and a change of the week's first day carry it along.

## Log in Fuel Log

Tonight's dinner card, the recipe window, and each breakfast or lunch on the Plan have a **Log in Fuel Log** button. It opens a sheet: pick ½, 1, 1½ or 2 servings (1 is preselected) or type any amount up to 20, check the calories and protein, then tap **Copy for Fuel Log**. Open Fuel Log and tap **Paste from Supper Board**. Meals with no nutrition numbers (like a typed-in breakfast) are copied without them and Fuel Log estimates them. When family sync is signed in it also drops the meal in your Fuel Log inbox; otherwise nothing is saved or synced by Supper Board; the format is described in `docs/fuel-log-handoff.md`.

### Data shape: drinks and slushies
- `settings.mealD` (boolean, default off): the drink switch. `mealOn` maps each slot key to its setting explicitly (`b`→`mealB`, `l`→`mealL`, `dr1`/`dr2`→`mealD`).
- `day.dr1`, `day.dr2`: the night's drinks, each like `b` and `l` (`{t}` typed or `{r, s}` recipe and batch). Two fields rather than an array, so two phones adding a drink to the same night each keep theirs (weeks sync one night field at a time).
- Slushie recipes are `k:'drink'` with `sl` (`"na"` or `"alc"`), `abv` (alcoholic only, one decimal, computed by `tools/slushies.js`), `sug` (estimated sugar %), `preset` (the machine program: Slush, Milkshake, Frozen Juice, Spiked or Spiked Max, as named on the SLUSHi Max panel) and optional `tw` (the twin's id). They are not dinner categories (not in `CATS` or `TAGS`).

## Saving

- **Family sync (GitHub Pages):** sign in under Settings → Family sync and the plan, grocery list, check-offs, ratings and settings are shared through Firebase, so everyone in the house sees the same board live. Changes made offline are kept and sent when the phone reconnects.
- **Not signed in:** everything is saved in that browser only (localStorage), so each device keeps its own copy until you sign in.
- **claude.ai copy:** the artifact version saves to its own shared storage and syncs across devices on its own.
- **Backup or move:** Settings → Copy my data copies your settings, weeks, Walmart links and recipe edits as text; paste it back in with Load pasted data.

## Running locally

```
python3 -m http.server
```

Then open http://localhost:8000. It has to be served over http because the app fetches the JSON files, so opening the file directly won't work.

## Add it to your phone's home screen

- **iPhone (Safari):** tap Share, then **Add to Home Screen**.
- **Android (Chrome):** tap ⋮, then **Add to Home screen** (or **Install app**).

It opens full screen with the Supper Board bowl icon.

## Walmart, Sam's Club and Hy-Vee

Each item on the grocery list has a store menu (Walmart or Sam's Club). Recipe ingredients also have **In my pantry**: it adds the ingredient to your pantry list in Settings, so it stays off the list every week (tap **Need it** under "Left off: in your pantry" when you run low). The choice is remembered for that item every week. Filter the list by store, send just the Sam's Club items with **Send Sam's list**, and the full list ends with a Sam's Club section. The Walmart cart button only includes Walmart items.

**Hy-Vee pickup.** Any item can go to **Hy-Vee** in the same store menu. Hy-Vee items get their own **Hy-Vee pickup** box below the list (the **Hy-Vee · N** button at the top jumps to it), with each item's amount and how many to buy. Each item opens its saved Hy-Vee product, or a Hy-Vee Aisles Online search for it. Hy-Vee has no link that fills a cart, so pickup works by copying: **Copy Hy-Vee list** copies the Hy-Vee items (with the product name you picked), you paste them into a shopping list in the Hy-Vee app, and the app adds the list to your cart, where you pick the brand and size. **Open Hy-Vee** opens Aisles Online. To save the exact product for an item, tap **+ Hy-Vee** (in the box, or in **Check products**), paste the product link (it looks like `hy-vee.com/aisles-online/p/1234567`), and set how many and a name. It's saved for every week in `walmart.hyvee`, next to the Walmart picks, and two phones saving different items keep both. **Send list** ends with a Hy-Vee section. A phone still on an older version shows a Hy-Vee item under Walmart's menu and leaves it out of its lists, but keeps the store and product when it saves. (What we know about Hy-Vee's links comes from web search summaries: hy-vee.com can't be opened from the build machine.)

**Find links.** Items with no product yet (no pick of yours and no built-in default at their store) can get one automatically. Tap **Find links · N** at the top of the grocery list (for this week's items still to get), or **Find links** under a recipe's ingredients (for that recipe). It first uses the product links the recipe's own page had (kept by recipe import), then makes one Claude request that searches walmart.com and hy-vee.com for the rest, at each item's store: store brand first, a pack size that fits the amount the recipes need. It uses your Anthropic API key (Settings), takes a minute or two, and searches up to 25 items at a time. Whatever it finds is saved like your own picks, but marked **Found automatically, tap to check** on the list, in the Hy-Vee box and in the product window: open it, and **Save** makes it yours, or paste a better one. A product you chose is never replaced, and an answer whose item number didn't appear in the search results isn't saved. Items it can't match stay as search links. Without a key, or in the claude.ai copy (which can't search the web), it still uses the recipe links and says why it stopped.

### Walmart pickup

On the grocery list, tap **+ Walmart** next to an item and paste the link of the exact Walmart product you buy (or its item number). It's remembered for every week. **Add to Walmart cart** then opens Walmart with every saved product still on your list in the cart, so you can choose a pickup time and check out. Check off anything you already have first so it isn't added.

About 310 common items (milk, eggs, butter, cheeses, bread, tortillas, chicken, ground beef and turkey, broth, canned beans, pasta, egg noodles, rice, Greek yogurt, and produce like onions, baby carrots, bell peppers (green unless the recipe says red) and cilantro) already link to a Great Value product (or Walmart's own produce) found on walmart.com, so they go in the cart without any setup. Some swaps happen on the list itself. Plain "chicken" is bought as chicken breasts, or as a rotisserie chicken (from Sam's Club) when the recipe uses it cooked or shredded. Prosciutto and pancetta are bought as bacon. Tomatoes are Roma, lettuce is romaine, bell peppers are green unless the recipe names a color, and yellow or orange peppers use red. Tap the **Great Value ✓** / **Default ✓** button to pick a different product, or choose **Don't add from Walmart** to leave that item out. **Use this** brings the default back.

### How many to buy (this week only)

The **Buy 3** chip on a list item is how many packages the week's recipes add up to. To change it, tap the chip, or tap **Check products** before ordering: every row there has a **−** / **+** stepper. Your number goes into the Walmart cart link, the Sam's list and **Send list**, so they always agree. Set it to **0** to skip the item this week: it leaves the cart and the Sam's list but stays on the list, marked **Skipped**, and doesn't count toward "left to get". While your number is in effect, the row says "Buy 1 · list says 3" with **Reset**. Stepping back to the computed number clears the edit.

Your number is saved together with what the list said at the time. If the list later asks for something different (a reroll, a bigger batch, Change days, or the item leaving and coming back), your number stops applying and the list uses the new count. The row then says "List changed · you set 1 when it said 3 · now 6", with **Use 1** to apply your number again or **Keep 6**.

Optional lines start at 0, "Optional · not in cart". **+** puts exactly that many in the cart, and they stay on Send list marked "(optional)" either way. If two list lines use the same Walmart product, your number counts for its own line and the other line's amount is added to it. Changes are for this week only (saved on the week as `buy: {key: {n, was}}`, synced item by item like check-offs) and are never carried to the next week.

## Family sync (Firebase)

The GitHub Pages site syncs through a Firebase project, so everyone signed in sees the same plan, grocery list and check-offs. Sign in under **Settings → Family sync** (Google, or email and password). The first phone to sign in copies its plan into the shared board.

Only the accounts listed in the Firestore security rules can read or write. Paste these into **Firestore Database → Rules** in the Firebase console, with your own addresses in lowercase:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function family() {
      return request.auth != null
        && request.auth.token.email_verified == true
        && request.auth.token.email.lower() in ['you@example.com', 'partner@example.com'];
    }
    match /{document=**} {
      allow read, write: if family();
    }
  }
}
```

In **Authentication → Settings → Authorized domains**, add the GitHub Pages domain (for example `yourname.github.io`). The Claude version of the board keeps using Claude's own storage and doesn't use Firebase.

## Importing recipes

Recipes → **Add** shows **Import from photos** and **Import from a web address** above the form.

- **Photos:** up to 10 photos in one go (the camera or the photo library). Each is shrunk to about 1600 px on the long side and sent to Claude in one request. If one of the photos shows the finished dish, a 320×240 picture of it (about 15 to 30 KB) is cut out and becomes the recipe's picture.
- **Web address:** Claude opens the page with its web fetch tool (a browser can't read other sites directly), preferring the page's structured recipe data. The site's name becomes the source, the link is kept, and the page's main photo becomes the recipe's picture (shown straight from the site; if it stops loading, the usual tile shows). If the page links Walmart or Hy-Vee products for its ingredients, those links are kept with the recipe for **Find links**.
- **Review:** the Add form opens filled in, with the picture (untick **Use this picture** to leave it out) and notes for seafood or red sauce. Nothing is saved until you tap **Save recipe**.
- **claude.ai copy:** web addresses always need the API key on the phone app. Photos work only where the artifact is allowed to send images to Claude; otherwise it says to use the phone app.

Data shape (all optional and additive on custom recipes, `custom/<id>`; older versions of the app ignore them):
- `im`: the recipe's picture: an `https://` image URL (web import) or a small `data:image/jpeg;base64,…` (photo import). Thumbnails, the recipe's top picture and the pick lists use it before `thumbs.json`. Well under Firestore's 1 MiB document limit.
- `pl`: `[{i, url}]`, product links the recipe page gave: `i` is the ingredient line exactly as saved in `r.i`, `url` a `walmart.com/ip/…` or `hy-vee.com/…/p/…` page. Not copied into the shared product maps; Find links reads `r.pl` first. Left out when there are none, and a link is dropped if you change its ingredient line before saving.
- `imp`: `'photo'` or `'url'`, how it was imported. `src` is the site's name or "From photos" and `u` the page's address.

## Editing and adjusting recipes

Open any recipe and tap **Edit or adjust**. Change the name, servings, ingredients (one per line) or directions and tap **Save changes**. The grocery list uses the edited version. **Adjust with Claude** rewrites the recipe for a change you describe (white sauce instead of red, healthier, quicker, slow cooker, use the fridge leftovers, or anything you type); review what it filled in, then save or tap **Undo**. **Restore original** puts back the imported version of one of your recipes.

## Iron week

In Settings, set a next start date, how many days it repeats and how many days it lasts. On those nights the planner favors iron-rich dinners (beef, dark-meat poultry, beans and lentils, leafy greens). The Plan shows a "🥩 Iron week" banner, with a heads-up the week before. Iron nights get a small marker and an "Iron-rich" chip, plus a one-line vitamin C side tip. Leave the date empty or tap Turn off to stop.

## Tests

`node tests/grocery.js` runs every ingredient line in `recipes.json` through the app's parser and Walmart matcher and compares the result to `tests/grocery-golden.json`. After an intended change to the grocery engine or the catalog, review the differences it prints and accept them with `node tests/grocery.js --update`. Needs Playwright.

`tools/nutrition.js` reads the nutrition text on recipes and estimates it from ingredients. Run `node tools/nutrition.js test` for its checks. The planner uses it softly: dinners at or above 28 g protein, no more than two nights over 900 kcal a week, no two heavy nights in a row. Unknown nutrition always counts as fine, and 4 and 5 star favorites always pass the protein line. Night types are soft preferences too: Mexican nights lean to tacos, burritos, fajitas, nachos and quesadillas; Slow Cooker nights to recipes that start in the morning; Pasta nights to recipes with pasta. When fewer than 12 recipes fit, the whole category is used. Favorites under 28 g can carry one optional protein add-on (an "Optional:" ingredient line and a closing sentence; the grams it adds are saved as `pAdd`), shown as "20 g protein · 34 with add-on"; optional lines show on the grocery list but stay out of the Walmart cart. Choosing a night by hand shows a quiet "Beef again: Mon and Wed too" note when the same main protein is on a neighboring night.

`node tests/import-smoke.js` (app served on :8800) imports at 390 px with the Claude call stubbed (there's no key in CI): two photos (the big one shrunk to 1600 px, both sent as JPEG image blocks in one request), the review form filled in, the 320×240 dish picture, the saved `src`/`u`/`im`/`pl`, the thumbnail and top picture using `im`, a broken web picture falling back to the tile, a junk reply, no recipe, a page that couldn't be read, a bad address, seafood, a dessert's type, edits on the review form surviving a redraw, no key, and the claude.ai copy with and without images. It also serves a fake SDK in place of the CDN one to check the real request: the web fetch tool, and a paused turn resumed with its container. `SHOTS=<dir>` saves screenshots.

`node tests/iron-smoke.js` checks Iron week: the Settings fields, the banner and heads-up, the night marker and chip, the vitamin C tip, and that nothing shows when it is off. The `settings-iron` sync scenario (`MOCKFILE=fbmock2f.js node tests/sync/run.js settings-iron 10`) checks that the Iron week settings sync between phones without losing other settings.

`node tests/flex-smoke.js` (app served on :8800) drives Change days at 390 px: dropping the last night moves it and its dinner to next week, Undo puts it back, two nights make a 5-night and a 9-night week, giving one back from next week, a reload keeps it, and past nights can't move. The `flex-vs-shopping` and `flex-both` sync scenarios check that a moved night doesn't lose the other phone's check-offs and that two phones flexing different weeks keep both changes.

`node tests/findlinks-smoke.js` (app served on :8800) checks Find links at 390 px with a stubbed Claude (no key in the test): recipe links (`pl`) are used first and flagged, a line no longer in the recipe is ignored, the no-key and claude.ai-copy messages, the progress message, one request with the web search tool for just the items still missing a product, a found product flagged `auto: 1` and in the cart, a made-up item number refused, a person's own pick never replaced, tap to check and Save, a second run asking only for what's still missing, and the recipe screen's button.

`node tests/hyvee-smoke.js` (app served on :8800) checks Hy-Vee pickup at 390 px: moving two items to Hy-Vee and back, the Hy-Vee box with its search and product links, the filter chip, the copied Hy-Vee list and the HY-VEE section of Send list, saving, refusing and removing a Hy-Vee product, and that the Walmart cart and the Sam's list come back unchanged. The `hyvee-old-phone` sync scenario (`MOCKFILE=fbmock2f.js node run.js hyvee-old-phone 6` from `tests/sync`) runs one phone on the app from before Hy-Vee (commit 84b0cc6, or `OLD_REF`) next to a new one, and checks that Hy-Vee stores and products survive the old phone's saves.

`node tests/grocery-qty-smoke.js` (app served on :8800, date pinned to Fri Dec 18, 2026) checks the amount editor at 390 px: the Buy chip opens the stepper, setting cilantro to 1 lowers it in the Walmart cart link and Send list, a reload keeps it, Reset brings the computed count back, 0 takes it out of the cart and the Sam's list while it stays on the list as Skipped (and out of the left count), doubling the batch after an edit brings the computed count back with the "List changed" notice and **Use 1**, and an optional line starts out of the cart and + puts exactly 1 in. It also checks that "6 garlic cloves" joins the Garlic line. The `buy-both` and `buy-vs-checks` sync scenarios check that two phones changing different amounts, or one changing an amount while the other checks things off, keep every change.

`node tests/drinks-smoke.js` (app served on :8800, date pinned) checks the drink slot at 390 px: off by default, two drinks and no third, the ABV chip on the line, the drinks' ingredients on the list, alcoholic slushies kept out of the dinner, side, breakfast and lunch pickers, Clear, Reroll and Fill keeping drinks, Start over clearing them and showing the setup screen, Undo, Change days and a week-start change carrying a drinks-only night, and a reload. It also checks the Recipe box chips, the ABV and preset chips and the twin links. Slushie fixtures are added to `recipes.json` as it's served, so it runs before the real recipes are merged; `SHOTS=<dir>` saves light and dark screenshots. The `drink-both` and `drink-vs-reroll` sync scenarios (`MOCKFILE=fbmock2f.js node run.js drink-both 8` from `tests/sync`) check that two phones adding drinks 1 and 2 to the same night keep both, and that a drink survives the other phone rerolling that night. `drink-both-real` has both phones tap the real **Add a drink** button on the same empty night, a moment apart, and checks that both drinks are kept.

`node tests/fuel-log-smoke.js` opens the Log in Fuel Log sheet at 390 px, picks 1½, copies, and checks the clipboard payload (kcal = 1.5 × per serving, free-text meals have no numbers).
