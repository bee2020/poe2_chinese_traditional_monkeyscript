# POE2 官方交易字典最新编译报告 (CHANGELOG)

> 🕒 报告时间（北京时间）：2026/12/30 13:31:51

---

## 📊 编译结果与覆盖率指标总览

| 业务模块 | 有效总条目 | 官方台服完整对齐 | ⚠️ 待补全/保留原文 | 🌐 其他来源补全（完整 / 部分） | 🎯 字段完整率 |
| :--- | ---: | ---: | ---: | :--- | ---: |
| **🪙 通货材料** (static.json) | **672** | 672 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **🔎 市集筛选** (filters.json) | **206** | 205 | 🟡 1 项 | 🟢 无需补全 | **99.51%** |
| **📦 装备与暗金** (items.json) | **4444** | 0 | 🟡 3 项 | 完整 4441 / 部分 2 | **99.93%** |
| **⚡ 核心词缀** (stats.json) | **9672** | 9547 | 🟡 80 项 | 完整 45 / 部分 0 | **99.17%** |

> 已排除占位项及无可见文本项；物品按名称和基底共同统计。完整率反映字段齐备程度，不代表全部译文已验证。

---

## 📁 产物输出与引用说明

- **基础字典输出路径**：`dict/tw/`
  - `dict/tw/static.json`（通货材料：100.00% 字段完整率）
  - `dict/tw/filters.json`（市集筛选：99.51% 字段完整率）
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

**🟢 新增 (1 项)**

- <code>[currency] Lesser Charging Rune</code> ➜ <code>低階充能符文</code>

### ⚡ 核心词缀变动 (stats.json)

**🟡 翻译与原文变更 (3 项)**

- <code>[crafted] Empowered Spells are Corrupting</code>：<code>（空）</code> ➜ **<code>Empowered Spells are Corrupting</code>**
- <code>[explicit] Empowered Spells are Corrupting</code>：<code>（空）</code> ➜ **<code>Empowered Spells are Corrupting</code>**
- <code>[rune] Bonded: #% increased Armour if you've consumed an Endurance Charge Recently</code>：<code>若你近期有消耗一顆耐力球，增加#%護甲值</code> ➜ **<code>命定: 若你近期有消耗一顆耐力球，增加#%護甲值</code>**

**🟢 新增 (3 项)**

- <code>[crafted] Allocates Rongokurai's Grace</code> ➜ <code>配置隆格庫萊的優雅</code>
- <code>[explicit] Allocates Rongokurai's Grace</code> ➜ <code>配置隆格庫萊的優雅</code>
- <code>[fractured] Allocates Rhythm of Fire</code> ➜ <code>配置火焰節奏</code>

### 🪙 通货材料变动 (static.json)

> 🟢 无内容变动

### 🔎 市集筛选变动 (filters.json)

**🟢 新增 (1 项)**

- <code>[trade_filters] Buyout Price / exalted_chaos_divine</code>

[完整差异数据](CHANGELOG.diff.json)
