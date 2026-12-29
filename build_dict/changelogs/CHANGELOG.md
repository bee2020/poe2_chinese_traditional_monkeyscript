# POE2 官方交易字典最新编译报告 (CHANGELOG)

> 🕒 报告时间（北京时间）：2026/12/29 09:02:48

---

## 📊 编译结果与覆盖率指标总览

| 业务模块 | 有效总条目 | 官方台服完整对齐 | ⚠️ 待补全/保留原文 | 🌐 其他来源补全（完整 / 部分） | 🎯 字段完整率 |
| :--- | ---: | ---: | ---: | :--- | ---: |
| **🪙 通货材料** (static.json) | **672** | 672 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **🔎 市集筛选** (filters.json) | **205** | 205 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **📦 装备与暗金** (items.json) | **4443** | 0 | 🟡 3 项 | 完整 4440 / 部分 2 | **99.93%** |
| **⚡ 核心词缀** (stats.json) | **9669** | 9542 | 🟡 80 项 | 完整 47 / 部分 0 | **99.17%** |

> 已排除占位项及无可见文本项；物品按名称和基底共同统计。完整率反映字段齐备程度，不代表全部译文已验证。

---

## 📁 产物输出与引用说明

- **基础字典输出路径**：`dict/tw/`
  - `dict/tw/static.json`（通货材料：100.00% 字段完整率）
  - `dict/tw/filters.json`（市集筛选：100.00% 字段完整率）
  - `dict/tw/items.json`（装备与暗金：99.93% 字段完整率）
  - `dict/tw/stats.json`（核心词缀：99.17% 字段完整率）

---

## 🔍 待补全的装备明细清单 (3 项)

| 序号 | 分类 | 英文物品 | 待补全字段 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>gem</code> | <code>Cloak of Darkness</code> | 基底 | 缺失或保留原文 |
| 2 | <code>map</code> | <code>Anoint in Blood Irradiated Tablet</code> | 名称 | 部分翻译 |
| 3 | <code>weapon</code> | <code>Guiding Palm Shrine Sceptre (Legacy)</code> | 名称 | 部分翻译 |

---

## 🔍 待核对的核心词缀明细清单 (80 条)

