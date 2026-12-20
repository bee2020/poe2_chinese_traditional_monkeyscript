# POE2 官方交易字典最新编译报告 (CHANGELOG)

> 🕒 报告时间（北京时间）：2026/12/20 12:09:34

---

## 📊 编译结果与覆盖率指标总览

| 业务模块 | 有效总条目 | 官方台服完整对齐 | ⚠️ 待补全/保留原文 | 🌐 其他来源补全（完整 / 部分） | 🎯 字段完整率 |
| :--- | ---: | ---: | ---: | :--- | ---: |
| **🪙 通货材料** (static.json) | **662** | 662 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **🔎 市集筛选** (filters.json) | **205** | 201 | 🟡 4 项 | 🟢 无需补全 | **98.05%** |
| **📦 装备与暗金** (items.json) | **4379** | 0 | 🟡 3 项 | 完整 4376 / 部分 1 | **99.93%** |
| **⚡ 核心词缀** (stats.json) | **9497** | 9398 | 🟡 45 项 | 完整 54 / 部分 0 | **99.53%** |

> 已排除占位项及无可见文本项；物品按名称和基底共同统计。完整率反映字段齐备程度，不代表全部译文已验证。

---

## 📁 产物输出与引用说明

- **基础字典输出路径**：`dict/tw/`
  - `dict/tw/static.json`（通货材料：100.00% 字段完整率）
  - `dict/tw/filters.json`（市集筛选：98.05% 字段完整率）
  - `dict/tw/items.json`（装备与暗金：99.93% 字段完整率）
  - `dict/tw/stats.json`（核心词缀：99.53% 字段完整率）

---

## 🔍 待补全的装备明细清单 (3 项)

| 序号 | 分类 | 英文物品 | 待补全字段 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>currency</code> | <code>Aldur's Legacy</code> | 基底 | 缺失或保留原文 |
| 2 | <code>gem</code> | <code>Cloak of Darkness</code> | 基底 | 缺失或保留原文 |
| 3 | <code>weapon</code> | <code>Guiding Palm Shrine Sceptre (Legacy)</code> | 名称 | 部分翻译 |

---

## 🔍 待核对的核心词缀明细清单 (45 条)

