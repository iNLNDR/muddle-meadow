# Muddle Meadow

A learning game for children aged 3 to 12. Call the heroes of Indonesia, place them on the field and stop the Muddles. Answer English, Maths and Science questions to grow stronger.

Created by **inlndr**, 2026. It is an original game. It runs in the browser, with nothing to install or build.

## What is in the game

- 116 stages in all 38 provinces of Indonesia, each on Easy, Normal and Hard
- 4 age groups: Pre-school, Primary 1 and 2, Primary 3 and 4, Primary 5 and 6
- 36 kinds of enemy: monsters, comic soldiers of the old empires, and monsters about real problems such as forest fires and plastic rubbish
- Hero combos: shots that fly past a power hero pick up fire, water, thunder and more
- A Tower with 50 floors and an Endless mode
- 33 heroes to collect, each with a short story
- 21 lobby backgrounds, 3 for each island group you make safe
- A shop with heroes, cloths, glows, items and 15 animal companions from all over Indonesia
- Real rewards that children ask for with coins and a grown-up approves with a 4-digit code
- English, Maths and Science questions with Indonesian names, food, places and rupiah
- Questions and stories read aloud, and easier letters

## Put it online with GitHub Pages

1. Make a new **public** repository on GitHub, for example `muddle-meadow`.
2. Unzip the download. Choose **Add file > Upload files**, add **all the files** (not the zip), then tap **Commit changes**. `index.html` must be at the top level, not inside a folder.
3. Open **Settings > Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Choose the branch **main** and the folder **/ (root)**, then tap **Save**.
6. Wait a few minutes. The game opens at:

   `https://YOUR-USERNAME.github.io/muddle-meadow/`

On a phone, if you cannot see **Upload files** or **Settings**, ask Safari for the desktop website, or use a computer.

## Add the play button to an iPhone or iPad

1. Open the address in **Safari**.
2. Tap **Share**. On some iPhones it is inside the **...** menu.
3. Tap **Add to Home Screen**.
4. Keep **Open as Web App** on, if you see it, then tap **Add**.

The game now has its own icon and opens full screen. After it has opened once with internet, it can also open offline.

## Good to know

- **Progress stays on one device.** Always play from the same place. The Home Screen icon and the Safari page can keep separate progress, so add the icon first and play from there.
- Deleting the icon or clearing website data can erase the progress.
- Progress from the version on claude.ai does not move over.
- Reading aloud uses the voices built into the device. Pick one under **Choose the reading voice** on the player page. On iPhone and iPad, Safari may offer only simple voices that sound robotic, even if better ones are installed.
- If there is no sound on an iPhone, turn off silent mode and raise the volume.
- A grown-up should set the 4-digit reward code before a child plays. It keeps children out of the page, but it is not strong security.
- The letters come from Google Fonts. Offline, the game may use the device's own letters.
- The soldiers stand for the armies of the past, not for people today.
- The map is simplified and the hero stories are short. Check them before using them for school.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The page, screens and styles |
| `game.js` | Battles, screens and saving |
| `shop_ui.js` | Shop and real rewards |
| `goods.js` | Things to buy and the first reward list |
| `questions.js` | English, Maths and Science questions |
| `questions2.js` | More questions, and lists you can add words to |
| `sfx.js` | Battle sounds: heroes, enemies, hits, winning and losing |
| `heroes.js` | Hero stories |
| `sprites.js` | The 16-bit pixel pictures |
| `rig.js` | How characters move, and the island plants |
| `pics.js` | Pictures used in the questions |
| `combos.js` | Hero combos |
| `views.js` | Lobby backgrounds and the player page |
| `map.js` | Map, provinces and stage names |
| `music.js` | Music and sounds |
| `art.js` | Draws the pictures and the battlefield |
| `sw.js` | Lets the game open offline |
| `manifest.webmanifest`, `icon-*.png` | Home Screen name and icon |

## Update the game

Upload the changed files with the same names. GitHub Pages updates by itself after a few minutes. Close the game fully and open it again to see the change.