| 序号 | 词缀分类 | 机器 ID | 英文词缀原文 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>explicit</code> | <code>explicit.stat_1027907703</code> | <code>Empowered Spells are Corrupting</code> | 缺失或保留原文 |
| 2 | <code>explicit</code> | <code>explicit.stat_1138742368</code> | <code>Increases and Reductions to Light Radius also apply to Area of Effect at #% of their value</code> | 缺失或保留原文 |
| 3 | <code>explicit</code> | <code>explicit.stat_120737942</code> | <code>Ritual Altars in Area allow rerolling Favours an additional time</code> | 缺失或保留原文 |
| 4 | <code>explicit</code> | <code>explicit.stat_1269385073</code> | <code>Map contains Zekoa, the Headcrusher and many packs of brutish quadrapeds</code> | 缺失或保留原文 |
| 5 | <code>explicit</code> | <code>explicit.stat_1288439911</code> | <code>Attacks Gain #% of Damage as extra Chaos Damage</code> | 缺失或保留原文 |
| 6 | <code>explicit</code> | <code>explicit.stat_1468737867</code> | <code>Area contains an additional Shrine</code> | 缺失或保留原文 |
| 7 | <code>explicit</code> | <code>explicit.stat_1592393706</code> | <code>Map contains The Black Crow and many packs of bramble beasts</code> | 缺失或保留原文 |
| 8 | <code>explicit</code> | <code>explicit.stat_159726667</code> | <code>Monsters Sacrificed at Ritual Altars in Map grant #% increased Tribute</code> | 缺失或保留原文 |
| 9 | <code>explicit</code> | <code>explicit.stat_1629698196</code> | <code>Gain #% of Damage as Extra Lightning Damage against Frozen targets</code> | 缺失或保留原文 |
| 10 | <code>explicit</code> | <code>explicit.stat_1653625239</code> | <code>Breaches in Area spawn an additional Rare Monster</code> | 缺失或保留原文 |
| 11 | <code>explicit</code> | <code>explicit.stat_1770833858</code> | <code>Delirium Encounters in Area have #% chance to generate an additional Reward</code> | 缺失或保留原文 |
| 12 | <code>explicit</code> | <code>explicit.stat_1869653754</code> | <code>Map contains Caedron, the Hyena Lord and many packs of lesser beasts</code> | 缺失或保留原文 |
| 13 | <code>explicit</code> | <code>explicit.stat_1953432004</code> | <code>You are Unaffected by Poison</code> | 缺失或保留原文 |
| 14 | <code>explicit</code> | <code>explicit.stat_1987995822</code> | <code>Essence Monsters in Map are Bloodbound</code> | 缺失或保留原文 |
| 15 | <code>explicit</code> | <code>explicit.stat_2162684861</code> | <code>Areas with Powerful Map Bosses contain an additional Essence</code> | 缺失或保留原文 |
| 16 | <code>explicit</code> | <code>explicit.stat_2162684861</code> | <code>Map contains an additional Essence</code> | 缺失或保留原文 |
| 17 | <code>explicit</code> | <code>explicit.stat_231864447</code> | <code>Area contains an additional Rare Chest</code> | 缺失或保留原文 |
| 18 | <code>explicit</code> | <code>explicit.stat_2331158889</code> | <code>Map contains The Sandstrider and many packs aquatic mutations</code> | 缺失或保留原文 |
| 19 | <code>explicit</code> | <code>explicit.stat_2389318376</code> | <code>Map contains Chetza, the Feathered Plague and many packs of mutated wildlife</code> | 缺失或保留原文 |
| 20 | <code>explicit</code> | <code>explicit.stat_2392272770</code> | <code>Strongboxes in Map summon Bloodbound Rare monsters</code> | 缺失或保留原文 |
| 21 | <code>explicit</code> | <code>explicit.stat_2440265466</code> | <code>Areas which contain Breaches have #% chance to contain three additional Breaches</code> | 缺失或保留原文 |
| 22 | <code>explicit</code> | <code>explicit.stat_2741291867</code> | <code>Area is overrun by the Abyssal</code> | 缺失或保留原文 |
| 23 | <code>explicit</code> | <code>explicit.stat_2741291867</code> | <code>Map is overrun by the Abyssal</code> | 缺失或保留原文 |
| 24 | <code>explicit</code> | <code>explicit.stat_2771409108</code> | <code>Map contains Xilozoma, the Maw-Beast and many packs of beasts infused with the elements</code> | 缺失或保留原文 |
| 25 | <code>explicit</code> | <code>explicit.stat_2862642443</code> | <code>Map contains The Crimson Wildwood</code> | 缺失或保留原文 |
| 26 | <code>explicit</code> | <code>explicit.stat_286272493</code> | <code>Map contains Gorian, the Moving Earth and many packs of their brood of vermin</code> | 缺失或保留原文 |
| 27 | <code>explicit</code> | <code>explicit.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 28 | <code>explicit</code> | <code>explicit.stat_2890355696</code> | <code>Area has #% chance to contain four additional Abysses</code> | 缺失或保留原文 |
| 29 | <code>explicit</code> | <code>explicit.stat_2890355696</code> | <code>Map has #% chance to contain four additional Abysses</code> | 缺失或保留原文 |
| 30 | <code>explicit</code> | <code>explicit.stat_3040603554</code> | <code>Areas with Powerful Map Bosses contain an additional Strongbox</code> | 缺失或保留原文 |
| 31 | <code>explicit</code> | <code>explicit.stat_3040603554</code> | <code>Map contains an additional Strongbox</code> | 缺失或保留原文 |
| 32 | <code>explicit</code> | <code>explicit.stat_3042527515</code> | <code>Areas with Map Powerful Map Bosses contain an additional Shrine</code> | 缺失或保留原文 |
| 33 | <code>explicit</code> | <code>explicit.stat_3042527515</code> | <code>Map contains an additional Shrine</code> | 缺失或保留原文 |
| 34 | <code>explicit</code> | <code>explicit.stat_3049505189</code> | <code>Areas which contain Breaches have #% chance to contain an additional Breach</code> | 缺失或保留原文 |
| 35 | <code>explicit</code> | <code>explicit.stat_3240183538</code> | <code>Area contains an additional Strongbox</code> | 缺失或保留原文 |
| 36 | <code>explicit</code> | <code>explicit.stat_3289135505</code> | <code>Map contains Karash, The Dune Dweller and many packs of arachnoids</code> | 缺失或保留原文 |
| 37 | <code>explicit</code> | <code>explicit.stat_3289741000</code> | <code>Map contains an additional Bloodbound Rogue Exile</code> | 缺失或保留原文 |
| 38 | <code>explicit</code> | <code>explicit.stat_3444701933</code> | <code>Hulking Form</code> | 缺失或保留原文 |
| 39 | <code>explicit</code> | <code>explicit.stat_3550168289</code> | <code>Area is inhabited by # additional Rogue Exile</code> | 缺失或保留原文 |
| 40 | <code>explicit</code> | <code>explicit.stat_3550168289</code> | <code>Map is inhabited by # additional Rogue Exile</code> | 缺失或保留原文 |
| 41 | <code>explicit</code> | <code>explicit.stat_360553763</code> | <code>Abyssal Monsters have increased Difficulty and Reward for each closed Pit</code> | 缺失或保留原文 |
| 42 | <code>explicit</code> | <code>explicit.stat_360553763</code> | <code>Abyssal Monsters in Map have increased Difficulty and Reward for each closed Pit</code> | 缺失或保留原文 |
| 43 | <code>explicit</code> | <code>explicit.stat_3614871769</code> | <code>DNT-UNUSED Life Recovery from Flasks applies to Runic Ward instead during Effect</code> | 缺失或保留原文 |
| 44 | <code>explicit</code> | <code>explicit.stat_3674114622</code> | <code>Cannot be applied to Hunting Grounds</code> | 缺失或保留原文 |
| 45 | <code>explicit</code> | <code>explicit.stat_3731939127</code> | <code>Critical Hits with this weapon are Corrupting</code> | 缺失或保留原文 |
| 46 | <code>explicit</code> | <code>explicit.stat_395808938</code> | <code>Area contains an additional Essence</code> | 缺失或保留原文 |
| 47 | <code>explicit</code> | <code>explicit.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 48 | <code>explicit</code> | <code>explicit.stat_4095432077</code> | <code>Summoning Circles are bent to the will of Romira</code> | 缺失或保留原文 |
| 49 | <code>explicit</code> | <code>explicit.stat_4103496559</code> | <code>All Extra Content in Map has a chance to be infuenced by the Sanguar</code> | 缺失或保留原文 |
| 50 | <code>explicit</code> | <code>explicit.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 51 | <code>explicit</code> | <code>explicit.stat_588512487</code> | <code>Map has # additional random Modifier</code> | 缺失或保留原文 |
| 52 | <code>explicit</code> | <code>explicit.stat_679019978</code> | <code>#% of Damage is taken from Mana before Life while not on Low Mana</code> | 缺失或保留原文 |
| 53 | <code>explicit</code> | <code>explicit.stat_775597083</code> | <code>Areas with Powerful Map Bosses contain an additional Azmeri Spirit</code> | 缺失或保留原文 |
| 54 | <code>explicit</code> | <code>explicit.stat_775597083</code> | <code>Map contains an additional Azmeri Spirit</code> | 缺失或保留原文 |
| 55 | <code>explicit</code> | <code>explicit.stat_856054164</code> | <code>Map contains a Bloodbound Feeder</code> | 缺失或保留原文 |
| 56 | <code>explicit</code> | <code>explicit.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 57 | <code>explicit</code> | <code>explicit.stat_900830418</code> | <code>Contains an additional Shrine to Romira</code> | 缺失或保留原文 |
| 58 | <code>implicit</code> | <code>implicit.stat_1574531783</code> | <code>Culling Strike (Local)</code> | 缺失或保留原文 |
| 59 | <code>implicit</code> | <code>implicit.stat_3691641145</code> | <code>#% increased Damage taken</code> | 缺失或保留原文 |
| 60 | <code>implicit</code> | <code>implicit.stat_955611304</code> | <code>Maintain Ready Stance when you Parry</code> | 缺失或保留原文 |
| 61 | <code>fractured</code> | <code>fractured.stat_3731939127</code> | <code>Critical Hits with this weapon are Corrupting</code> | 缺失或保留原文 |
| 62 | <code>crafted</code> | <code>crafted.stat_1027907703</code> | <code>Empowered Spells are Corrupting</code> | 缺失或保留原文 |
| 63 | <code>crafted</code> | <code>crafted.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 64 | <code>crafted</code> | <code>crafted.stat_3731939127</code> | <code>Critical Hits with this weapon are Corrupting</code> | 缺失或保留原文 |
| 65 | <code>crafted</code> | <code>crafted.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 66 | <code>crafted</code> | <code>crafted.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 67 | <code>crafted</code> | <code>crafted.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 68 | <code>rune</code> | <code>rune.stat_1554054340</code> | <code>Bonded: # Life Regeneration per second</code> | 缺失或保留原文 |
| 69 | <code>rune</code> | <code>rune.stat_1914815166</code> | <code>Recover #% of maximum Life over 2 Seconds when you use a Command Skill</code> | 缺失或保留原文 |
| 70 | <code>rune</code> | <code>rune.stat_2174462855</code> | <code>Bonded: #% reduced Chill Duration on you</code> | 缺失或保留原文 |
| 71 | <code>rune</code> | <code>rune.stat_258955603</code> | <code>Alternating every 5 seconds: Take #% more Damage from Hits Take #% more Damage over time</code> | 缺失或保留原文 |
| 72 | <code>rune</code> | <code>rune.stat_2861770798</code> | <code>Bonded: #% reduced Freeze Duration on you</code> | 缺失或保留原文 |
| 73 | <code>rune</code> | <code>rune.stat_3257561708</code> | <code>When you generate an Endurance Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 74 | <code>rune</code> | <code>rune.stat_3353733343</code> | <code>When you generate a Frenzy Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 75 | <code>rune</code> | <code>rune.stat_3475931631</code> | <code>Bonded: Damage Blocked is Recouped as Mana</code> | 缺失或保留原文 |
| 76 | <code>rune</code> | <code>rune.stat_770512872</code> | <code>Bonded: Loads an additional bolt</code> | 缺失或保留原文 |
| 77 | <code>desecrated</code> | <code>desecrated.stat_2741291867</code> | <code>Area is overrun by the Abyssal</code> | 缺失或保留原文 |
| 78 | <code>desecrated</code> | <code>desecrated.stat_2741291867</code> | <code>Map is overrun by the Abyssal</code> | 缺失或保留原文 |
| 79 | <code>desecrated</code> | <code>desecrated.stat_360553763</code> | <code>Abyssal Monsters have increased Difficulty and Reward for each closed Pit</code> | 缺失或保留原文 |
| 80 | <code>desecrated</code> | <code>desecrated.stat_360553763</code> | <code>Abyssal Monsters in Map have increased Difficulty and Reward for each closed Pit</code> | 缺失或保留原文 |

