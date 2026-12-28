# POE2 官方交易字典最新编译报告 (CHANGELOG)

> 🕒 报告时间（北京时间）：2026/12/28 13:21:10

---

## 📊 编译结果与覆盖率指标总览

| 业务模块 | 有效总条目 | 官方台服完整对齐 | ⚠️ 待补全/保留原文 | 🌐 其他来源补全（完整 / 部分） | 🎯 字段完整率 |
| :--- | ---: | ---: | ---: | :--- | ---: |
| **🪙 通货材料** (static.json) | **672** | 672 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **🔎 市集筛选** (filters.json) | **205** | 205 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **📦 装备与暗金** (items.json) | **4443** | 0 | 🟡 3 项 | 完整 4440 / 部分 1 | **99.93%** |
| **⚡ 核心词缀** (stats.json) | **9663** | 9570 | 🟡 41 项 | 完整 52 / 部分 0 | **99.58%** |

> 已排除占位项及无可见文本项；物品按名称和基底共同统计。完整率反映字段齐备程度，不代表全部译文已验证。

---

## 📁 产物输出与引用说明

- **基础字典输出路径**：`dict/tw/`
  - `dict/tw/static.json`（通货材料：100.00% 字段完整率）
  - `dict/tw/filters.json`（市集筛选：100.00% 字段完整率）
  - `dict/tw/items.json`（装备与暗金：99.93% 字段完整率）
  - `dict/tw/stats.json`（核心词缀：99.58% 字段完整率）

---

## 🔍 待补全的装备明细清单 (3 项)

| 序号 | 分类 | 英文物品 | 待补全字段 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>currency</code> | <code>Aldur's Legacy</code> | 基底 | 缺失或保留原文 |
| 2 | <code>gem</code> | <code>Cloak of Darkness</code> | 基底 | 缺失或保留原文 |
| 3 | <code>weapon</code> | <code>Guiding Palm Shrine Sceptre (Legacy)</code> | 名称 | 部分翻译 |

---

## 🔍 待核对的核心词缀明细清单 (41 条)

| 序号 | 词缀分类 | 机器 ID | 英文词缀原文 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>explicit</code> | <code>explicit.stat_1027907703</code> | <code>Empowered Spells are Corrupting</code> | 缺失或保留原文 |
| 2 | <code>explicit</code> | <code>explicit.stat_1138742368</code> | <code>Increases and Reductions to Light Radius also apply to Area of Effect at #% of their value</code> | 缺失或保留原文 |
| 3 | <code>explicit</code> | <code>explicit.stat_1269385073</code> | <code>Map contains Zekoa, the Headcrusher and many packs of brutish quadrapeds</code> | 缺失或保留原文 |
| 4 | <code>explicit</code> | <code>explicit.stat_1288439911</code> | <code>Attacks Gain #% of Damage as extra Chaos Damage</code> | 缺失或保留原文 |
| 5 | <code>explicit</code> | <code>explicit.stat_1592393706</code> | <code>Map contains The Black Crow and many packs of bramble beasts</code> | 缺失或保留原文 |
| 6 | <code>explicit</code> | <code>explicit.stat_1629698196</code> | <code>Gain #% of Damage as Extra Lightning Damage against Frozen targets</code> | 缺失或保留原文 |
| 7 | <code>explicit</code> | <code>explicit.stat_1869653754</code> | <code>Map contains Caedron, the Hyena Lord and many packs of lesser beasts</code> | 缺失或保留原文 |
| 8 | <code>explicit</code> | <code>explicit.stat_1953432004</code> | <code>You are Unaffected by Poison</code> | 缺失或保留原文 |
| 9 | <code>explicit</code> | <code>explicit.stat_1987995822</code> | <code>Essence Monsters in Map are Bloodbound</code> | 缺失或保留原文 |
| 10 | <code>explicit</code> | <code>explicit.stat_2331158889</code> | <code>Map contains The Sandstrider and many packs aquatic mutations</code> | 缺失或保留原文 |
| 11 | <code>explicit</code> | <code>explicit.stat_2389318376</code> | <code>Map contains Chetza, the Feathered Plague and many packs of mutated wildlife</code> | 缺失或保留原文 |
| 12 | <code>explicit</code> | <code>explicit.stat_2392272770</code> | <code>Strongboxes in Map summon Bloodbound Rare monsters</code> | 缺失或保留原文 |
| 13 | <code>explicit</code> | <code>explicit.stat_2771409108</code> | <code>Map contains Xilozoma, the Maw-Beast and many packs of beasts infused with the elements</code> | 缺失或保留原文 |
| 14 | <code>explicit</code> | <code>explicit.stat_2862642443</code> | <code>Map contains The Crimson Wildwood</code> | 缺失或保留原文 |
| 15 | <code>explicit</code> | <code>explicit.stat_286272493</code> | <code>Map contains Gorian, the Moving Earth and many packs of their brood of vermin</code> | 缺失或保留原文 |
| 16 | <code>explicit</code> | <code>explicit.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 17 | <code>explicit</code> | <code>explicit.stat_3289135505</code> | <code>Map contains Karash, The Dune Dweller and many packs of arachnoids</code> | 缺失或保留原文 |
| 18 | <code>explicit</code> | <code>explicit.stat_3289741000</code> | <code>Map contains an additional Bloodbound Rogue Exile</code> | 缺失或保留原文 |
| 19 | <code>explicit</code> | <code>explicit.stat_3444701933</code> | <code>Hulking Form</code> | 缺失或保留原文 |
| 20 | <code>explicit</code> | <code>explicit.stat_3614871769</code> | <code>DNT-UNUSED Life Recovery from Flasks applies to Runic Ward instead during Effect</code> | 缺失或保留原文 |
| 21 | <code>explicit</code> | <code>explicit.stat_3674114622</code> | <code>Cannot be applied to Hunting Grounds</code> | 缺失或保留原文 |
| 22 | <code>explicit</code> | <code>explicit.stat_3731939127</code> | <code>Critical Hits with this weapon are Corrupting</code> | 缺失或保留原文 |
| 23 | <code>explicit</code> | <code>explicit.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 24 | <code>explicit</code> | <code>explicit.stat_4095432077</code> | <code>Summoning Circles are bent to the will of Romira</code> | 缺失或保留原文 |
| 25 | <code>explicit</code> | <code>explicit.stat_4103496559</code> | <code>All Extra Content in Map has a chance to be infuenced by the Sanguar</code> | 缺失或保留原文 |
| 26 | <code>explicit</code> | <code>explicit.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 27 | <code>explicit</code> | <code>explicit.stat_679019978</code> | <code>#% of Damage is taken from Mana before Life while not on Low Mana</code> | 缺失或保留原文 |
| 28 | <code>explicit</code> | <code>explicit.stat_856054164</code> | <code>Map contains a Bloodbound Feeder</code> | 缺失或保留原文 |
| 29 | <code>explicit</code> | <code>explicit.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 30 | <code>explicit</code> | <code>explicit.stat_900830418</code> | <code>Contains an additional Shrine to Romira</code> | 缺失或保留原文 |
| 31 | <code>implicit</code> | <code>implicit.stat_3691641145</code> | <code>#% increased Damage taken</code> | 缺失或保留原文 |
| 32 | <code>implicit</code> | <code>implicit.stat_955611304</code> | <code>Maintain Ready Stance when you Parry</code> | 缺失或保留原文 |
| 33 | <code>crafted</code> | <code>crafted.stat_1027907703</code> | <code>Empowered Spells are Corrupting</code> | 缺失或保留原文 |
| 34 | <code>crafted</code> | <code>crafted.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 35 | <code>crafted</code> | <code>crafted.stat_3731939127</code> | <code>Critical Hits with this weapon are Corrupting</code> | 缺失或保留原文 |
| 36 | <code>crafted</code> | <code>crafted.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 37 | <code>crafted</code> | <code>crafted.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 38 | <code>crafted</code> | <code>crafted.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 39 | <code>rune</code> | <code>rune.stat_1914815166</code> | <code>Recover #% of maximum Life over 2 Seconds when you use a Command Skill</code> | 缺失或保留原文 |
| 40 | <code>rune</code> | <code>rune.stat_3257561708</code> | <code>When you generate an Endurance Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 41 | <code>rune</code> | <code>rune.stat_3353733343</code> | <code>When you generate a Frenzy Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |

