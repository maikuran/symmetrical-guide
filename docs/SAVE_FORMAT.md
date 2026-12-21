# DBSAVE v1.0 セーブ形式

`.dbsave` はUTF-8 JSON形式です。ゲーム名、バージョン、形式識別子はそれぞれ `Dragon Battle`、`1.0`、`DBSAVE` です。

トップレベルには `player`、`dragons`、`inventory`、`island`、`progress`、`arena`、`quests`、`settings` と、研究・繁殖の進行タイマーが含まれます。

- `player`: level, xp, coins, gems, food, energy, energyAt, trophies
- `dragons[]`: id, level, xp, skills, skillLevels, masteries, sigil, trinkets
- `inventory`: potions, trinkets, sigilTrinkets, sigils, sigilTypes
- `island`: habitat, training, market, academy, farm, gemMine, tree, temples
- `progress`: wins, battles, stageUnlocked, stageCleared
- `arena`: name, team, season rewards
- `quests`: daily reset date and progress
- `settings`: bgm, sfx, volume levels
- `academyJob` / `masteryJob` / `breedingJob`: offline completion timestamps
- `stageTeam`: selected expedition team

旧DBSAVE v1.0データを読み込むと、不足するフィールドを初期化し、既存のドラゴン・進行データを維持します。セーブはlocalStorageへ自動保存し、直近5世代をバックアップします。手動エクスポート・インポートとGitHub Contents APIによる保存・読み込みにも対応します。

## GitHubトークン

ユーザーが保存チェックを明示した場合、トークンをlocalStorageとIndexedDBの両方に端末内保存します。この実装ではトークンは暗号化されません。共有端末では保存しないでください。保存したトークンは設定画面からではなく、アリーナ画面の「保存したトークンを削除」で削除できます。