| 序号 | 词缀分类 | 机器 ID | 英文词缀原文 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>explicit</code> | <code>explicit.forgemarked&#124;19</code> | <code>Upgrading Forgemark (Jewellery)</code> | 缺失或保留原文 |
| 2 | <code>explicit</code> | <code>explicit.stat_1138742368</code> | <code>Increases and Reductions to Light Radius also apply to Area of Effect at #% of their value</code> | 缺失或保留原文 |
| 3 | <code>explicit</code> | <code>explicit.stat_1400313697</code> | <code>Increases and Reductions to  Cold and Lightning Damage in Radius are transformed to apply to Fire Damage</code> | 缺失或保留原文 |
| 4 | <code>explicit</code> | <code>explicit.stat_1516616862</code> | <code>Walking Calamity remains active in Werewolf and Wyvern Forms</code> | 缺失或保留原文 |
| 5 | <code>explicit</code> | <code>explicit.stat_1687542781</code> | <code>Notable Passive Skills in Radius also grant #% to Lightning Resistance</code> | 缺失或保留原文 |
| 6 | <code>explicit</code> | <code>explicit.stat_2103621252</code> | <code>Eat a Soul when you Hit a Unique Enemy, no more than once every second</code> | 缺失或保留原文 |
| 7 | <code>explicit</code> | <code>explicit.stat_2262081212</code> | <code>Every 4 seconds, Recover 4 Life for every 0.5 Life Recovery per second from Regeneration</code> | 缺失或保留原文 |
| 8 | <code>explicit</code> | <code>explicit.stat_2540310085</code> | <code>Ambushing Hits inflict Poison</code> | 缺失或保留原文 |
| 9 | <code>explicit</code> | <code>explicit.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 10 | <code>explicit</code> | <code>explicit.stat_2954116742&#124;55982</code> | <code>Allocates Necrosectomy</code> | 缺失或保留原文 |
| 11 | <code>explicit</code> | <code>explicit.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 12 | <code>explicit</code> | <code>explicit.stat_3509044263</code> | <code>Unaffected by Bleeding</code> | 缺失或保留原文 |
| 13 | <code>explicit</code> | <code>explicit.stat_3614871769</code> | <code>DNT-UNUSED Life Recovery from Flasks applies to Runic Ward instead during Effect</code> | 缺失或保留原文 |
| 14 | <code>explicit</code> | <code>explicit.stat_3762412853</code> | <code>Attacks with this Weapon Penetrate #% Chaos Resistance</code> | 缺失或保留原文 |
| 15 | <code>explicit</code> | <code>explicit.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 16 | <code>explicit</code> | <code>explicit.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 17 | <code>explicit</code> | <code>explicit.stat_4272554393</code> | <code>Inflicts Corrupted Blood equal to #% of Physical Hit Damage</code> | 缺失或保留原文 |
| 18 | <code>explicit</code> | <code>explicit.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 19 | <code>explicit</code> | <code>explicit.stat_679019978</code> | <code>#% of Damage is taken from Mana before Life while not on Low Mana</code> | 缺失或保留原文 |
| 20 | <code>explicit</code> | <code>explicit.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 21 | <code>implicit</code> | <code>implicit.stat_3691641145</code> | <code>#% increased Damage taken</code> | 缺失或保留原文 |
| 22 | <code>implicit</code> | <code>implicit.stat_955611304</code> | <code>Maintain Ready Stance when you Parry</code> | 缺失或保留原文 |
| 23 | <code>fractured</code> | <code>fractured.stat_1516616862</code> | <code>Walking Calamity remains active in Werewolf and Wyvern Forms</code> | 缺失或保留原文 |
| 24 | <code>fractured</code> | <code>fractured.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 25 | <code>fractured</code> | <code>fractured.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 26 | <code>fractured</code> | <code>fractured.stat_4272554393</code> | <code>Inflicts Corrupted Blood equal to #% of Physical Hit Damage</code> | 缺失或保留原文 |
| 27 | <code>crafted</code> | <code>crafted.stat_1400313697</code> | <code>Increases and Reductions to  Cold and Lightning Damage in Radius are transformed to apply to Fire Damage</code> | 缺失或保留原文 |
| 28 | <code>crafted</code> | <code>crafted.stat_1687542781</code> | <code>Notable Passive Skills in Radius also grant #% to Lightning Resistance</code> | 缺失或保留原文 |
| 29 | <code>crafted</code> | <code>crafted.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 30 | <code>crafted</code> | <code>crafted.stat_2954116742&#124;55982</code> | <code>Allocates Necrosectomy</code> | 缺失或保留原文 |
| 31 | <code>crafted</code> | <code>crafted.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 32 | <code>crafted</code> | <code>crafted.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 33 | <code>crafted</code> | <code>crafted.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 34 | <code>crafted</code> | <code>crafted.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 35 | <code>crafted</code> | <code>crafted.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 36 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;55982</code> | <code>Allocates Necrosectomy</code> | 缺失或保留原文 |
| 37 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;6475</code> | <code>Allocates Vial of Blood</code> | 缺失或保留原文 |
| 38 | <code>enchant</code> | <code>enchant.stat_4029996157</code> | <code>When stealing #, instead become possessed by a random Azmerian Spirit for 20 seconds</code> | 缺失或保留原文 |
| 39 | <code>rune</code> | <code>rune.stat_1078570138</code> | <code># to Level of all Hazard Skill Gems</code> | 缺失或保留原文 |
| 40 | <code>rune</code> | <code>rune.stat_1914815166</code> | <code>Recover #% of maximum Life over 2 Seconds when you use a Command Skill</code> | 缺失或保留原文 |
| 41 | <code>rune</code> | <code>rune.stat_2621116283</code> | <code>Gain #% of damage as Fire damage per 2% Chance to Block</code> | 缺失或保留原文 |
| 42 | <code>rune</code> | <code>rune.stat_3257561708</code> | <code>When you generate an Endurance Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 43 | <code>rune</code> | <code>rune.stat_3353733343</code> | <code>When you generate a Frenzy Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 44 | <code>rune</code> | <code>rune.stat_4253454700</code> | <code>#% Chance to Block</code> | 缺失或保留原文 |
| 45 | <code>desecrated</code> | <code>desecrated.stat_3762412853</code> | <code>Attacks with this Weapon Penetrate #% Chaos Resistance</code> | 缺失或保留原文 |