---

## 🔄 本次版本实质变动明细 (Diff Changes)

### 📦 装备与暗金变动 (items.json)

**🟡 翻译与原文变更 (42 项)**

- <code>[accessory] Molten Tenet Plate Belt</code> · 名称：<code>熔火信條 板甲腰帶</code> ➜ **<code>熔火信條</code>**
- <code>[armour] Pledge of Absolution Burnished Gauntlets</code> · 名称：<code>Pledge of Absolution</code> ➜ **<code>赦免宣言</code>**
- <code>[armour] Forbidden Gaze Chain Tiara</code> · 名称：<code>Forbidden Gaze</code> ➜ **<code>禁忌凝視 鎖鍊頭冠</code>**
- <code>[armour] Blood Price Fierce Greathelm</code> · 名称：<code>血償</code> ➜ **<code>血之代價</code>**
- <code>[armour] The Biting Gale Full Plate</code> · 名称：<code>The Biting Gale</code> ➜ **<code>噬咬狂風</code>**
- <code>[armour] Pledge of Absolution Runemastered Burnished Gauntlets</code> · 名称：<code>Pledge of Absolution</code> ➜ **<code>赦免宣言</code>**
- <code>[armour] Pragmatism Runemastered Explorer Armour (Legacy)</code> · 英文原文：<code>Pragmatism Runemastered Explorer Armour</code> ➜ **<code>Pragmatism Runemastered Explorer Armour (Legacy)</code>**
- <code>[armour] Blood Price Runemastered Fierce Greathelm</code> · 名称：<code>血償</code> ➜ **<code>血之代價</code>**
- <code>[armour] The Biting Gale Runemastered Full Plate</code> · 名称：<code>The Biting Gale</code> ➜ **<code>噬咬狂風</code>**
- <code>[armour] Zerphi's Serape Runemastered Scalper's Jacket (Legacy)</code> · 名称：<code>澤菲披肩</code> ➜ **<code>澤佛伊披肩</code>**
- <code>[armour] Vow of Naoma Runemastered Wayfarer Jacket</code> · 名称：<code>Vow of Naoma</code> ➜ **<code>納歐瑪之誓</code>**
- <code>[armour] Zerphi's Serape Scalper's Jacket (Legacy)</code> · 名称：<code>澤菲披肩</code> ➜ **<code>澤佛伊披肩</code>**
- <code>[armour] Thunderstep Studded Boots</code> · 名称：<code>雷霆步伐 鉚釘長靴</code> ➜ **<code>雷霆步伐</code>**
- <code>[armour] Vow of Naoma Wayfarer Jacket</code> · 名称：<code>Vow of Naoma</code> ➜ **<code>納歐瑪之誓</code>**
- <code>[currency] Aldur's Legacy</code> · 基底：<code>（空）</code> ➜ **<code>阿德爾的傳承</code>**
- <code>[gem] Biting Frost I</code> · 基底：<code>刺骨冰霜I</code> ➜ **<code>刺骨冰霜 I</code>**
- <code>[gem] Biting Frost II</code> · 基底：<code>刺骨冰霜II</code> ➜ **<code>刺骨冰霜 II</code>**
- <code>[gem] Bone Shrapnel</code> · 基底：<code>骨片</code> ➜ **<code>骨片爆炸</code>**
- <code>[gem] Combo Finisher I</code> · 基底：<code>連擊終結輔助 I</code> ➜ **<code>連擊終結 I</code>**
- <code>[gem] Combo Finisher II</code> · 基底：<code>連擊終結輔助 II</code> ➜ **<code>連擊終結 II</code>**
- <code>[gem] Compound Fracture</code> · 基底：<code>殘破</code> ➜ **<code>破裂累積</code>**
- <code>[gem] First Blood</code> · 基底：<code>浴血鬥士</code> ➜ **<code>第一滴血</code>**
- <code>[gem] Harmonic Remnants I</code> · 基底：<code>和諧的痕跡 I</code> ➜ **<code>和諧痕跡 I</code>**
- <code>[gem] Harmonic Remnants II</code> · 基底：<code>和諧的痕跡 II</code> ➜ **<code>和諧痕跡 II</code>**
- <code>[gem] Holy Descent</code> · 基底：<code>神聖血統</code> ➜ **<code>神聖降臨</code>**
- <code>[gem] Living Lightning II</code> · 基底：<code>活躍閃電 II</code> ➜ **<code>活體閃電 II</code>**
- <code>[gem] Punch Through</code> · 基底：<code>透勁拳</code> ➜ **<code>貫穿打擊</code>**
- <code>[gem] Upwelling II</code> · 基底：<code>湧升流 I</code> ➜ **<code>湧升流 II</code>**
- <code>[gem] Withering Presence</code> · 基底：<code>凋零光環</code> ➜ **<code>凋零存在</code>**
- <code>[weapon] Bastard Sword</code> · 基底：<code>半手劍</code> ➜ **<code>重劍</code>**
- <code>[weapon] INCOMPLETE Bastard Sword</code> · 基底：<code>半手劍</code> ➜ **<code>重劍</code>**
- <code>[weapon] Falchion</code> · 基底：<code>彎刃劍</code> ➜ **<code>厚背刀</code>**
- <code>[weapon] Felled Greatclub</code> · 基底：<code>墮落巨棍棒</code> ➜ **<code>伐倒巨棍棒</code>**
- <code>[weapon] Hoghunt Felled Greatclub</code> · 基底：<code>墮落巨棍棒</code> ➜ **<code>伐倒巨棍棒</code>**
- <code>[weapon] Winter's Bite Glass Shank</code> · 名称：<code>寒冬嚙蝕 玻璃利片</code> ➜ **<code>寒冬嚙蝕</code>**
- <code>[weapon] Runeforged Felled Greatclub</code> · 基底：<code>符鍛墮落巨棍棒</code> ➜ **<code>符鍛伐倒巨棍棒</code>**
- <code>[weapon] Hoghunt Runeforged Felled Greatclub</code> · 基底：<code>符鍛墮落巨棍棒</code> ➜ **<code>符鍛伐倒巨棍棒</code>**
- <code>[weapon] Runemastered Felled Greatclub</code> · 基底：<code>符煉墮落巨棍棒</code> ➜ **<code>符煉伐倒巨棍棒</code>**
- <code>[weapon] Hoghunt Runemastered Felled Greatclub</code> · 基底：<code>符煉墮落巨棍棒</code> ➜ **<code>符煉伐倒巨棍棒</code>**
- <code>[weapon] Bluetongue Shortsword</code> · 名称：<code>藍舌 短劍</code> ➜ **<code>藍舌</code>**
- <code>[weapon] Redbeak Shortsword</code> · 名称：<code>赤紅短刃 短劍</code> ➜ **<code>赤紅短刃</code>**
- <code>[weapon] Waxing Quarterstaff</code> · 基底：<code>白蠟細杖</code> ➜ **<code>月盈細杖</code>**