---

## 🔄 本次版本实质变动明细 (Diff Changes)

### 📦 装备与暗金变动 (items.json)

**🟡 翻译与原文变更 (1 项)**

- <code>[map] Anoint in Blood Irradiated Tablet</code> · 名称：<code>Anoint in Blood</code> ➜ **<code>鮮血祝聖 輻照碑牌</code>**

### ⚡ 核心词缀变动 (stats.json)

**🟡 翻译与原文变更 (5 项)**

- <code>[explicit] Strongboxes in Map summon Bloodbound Rare monsters</code>：<code>（空）</code> ➜ **<code>Strongboxes in Map summon Bloodbound Rare monsters</code>**
- <code>[rune] Bonded: #% increased Damage per 15 Strength</code>：<code>每15點力量增加#%傷害</code> ➜ **<code>命定: 每15點力量增加#%傷害</code>**
- <code>[rune] Minions Leech #% of Physical Attack Damage as Life</code>：<code>（空）</code> ➜ **<code>召喚物偷取等同於#%物理攻擊傷害的生命</code>**
- <code>[rune] Bonded: #% to Thorns Critical Hit Chance</code>：<code>#%荊棘的暴擊率</code> ➜ **<code>命定: #%荊棘的暴擊率</code>**
- <code>[rune] Bonded: Minions Leeching Life from their Hits also causes you to Leech #% of that much Life</code>：<code>（空）</code> ➜ **<code>召喚物擊中所偷取的生命量同時 會使你偷取等同於#%該數值的生命</code>**

**🟢 新增 (13 项)**

- <code>[crafted] Allocates Devastation</code> ➜ <code>配置毀滅</code>
- <code>[crafted] Allocates Ancestral Boon</code> ➜ <code>配置先祖恩賜</code>
- <code>[crafted] Allocates Congelation</code> ➜ <code>配置冰凝</code>
- <code>[crafted] Allocates Ruination</code> ➜ <code>配置崩壞</code>
- <code>[crafted] Allocates Festering Wounds</code> ➜ <code>配置潰爛傷口</code>
- <code>[crafted] Allocates Prospero's Pact</code> ➜ <code>配置普洛斯彼羅的協議</code>
- <code>[explicit] Allocates Devastation</code> ➜ <code>配置毀滅</code>
- <code>[explicit] Allocates Ancestral Boon</code> ➜ <code>配置先祖恩賜</code>
- <code>[explicit] Allocates Congelation</code> ➜ <code>配置冰凝</code>
- <code>[explicit] Allocates Ruination</code> ➜ <code>配置崩壞</code>
- <code>[explicit] Allocates Festering Wounds</code> ➜ <code>配置潰爛傷口</code>
- <code>[explicit] Allocates Prospero's Pact</code> ➜ <code>配置普洛斯彼羅的協議</code>
- <code>[fractured] Allocates Stripped Defences</code> ➜ <code>配置剝離防禦</code>

### 🪙 通货材料变动 (static.json)

> 🟢 无内容变动

### 🔎 市集筛选变动 (filters.json)

> 🟢 无内容变动

[完整差异数据](CHANGELOG.diff.json)
