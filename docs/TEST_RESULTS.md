# Test Results — Dragon Battle v1.0

## Passed
- `node --check js/game.js`
- `node --check js/data.js`
- `node --check server.js`
- All 70 dragon IDs are unique and have matching SVG assets.
- All 70 dragon SVG files pass XML validation (`xmlstarlet val -e`).
- All 70 dragon SVG files have distinct SHA-256 hashes.
- Event roster contains 10 unique limited dragons, including Cryonox (`dragon-61`).
- Cryonox has Ancient, Ice, and Light attributes.
- Node logic harness: farm produces 6 food per hour at Farm Lv.1, harvesting collects only accumulated production, player level-up grants an unowned single-element dragon, and the daily event claim grants one limited dragon.
- Legacy-save migration harness: event state, farm timer, player gift history, and Dragonbase branch defaults are added safely.
- Local HTTP checks: index, game script, data script, and event dragon SVG respond successfully.
- ZIP integrity check (`unzip -t`).

## Not verified
- Chromium headless launch timed out in this environment; complete real-browser UI interaction and visual behavior are not claimed as verified.
- Live GitHub/Dragonbase requests were not performed; they require the user's network access and GitHub token.