**🟢 新增 (547 项)**

- <code>[accessory] Dreadroar Bloodstone Amulet</code> ➜ <code>懼吼 血石項鍊</code>
- <code>[accessory] Enriched Bloodstone Amulet</code> ➜ <code>濃郁血石護身符</code>
- <code>[accessory] Enriched Crimson Amulet</code> ➜ <code>濃郁赤紅護身符</code>
- <code>[accessory] Bonemeld Gold Amulet</code> ➜ <code>骨融 帝金護身符</code>
- <code>[accessory] Vile Communion Lapis Amulet</code> ➜ <code>穢惡聖餐 海玉護身符</code>
- <code>[accessory] Midnight Braid Linen Belt</code> ➜ <code>午夜護鏈 麻布腰帶</code>
- <code>[accessory] Loaded Belt</code> ➜ <code>負載重腰</code>
- <code>[accessory] Belmund's Bandolier Loaded Belt</code> ➜ <code>貝爾蒙德的彈袋 負載重腰</code>
- <code>[accessory] Nighthowl Lunar Amulet</code> ➜ <code>夜嚎 月神項鍊</code>
- <code>[accessory] Siegebreaker Ornate Belt</code> ➜ <code>突圍 華麗腰帶</code>
- <code>[accessory] Solerai's Radiance Plate Belt</code> ➜ <code>索拉萊的輝耀 板甲腰帶</code>
- <code>[accessory] Prospero's Coin</code> ➜ <code>普洛斯彼羅之幣</code>
- <code>[accessory] Umbilicus Immortalis Rawhide Belt</code> ➜ <code>不朽繫命 生皮腰帶</code>
- <code>[accessory] Scarlet Pendant</code> ➜ <code>緋紅吊墜</code>
- <code>[accessory] Reins of the Lord Scarlet Pendant</code> ➜ <code>君主之韁 緋紅吊墜</code>
- <code>[accessory] Fellflight Stellar Amulet</code> ➜ <code>邪掠 恆星項鍊</code>
- <code>[accessory] Hinekora's Will Stellar Amulet</code> ➜ <code>悉妮蔻拉之志 恆星項鍊</code>
- <code>[armour] Abyssal Cuirass</code> ➜ <code>深淵胸甲</code>
- <code>[armour] Adorned Gloves</code> ➜ <code>奢華手套</code>
- <code>[armour] Aegis Buckler</code> ➜ <code>神禦輕盾</code>
- <code>[armour] Archon Crown</code> ➜ <code>統治者之冠</code>
- <code>[armour] Sorrowshroud Ascetic Garb</code> ➜ <code>哀傷幽影 苦行者裝束</code>
- <code>[armour] Attuned Focus</code> ➜ <code>調和法器</code>
- <code>[armour] Aureate Targe</code> ➜ <code>鍍金圓盾</code>
- <code>[armour] Belted Coat</code> ➜ <code>束帶外套</code>
- <code>[armour] Bladed Shoes</code> ➜ <code>片狀輕鞋</code>
- <code>[armour] Bold Sabatons</code> ➜ <code>醒目鎧靴</code>
- <code>[armour] Duskblight Bold Sabatons</code> ➜ <code>日落破滅 醒目鎧靴</code>
- <code>[armour] Killjoy Buckled Wraps</code> ➜ <code>掃興之人 帶扣裹手</code>
- <code>[armour] The Leviathan Chieftain Cuirass</code> ➜ <code>利維坦 酋長胸甲</code>
- <code>[armour] Clandestine Jacket</code> ➜ <code>隱蔽外衣</code>
- <code>[armour] The Honoured Dead Closed Helm</code> ➜ <code>光榮死者 緊閉之盔</code>
- <code>[armour] Colosseum Plate</code> ➜ <code>決鬥之鎧</code>
- <code>[armour] Defiant Tower Shield</code> ➜ <code>忤逆塔盾</code>
- <code>[armour] Deified Crest Shield</code> ➜ <code>神化紋章盾</code>
- <code>[armour] Aegis Aurora Deified Crest Shield</code> ➜ <code>幻芒聖盾 神化紋章盾</code>
- <code>[armour] Destroyer Mitts</code> ➜ <code>殘毀手套</code>
- <code>[armour] The Celestial Brace Destroyer Mitts</code> ➜ <code>眾星援護 殘毀手套</code>
- <code>[armour] Elaborate Sandals</code> ➜ <code>精美便鞋</code>
- <code>[armour] Embroidered Boots</code> ➜ <code>刺繡長靴</code>
- <code>[armour] Empyreal Crest Shield</code> ➜ <code>蒼天紋章盾</code>
- <code>[armour] Enlightened Robe</code> ➜ <code>啟蒙長袍</code>
- <code>[armour] Featherweight Boots</code> ➜ <code>羽翼輕鞋</code>
- <code>[armour] Seven-League Step Featherweight Boots</code> ➜ <code>盟誓之跡 羽翼輕鞋</code>
- <code>[armour] Flexile Sabatons</code> ➜ <code>易曲鎧靴</code>
- <code>[armour] Nightwalker Frayed Shoes</code> ➜ <code>夜行者 磨損輕鞋</code>
- <code>[armour] Gallant Helm</code> ➜ <code>無畏之盔</code>
- <code>[armour] Gilt Leggings</code> ➜ <code>鍍金護腿</code>
- <code>[armour] Gladiator Armour</code> ➜ <code>衛士護甲</code>
- <code>[armour] Daresso's Defiance Gladiator Armour</code> ➜ <code>德瑞索的衛衣 衛士護甲</code>

