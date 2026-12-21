# Dragon Battle v1.0

ブラウザで動くドラゴン育成・バトルゲームです。ゲーム名、バージョン、セーブ形式は `Dragon Battle v1.0` / `DBSAVE 1.0` のままです。

## 起動方法

- `index.html` をローカルサーバーで開きます。
- `./serve.sh` または `node server.js 8000` を実行し、表示されたローカルURLへアクセスします。
- セーブはブラウザの `localStorage` に自動保存されます。エクスポートした `.dbsave` ファイルから復元もできます。

## はじめに

1. 「ぼうけんをはじめる」でホームへ進みます。
2. 「いくせい」→「レベルを上げる」でドラゴンを選び、食料を与えます。食料10こで50 EXPです。
3. 食料が足りない場合は「しせつ」→「農場の収穫」を押します。
4. ステージ1はLv.1のドラゴン1体の敵です。最初の2体で勝てるよう、敵のHP・攻撃力を抑えています。
5. ドラゴンのシギルは「図鑑」→所持ドラゴン→「シギルそうび」から装着します。装着・取り外し・融合にはシギルトリンケットが必要です。
6. スキル習得は「アカデミー」です。餌やりとスキル訓練は別の仕組みです。

## 育成と施設

- 餌やり: 食料を消費してドラゴンEXPを獲得。レベル上限は通常Lv.10。
- 属性神殿: 属性ごとに購入し、その属性のドラゴン上限をLv.20へ解放。以後、Lv.30は同属性Lv.20を3体、Lv.40は同属性Lv.25を4体などの条件で段階解放。
- アカデミー: 属性スキルLv.1～6を時間をかけて習得。Lv.6は12時間。Lv.6習得後、マスタリー研究に12時間。
- 農場: 食料を収穫。ジェムツリーは3時間ごと、ジェム鉱山は8時間ごとにオフライン生産。
- 繁殖: 親ドラゴン2体を選択。生息地の空き容量が必要。時間経過後に孵化。

## バトル

- 1～3体のドラゴンを選んで戦闘できます。
- ステージは100面。各面の敵編成・レベル・報酬を定義しています。
- 味方は選んだ全員が1巡ずつ行動してから敵のターンになります。
- 敵AIも習得スキル、シギル、状態効果を使用します。
- アリーナはDragonbaseの参戦プロフィールを読み込んでAI対戦します。接続できない場合はローカルAIに切り替わります。

## シギル

- 5タイプ: 王道、守護、生命、疾風、属性。
- 5ランク: Common、Normal、Hyper、Super、Extreme。
- 融合: Common×5→Normal、Normal×6→Hyper、Hyper×7→Super、Super×8→Extreme。
- ドラゴンへの装着、取り外し、融合にシギルトリンケットを使用します。
- 王道は最大HPに応じて追加ダメージを与えます。

## Dragonbase

アリーナ画面からプレイヤー名、参戦ドラゴン1～3体、GitHubトークンを設定して登録します。トークンの保存を明示的に選んだ場合、localStorageとIndexedDBの両方へ端末内保存します。これは暗号化されない端末内保存です。共有端末では保存しないでください。

12月31日のシーズン終了時、全員にウペリドラゴンを配布し、Dragonbase登録プロフィールのトロフィー最多プレイヤーにリースクドラゴンを配布します。順位の確定にはDragonbaseへの接続が必要です。

### Arena, trinkets, and local save destination

- In Arena, select 1–3 of your dragons, choose a player shown in the Dragonbase roster, then start the match. Registered opponent teams are controlled by AI. The last successfully loaded roster is cached locally for offline display.
- Normal trinkets are battle drops. Five normal trinkets improve one chosen stat on a dragon: HP (+5%), attack (+4%), or defense (+4%). Sigil trinkets are a separate currency used only for sigil equipment, removal, and fusion.
- Neutral base stats are HP 200 / attack 60 at level 1. Elements and combinations modify the base. Level-30 neutral reference HP is 63,894; the current dragon set ranges from 60,061 to 84,660 HP before other bonuses.
- The save page remembers a relative save path. Choose a destination folder in a browser that supports the File System Access API to write the `.dbsave` file there. The browser does not permit arbitrary absolute path access.

## 2026 Winter update (v1.0)
- Farm food is produced over real time: 6 food/hour at Farm Lv.1, with a 12-hour storage cap. Harvesting only collects produced food.
- Each player-level increase grants one unowned single-element dragon.
- The December 22–25, 2026 joke event “ぼっちなあなたにエンシェントプレゼント” grants one random, non-repeating limited dragon per day from a ten-dragon roster.
- Cryonox (クリオノックス) is the blue cosmic crystal Ancient dragon in the event roster.
- All 70 dragon portraits have individual SVG artwork; the original 60 and 10 limited additions are included.
- Dragonbase file path and branch settings are remembered in localStorage and in the save settings.
