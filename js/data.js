window.ELEMENTS = [
  {
    "id": "fire",
    "name": "ひ",
    "color": "#ed795e"
  },
  {
    "id": "water",
    "name": "みず",
    "color": "#62a8d8"
  },
  {
    "id": "wind",
    "name": "かぜ",
    "color": "#83bda0"
  },
  {
    "id": "earth",
    "name": "つち",
    "color": "#b68a60"
  },
  {
    "id": "light",
    "name": "ひかり",
    "color": "#e6bd5c"
  },
  {
    "id": "dark",
    "name": "やみ",
    "color": "#8274b8"
  },
  {
    "id": "thunder",
    "name": "かみなり",
    "color": "#e2c34f"
  },
  {
    "id": "ice",
    "name": "こおり",
    "color": "#8fcbd5"
  },
  {
    "id": "ancient",
    "name": "えんしぇんと",
    "color": "#b99be7"
  }
];
ELEMENTS.push({id:"ancient",name:"えんしぇんと",color:"#b99be7"});
window.DRAGONS = [
  {
    "id": "dragon-01",
    "name": "ヒバナ",
    "description": "こうきしんおうせいで、しまのくさばなをあつめるのがすき。",
    "element": "fire",
    "rarity": "Common",
    "base": {
      "hp": 90,
      "attack": 17,
      "defense": 13,
      "speed": 12
    },
    "growth": {
      "hp": 9,
      "attack": 2.2,
      "defense": 1.8,
      "speed": 1.5
    },
    "skill": "ブレイブバースト",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "まるいこりゅう",
    "acquisition": "最初の仲間"
  },
  {
    "id": "dragon-02",
    "name": "ミズタマ",
    "description": "ちいさなからだにつよいいしをひめている。",
    "element": "water",
    "rarity": "Common",
    "base": {
      "hp": 92,
      "attack": 17,
      "defense": 13,
      "speed": 12
    },
    "growth": {
      "hp": 10,
      "attack": 2.45,
      "defense": 2,
      "speed": 1.65
    },
    "skill": "エレメントウェーブ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "ながいみみをもつこりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-03",
    "name": "ハヤテ",
    "description": "なかまをまもるときにほんとうのちからをはっきする。",
    "element": "wind",
    "rarity": "Common",
    "base": {
      "hp": 95,
      "attack": 18,
      "defense": 13,
      "speed": 12
    },
    "growth": {
      "hp": 11,
      "attack": 2.7,
      "defense": 2.2,
      "speed": 1.8
    },
    "skill": "ガーディアンシェル",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "つばさのおおきなひりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-04",
    "name": "コハク",
    "description": "なかまのきもちにびんかんで、おだやかなせいかく。",
    "element": "earth",
    "elements": [
      "earth",
      "water"
    ],
    "rarity": "Common",
    "base": {
      "hp": 98,
      "attack": 18,
      "defense": 14,
      "speed": 13
    },
    "growth": {
      "hp": 12,
      "attack": 2.2,
      "defense": 1.8,
      "speed": 1.95
    },
    "skill": "リカバリーミスト",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "つののあるしゅごりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-05",
    "name": "ルミナ",
    "description": "よぞらをながめるしずかなじかんがすき。",
    "element": "light",
    "rarity": "Common",
    "base": {
      "hp": 100,
      "attack": 19,
      "defense": 14,
      "speed": 13
    },
    "growth": {
      "hp": 9,
      "attack": 2.45,
      "defense": 2,
      "speed": 1.5
    },
    "skill": "ブレイブバースト",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "ふわふわしたこりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-06",
    "name": "ヨル",
    "description": "めずらしいこうせきをみつけるさいのうがある。",
    "element": "dark",
    "rarity": "Common",
    "base": {
      "hp": 103,
      "attack": 19,
      "defense": 15,
      "speed": 14
    },
    "growth": {
      "hp": 10,
      "attack": 2.7,
      "defense": 2.2,
      "speed": 1.65
    },
    "skill": "エレメントウェーブ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "こうらをもつりゅう",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-07",
    "name": "ビリリ",
    "description": "かぜのながれをよむのがとくいなたびずき。",
    "element": "thunder",
    "elements": [
      "thunder",
      "wind"
    ],
    "rarity": "Common",
    "base": {
      "hp": 106,
      "attack": 20,
      "defense": 15,
      "speed": 14
    },
    "growth": {
      "hp": 11,
      "attack": 2.2,
      "defense": 1.8,
      "speed": 1.8
    },
    "skill": "ガーディアンシェル",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "はなかざりのりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-08",
    "name": "シモン",
    "description": "ふるいいせきのそばでくらしている。",
    "element": "ice",
    "rarity": "Common",
    "base": {
      "hp": 108,
      "attack": 20,
      "defense": 15,
      "speed": 15
    },
    "growth": {
      "hp": 12,
      "attack": 2.45,
      "defense": 2,
      "speed": 1.95
    },
    "skill": "リカバリーミスト",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "ほそみのひりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-09",
    "name": "フレア",
    "description": "こうきしんおうせいで、しまのくさばなをあつめるのがすき。",
    "element": "fire",
    "elements": [
      "fire",
      "light"
    ],
    "rarity": "Common",
    "base": {
      "hp": 111,
      "attack": 21,
      "defense": 16,
      "speed": 15
    },
    "growth": {
      "hp": 9,
      "attack": 2.7,
      "defense": 2.2,
      "speed": 1.5
    },
    "skill": "ブレイブバースト",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "たてがみのりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-10",
    "name": "アワユキ",
    "description": "ちいさなからだにつよいいしをひめている。",
    "element": "water",
    "elements": [
      "fire",
      "wind",
      "light"
    ],
    "rarity": "Common",
    "base": {
      "hp": 114,
      "attack": 21,
      "defense": 16,
      "speed": 16
    },
    "growth": {
      "hp": 10,
      "attack": 2.2,
      "defense": 1.8,
      "speed": 1.65
    },
    "skill": "エレメントウェーブ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "けっしょうのりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-11",
    "name": "カゼマル",
    "description": "なかまをまもるときにほんとうのちからをはっきする。",
    "element": "wind",
    "rarity": "Common",
    "base": {
      "hp": 117,
      "attack": 22,
      "defense": 17,
      "speed": 16
    },
    "growth": {
      "hp": 11,
      "attack": 2.45,
      "defense": 2,
      "speed": 1.8
    },
    "skill": "ガーディアンシェル",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "まるいこりゅう",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-12",
    "name": "モグラノ",
    "description": "なかまのきもちにびんかんで、おだやかなせいかく。",
    "element": "earth",
    "elements": [
      "water",
      "ice"
    ],
    "rarity": "Common",
    "base": {
      "hp": 119,
      "attack": 23,
      "defense": 17,
      "speed": 17
    },
    "growth": {
      "hp": 12,
      "attack": 2.7,
      "defense": 2.2,
      "speed": 1.95
    },
    "skill": "リカバリーミスト",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "ながいみみをもつこりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-13",
    "name": "ホタル",
    "description": "よぞらをながめるしずかなじかんがすき。",
    "element": "light",
    "rarity": "Common",
    "base": {
      "hp": 122,
      "attack": 23,
      "defense": 18,
      "speed": 17
    },
    "growth": {
      "hp": 9,
      "attack": 2.2,
      "defense": 1.8,
      "speed": 1.5
    },
    "skill": "ブレイブバースト",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "つばさのおおきなひりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-14",
    "name": "ナイト",
    "description": "めずらしいこうせきをみつけるさいのうがある。",
    "element": "dark",
    "rarity": "Common",
    "base": {
      "hp": 125,
      "attack": 24,
      "defense": 18,
      "speed": 18
    },
    "growth": {
      "hp": 10,
      "attack": 2.45,
      "defense": 2,
      "speed": 1.65
    },
    "skill": "エレメントウェーブ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "つののあるしゅごりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-15",
    "name": "ライカ",
    "description": "かぜのながれをよむのがとくいなたびずき。",
    "element": "thunder",
    "elements": [
      "earth",
      "fire"
    ],
    "rarity": "Common",
    "base": {
      "hp": 127,
      "attack": 24,
      "defense": 18,
      "speed": 18
    },
    "growth": {
      "hp": 11,
      "attack": 2.7,
      "defense": 2.2,
      "speed": 1.8
    },
    "skill": "ガーディアンシェル",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "ふわふわしたこりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-16",
    "name": "フロスト",
    "description": "ふるいいせきのそばでくらしている。",
    "element": "ice",
    "rarity": "Common",
    "base": {
      "hp": 130,
      "attack": 25,
      "defense": 19,
      "speed": 19
    },
    "growth": {
      "hp": 12,
      "attack": 2.2,
      "defense": 1.8,
      "speed": 1.95
    },
    "skill": "リカバリーミスト",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "こうらをもつりゅう",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-17",
    "name": "ボンバー",
    "description": "こうきしんおうせいで、しまのくさばなをあつめるのがすき。",
    "element": "fire",
    "rarity": "Common",
    "base": {
      "hp": 133,
      "attack": 25,
      "defense": 19,
      "speed": 19
    },
    "growth": {
      "hp": 9,
      "attack": 2.45,
      "defense": 2,
      "speed": 1.5
    },
    "skill": "ブレイブバースト",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "はなかざりのりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-18",
    "name": "アクアリス",
    "description": "ちいさなからだにつよいいしをひめている。",
    "element": "water",
    "elements": [
      "wind",
      "light"
    ],
    "rarity": "Common",
    "base": {
      "hp": 135,
      "attack": 26,
      "defense": 20,
      "speed": 20
    },
    "growth": {
      "hp": 10,
      "attack": 2.7,
      "defense": 2.2,
      "speed": 1.65
    },
    "skill": "エレメントウェーブ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "ほそみのひりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-19",
    "name": "ツバサ",
    "description": "なかまをまもるときにほんとうのちからをはっきする。",
    "element": "wind",
    "rarity": "Uncommon",
    "base": {
      "hp": 138,
      "attack": 26,
      "defense": 20,
      "speed": 20
    },
    "growth": {
      "hp": 11,
      "attack": 2.2,
      "defense": 1.8,
      "speed": 1.8
    },
    "skill": "ガーディアンシェル",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "たてがみのりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-20",
    "name": "ガンロック",
    "description": "なかまのきもちにびんかんで、おだやかなせいかく。",
    "element": "earth",
    "elements": [
      "water",
      "ice",
      "light"
    ],
    "rarity": "Uncommon",
    "base": {
      "hp": 141,
      "attack": 27,
      "defense": 20,
      "speed": 21
    },
    "growth": {
      "hp": 12,
      "attack": 2.45,
      "defense": 2,
      "speed": 1.95
    },
    "skill": "リカバリーミスト",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "けっしょうのりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-21",
    "name": "セレネ",
    "description": "よぞらをながめるしずかなじかんがすき。",
    "element": "light",
    "elements": [
      "dark",
      "ice"
    ],
    "rarity": "Uncommon",
    "base": {
      "hp": 144,
      "attack": 28,
      "defense": 21,
      "speed": 21
    },
    "growth": {
      "hp": 9,
      "attack": 2.7,
      "defense": 2.2,
      "speed": 1.5
    },
    "skill": "ブレイブバースト",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "まるいこりゅう",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-22",
    "name": "クロウ",
    "description": "めずらしいこうせきをみつけるさいのうがある。",
    "element": "dark",
    "rarity": "Uncommon",
    "base": {
      "hp": 146,
      "attack": 28,
      "defense": 21,
      "speed": 22
    },
    "growth": {
      "hp": 10,
      "attack": 2.2,
      "defense": 1.8,
      "speed": 1.65
    },
    "skill": "エレメントウェーブ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "ながいみみをもつこりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-23",
    "name": "サンダ",
    "description": "かぜのながれをよむのがとくいなたびずき。",
    "element": "thunder",
    "rarity": "Uncommon",
    "base": {
      "hp": 149,
      "attack": 29,
      "defense": 22,
      "speed": 22
    },
    "growth": {
      "hp": 11,
      "attack": 2.45,
      "defense": 2,
      "speed": 1.8
    },
    "skill": "ガーディアンシェル",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "つばさのおおきなひりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-24",
    "name": "ユキネ",
    "description": "ふるいいせきのそばでくらしている。",
    "element": "ice",
    "elements": [
      "thunder",
      "fire"
    ],
    "rarity": "Uncommon",
    "base": {
      "hp": 152,
      "attack": 29,
      "defense": 22,
      "speed": 23
    },
    "growth": {
      "hp": 12,
      "attack": 2.7,
      "defense": 2.2,
      "speed": 1.95
    },
    "skill": "リカバリーミスト",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "つののあるしゅごりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-25",
    "name": "マグマル",
    "description": "こうきしんおうせいで、しまのくさばなをあつめるのがすき。",
    "element": "fire",
    "rarity": "Uncommon",
    "base": {
      "hp": 154,
      "attack": 30,
      "defense": 23,
      "speed": 23
    },
    "growth": {
      "hp": 9,
      "attack": 2.2,
      "defense": 1.8,
      "speed": 1.5
    },
    "skill": "ブレイブバースト",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "ふわふわしたこりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-26",
    "name": "シズク",
    "description": "ちいさなからだにつよいいしをひめている。",
    "element": "water",
    "rarity": "Uncommon",
    "base": {
      "hp": 157,
      "attack": 30,
      "defense": 23,
      "speed": 24
    },
    "growth": {
      "hp": 10,
      "attack": 2.45,
      "defense": 2,
      "speed": 1.65
    },
    "skill": "エレメントウェーブ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "こうらをもつりゅう",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-27",
    "name": "ソヨカ",
    "description": "なかまをまもるときにほんとうのちからをはっきする。",
    "element": "wind",
    "elements": [
      "water",
      "light"
    ],
    "rarity": "Uncommon",
    "base": {
      "hp": 160,
      "attack": 31,
      "defense": 23,
      "speed": 24
    },
    "growth": {
      "hp": 11,
      "attack": 2.7,
      "defense": 2.2,
      "speed": 1.8
    },
    "skill": "ガーディアンシェル",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "はなかざりのりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-28",
    "name": "テラノ",
    "description": "なかまのきもちにびんかんで、おだやかなせいかく。",
    "element": "earth",
    "rarity": "Uncommon",
    "base": {
      "hp": 162,
      "attack": 31,
      "defense": 24,
      "speed": 24
    },
    "growth": {
      "hp": 12,
      "attack": 2.2,
      "defense": 1.8,
      "speed": 1.95
    },
    "skill": "リカバリーミスト",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "ほそみのひりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-29",
    "name": "キラリ",
    "description": "よぞらをながめるしずかなじかんがすき。",
    "element": "light",
    "rarity": "Uncommon",
    "base": {
      "hp": 165,
      "attack": 32,
      "defense": 24,
      "speed": 25
    },
    "growth": {
      "hp": 9,
      "attack": 2.45,
      "defense": 2,
      "speed": 1.5
    },
    "skill": "ブレイブバースト",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "たてがみのりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-30",
    "name": "カゲロウ",
    "description": "めずらしいこうせきをみつけるさいのうがある。",
    "element": "dark",
    "elements": [
      "earth",
      "dark"
    ],
    "rarity": "Uncommon",
    "base": {
      "hp": 168,
      "attack": 32,
      "defense": 25,
      "speed": 25
    },
    "growth": {
      "hp": 10,
      "attack": 2.7,
      "defense": 2.2,
      "speed": 1.65
    },
    "skill": "エレメントウェーブ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "けっしょうのりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-31",
    "name": "ボルト",
    "description": "かぜのながれをよむのがとくいなたびずき。",
    "element": "thunder",
    "rarity": "Rare",
    "base": {
      "hp": 171,
      "attack": 33,
      "defense": 25,
      "speed": 26
    },
    "growth": {
      "hp": 11,
      "attack": 2.2,
      "defense": 1.8,
      "speed": 1.8
    },
    "skill": "ガーディアンシェル",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "まるいこりゅう",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-32",
    "name": "ヒョウカ",
    "description": "ふるいいせきのそばでくらしている。",
    "element": "ice",
    "rarity": "Rare",
    "base": {
      "hp": 173,
      "attack": 34,
      "defense": 26,
      "speed": 26
    },
    "growth": {
      "hp": 12,
      "attack": 2.45,
      "defense": 2,
      "speed": 1.95
    },
    "skill": "リカバリーミスト",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "ながいみみをもつこりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-33",
    "name": "ドラコ",
    "description": "こうきしんおうせいで、しまのくさばなをあつめるのがすき。",
    "element": "fire",
    "elements": [
      "wind",
      "thunder"
    ],
    "rarity": "Rare",
    "base": {
      "hp": 176,
      "attack": 34,
      "defense": 26,
      "speed": 27
    },
    "growth": {
      "hp": 9,
      "attack": 2.7,
      "defense": 2.2,
      "speed": 1.5
    },
    "skill": "ブレイブバースト",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "つばさのおおきなひりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-34",
    "name": "ポセイド",
    "description": "ちいさなからだにつよいいしをひめている。",
    "element": "water",
    "rarity": "Rare",
    "base": {
      "hp": 179,
      "attack": 35,
      "defense": 26,
      "speed": 27
    },
    "growth": {
      "hp": 10,
      "attack": 2.2,
      "defense": 1.8,
      "speed": 1.65
    },
    "skill": "エレメントウェーブ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "つののあるしゅごりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-35",
    "name": "ウィスプ",
    "description": "なかまをまもるときにほんとうのちからをはっきする。",
    "element": "wind",
    "rarity": "Rare",
    "base": {
      "hp": 181,
      "attack": 35,
      "defense": 27,
      "speed": 28
    },
    "growth": {
      "hp": 11,
      "attack": 2.45,
      "defense": 2,
      "speed": 1.8
    },
    "skill": "ガーディアンシェル",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "ふわふわしたこりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-36",
    "name": "グラニト",
    "description": "なかまのきもちにびんかんで、おだやかなせいかく。",
    "element": "earth",
    "elements": [
      "ice",
      "water"
    ],
    "rarity": "Rare",
    "base": {
      "hp": 184,
      "attack": 36,
      "defense": 27,
      "speed": 28
    },
    "growth": {
      "hp": 12,
      "attack": 2.7,
      "defense": 2.2,
      "speed": 1.95
    },
    "skill": "リカバリーミスト",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "こうらをもつりゅう",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-37",
    "name": "オーロラ",
    "description": "よぞらをながめるしずかなじかんがすき。",
    "element": "light",
    "rarity": "Rare",
    "base": {
      "hp": 187,
      "attack": 36,
      "defense": 28,
      "speed": 29
    },
    "growth": {
      "hp": 9,
      "attack": 2.2,
      "defense": 1.8,
      "speed": 1.5
    },
    "skill": "ブレイブバースト",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "はなかざりのりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-38",
    "name": "ヴェイル",
    "description": "めずらしいこうせきをみつけるさいのうがある。",
    "element": "dark",
    "rarity": "Rare",
    "base": {
      "hp": 189,
      "attack": 37,
      "defense": 28,
      "speed": 29
    },
    "growth": {
      "hp": 10,
      "attack": 2.45,
      "defense": 2,
      "speed": 1.65
    },
    "skill": "エレメントウェーブ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "ほそみのひりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-39",
    "name": "テンペスト",
    "description": "かぜのながれをよむのがとくいなたびずき。",
    "element": "thunder",
    "elements": [
      "fire",
      "earth"
    ],
    "rarity": "Rare",
    "base": {
      "hp": 192,
      "attack": 37,
      "defense": 28,
      "speed": 30
    },
    "growth": {
      "hp": 11,
      "attack": 2.7,
      "defense": 2.2,
      "speed": 1.8
    },
    "skill": "ガーディアンシェル",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "たてがみのりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-40",
    "name": "クリスタ",
    "description": "ふるいいせきのそばでくらしている。",
    "element": "ice",
    "elements": [
      "thunder",
      "wind",
      "light"
    ],
    "rarity": "Rare",
    "base": {
      "hp": 195,
      "attack": 38,
      "defense": 29,
      "speed": 30
    },
    "growth": {
      "hp": 12,
      "attack": 2.2,
      "defense": 1.8,
      "speed": 1.95
    },
    "skill": "リカバリーミスト",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "けっしょうのりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-41",
    "name": "アカツキ",
    "description": "こうきしんおうせいで、しまのくさばなをあつめるのがすき。",
    "element": "fire",
    "rarity": "Rare",
    "base": {
      "hp": 198,
      "attack": 39,
      "defense": 29,
      "speed": 31
    },
    "growth": {
      "hp": 9,
      "attack": 2.45,
      "defense": 2,
      "speed": 1.5
    },
    "skill": "ブレイブバースト",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "まるいこりゅう",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-42",
    "name": "ネレイス",
    "description": "ちいさなからだにつよいいしをひめている。",
    "element": "water",
    "elements": [
      "light",
      "wind"
    ],
    "rarity": "Rare",
    "base": {
      "hp": 200,
      "attack": 39,
      "defense": 30,
      "speed": 31
    },
    "growth": {
      "hp": 10,
      "attack": 2.7,
      "defense": 2.2,
      "speed": 1.65
    },
    "skill": "エレメントウェーブ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "ながいみみをもつこりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-43",
    "name": "シルフィ",
    "description": "なかまをまもるときにほんとうのちからをはっきする。",
    "element": "wind",
    "rarity": "Epic",
    "base": {
      "hp": 203,
      "attack": 40,
      "defense": 30,
      "speed": 32
    },
    "growth": {
      "hp": 11,
      "attack": 2.2,
      "defense": 1.8,
      "speed": 1.8
    },
    "skill": "ガーディアンシェル",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "つばさのおおきなひりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-44",
    "name": "バサルト",
    "description": "なかまのきもちにびんかんで、おだやかなせいかく。",
    "element": "earth",
    "rarity": "Epic",
    "base": {
      "hp": 206,
      "attack": 40,
      "defense": 31,
      "speed": 32
    },
    "growth": {
      "hp": 12,
      "attack": 2.45,
      "defense": 2,
      "speed": 1.95
    },
    "skill": "リカバリーミスト",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "つののあるしゅごりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-45",
    "name": "ステラ",
    "description": "よぞらをながめるしずかなじかんがすき。",
    "element": "light",
    "elements": [
      "dark",
      "thunder"
    ],
    "rarity": "Epic",
    "base": {
      "hp": 208,
      "attack": 41,
      "defense": 31,
      "speed": 33
    },
    "growth": {
      "hp": 9,
      "attack": 2.7,
      "defense": 2.2,
      "speed": 1.5
    },
    "skill": "ブレイブバースト",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "ふわふわしたこりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-46",
    "name": "ノクス",
    "description": "めずらしいこうせきをみつけるさいのうがある。",
    "element": "dark",
    "rarity": "Epic",
    "base": {
      "hp": 211,
      "attack": 41,
      "defense": 31,
      "speed": 33
    },
    "growth": {
      "hp": 10,
      "attack": 2.2,
      "defense": 1.8,
      "speed": 1.65
    },
    "skill": "エレメントウェーブ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "こうらをもつりゅう",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-47",
    "name": "ライジン",
    "description": "かぜのながれをよむのがとくいなたびずき。",
    "element": "thunder",
    "rarity": "Epic",
    "base": {
      "hp": 214,
      "attack": 42,
      "defense": 32,
      "speed": 34
    },
    "growth": {
      "hp": 11,
      "attack": 2.45,
      "defense": 2,
      "speed": 1.8
    },
    "skill": "ガーディアンシェル",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "はなかざりのりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-48",
    "name": "フブキ",
    "description": "ふるいいせきのそばでくらしている。",
    "element": "ice",
    "elements": [
      "ice",
      "light"
    ],
    "rarity": "Epic",
    "base": {
      "hp": 216,
      "attack": 42,
      "defense": 32,
      "speed": 34
    },
    "growth": {
      "hp": 12,
      "attack": 2.7,
      "defense": 2.2,
      "speed": 1.95
    },
    "skill": "リカバリーミスト",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "ほそみのひりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-49",
    "name": "フェニア",
    "description": "こうきしんおうせいで、しまのくさばなをあつめるのがすき。",
    "element": "fire",
    "rarity": "Epic",
    "base": {
      "hp": 219,
      "attack": 43,
      "defense": 33,
      "speed": 35
    },
    "growth": {
      "hp": 9,
      "attack": 2.2,
      "defense": 1.8,
      "speed": 1.5
    },
    "skill": "ブレイブバースト",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "たてがみのりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-50",
    "name": "マリーナ",
    "description": "ちいさなからだにつよいいしをひめている。",
    "element": "water",
    "elements": [
      "ice",
      "dark",
      "water"
    ],
    "rarity": "Epic",
    "base": {
      "hp": 222,
      "attack": 43,
      "defense": 33,
      "speed": 35
    },
    "growth": {
      "hp": 10,
      "attack": 2.45,
      "defense": 2,
      "speed": 1.65
    },
    "skill": "エレメントウェーブ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "けっしょうのりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-51",
    "name": "ゼファ",
    "description": "なかまをまもるときにほんとうのちからをはっきする。",
    "element": "wind",
    "elements": [
      "fire",
      "thunder"
    ],
    "rarity": "Epic",
    "base": {
      "hp": 225,
      "attack": 44,
      "defense": 34,
      "speed": 36
    },
    "growth": {
      "hp": 11,
      "attack": 2.7,
      "defense": 2.2,
      "speed": 1.8
    },
    "skill": "ガーディアンシェル",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "まるいこりゅう",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-52",
    "name": "ガイア",
    "description": "なかまのきもちにびんかんで、おだやかなせいかく。",
    "element": "earth",
    "rarity": "Epic",
    "base": {
      "hp": 227,
      "attack": 45,
      "defense": 34,
      "speed": 36
    },
    "growth": {
      "hp": 12,
      "attack": 2.2,
      "defense": 1.8,
      "speed": 1.95
    },
    "skill": "リカバリーミスト",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "ながいみみをもつこりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-53",
    "name": "アルバ",
    "description": "よぞらをながめるしずかなじかんがすき。",
    "element": "light",
    "rarity": "Epic",
    "base": {
      "hp": 230,
      "attack": 45,
      "defense": 34,
      "speed": 36
    },
    "growth": {
      "hp": 9,
      "attack": 2.45,
      "defense": 2,
      "speed": 1.5
    },
    "skill": "ブレイブバースト",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "つばさのおおきなひりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-54",
    "name": "アビス",
    "description": "めずらしいこうせきをみつけるさいのうがある。",
    "element": "dark",
    "elements": [
      "water",
      "dark"
    ],
    "rarity": "Epic",
    "base": {
      "hp": 233,
      "attack": 46,
      "defense": 35,
      "speed": 37
    },
    "growth": {
      "hp": 10,
      "attack": 2.7,
      "defense": 2.2,
      "speed": 1.65
    },
    "skill": "エレメントウェーブ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "つののあるしゅごりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-55",
    "name": "トール",
    "description": "かぜのながれをよむのがとくいなたびずき。",
    "element": "thunder",
    "elements": [
      "fire",
      "earth",
      "thunder"
    ],
    "rarity": "Legendary",
    "base": {
      "hp": 235,
      "attack": 46,
      "defense": 35,
      "speed": 37
    },
    "growth": {
      "hp": 11,
      "attack": 2.2,
      "defense": 1.8,
      "speed": 1.8
    },
    "skill": "ガーディアンシェル",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "ふわふわしたこりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-56",
    "name": "セツナ",
    "description": "ふるいいせきのそばでくらしている。",
    "element": "ice",
    "rarity": "Legendary",
    "base": {
      "hp": 238,
      "attack": 47,
      "defense": 36,
      "speed": 38
    },
    "growth": {
      "hp": 12,
      "attack": 2.45,
      "defense": 2,
      "speed": 1.95
    },
    "skill": "リカバリーミスト",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "こうらをもつりゅう",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-57",
    "name": "イグニス",
    "description": "こうきしんおうせいで、しまのくさばなをあつめるのがすき。",
    "element": "fire",
    "rarity": "Legendary",
    "base": {
      "hp": 241,
      "attack": 47,
      "defense": 36,
      "speed": 38
    },
    "growth": {
      "hp": 9,
      "attack": 2.7,
      "defense": 2.2,
      "speed": 1.5
    },
    "skill": "ブレイブバースト",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "はなかざりのりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-58",
    "name": "リヴァ",
    "description": "ちいさなからだにつよいいしをひめている。",
    "element": "water",
    "elements": [
      "light",
      "water",
      "wind"
    ],
    "rarity": "Legendary",
    "base": {
      "hp": 243,
      "attack": 48,
      "defense": 36,
      "speed": 39
    },
    "growth": {
      "hp": 10,
      "attack": 2.2,
      "defense": 1.8,
      "speed": 1.65
    },
    "skill": "エレメントウェーブ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "ほそみのひりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-59",
    "name": "ウペリドラゴン",
    "description": "なかまをまもるときにほんとうのちからをはっきする。",
    "element": "ancient",
    "rarity": "Legendary",
    "base": {
      "hp": 246,
      "attack": 48,
      "defense": 37,
      "speed": 39
    },
    "growth": {
      "hp": 11,
      "attack": 2.45,
      "defense": 2,
      "speed": 1.8
    },
    "skill": "ガーディアンシェル",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "たてがみのりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-60",
    "name": "リースクドラゴン",
    "description": "なかまのきもちにびんかんで、おだやかなせいかく。",
    "element": "ancient",
    "rarity": "Legendary",
    "base": {
      "hp": 249,
      "attack": 49,
      "defense": 37,
      "speed": 40
    },
    "growth": {
      "hp": 12,
      "attack": 2.7,
      "defense": 2.2,
      "speed": 1.95
    },
    "skill": "リカバリーミスト",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "けっしょうのりゅう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-61",
    "name": "クリオノックス",
    "description": "ほしのうみでうまれた せいなるこおりのけっしょうりゅう。あおいぎんがをまとい ひとみにはうちゅうがうつる。",
    "element": "ancient",
    "elements": [
      "ancient",
      "ice",
      "light"
    ],
    "rarity": "Mythic",
    "base": {
      "hp": 310,
      "attack": 66,
      "defense": 52,
      "speed": 48
    },
    "growth": {
      "hp": 15,
      "attack": 3.5,
      "defense": 2.8,
      "speed": 2.1
    },
    "skill": "Damage Leech",
    "skillPower": 1.7,
    "skillType": "drain",
    "shape": "うちゅうをおおうけっしょうのはねと ほしのかんむり",
    "acquisition": "2026クリスマス限定"
  },
  {
    "id": "dragon-62",
    "name": "ヴォイドリス",
    "description": "ひかりをのみこむ こくしょくのきりをまとった しずかなやみのりゅう。",
    "element": "dark",
    "rarity": "Legendary",
    "base": {
      "hp": 270,
      "attack": 61,
      "defense": 46,
      "speed": 45
    },
    "growth": {
      "hp": 13,
      "attack": 3.2,
      "defense": 2.4,
      "speed": 2
    },
    "skill": "Creeping Shadows",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "うすいきりのまくと くろいかぎづめ",
    "acquisition": "2026クリスマス限定"
  },
  {
    "id": "dragon-63",
    "name": "ソルフェリオ",
    "description": "たいようのひかりをたてがみにためる きんいろのひかりのりゅう。",
    "element": "light",
    "rarity": "Epic",
    "base": {
      "hp": 255,
      "attack": 59,
      "defense": 43,
      "speed": 47
    },
    "growth": {
      "hp": 12,
      "attack": 3.1,
      "defense": 2.3,
      "speed": 2.2
    },
    "skill": "Solar Flare",
    "skillPower": 1.7,
    "skillType": "damage",
    "shape": "たいようのかざりばねと ひかるたてがみ",
    "acquisition": "2026クリスマス限定"
  },
  {
    "id": "dragon-64",
    "name": "フロストベル",
    "description": "こおったすずのような すんだおとでゆきをよぶ こおりのりゅう。",
    "element": "ice",
    "rarity": "Epic",
    "base": {
      "hp": 280,
      "attack": 55,
      "defense": 51,
      "speed": 40
    },
    "growth": {
      "hp": 14,
      "attack": 2.9,
      "defense": 2.8,
      "speed": 1.8
    },
    "skill": "Vengeful Sword",
    "skillPower": 1.55,
    "skillType": "defend",
    "shape": "すずらんのようなつのと つららのしっぽ",
    "acquisition": "2026クリスマス限定"
  },
  {
    "id": "dragon-65",
    "name": "ヴォルカニア",
    "description": "たいちのねつをからだにためる かざんのようなあかいりゅう。",
    "element": "fire",
    "rarity": "Legendary",
    "base": {
      "hp": 290,
      "attack": 68,
      "defense": 48,
      "speed": 39
    },
    "growth": {
      "hp": 14,
      "attack": 3.6,
      "defense": 2.5,
      "speed": 1.7
    },
    "skill": "Explosive Results",
    "skillPower": 1.8,
    "skillType": "damage",
    "shape": "ようがんのこうらと いわのつばさ",
    "acquisition": "2026クリスマス限定"
  },
  {
    "id": "dragon-66",
    "name": "アズレイア",
    "description": "ふかいうみのひかりをおびた みずのながれをあやつるりゅう。",
    "element": "water",
    "rarity": "Epic",
    "base": {
      "hp": 275,
      "attack": 57,
      "defense": 47,
      "speed": 46
    },
    "growth": {
      "hp": 13,
      "attack": 3,
      "defense": 2.5,
      "speed": 2.2
    },
    "skill": "Revitalize",
    "skillPower": 1.6,
    "skillType": "heal",
    "shape": "ひれのようなつばさと しずくのほうせき",
    "acquisition": "2026クリスマス限定"
  },
  {
    "id": "dragon-67",
    "name": "テンペスタ",
    "description": "そらのうずをおいかける かぜとらいめいのはやてのりゅう。",
    "element": "wind",
    "elements": [
      "wind",
      "thunder"
    ],
    "rarity": "Legendary",
    "base": {
      "hp": 250,
      "attack": 65,
      "defense": 41,
      "speed": 55
    },
    "growth": {
      "hp": 11,
      "attack": 3.5,
      "defense": 2.1,
      "speed": 2.7
    },
    "skill": "Dark Clouds",
    "skillPower": 1.55,
    "skillType": "debuff",
    "shape": "ながいかざきりのつばさと らいこうのつの",
    "acquisition": "2026クリスマス限定"
  },
  {
    "id": "dragon-68",
    "name": "グラヴェル",
    "description": "やまのしんぶにねむる こだいのいわをまとったつちのりゅう。",
    "element": "earth",
    "rarity": "Epic",
    "base": {
      "hp": 320,
      "attack": 54,
      "defense": 58,
      "speed": 32
    },
    "growth": {
      "hp": 16,
      "attack": 2.8,
      "defense": 3.2,
      "speed": 1.4
    },
    "skill": "Stone Shield",
    "skillPower": 1.5,
    "skillType": "defend",
    "shape": "いわのかぶとと だんがんのしっぽ",
    "acquisition": "2026クリスマス限定"
  },
  {
    "id": "dragon-69",
    "name": "ライトニングレイ",
    "description": "いなずまをおびた するどいひれでくもをきりさくりゅう。",
    "element": "thunder",
    "rarity": "Legendary",
    "base": {
      "hp": 260,
      "attack": 70,
      "defense": 42,
      "speed": 53
    },
    "growth": {
      "hp": 12,
      "attack": 3.8,
      "defense": 2.2,
      "speed": 2.5
    },
    "skill": "Electric Jolt",
    "skillPower": 1.8,
    "skillType": "damage",
    "shape": "でんこうのひれと ほうでんするしっぽ",
    "acquisition": "2026クリスマス限定"
  },
  {
    "id": "dragon-70",
    "name": "セレスティア",
    "description": "ほしのひかりをみちびく そらのはてからきた ぎんいろのりゅう。",
    "element": "ancient",
    "elements": [
      "ancient",
      "light"
    ],
    "rarity": "Mythic",
    "base": {
      "hp": 300,
      "attack": 63,
      "defense": 50,
      "speed": 50
    },
    "growth": {
      "hp": 15,
      "attack": 3.3,
      "defense": 2.7,
      "speed": 2.4
    },
    "skill": "Damage Leech",
    "skillPower": 1.7,
    "skillType": "drain",
    "shape": "ぎんがのリングと ほしのかんむり",
    "acquisition": "2026クリスマス限定"
  }
];