### ⚡ 核心词缀变动 (stats.json)

**🟡 翻译与原文变更 (218 项)**

- <code>[crafted] 分类</code>：<code>（空）</code> ➜ **<code>已工藝</code>**
- <code>[desecrated] 分类</code>：<code>（空）</code> ➜ **<code>褻瀆</code>**
- <code>[enchant] 分类</code>：<code>（空）</code> ➜ **<code>附魔</code>**
- <code>[explicit] 分类</code>：<code>（空）</code> ➜ **<code>隨機屬性</code>**
- <code>[fractured] 分类</code>：<code>（空）</code> ➜ **<code>破裂</code>**
- <code>[implicit] 分类</code>：<code>（空）</code> ➜ **<code>固性屬性</code>**
- <code>[pseudo] 分类</code>：<code>（空）</code> ➜ **<code>偽屬性</code>**
- <code>[rune] 分类</code>：<code>（空）</code> ➜ **<code>增幅</code>**
- <code>[sanctum] 分类</code>：<code>（空）</code> ➜ **<code>聖域</code>**
- <code>[skill] 分类</code>：<code>（空）</code> ➜ **<code>技能</code>**
- <code>[crafted] Increases and Reductions to  Cold and Lightning Damage in Radius are transformed to apply to Fire Damage</code>：<code>（空）</code> ➜ **<code>範圍內對冰冷和閃電傷害的增減 會改為套用至火焰傷害</code>**
- <code>[crafted] Notable Passive Skills in Radius also grant #% to Lightning Resistance</code>：<code>（空）</code> ➜ **<code>範圍內核心天賦也會賦予 #%閃電抗性</code>**
- <code>[crafted] Minions Break Armour equal to #% of Physical damage dealt</code>：<code>召喚物破壞的護甲值等同於所造成物理傷害的#%</code> ➜ **<code>召喚物會破壞等同於#%造成物理傷害的護甲</code>**
- <code>[crafted] #% of Lightning Damage taken Recouped as Life</code>：<code>所承受閃電傷害的#%補償為生命</code> ➜ **<code>承受的#%閃電傷害補償為生命</code>**
- <code>[crafted] Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code>：<code>（空）</code> ➜ **<code>範圍內對火焰和閃電傷害的增減 會改為套用至冰冷傷害</code>**
- <code>[crafted] Notable Passive Skills in Radius also grant #% to Cold Resistance</code>：<code>（空）</code> ➜ **<code>範圍內核心天賦也會賦予 #%冰冷抗性</code>**
- <code>[desecrated] # to maximum number of Summoned Totems which use Melee Attacks</code>：<code>（空）</code> ➜ **<code>#個已召喚使用近戰攻擊的圖騰上限</code>**
- <code>[desecrated] Break Armour equal to #% of Physical Damage dealt</code>：<code>破壞的護甲值等同於造成的#%物理傷害</code> ➜ **<code>破壞等同於#%造成物理傷害的護甲值</code>**
- <code>[desecrated] Notable Passive Skills in Radius also grant #% Surpassing chance to Pierce a target</code>：<code>範圍內核心天賦也會賦予 #% Surpassing chance to Pierce a target</code> ➜ **<code>範圍內核心天賦也會賦予 有#%滿溢機率穿透一個目標</code>**
- <code>[desecrated] Monsters Break Armour equal to #% of Physical Damage dealt</code>：<code>怪物破壞的護甲值等同於造成的#%物理傷害</code> ➜ **<code>怪物破壞等同於#%造成物理傷害的護甲值</code>**
- <code>[desecrated] Minions Break Armour equal to #% of Physical damage dealt</code>：<code>召喚物破壞的護甲值等同於所造成物理傷害的#%</code> ➜ **<code>召喚物會破壞等同於#%造成物理傷害的護甲</code>**
- <code>[desecrated] #% Surpassing chance to Pierce a target</code>：<code>#% Surpassing chance to Pierce a target</code> ➜ **<code>有#%滿溢機率穿透一個目標</code>**
- <code>[desecrated] # to maximum number of Summoned Totems which cast Spells</code>：<code>（空）</code> ➜ **<code>#個已召喚施放法術的圖騰上限</code>**
- <code>[desecrated] #% increased Culling Strike Threshold</code>：<code>（空）</code> ➜ **<code>增加#%撲殺門檻</code>**
- <code>[desecrated] Invocated Spells deal #% increased Damage</code>：<code>（空）</code> ➜ **<code>祈願法術增加#%造成的傷害</code>**
- <code>[desecrated] Monsters gain #% of maximum Life as Extra maximum Energy Shield</code>：<code>怪物獲得等同於最大生命#%的額外最大能量護盾</code> ➜ **<code>怪物獲得等同於#%最大生命的額外最大能量護盾</code>**
- <code>[desecrated] Add #% of maximum Energy Shield to your Stun Threshold</code>：<code>（空）</code> ➜ **<code>增加等同於你#%最大能量護盾的暈眩門檻</code>**
- <code>[desecrated] Small Passive Skills in Radius also grant Add #% of maximum Energy Shield to your Ailment Threshold</code>：<code>（空）</code> ➜ **<code>範圍內小型天賦也會賦予 增加等同於你#%最大能量護盾的異常狀態門檻</code>**
- <code>[desecrated] Small Passive Skills in Radius also grant Add #% of maximum Energy Shield to your Stun Threshold</code>：<code>（空）</code> ➜ **<code>範圍內小型天賦也會賦予 增加等同於你#%最大能量護盾的暈眩門檻</code>**
- <code>[desecrated] Add #% of maximum Energy Shield to your Ailment Threshold</code>：<code>（空）</code> ➜ **<code>增加等同於你#%最大能量護盾的異常狀態門檻</code>**
- <code>[desecrated] Attacks with this Weapon Penetrate #% Chaos Resistance</code>：<code>（空）</code> ➜ **<code>此武器的攻擊穿透#%的混沌抗性</code>**
- <code>[desecrated] # to Level of all Skills</code>：<code>全部技能寶石等級#</code> ➜ **<code>全部技能等級#</code>**
- <code>[desecrated] #% increased Damage over Time</code>：<code>（空）</code> ➜ **<code>增加#%持續傷害</code>**
- <code>[desecrated] # additional Rare Monsters are spawned from Abysses</code>：<code>地圖內的深淵生成#隻額外稀有怪物</code> ➜ **<code>深淵生成#隻額外稀有怪物</code>**
- <code>[desecrated] Area is overrun by the Abyssal</code>：<code>區域被深淵佔據</code> ➜ **<code>（空）</code>**
- <code>[desecrated] Map is overrun by the Abyssal</code>：<code>區域被深淵佔據</code> ➜ **<code>（空）</code>**
- <code>[desecrated] Area contains # additional Abysses</code>：<code>地圖內含有額外#道深淵</code> ➜ **<code>區域中含有額外#道深淵</code>**
- <code>[desecrated] Abyssal Monsters have increased Difficulty and Reward for each closed Pit</code>：<code>地圖內的深淵怪物根據每1關閉的坑洞增加難度和獎勵</code> ➜ **<code>（空）</code>**
- <code>[desecrated] Abyssal Monsters in Map have increased Difficulty and Reward for each closed Pit</code>：<code>地圖內的深淵怪物根據每1關閉的坑洞增加難度和獎勵</code> ➜ **<code>（空）</code>**
- <code>[desecrated] Abyss Pits in Area are twice as likely to have Rewards</code>：<code>地圖內的深淵坑洞有兩倍機率含有獎勵</code> ➜ **<code>區域中的深淵坑洞有兩倍機率含有獎勵</code>**
- <code>[desecrated] Abysses spawn #% increased Monsters</code>：<code>增加#%地圖內的深淵生成的怪物數量</code> ➜ **<code>增加#%深淵生成的怪物數量</code>**
- <code>[enchant] #% Surpassing chance to Pierce a target</code>：<code>#% Surpassing chance to Pierce a target</code> ➜ **<code>有#%滿溢機率穿透一個目標</code>**
- <code>[enchant] Allocates Explosives Expert</code> · 文本：<code>配置普洛斯彼羅的協議</code> ➜ **<code>配置爆破專家</code>**
- <code>[enchant] Allocates Explosives Expert</code> · 英文原文：<code>Allocates Prospero's Pact</code> ➜ **<code>Allocates Explosives Expert</code>**
- <code>[enchant] # to Level of all Skills</code>：<code>全部技能寶石等級#</code> ➜ **<code>全部技能等級#</code>**
- <code>[enchant] Rare Monsters have a #% Surpassing chance to have an additional Modifier</code>：<code>地圖內的稀有怪物有#%滿溢機率獲得一條額外詞綴</code> ➜ **<code>稀有怪物有#%滿溢機率獲得一條額外詞綴</code>**
- <code>[enchant] #% increased Stack size of Simulacrum Splinters found in Area</code>：<code>增加#%地圖內掉落的幻像斷片數量</code> ➜ **<code>增加#%區域中所發現幻像斷片的堆疊大小</code>**
- <code>[explicit] # to maximum number of Summoned Totems which use Melee Attacks</code>：<code>（空）</code> ➜ **<code>#個已召喚使用近戰攻擊的圖騰上限</code>**
- <code>[explicit] Break Armour equal to #% of Physical Damage dealt</code>：<code>破壞的護甲值等同於造成的#%物理傷害</code> ➜ **<code>破壞等同於#%造成物理傷害的護甲值</code>**
- <code>[explicit] #% of Damage taken from Hits bypasses Energy Shield if Energy Shield is below half</code>：<code>若能量護盾低於一半，承受擊中傷害的#%會穿透能量護盾</code> ➜ **<code>若能量護盾低於一半，承受的#%擊中傷害會穿透能量護盾</code>**
- <code>[explicit] Increases and Reductions to  Cold and Lightning Damage in Radius are transformed to apply to Fire Damage</code>：<code>（空）</code> ➜ **<code>範圍內對冰冷和閃電傷害的增減 會改為套用至火焰傷害</code>**

