# Shred source

The live app is `index.html`, `sw.js` and `foods.json` at the top of this repo. Don't edit `index.html` by hand: it's built from this folder.

Build: `python3 src/build.py .` (writes `index.html`)

- `head.html` styles and page shell, `solo-head.html` Home Screen app tags
- `data.js` exercises, goals, plans, foods. `data2.js` equipment and the exercises it unlocks
- `figs.js` animated exercise figures
- `char.js` the cartoon character. `me.js` its card, and how saved days turn into its body
- `tour.js` first-open flow, walkthrough steps, and the help text behind the ? on each page
- `app.js` main logic. `gear.js` equipment, week, quests. `body.js` weight log, photos, food search
- When anything changes, raise the cache number in `sw.js` (for example `shred-6` to `shred-7`), so phones update at once

`main` goes live straight away. Work in progress goes on the `agent` branch and is checked before it is merged.
