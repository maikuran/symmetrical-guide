# Balance notes — Dragon Battle v1.0

## Starter experience
- Start with ヒバナ and ミズタマ at Lv.1, 1,200 coins, 50 gems, 180 food, and 5 energy.
- Stage 1 uses one Lv.1 enemy with 42% stat scaling. Stages 2–3 use at most two enemies and 58% scaling. Later stages scale to 68% before level and skill progression.
- All selected allies act once per round before the enemy team acts.
- First stage rewards enough player EXP to reach Player Lv.2, so the first temple and academy upgrade become available.

## Feeding and experience
- 10 food = 50 dragon EXP.
- 25 food = 140 dragon EXP.
- 50 food = 300 dragon EXP.
- Potion = 250 dragon EXP.
- Dragon EXP requirement: `floor(28 + level*22 + level^1.45*10)`.
- Normal dragon level cap is 10; matching elemental temple progression raises it to 20/30/40/50.

## Academy
- Skill research durations: Lv.1 2m, Lv.2 10m, Lv.3 1h, Lv.4 3h, Lv.5 6h, Lv.6 12h.
- Academy level is the maximum skill level available.
- Lv.6 skill is required before a 12-hour mastery research.

## Battle and progression
- Stage 1 enemy HP/attack/defense are scaled to 42%.
- Stage 2–3 use 58%; later stages use 68% plus stage level progression.
- Player party size determines enemy count (Stage 1 always one enemy).
- Arena AI prefers registered Dragonbase teams when available and falls back to local AI when the repository cannot be reached.

## Temples
- Temple purchase: Player Lv.2, 900 coins, unlocks Lv.20.
- Lv.30: 3 matching-element dragons at Lv.20, Player Lv.10.
- Lv.40: 4 matching-element dragons at Lv.25, Player Lv.15.
- Lv.50: 4 matching-element dragons at Lv.35, Player Lv.20.