> 仅展示前 50 项，其余 168 项见完整差异文件。

**🟢 新增 (1405 项)**

- <code>[crafted] Empowered Spells are Corrupting</code>
- <code>[crafted] #% increased Effect of Small Passive Skills in Radius</code> ➜ <code>增加#%範圍內小型天賦的效果</code>
- <code>[crafted] Notable Passive Skills in Radius also grant #% increased Magnitude of Ailments you inflict</code> ➜ <code>範圍內核心天賦也會賦予 增加#%你所施加之異常狀態的幅度</code>
- <code>[crafted] Notable Passive Skills in Radius also grant #% increased Critical Damage Bonus</code> ➜ <code>範圍內核心天賦也會賦予 增加#%暴擊傷害加成</code>
- <code>[crafted] #% increased Critical Hit Chance</code> ➜ <code>增加#%暴擊率</code>
- <code>[crafted] #% more Spell Damage</code> ➜ <code>#%更多法術傷害</code>
- <code>[crafted] Allocates Greatsword</code> ➜ <code>配置宏偉巨劍</code>
- <code>[crafted] Allocates Short Temper</code> ➜ <code>配置急性子</code>
- <code>[crafted] Allocates Devastation</code> ➜ <code>配置毀滅</code>
- <code>[crafted] Allocates Glaciated</code> ➜ <code>配置冰封</code>
- <code>[crafted] Allocates Mechanical Genius</code> ➜ <code>配置機械天才</code>
- <code>[crafted] Allocates Blackfire Brew</code> ➜ <code>配置黑炎密釀</code>
- <code>[crafted] Allocates Prospero's Due</code> ➜ <code>配置普洛斯彼羅之償</code>
- <code>[crafted] Allocates Clawed Hammer</code> ➜ <code>配置羊角錘</code>
- <code>[crafted] Allocates Necrolyte</code> ➜ <code>配置瘟疫法師</code>
- <code>[crafted] Allocates Grandstanding</code> ➜ <code>配置譁眾取寵</code>
- <code>[crafted] Allocates Might of the Ossuary</code> ➜ <code>配置葬骨禮堂之力</code>
- <code>[crafted] Allocates Perpetual Motion</code> ➜ <code>配置永動機</code>
- <code>[crafted] Allocates Conjurer's Cocktail</code> ➜ <code>配置法師雞尾酒</code>
- <code>[crafted] Allocates Spring Forest</code> ➜ <code>配置暖秋密林</code>
- <code>[crafted] Allocates A Thirst for More</code> ➜ <code>配置渴求更多</code>
- <code>[crafted] Allocates Harmony of Elements</code> ➜ <code>配置元素和諧</code>
- <code>[crafted] Allocates Heart of the Brave</code> ➜ <code>配置勇敢之心</code>
- <code>[crafted] Allocates For Justice</code> ➜ <code>配置為了正義</code>
- <code>[crafted] Allocates Torturer's Thrill</code> ➜ <code>配置拷問者的快感</code>
- <code>[crafted] Allocates Strike True</code> ➜ <code>配置打的好</code>
- <code>[crafted] Allocates Grounded Chalice</code> ➜ <code>配置埋藏聖杯</code>
- <code>[crafted] Allocates Sweeping Flame</code> ➜ <code>配置橫掃烈焰</code>
- <code>[crafted] Allocates Full Counter</code> ➜ <code>配置全面反擊</code>
- <code>[crafted] Allocates Blade Capacitor</code> ➜ <code>配置刀刃電容器</code>
- <code>[crafted] Allocates Whispers from the Dark</code> ➜ <code>配置來自黑暗的低語</code>
- <code>[crafted] Allocates Apostle of Decay</code> ➜ <code>配置衰敗使徒</code>
- <code>[crafted] Allocates Champion of Theopolis</code> ➜ <code>配置費歐普羅斯冠軍</code>
- <code>[crafted] Allocates Tawhoa's Overgrowth</code> ➜ <code>配置塔赫亞的蔓生</code>
- <code>[crafted] Allocates Emergency Cork</code> ➜ <code>配置緊急堵漏</code>
- <code>[crafted] Allocates Hinekora's Fury</code> ➜ <code>配置悉妮蔻拉之怒</code>
- <code>[crafted] Allocates Viridi's Will</code> ➜ <code>配置維里迪之志</code>
- <code>[crafted] Allocates Dekhara Swiftness</code> ➜ <code>配置部下迅捷</code>
- <code>[crafted] Allocates Giants Bellow</code> ➜ <code>配置巨人咆哮</code>
- <code>[crafted] Allocates Weary Traveller</code> ➜ <code>配置疲憊旅者</code>
- <code>[crafted] Allocates Ancestral Boon</code> ➜ <code>配置先祖恩賜</code>
- <code>[crafted] Allocates Heavy Blade</code> ➜ <code>配置沉重之刃</code>
- <code>[crafted] Allocates Explosives Expert</code> ➜ <code>配置爆破專家</code>
- <code>[crafted] Allocates Potent Port</code> ➜ <code>配置強勁烈酒</code>
- <code>[crafted] Allocates Autumn Forest</code> ➜ <code>配置深秋密林</code>
- <code>[crafted] Allocates Strong Brew</code> ➜ <code>配置強勁燉湯</code>
- <code>[crafted] Allocates Solaris' Wrath</code> ➜ <code>配置日耀之怒</code>
- <code>[crafted] Allocates Eternal Agony</code> ➜ <code>配置永恆苦痛</code>
- <code>[crafted] Allocates Fortified Flask</code> ➜ <code>配置護體藥劑</code>
- <code>[crafted] Allocates Avalanche</code> ➜ <code>配置雪崩</code>