---

## 🔄 本次版本实质变动明细 (Diff Changes)

### 📦 装备与暗金变动 (items.json)

> 🟢 无内容变动

### ⚡ 核心词缀变动 (stats.json)

**🟡 翻译与原文变更 (6 项)**

- <code>[enchant] Allocates Conjurer's Cocktail</code>：<code>（空）</code> ➜ **<code>配置法師雞尾酒</code>**
- <code>[explicit] Bloodmarked by Sevira (Jewellery)</code>：<code>（空）</code> ➜ **<code>瑟薇拉的鮮血標記 (飾品)</code>**
- <code>[explicit] #% increased Damage over Time per 100 maximum Life</code>：<code>（空）</code> ➜ **<code>每100最大生命，即增加#%持續傷害</code>**
- <code>[explicit] #% increased Decay inflicted per 100 maximum Life</code>：<code>（空）</code> ➜ **<code>每100最大生命，即增加#%施加的衰敗量</code>**
- <code>[fractured] Bloodmarked by Sevira (Jewellery)</code>：<code>（空）</code> ➜ **<code>瑟薇拉的鮮血標記 (飾品)</code>**
- <code>[rune] Bonded: #% increased effects of Rage</code>：<code>（空）</code> ➜ **<code>命定: 增加#%盛怒效果</code>**

**🟢 新增 (16 项)**

- <code>[crafted] Allocates Grandstanding</code> ➜ <code>配置譁眾取寵</code>
- <code>[crafted] Allocates Giants Bellow</code> ➜ <code>配置巨人咆哮</code>
- <code>[crafted] Allocates Vastiri Storm</code> ➜ <code>配置瓦斯提里風暴</code>
- <code>[crafted] Allocates Champion of Sarn</code> ➜ <code>配置薩恩冠軍</code>
- <code>[crafted] Allocates Blighted Blade</code> ➜ <code>配置凋落之刃</code>
- <code>[crafted] Allocates A Debt to Darkness</code> ➜ <code>配置黑暗之債</code>
- <code>[crafted] Allocates Necrosectomy</code>
- <code>[explicit] Allocates Grandstanding</code> ➜ <code>配置譁眾取寵</code>
- <code>[explicit] Allocates Giants Bellow</code> ➜ <code>配置巨人咆哮</code>
- <code>[explicit] Allocates Vastiri Storm</code> ➜ <code>配置瓦斯提里風暴</code>
- <code>[explicit] Allocates Champion of Sarn</code> ➜ <code>配置薩恩冠軍</code>
- <code>[explicit] Allocates A Debt to Darkness</code> ➜ <code>配置黑暗之債</code>
- <code>[explicit] Allocates Necrosectomy</code>
- <code>[fractured] Forgemark (Armour)</code> ➜ <code>熔爐標記 (護甲)</code>
- <code>[rune] Bonded: #% increased Critical Hit chance with Ambushing Skills</code> ➜ <code>伏擊技能增加#%暴擊率</code>
- <code>[rune] Hits Daze enemies that are on full life</code> ➜ <code>擊中會使滿血的敵人目眩</code>

### 🪙 通货材料变动 (static.json)

> 🟢 无内容变动

### 🔎 市集筛选变动 (filters.json)

> 🟢 无内容变动

[完整差异数据](CHANGELOG.diff.json)
