# Implementation notes — Dragon Battle v1.0

The legacy gameplay script was replaced with a single progression/combat flow while retaining the existing data catalog and all 100 expedition records. The game identifier, display version, archive name, and DBSAVE format remain v1.0.

## Integrated systems
- Food-based dragon leveling is separate from Academy skill research.
- Academy skill research is timed and continues while offline; Lv.6 mastery research takes 12 hours.
- Element temples unlock matching-element dragon level caps.
- Dragon detail is the equipment screen for sigils and trinkets.
- Sigil equipment, removal, and fusion consume sigil trinkets.
- Turn combat supports one, two, or three allies. All allies act once before the enemy round.
- Stage enemy count scales to the selected party size; the first stage is deliberately beginner-friendly.
- Stage enemies can use learned skills and carry sigils.
- Arena loads Dragonbase participant profiles for AI opponents when available, with a local AI fallback.
- Daily quests, breeding, offline resources, local saves, backups, import/export, and optional GitHub saves remain integrated.

## External dependencies
No runtime JavaScript package is required. The application is served by the included Node.js static server. GitHub integration requires internet access and a user-provided token.