**🔴 删除： (1 项)**

- <code>[explicit] Every 4 seconds, Recover 4 Life for every # Life Recovery per second from Regeneration</code>

### 🪙 通货材料变动 (static.json)

**🟢 新增 (13 项)**

- <code>[Currency] Mark of Silas</code> ➜ <code>賽拉斯之印</code>
- <code>[Essences] Bloodbound Essence</code> ➜ <code>血縛精髓</code>
- <code>[Essences] Essence of the Sanguar</code> ➜ <code>桑古爾精髓 </code>
- <code>[Forgemarks] Sanguar Oil</code> ➜ <code>腥紅潤油</code>
- <code>[Forgemarks] Sanguar Resin</code> ➜ <code>腥紅樹脂</code>
- <code>[Forgemarks] Sanguar Thread</code> ➜ <code>腥紅絲綢</code>
- <code>[Fragments] Raven's Reflection</code> ➜ <code>渡鴉之映</code>
- <code>[Fragments] Shattered Triskelion</code> ➜ <code>破碎三曲</code>
- <code>[Fragments] The Triskelion Reforged</code> ➜ <code>再鑄三曲</code>
- <code>[Ritual] Bat Idol</code> ➜ <code>蝙蝠魔偶</code>
- <code>[Ritual] Hawk Idol</code> ➜ <code>翔鷹魔偶</code>
- <code>[Ritual] Panther Idol</code> ➜ <code>花豹魔偶</code>
- <code>[Ritual] Stoat Idol</code> ➜ <code>白鼬魔偶</code>

**🔴 删除： (3 项)**

- <code>[Forgemarks] Crimson Copper</code> ➜ <code>腥紅銅錠</code>
- <code>[Forgemarks] Crimson Leather</code> ➜ <code>腥紅皮革</code>
- <code>[Forgemarks] Crimson Silver</code> ➜ <code>腥紅銀錠</code>

### 🔎 市集筛选变动 (filters.json)

**🟡 翻译与原文变更 (1 项)**

- <code>[type_filters] Item Category / armour.shield</code> · 文本：<code>盾</code> ➜ **<code>任何盾牌</code>**
- <code>[type_filters] Item Category / armour.shield</code> · 英文原文：<code>Shield</code> ➜ **<code>Any Shield</code>**

**🟢 新增 (3 项)**

- <code>[type_filters] Item Category / armour.crestshield</code> ➜ <code>紋章盾</code>
- <code>[type_filters] Item Category / armour.targe</code> ➜ <code>圓盾</code>
- <code>[type_filters] Item Category / armour.towershield</code> ➜ <code>塔盾</code>

[完整差异数据](CHANGELOG.diff.json)
