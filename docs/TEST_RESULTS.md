# Test results — Dragon Battle v1.0 overhaul

## Passed
- `node --check js/data.js`
- `node --check js/stages.js`
- `node --check js/game.js`
- VM boot test with a DOM shim: game booted and rendered home, training, facilities, academy, breeding, sigils, expedition, arena, quests, shop, save, and battle pages.
- Data integrity: 60 unique dragon records and 100 unique stage records.
- All stage enemy IDs resolve to a dragon record.
- Every dragon record has a matching SVG file.
- All 9 primary skill icon paths and all 5 sigil icon paths exist.
- SVG XML validation: 158 SVG files passed `xmlstarlet val -e`.
- Stage 1 setup: one Lv.1 enemy, 42% enemy stat scaling, and the default party contains two Lv.1 starters.

## Not verified in this environment
- Chromium headless startup timed out before producing DOM output. Browser click-through, animation, and audio remain unverified here.
- Dragonbase API read/write requires network access and a valid GitHub token. Live registration and global season ranking were not verified.
- IndexedDB token persistence requires a browser that supports IndexedDB; the DOM-shim test cannot validate its actual browser storage behavior.

Do not interpret the unverified items as successful tests.
- Gameplay smoke simulation: feed EXP raised a starter dragon to Lv.2; an elemental temple raised its cap to Lv.20; Stage 1 was completed by the two Lv.1 starter dragons.
- HTTP smoke test: `/`, `js/game.js`, `js/data.js`, `js/stages.js`, Dragon 60 SVG, Ancient skill SVG, Royal sigil SVG, and Shield status SVG returned HTTP 200.
