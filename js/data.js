window.ELEMENTS = [
  {
    "id": "fire",
    "name": "ほのお",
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
    "name": "エンシェント",
    "color": "#b99be7"
  }
];

window.DRAGONS = [
  {
    "id": "dragon-01",
    "name": "ヒバナ",
    "description": "こうきしんおうせいで、ふゆうじまのくさばなをあつめるのがだいすき。ほのおをちいさなはなびのようにはずませる。",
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
    "skill": "エクスプローシブリザルツ",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "まるみのあるおさないからだと、ほのおいろのたてがみ",
    "acquisition": "さいしょのなかま"
  },
  {
    "id": "dragon-02",
    "name": "ミズタマ",
    "description": "ちいさなからだにつよいいしをひめている。みずのしずくをあつめて、なかまのきずをいやすおだやかなみずりゅう。",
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
    "skill": "リバイタライズ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "みずのしずくをおもわせるまるいからだと、ながいみみのようなひれ",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-03",
    "name": "ハヤテ",
    "description": "かぜのながれをよむのがとくいで、くものきれまをすばやくとびぬける。なかまをまもるときはゆうかん。",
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
    "skill": "ダーククラウズ",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "おおきくひろがるつばさと、ながいお",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-04",
    "name": "コハク",
    "description": "なかまのきもちにびんかんで、あらそいをこのまない。だいちのちからをかりて、きけんからなかまをまもる。",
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
    "skill": "ストーンシールド",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "みじかいつのと、いわはだのようなせなか",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-05",
    "name": "ルミナ",
    "description": "よぞらをながめるしずかなじかんがすき。はねのさきにあつめたひかりを、やわらかなあかりにかえてとどける。",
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
    "skill": "ソーラーフレア",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "やわらかなはねと、ひかりをあつめるかんう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-06",
    "name": "ヨル",
    "description": "うすぐらいどうくつをこのみ、めずらしいこうせきをみつけるさいのうがある。かげのなかでもまわりをよくみている。",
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
    "skill": "クリーピングシャドウズ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "くらいいろのこうかくと、さきがほそいお",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-07",
    "name": "ビリリ",
    "description": "かぜのながれをよむたびずき。きぶんがたかまると、からだのまわりにちいさなひばながはしる。",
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
    "skill": "エレクトリックジョルト",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "はなかざりのようなつのと、ほうでんするつばさのはし",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-08",
    "name": "シモン",
    "description": "ふるいいせきのそばでくらすこおりりゅう。れいせいなせいかくで、こおったじめんにもあしあとをのこさずあるく。",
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
    "skill": "ヴェンジフルソード",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "ほそみのからだと、つららのかたちのつの",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-09",
    "name": "フレア",
    "description": "もえるたてがみをほこるかっぱつなりゅう。なかまとあそぶときは、ねつをおさえたひばなをとばす。",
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
    "skill": "エクスプローシブリザルツ",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "ほのおのたてがみと、はばひろいつばさ",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-10",
    "name": "アワユキ",
    "description": "あわゆきのようにしずかにあらわれるみずりゅう。おをふると、すんだみずのわがいくえにもひろがる。",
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
    "skill": "リバイタライズ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "けっしょうのせかざりと、あわいみずいろのひれ",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-11",
    "name": "カゼマル",
    "description": "かぜをきるのがだいすきなこがたりゅう。みみのようなつので、とおくのおとをききわける。",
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
    "skill": "ダーククラウズ",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "まるいからだと、かぜをうけるながいみみ",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-12",
    "name": "モグラノ",
    "description": "ちちゅうのこうみゃくをさがすのがとくい。がんじょうなまえあしでいわをほり、みつけたこうせきをたいせつにあつめる。",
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
    "skill": "ストーンシールド",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "がんじょうなまえあしと、がんせきのよろい",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-13",
    "name": "ホタル",
    "description": "ゆうぐれのそうげんをとびまわるひかりりゅう。ふれたはなにちいさなひかりをともす、ふしぎなちからをもつ。",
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
    "skill": "ソーラーフレア",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "ひかりをとおすつばさと、ほたるのようなかざり",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-14",
    "name": "ナイト",
    "description": "よるのみはりやくをつとめるやみりゅう。ものおとにびんかんで、なかまがねむるばしょにはけっしてきけんをちかづけない。",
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
    "skill": "クリーピングシャドウズ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "まがったつのと、くらやみにとけるこうかく",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-15",
    "name": "ライカ",
    "description": "らいうんのしたをこのんでとぶりゅう。つばさをひろげると、あおじろいでんこうがはねのすじにそってはしる。",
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
    "skill": "エレクトリックジョルト",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "ほそながいつばさと、らいこうをおびたお",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-16",
    "name": "フロスト",
    "description": "つめたいかぜをまとってしずかにあるくこおりりゅう。はくいきでみなもにうすいこおりのもようをえがく。",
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
    "skill": "ヴェンジフルソード",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "こおりのこうかくと、するどいおのさき",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-17",
    "name": "ボンバー",
    "description": "いきおいよくとびだすのがとくいなひりゅう。ちゃくちのしゅんかんに、じめんへちいさなひばなをちらす。",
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
    "skill": "エクスプローシブリザルツ",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "はなびのようにひらくつばさと、ほのおのつの",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-18",
    "name": "アクアリス",
    "description": "ふかいみずばをめぐるみずりゅう。とうぶのけっしょうでみずのながれのへんかをかんじとり、まよったなかまをみちびく。",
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
    "skill": "リバイタライズ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "すいしょうのかんむりと、ながれるようなひれ",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-19",
    "name": "ツバサ",
    "description": "おおきなつばさでながいきょりをとぶかぜりゅう。たかいばしょからしまじまをみわたし、なかまのかえりみちをさがす。",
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
    "skill": "ダーククラウズ",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "おおきなつばさと、かぜをきるながいお",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-20",
    "name": "ガンロック",
    "description": "いわばをすみかにするおもあついちりゅう。からだをまるめるといわのようにみえ、そとからくるてきからみをかくせる。",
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
    "skill": "ストーンシールド",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "いわのつのと、あついせなかのこうら",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-21",
    "name": "セレネ",
    "description": "つきあかりをあびるのがすきなひかりりゅう。しずかなよるには、まわりにあわいひかりのつぶをうかべる。",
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
    "skill": "ソーラーフレア",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "つきのかたちのかざりと、やわらかなひかりのつばさ",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-22",
    "name": "クロウ",
    "description": "するどいかんかくをもつやみりゅう。くらいもりでもえもののけはいをみうしなわず、あしおとをたてずにうごく。",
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
    "skill": "クリーピングシャドウズ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "ながいみみのようなつのと、かげいろのお",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-23",
    "name": "サンダ",
    "description": "らいめいとともにそらをかけるりゅう。つのにでんきをたくわえ、ひつようなときだけいっきにはなつ。",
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
    "skill": "エレクトリックジョルト",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "いなずまのかたちのつのと、するどいつばさのさき",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-24",
    "name": "ユキネ",
    "description": "せつげんをあるくのがとくいなこおりりゅう。あしもとにしものもんようをのこし、さむさのなかでもげんきにすごす。",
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
    "skill": "ヴェンジフルソード",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "ゆきのけっしょうのかんむりと、ほそいこおりのお",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-25",
    "name": "マグマル",
    "description": "かざんちたいでうまれたひりゅう。あついいわのうえでもへいきでねむり、からだのおくにようがんのちからをたくわえる。",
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
    "skill": "エクスプローシブリザルツ",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "かざんがんのよろいと、ようがんいろのたてがみ",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-26",
    "name": "シズク",
    "description": "みずべであそぶのがすきなみずりゅう。おのさきからしずくをとばし、なかまとみずあそびをたのしむ。",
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
    "skill": "リバイタライズ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "しずくのかたちのかざりと、まるいひれ",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-27",
    "name": "ソヨカ",
    "description": "そよかぜのようにおだやかなかぜりゅう。はなばたけのうえをひくくとび、まいあがったはなびらをおいかける。",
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
    "skill": "ダーククラウズ",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "はなびらのようなつばさと、かろやかなお",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-28",
    "name": "テラノ",
    "description": "だいちのこどうをかんじとるちりゅう。じめんにみみをよせ、とおくのじなりやちかすいのながれをきく。",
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
    "skill": "ストーンシールド",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "はばひろいせなかのこうらと、がんせきのつめ",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-29",
    "name": "キラリ",
    "description": "きらめくものにめがないひかりりゅう。あさひをうけると、からだのもようがほうせきのようにかがやく。",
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
    "skill": "ソーラーフレア",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "ほうせきのようなひたいかざりと、ひかるつばさ",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-30",
    "name": "カゲロウ",
    "description": "ゆうぐれのかげにとけこむやみりゅう。ながいおでじめんをなぞり、くらやみにあわいきせきをえがく。",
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
    "skill": "クリーピングシャドウズ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "かげのこうかくと、しなやかなお",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-31",
    "name": "ボルト",
    "description": "でんきをためるのがとくいならいりゅう。はしりまわるほどからだにでんりょくがあつまり、つのさきがあかるくひかる。",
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
    "skill": "エレクトリックジョルト",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "でんきをおびたつのと、みじかくするどいつばさ",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-32",
    "name": "ヒョウカ",
    "description": "こおりのけっしょうをあつめるのがすきなこおりりゅう。あたまのかざりは、れいきをうけるとすんだおとをならす。",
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
    "skill": "ヴェンジフルソード",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "ひょうしょうのかんむりと、ゆきのようなつばさまく",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-33",
    "name": "ドラコ",
    "description": "ふるいりゅうのでんしょうにきょうみをもつひりゅう。つよいほのおをあやつるいっぽう、なかまにはとてもめんどうみがよい。",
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
    "skill": "エクスプローシブリザルツ",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "りゅうらしいおおきなつばさと、ほのおいろのつの",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-34",
    "name": "ポセイド",
    "description": "かいていのいせきをまもるみずりゅう。おおきなひれでみずをかきわけ、ふかいばしょでもじざいにおよぐ。",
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
    "skill": "リバイタライズ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "かいりゅうのひれと、ながくのびたお",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-35",
    "name": "ウィスプ",
    "description": "すがたをみうしなうほどすばやいかぜりゅう。はばたくたびにあわいかぜのわがうまれ、くさきをやさしくゆらす。",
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
    "skill": "ダーククラウズ",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "うすいつばさまくと、かぜをうけるつの",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-36",
    "name": "グラニト",
    "description": "かたいいわばんをまとったちりゅう。ゆっくりとうごくが、いちどふみだすとかんたんにはとまらない。",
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
    "skill": "ストーンシールド",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "がんばんのせこうらと、ふといあし",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-37",
    "name": "オーロラ",
    "description": "そらにうかぶひかりのおびをおいかけるひかりりゅう。つばさのふちににじいろのかがやきをまとってとぶ。",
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
    "skill": "ソーラーフレア",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "にじいろのつばさと、ひかりをあつめるかんむり",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-38",
    "name": "ヴェイル",
    "description": "きりぶかいたににくらすやみりゅう。すがたをかくすのがうまく、なかまをあんぜんなばしょへしずかにみちびく。",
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
    "skill": "クリーピングシャドウズ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "きりのようなつばさまくと、ほそいつの",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-39",
    "name": "テンペスト",
    "description": "あらしのちゅうしんをとぶらいりゅう。きょうふうのなかでもしせいをくずさず、らいめいをあいずにきゅうかそくする。",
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
    "skill": "エレクトリックジョルト",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "あらしをきりさくつばさと、かみなりをおびたお",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-40",
    "name": "クリスタ",
    "description": "とうめいなけっしょうをせにのせたこおりりゅう。ひかりをうけるとまわりにちいさなにじをうつしだす。",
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
    "skill": "ヴェンジフルソード",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "とうめいなけっしょうのせかざりと、こおりのつばさ",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-41",
    "name": "アカツキ",
    "description": "よあけとともにかつどうをはじめるひりゅう。あさひのねつをとりこみ、ながいひとにちのちからにかえる。",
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
    "skill": "エクスプローシブリザルツ",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "あさひのいろをおびたつのと、ほのおのつばさ",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-42",
    "name": "ネレイス",
    "description": "うみのながれをよむみずりゅう。しおのみちひきをかんじとり、とおくはなれたみずべにもまよわずもどれる。",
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
    "skill": "リバイタライズ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "ながれるようなひれと、ながいみずりゅうのお",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-43",
    "name": "シルフィ",
    "description": "かぜのせいれいのようにかろやかなりゅう。えだはのあいだをすりぬけ、もりにあたらしいかぜをはこぶ。",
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
    "skill": "ダーククラウズ",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "かろやかなつばさと、はのようなつの",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-44",
    "name": "バサルト",
    "description": "くろいかざんがんをおもわせるよろいをもつちりゅう。かたいせなかでなかまをまもり、けわしいやまみちをすすむ。",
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
    "skill": "ストーンシールド",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "くろいいわばんのよろいと、おもいつめ",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-45",
    "name": "ステラ",
    "description": "ほしをかぞえるのがすきなひかりりゅう。よるになるとつばさにほしあかりをあつめ、しずかにそらへまいあがる。",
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
    "skill": "ソーラーフレア",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "ほしのかたちのかざりと、しろくかがやくつばさ",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-46",
    "name": "ノクス",
    "description": "くらいほらあなのおくでくらすやみりゅう。するどいつめでいわかべにしるしをのこし、じぶんだけのみちしるべをつくる。",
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
    "skill": "クリーピングシャドウズ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "くらいいろのこうかくと、するどいつめ",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-47",
    "name": "ライジン",
    "description": "かみなりをよぶちからをもつりゅう。つののあいだにでんこうをはしらせ、とおくのなかまへあいずをおくる。",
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
    "skill": "エレクトリックジョルト",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "らいうんのかたちのつのと、でんこうをはしらせるつばさ",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-48",
    "name": "フブキ",
    "description": "ふぶきのなかでもまよわないこおりりゅう。あついれいきのまくでみをまもり、ゆきやまのみちをきりひらく。",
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
    "skill": "ヴェンジフルソード",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "ゆきをまとったつばさと、つららのお",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-49",
    "name": "フェニア",
    "description": "ほのおのなかからたちあがるようなすがたのひりゅう。もえつきてもふたたびたちあがるつよいいのちのちからをもつ。",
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
    "skill": "エクスプローシブリザルツ",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "ほのおのはねと、もえるようなたてがみ",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-50",
    "name": "マリーナ",
    "description": "おだやかなうみをこのむみずりゅう。ひれをひろげてしおにのり、とおいしまじまのあいだをゆったりとおよぐ。",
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
    "skill": "リバイタライズ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "おおきなみずのひれと、ながれるようなからだ",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-51",
    "name": "ゼファ",
    "description": "にしかぜにのるのがとくいなかぜりゅう。ちいさなからだでながいきょりをとび、たびさきからめずらしいはねをもちかえる。",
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
    "skill": "ダーククラウズ",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "ほそながいつばさと、かぜをうけるおばね",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-52",
    "name": "ガイア",
    "description": "もりとだいちのめぐみをたいせつにするちりゅう。ねのはりかたやつちのにおいから、とちのようすをよみとる。",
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
    "skill": "ストーンシールド",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "だいちをおもわせるせこうらと、ふといつの",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-53",
    "name": "アルバ",
    "description": "あさのひかりをあびてめざめるひかりりゅう。つばさをひろげると、まわりにしろいひかりのはねがまいあがる。",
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
    "skill": "ソーラーフレア",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "しろいつばさと、あさひいろのかんう",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-54",
    "name": "アビス",
    "description": "ふかいうみのみぞのようなくらやみにくらすやみりゅう。しずかなみずおとをたよりに、くらいばしょをじざいにすすむ。",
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
    "skill": "クリーピングシャドウズ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "しんえんいろのこうかくと、くらいつばさまく",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-55",
    "name": "トール",
    "description": "らいめいのようなこえをもつらいりゅう。なかまをはげますとき、そのこえはとおくのやまやままでひびきわたる。",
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
    "skill": "エレクトリックジョルト",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "らいめいをおもわせるつのと、ちからづよいつばさ",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-56",
    "name": "セツナ",
    "description": "ゆきのふるしずかなばしょをこのむこおりりゅう。かんじょうをおもてにだすことはすくないが、なかまをいつもきにかけている。",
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
    "skill": "ヴェンジフルソード",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "こおりのけっしょうかざりと、なめらかなつばさまく",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-57",
    "name": "イグニス",
    "description": "もえさかるほのおをあやつるひりゅう。ねつをいってんにあつめることができ、きょうりょくないちげきをはなつ。",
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
    "skill": "エクスプローシブリザルツ",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "もえるたてがみと、するどいほのおのつばさ",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-58",
    "name": "リヴァ",
    "description": "おおかわのようにながいおをもつみずりゅう。ながれにさからわずおよぎ、きゅうりゅうでもゆうがにほうこうをかえる。",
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
    "skill": "リバイタライズ",
    "skillPower": 1.45,
    "skillType": "damage",
    "shape": "ながいみずりゅうのおと、なみのかたちのひれ",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-59",
    "name": "ウペリドラゴン",
    "description": "ふるいじだいからそらをみまもってきたエンシェントドラゴン。おだやかなかぜをまとい、しまじまのつりあいをたもつ。",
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
    "skill": "ダメージリーチ",
    "skillPower": 1.1,
    "skillType": "defend",
    "shape": "こだいのもんようをきざんだつばさと、ながいお",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-60",
    "name": "リースクドラゴン",
    "description": "ときのながれをしずかにみつめるエンシェントドラゴン。けっしょうのかがやきでとおいきおくをうつしだす。",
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
    "skill": "ダメージリーチ",
    "skillPower": 1,
    "skillType": "heal",
    "shape": "けっしょうのかんむりと、ほしあかりをうつすつばさ",
    "acquisition": "こうはい"
  },
  {
    "id": "dragon-61",
    "name": "クリオノックス",
    "description": "ほしのうみでうまれた、せいなるひょうしょうのドラゴン。あおいぎんがをまとい、そのひとみにはうちゅうがうつっている。",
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
    "skill": "ダメージリーチ",
    "skillPower": 1.7,
    "skillType": "drain",
    "shape": "ほしのうみのひかりをまとったつばさと、ぎんがもようのこうら",
    "acquisition": "2026ねんクリスマスげんてい"
  },
  {
    "id": "dragon-62",
    "name": "ヴォイドリス",
    "description": "ひかりをすいこむくろむらさきのきりをまとった、せいじゃくのやみりゅう。",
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
    "skill": "クリーピングシャドウズ",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "かげのつばさまくと、まがったつの、はもののようなお",
    "acquisition": "2026ねんクリスマスげんてい"
  },
  {
    "id": "dragon-63",
    "name": "ソルフェリオ",
    "description": "たいようのひかりをたてがみにたくわえる、おうごんいろのひかりりゅう。",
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
    "skill": "ソーラーフレア",
    "skillPower": 1.7,
    "skillType": "damage",
    "shape": "はねをかさねたつばさと、たいようのひかりのかんう",
    "acquisition": "2026ねんクリスマスげんてい"
  },
  {
    "id": "dragon-64",
    "name": "フロストベル",
    "description": "すんだすずのおとでゆきをよびよせる、こおりのドラゴン。",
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
    "skill": "ヴェンジフルソード",
    "skillPower": 1.55,
    "skillType": "defend",
    "shape": "つららのつばさと、すずらんのかたちのかんむり、けっしょうのおさき",
    "acquisition": "2026ねんクリスマスげんてい"
  },
  {
    "id": "dragon-65",
    "name": "ヴォルカニア",
    "description": "だいちのねつをからだのなかにたくわえた、かざんをおもわせるあかいドラゴン。",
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
    "skill": "エクスプローシブリザルツ",
    "skillPower": 1.8,
    "skillType": "damage",
    "shape": "がんばんのつばさと、ようがんのひびがはいるよろい",
    "acquisition": "2026ねんクリスマスげんてい"
  },
  {
    "id": "dragon-66",
    "name": "アズレイア",
    "description": "しんかいのひかりをおび、みずのながれをじざいにあやつるみずりゅう。",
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
    "skill": "リバイタライズ",
    "skillPower": 1.6,
    "skillType": "heal",
    "shape": "ながれるひれのつばさと、しずくのかたちのおびれ",
    "acquisition": "2026ねんクリスマスげんてい"
  },
  {
    "id": "dragon-67",
    "name": "テンペスタ",
    "description": "そらのうずをおい、かぜとかみなりをまとってかけるしっぷうのドラゴン。",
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
    "skill": "ダーククラウズ",
    "skillPower": 1.55,
    "skillType": "debuff",
    "shape": "うしろへのびるはもののつばさと、ふたまたのいなずまのお",
    "acquisition": "2026ねんクリスマスげんてい"
  },
  {
    "id": "dragon-68",
    "name": "グラヴェル",
    "description": "やまのおくふかくにねむるこだいいわをぜんしんにまとった、おもあついちりゅう。",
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
    "skill": "ストーンシールド",
    "skillPower": 1.5,
    "skillType": "defend",
    "shape": "がんばんのつばさと、こうせきのつの、おおいわのようなお",
    "acquisition": "2026ねんクリスマスげんてい"
  },
  {
    "id": "dragon-69",
    "name": "ライトニングレイ",
    "description": "いなずまをおびたするどいひれでくもをきりさく、かみなりのドラゴン。",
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
    "skill": "エレクトリックジョルト",
    "skillPower": 1.8,
    "skillType": "damage",
    "shape": "いなずまのつのとひれのようなつばさ、ほうでんするお",
    "acquisition": "2026ねんクリスマスげんてい"
  },
  {
    "id": "dragon-70",
    "name": "セレスティア",
    "description": "ほしぼしのひかりをみちびく、そらのはてからおとずれたぎんいろのこだいりゅう。",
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
    "skill": "ダメージリーチ",
    "skillPower": 1.7,
    "skillType": "drain",
    "shape": "ほしかんとよんまいのつばさ、ほしのかたちのおさき",
    "acquisition": "2026ねんクリスマスげんてい"
  }
];
