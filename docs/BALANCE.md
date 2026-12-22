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

## 2026-12-22 dragon stat and trinket pass

- Neutral base before element modifiers: HP 200, attack 60, defense 40 at level 1. Each element and element combination modifies these base values.
- Per-level growth: HP ×1.22, attack ×1.18, defense ×1.16. At level 30, the neutral reference reaches HP 63,894 and attack 7,290 before element, temple, sigil, or normal-trinket modifiers. Across the current 70 dragon definitions, level-30 HP ranges from 60,061 to 84,660 before other bonuses.
- Dual-element multiplier: ×1.12; triple-element multiplier: ×1.25. Each element also contributes a stat modifier, so different combinations have different results.
- Normal battle trinkets are distinct from sigil trinkets. Five normal trinkets increase one selected stat: HP +5%, attack +4%, or defense +4%. Normal trinkets drop during battles; sigil trinkets remain dedicated to sigil equipment, removal, and fusion.

## 2026-12-22 enemy difficulty rebalance
- Stage 1 enemy stat multiplier raised from 0.42 to 1.15; it remains one Lv.1 enemy so the two starter dragons can still win with sensible target selection.
- Stages 2–3 use 1.18, 4–10 use 1.28, 11–25 use 1.38, 26–50 use 1.50, 51–75 use 1.65, and 76–100 use 1.80 enemy stat multipliers.
- Expedition enemies now use each stage definition's `enemyLevel` instead of an unrelated formula that capped the final stage near Lv.20. Stage 100 therefore uses its authored Lv.48 enemies.
- Enemy skill activation chance increased from 35% to 50%; enemy basic attack power raised from 72% to 90%.
- Free battles and arena rivals now use full base stats (1.0 multiplier) rather than 62%/72% scaled stats.

## 2026-12-22 farm and progression update
- Farm Lv.1 produces 6 food per hour, with a storage cap of 72 food (12 hours). Each farm level adds 2 food/hour and increases the cap accordingly.
- Harvesting only transfers already-produced food to the player; it never creates an instant fixed reward.
- Each player-level increase grants one previously unowned dragon with exactly one element. The grant history is stored in `player.giftedLevels`.
- The winter joke event has 10 limited dragons. One random, non-repeating dragon can be claimed each day from Dec 22 through Dec 25, 2026 (Japan time).

## 2026-12-22 sigil and winter roster revision

- Sigil catalogue expanded to 12 types: Royal, Guardian, Vitality, Swift, Elemental, Berserk, Fortune, Recovery, Piercing, Resonance, Fortress, and Vampire.
- Royal bonus damage is proportional to current HP divided by maximum HP. At full HP it receives the full sigil bonus; the bonus decreases linearly as current HP falls.
- Recovery restores 2.5% of maximum HP at the start of each action. Piercing ignores 22% of the target's defense contribution. Elemental and Resonance increase skill damage. Vampire restores 8% of damage dealt.
- The Crionox gift is separate from the daily draw: every player can claim dragon-61 once from Dec 22 through Dec 25, 2026 (Japan time). The daily draw selects one non-repeating dragon from dragon-62 through dragon-70.
- Dragon-62 through dragon-70 were redrawn using the same 250×250 portrait framing, line weight, body proportions, face treatment, and shading conventions as the original roster, with individual wing, crest, tail, and ornament silhouettes.

## 2026-12-22 authored expedition stages and potion nerf

- All 100 expedition stages store explicit enemy count, each enemy level, HP scale, attack scale, defense scale, skill level, skill activation chance, sigil, and rewards in `js/stages.js`.
- Expedition enemies no longer scale from the player level or selected dragons’ average level. Replaying a stage always uses the same authored encounter values.
- The 100-coin experience potion now grants 100 EXP instead of 250 EXP. Its purchase price remains 100 coins.
