window.ELEMENTS = [
  {
    "id": "fire",
    "name": "火",
    "color": "#ed795e"
  },
  {
    "id": "water",
    "name": "水",
    "color": "#62a8d8"
  },
  {
    "id": "wind",
    "name": "風",
    "color": "#83bda0"
  },
  {
    "id": "earth",
    "name": "土",
    "color": "#b68a60"
  },
  {
    "id": "light",
    "name": "光",
    "color": "#e6bd5c"
  },
  {
    "id": "dark",
    "name": "闇",
    "color": "#8274b8"
  },
  {
    "id": "thunder",
    "name": "雷",
    "color": "#e2c34f"
  },
  {
    "id": "ice",
    "name": "氷",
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
    "description": "好奇心旺盛で、浮遊島の草花を集めるのが大好き。炎を小さな花火のように弾ませる。",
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
    "shape": "丸みのある幼い体と、炎色のたてがみ",
    "acquisition": "最初の仲間"
  },
  {
    "id": "dragon-02",
    "name": "ミズタマ",
    "description": "小さな体に強い意志を秘めている。水滴を集めて仲間の傷を癒やす、穏やかな水竜。",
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
    "shape": "水滴を思わせる丸い体と、長い耳状のひれ",
    "acquisition": "交配"
  },
  {
    "id": "dragon-03",
    "name": "ハヤテ",
    "description": "風の流れを読むのが得意で、雲の切れ間を素早く飛び抜ける。仲間を守るときは勇敢。",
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
    "shape": "大きく広がる翼と、流線形の尾",
    "acquisition": "交配"
  },
  {
    "id": "dragon-04",
    "name": "コハク",
    "description": "仲間の気持ちに敏感で、争いを好まない。大地の力を借りて、危険から仲間を守る。",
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
    "shape": "短い角と、岩肌のような背中",
    "acquisition": "交配"
  },
  {
    "id": "dragon-05",
    "name": "ルミナ",
    "description": "夜空を眺める静かな時間が好き。羽先に集めた光を、柔らかな灯りに変えて届ける。",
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
    "shape": "柔らかな羽毛と、光を集める冠羽",
    "acquisition": "交配"
  },
  {
    "id": "dragon-06",
    "name": "ヨル",
    "description": "薄暗い洞窟を好み、珍しい鉱石を見つける才能がある。影の中でも周囲をよく見ている。",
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
    "shape": "暗色の甲殻と、先端が細い尾",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-07",
    "name": "ビリリ",
    "description": "風の流れを読む旅好き。気分が高まると、体の周りに小さな火花が走る。",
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
    "shape": "花飾りのような角と、放電する翼端",
    "acquisition": "交配"
  },
  {
    "id": "dragon-08",
    "name": "シモン",
    "description": "古い遺跡のそばで暮らす氷竜。冷静な性格で、凍った地面にも足跡を残さず歩く。",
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
    "shape": "細身の体と、氷柱形の角",
    "acquisition": "交配"
  },
  {
    "id": "dragon-09",
    "name": "フレア",
    "description": "燃えるたてがみを誇る活発な竜。仲間と遊ぶときは、熱を抑えた火花を飛ばす。",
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
    "shape": "炎のたてがみと、幅広い翼",
    "acquisition": "交配"
  },
  {
    "id": "dragon-10",
    "name": "アワユキ",
    "description": "淡雪のように静かに現れる水竜。尾を振ると、澄んだ水の輪が幾重にも広がる。",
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
    "shape": "結晶の背飾りと、淡い水色のひれ",
    "acquisition": "交配"
  },
  {
    "id": "dragon-11",
    "name": "カゼマル",
    "description": "風を切るのが大好きな小型竜。耳のような角で遠くの音を聞き分ける。",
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
    "shape": "丸い体と、風を受ける長い耳",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-12",
    "name": "モグラノ",
    "description": "地中の鉱脈を探すのが得意。頑丈な前脚で岩を掘り、見つけた鉱石を大切に集める。",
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
    "shape": "頑丈な前脚と、岩石の装甲",
    "acquisition": "交配"
  },
  {
    "id": "dragon-13",
    "name": "ホタル",
    "description": "夕暮れの草原を飛び回る光竜。触れた花に小さな光を灯す、不思議な力を持つ。",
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
    "shape": "光を透かす翼と、蛍のような飾り",
    "acquisition": "交配"
  },
  {
    "id": "dragon-14",
    "name": "ナイト",
    "description": "夜の見張り役を務める闇竜。物音に敏感で、仲間が眠る場所には決して危険を近づけない。",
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
    "shape": "湾曲した角と、暗闇に溶ける甲殻",
    "acquisition": "交配"
  },
  {
    "id": "dragon-15",
    "name": "ライカ",
    "description": "雷雲の下を好んで飛ぶ竜。翼を広げると、青白い電光が羽脈に沿って走る。",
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
    "shape": "細長い翼と、雷光を帯びた尾",
    "acquisition": "交配"
  },
  {
    "id": "dragon-16",
    "name": "フロスト",
    "description": "冷たい風をまとって静かに歩く氷竜。吐く息で水面に薄い氷の模様を描く。",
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
    "shape": "氷の甲殻と、鋭い尾先",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-17",
    "name": "ボンバー",
    "description": "勢いよく飛び出すのが得意な火竜。着地の瞬間に、地面へ小さな火花を散らす。",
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
    "shape": "花火のように開く翼と、炎の角",
    "acquisition": "交配"
  },
  {
    "id": "dragon-18",
    "name": "アクアリス",
    "description": "深い水場を巡る水竜。頭部の結晶で水流の変化を感じ取り、迷った仲間を導く。",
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
    "shape": "水晶の冠と、流れるようなひれ",
    "acquisition": "交配"
  },
  {
    "id": "dragon-19",
    "name": "ツバサ",
    "description": "大きな翼で長距離を飛ぶ風竜。高い場所から島々を見渡し、仲間の帰り道を探す。",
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
    "shape": "大きな翼と、風を切る長い尾",
    "acquisition": "交配"
  },
  {
    "id": "dragon-20",
    "name": "ガンロック",
    "description": "岩場を住みかにする重厚な地竜。体を丸めると岩のように見え、外敵から身を隠せる。",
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
    "shape": "岩の角と、厚い背甲",
    "acquisition": "交配"
  },
  {
    "id": "dragon-21",
    "name": "セレネ",
    "description": "月明かりを浴びるのが好きな光竜。静かな夜には、周囲に淡い光の粒を浮かべる。",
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
    "shape": "月形の飾りと、柔らかな光の翼",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-22",
    "name": "クロウ",
    "description": "鋭い感覚を持つ闇竜。暗い森でも獲物の気配を見失わず、足音を立てずに移動する。",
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
    "shape": "長い耳状の角と、影色の尾",
    "acquisition": "交配"
  },
  {
    "id": "dragon-23",
    "name": "サンダ",
    "description": "雷鳴とともに空を駆ける竜。角に電気を蓄え、必要なときだけ一気に放つ。",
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
    "shape": "稲妻形の角と、鋭い翼先",
    "acquisition": "交配"
  },
  {
    "id": "dragon-24",
    "name": "ユキネ",
    "description": "雪原を歩くのが得意な氷竜。足元に霜の紋様を残し、寒さの中でも元気に過ごす。",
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
    "shape": "雪結晶の冠と、細い氷の尾",
    "acquisition": "交配"
  },
  {
    "id": "dragon-25",
    "name": "マグマル",
    "description": "火山地帯で生まれた火竜。熱い岩の上でも平気で眠り、体の奥に溶岩の力を蓄える。",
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
    "shape": "火山岩の装甲と、溶岩色のたてがみ",
    "acquisition": "交配"
  },
  {
    "id": "dragon-26",
    "name": "シズク",
    "description": "水辺で遊ぶのが好きな水竜。尾の先から水滴を飛ばし、仲間と水遊びを楽しむ。",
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
    "shape": "水滴形の飾りと、丸いひれ",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-27",
    "name": "ソヨカ",
    "description": "そよ風のように穏やかな風竜。花畑の上を低く飛び、舞い上がった花びらを追いかける。",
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
    "shape": "花びら状の翼と、軽やかな尾",
    "acquisition": "交配"
  },
  {
    "id": "dragon-28",
    "name": "テラノ",
    "description": "大地の鼓動を感じ取る地竜。地面に耳を寄せ、遠くの地鳴りや地下水の流れを聞く。",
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
    "shape": "幅広い背甲と、岩石の爪",
    "acquisition": "交配"
  },
  {
    "id": "dragon-29",
    "name": "キラリ",
    "description": "きらめくものに目がない光竜。朝日を受けると、体の模様が宝石のように輝く。",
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
    "shape": "宝石のような額飾りと、光る翼",
    "acquisition": "交配"
  },
  {
    "id": "dragon-30",
    "name": "カゲロウ",
    "description": "夕暮れの影に溶け込む闇竜。長い尾で地面をなぞり、暗闇に淡い軌跡を描く。",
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
    "shape": "影の甲殻と、しなやかな尾",
    "acquisition": "交配"
  },
  {
    "id": "dragon-31",
    "name": "ボルト",
    "description": "電気をためるのが得意な雷竜。走り回るほど体に電力が集まり、角先が明るく光る。",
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
    "shape": "電気を帯びた角と、短く鋭い翼",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-32",
    "name": "ヒョウカ",
    "description": "氷の結晶を集めるのが好きな氷竜。頭の飾りは、冷気を受けると澄んだ音を鳴らす。",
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
    "shape": "氷晶の冠と、雪のような翼膜",
    "acquisition": "交配"
  },
  {
    "id": "dragon-33",
    "name": "ドラコ",
    "description": "古い竜の伝承に興味を持つ火竜。強い炎を操る一方、仲間にはとても面倒見がよい。",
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
    "shape": "竜らしい大きな翼と、炎色の角",
    "acquisition": "交配"
  },
  {
    "id": "dragon-34",
    "name": "ポセイド",
    "description": "海底の遺跡を守る水竜。大きなひれで水をかき分け、深い場所でも自在に泳ぐ。",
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
    "shape": "海竜のひれと、長く伸びた尾",
    "acquisition": "交配"
  },
  {
    "id": "dragon-35",
    "name": "ウィスプ",
    "description": "姿を見失うほど素早い風竜。羽ばたくたびに淡い風の輪が生まれ、草木を優しく揺らす。",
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
    "shape": "薄い翼膜と、風を受ける角",
    "acquisition": "交配"
  },
  {
    "id": "dragon-36",
    "name": "グラニト",
    "description": "硬い岩盤をまとった地竜。ゆっくりとした動きだが、一度踏み出すと簡単には止まらない。",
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
    "shape": "岩盤の背甲と、太い脚",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-37",
    "name": "オーロラ",
    "description": "空に浮かぶ光の帯を追いかける光竜。翼の縁に虹色の輝きをまとって飛ぶ。",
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
    "shape": "虹色の翼と、光を集める冠",
    "acquisition": "交配"
  },
  {
    "id": "dragon-38",
    "name": "ヴェイル",
    "description": "霧深い谷に暮らす闇竜。姿を隠すのが上手く、仲間を安全な場所へ静かに導く。",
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
    "shape": "霧のような翼膜と、細い角",
    "acquisition": "交配"
  },
  {
    "id": "dragon-39",
    "name": "テンペスト",
    "description": "嵐の中心を飛ぶ雷竜。強風の中でも姿勢を崩さず、雷鳴を合図に急加速する。",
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
    "shape": "嵐を切り裂く翼と、雷を帯びた尾",
    "acquisition": "交配"
  },
  {
    "id": "dragon-40",
    "name": "クリスタ",
    "description": "透明な結晶を背に持つ氷竜。光を受けると周囲に小さな虹を映し出す。",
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
    "shape": "透明な結晶の背飾りと、氷の翼",
    "acquisition": "交配"
  },
  {
    "id": "dragon-41",
    "name": "アカツキ",
    "description": "夜明けとともに活動を始める火竜。朝日の熱を取り込み、長い一日の力に変える。",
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
    "shape": "朝日の色を帯びた角と、炎の翼",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-42",
    "name": "ネレイス",
    "description": "海の流れを読む水竜。潮の満ち引きを感じ取り、遠く離れた水辺にも迷わず戻れる。",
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
    "shape": "流線形のひれと、長い水竜の尾",
    "acquisition": "交配"
  },
  {
    "id": "dragon-43",
    "name": "シルフィ",
    "description": "風の精霊のように軽やかな竜。枝葉の間をすり抜け、森に新しい風を運ぶ。",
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
    "shape": "軽やかな翼と、葉のような角",
    "acquisition": "交配"
  },
  {
    "id": "dragon-44",
    "name": "バサルト",
    "description": "黒い火山岩を思わせる装甲を持つ地竜。硬い背中で仲間を守り、険しい山道を進む。",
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
    "shape": "黒い岩盤の装甲と、重い爪",
    "acquisition": "交配"
  },
  {
    "id": "dragon-45",
    "name": "ステラ",
    "description": "星を数えるのが好きな光竜。夜になると翼に星明かりを集め、静かに空へ舞い上がる。",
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
    "shape": "星形の飾りと、白く輝く翼",
    "acquisition": "交配"
  },
  {
    "id": "dragon-46",
    "name": "ノクス",
    "description": "暗い洞穴の奥で暮らす闇竜。鋭い爪で岩壁に印を残し、自分だけの道しるべを作る。",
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
    "shape": "暗色の甲殻と、鋭い爪",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-47",
    "name": "ライジン",
    "description": "雷を呼ぶ力を持つ竜。角の間に電光を走らせ、遠くの仲間へ合図を送る。",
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
    "shape": "雷雲形の角と、電光を走らせる翼",
    "acquisition": "交配"
  },
  {
    "id": "dragon-48",
    "name": "フブキ",
    "description": "吹雪の中でも迷わない氷竜。厚い冷気の膜で身を守り、雪山の道を切り開く。",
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
    "shape": "雪をまとった翼と、氷柱の尾",
    "acquisition": "交配"
  },
  {
    "id": "dragon-49",
    "name": "フェニア",
    "description": "炎の中から立ち上がるような姿の火竜。燃え尽きても再び立ち上がる強い生命力を持つ。",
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
    "shape": "炎の羽根と、燃えるようなたてがみ",
    "acquisition": "交配"
  },
  {
    "id": "dragon-50",
    "name": "マリーナ",
    "description": "穏やかな海を好む水竜。ひれを広げて潮に乗り、遠い島々の間をゆったりと泳ぐ。",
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
    "shape": "大きな水ひれと、流線形の体",
    "acquisition": "交配"
  },
  {
    "id": "dragon-51",
    "name": "ゼファ",
    "description": "西風に乗るのが得意な風竜。小さな体で長い距離を飛び、旅先から珍しい羽根を持ち帰る。",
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
    "shape": "細長い翼と、風を受ける尾羽",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-52",
    "name": "ガイア",
    "description": "森と大地の恵みを大切にする地竜。根の張り方や土の匂いから、土地の状態を読み取る。",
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
    "shape": "大地を思わせる背甲と、太い角",
    "acquisition": "交配"
  },
  {
    "id": "dragon-53",
    "name": "アルバ",
    "description": "朝の光を浴びて目覚める光竜。翼を広げると、周囲に白い光の羽片が舞い上がる。",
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
    "shape": "白い翼と、朝日色の冠羽",
    "acquisition": "交配"
  },
  {
    "id": "dragon-54",
    "name": "アビス",
    "description": "深い海溝のような暗闇に暮らす闇竜。静かな水音を頼りに、暗い場所を自在に進む。",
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
    "shape": "深淵色の甲殻と、暗い翼膜",
    "acquisition": "交配"
  },
  {
    "id": "dragon-55",
    "name": "トール",
    "description": "雷鳴のような声を持つ雷竜。仲間を励ますとき、その声は遠くの山々まで響き渡る。",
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
    "shape": "雷鳴を思わせる角と、力強い翼",
    "acquisition": "交配"
  },
  {
    "id": "dragon-56",
    "name": "セツナ",
    "description": "雪の降る静かな場所を好む氷竜。感情を表に出すことは少ないが、仲間をいつも気にかけている。",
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
    "shape": "氷の結晶飾りと、滑らかな翼膜",
    "acquisition": "ショップ"
  },
  {
    "id": "dragon-57",
    "name": "イグニス",
    "description": "燃え盛る炎を操る火竜。熱を一点に集めることができ、強力な一撃を放つ。",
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
    "shape": "燃えるたてがみと、鋭い炎の翼",
    "acquisition": "交配"
  },
  {
    "id": "dragon-58",
    "name": "リヴァ",
    "description": "大河のような長い尾を持つ水竜。流れに逆らわず泳ぎ、急流でも優雅に方向を変える。",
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
    "shape": "長い水竜の尾と、波形のひれ",
    "acquisition": "交配"
  },
  {
    "id": "dragon-59",
    "name": "ウペリドラゴン",
    "description": "古い時代から空を見守ってきたエンシェントドラゴン。穏やかな風をまとい、島々の均衡を保つ。",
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
    "shape": "古代の紋様を刻んだ翼と、長い尾",
    "acquisition": "交配"
  },
  {
    "id": "dragon-60",
    "name": "リースクドラゴン",
    "description": "時の流れを静かに見つめるエンシェントドラゴン。結晶の輝きで遠い記憶を映し出す。",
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
    "shape": "結晶の冠と、星明かりを映す翼",
    "acquisition": "交配"
  },
  {
    "id": "dragon-61",
    "name": "クリオノックス",
    "description": "星の海で生まれた、聖なる氷晶のドラゴン。青い銀河をまとい、その瞳には宇宙が映っている。",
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
    "skill": "生命力の吸収",
    "skillPower": 1.7,
    "skillType": "drain",
    "shape": "うちゅうをおおうけっしょうのはねと ほしのかんむり",
    "acquisition": "2026年クリスマス限定"
  },
  {
    "id": "dragon-62",
    "name": "ヴォイドリス",
    "description": "光を吸い込む黒紫色の霧をまとった、静寂の闇竜。",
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
    "skill": "忍び寄る影",
    "skillPower": 1.65,
    "skillType": "damage",
    "shape": "影の翼膜と湾曲した角、先端が刃状になった尾",
    "acquisition": "2026年クリスマス限定"
  },
  {
    "id": "dragon-63",
    "name": "ソルフェリオ",
    "description": "太陽の光をたてがみに蓄える、黄金色の光竜。",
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
    "skill": "太陽の閃光",
    "skillPower": 1.7,
    "skillType": "damage",
    "shape": "羽毛を重ねた翼と、太陽光を思わせる冠羽",
    "acquisition": "2026年クリスマス限定"
  },
  {
    "id": "dragon-64",
    "name": "フロストベル",
    "description": "澄んだ鈴の音で雪を呼び寄せる、氷のドラゴン。",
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
    "skill": "氷刃の反撃",
    "skillPower": 1.55,
    "skillType": "defend",
    "shape": "氷柱状の翼と鈴蘭形の冠、結晶の尾先",
    "acquisition": "2026年クリスマス限定"
  },
  {
    "id": "dragon-65",
    "name": "ヴォルカニア",
    "description": "大地の熱を体内に蓄えた、火山を思わせる赤いドラゴン。",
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
    "skill": "爆発の連鎖",
    "skillPower": 1.8,
    "skillType": "damage",
    "shape": "岩盤の翼と溶岩の亀裂が走る装甲",
    "acquisition": "2026年クリスマス限定"
  },
  {
    "id": "dragon-66",
    "name": "アズレイア",
    "description": "深海の光を帯び、水流を自在に操る水竜。",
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
    "skill": "生命のしずく",
    "skillPower": 1.6,
    "skillType": "heal",
    "shape": "流線形のひれ翼と水滴形の尾びれ",
    "acquisition": "2026年クリスマス限定"
  },
  {
    "id": "dragon-67",
    "name": "テンペスタ",
    "description": "空の渦を追い、風と雷鳴をまとって駆ける疾風のドラゴン。",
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
    "skill": "暗雲",
    "skillPower": 1.55,
    "skillType": "debuff",
    "shape": "後方へ伸びる刃状の翼と、二股に分かれた雷光の尾",
    "acquisition": "2026年クリスマス限定"
  },
  {
    "id": "dragon-68",
    "name": "グラヴェル",
    "description": "山の深部に眠る古代岩を全身にまとった、重厚な地竜。",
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
    "skill": "岩石の守り",
    "skillPower": 1.5,
    "skillType": "defend",
    "shape": "岩盤の翼と鉱石の角、巨岩のような尾",
    "acquisition": "2026年クリスマス限定"
  },
  {
    "id": "dragon-69",
    "name": "ライトニングレイ",
    "description": "稲妻を帯びた鋭いひれで雲を切り裂く、雷のドラゴン。",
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
    "skill": "電撃連鎖",
    "skillPower": 1.8,
    "skillType": "damage",
    "shape": "稲妻形の角とひれ状の翼、放電する尾",
    "acquisition": "2026年クリスマス限定"
  },
  {
    "id": "dragon-70",
    "name": "セレスティア",
    "description": "星々の光を導く、空の果てから訪れた銀色の古代竜。",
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
    "skill": "生命力の吸収",
    "skillPower": 1.7,
    "skillType": "drain",
    "shape": "星環と四枚の翼、星形の尾先",
    "acquisition": "2026クリスマス限定"
  }
];
