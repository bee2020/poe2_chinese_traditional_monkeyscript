# POE2 官方交易字典最新编译报告 (CHANGELOG)

> 🕒 报告时间（北京时间）：2026/12/23 13:18:22

---

## 📊 编译结果与覆盖率指标总览

| 业务模块 | 有效总条目 | 官方台服完整对齐 | ⚠️ 待补全/保留原文 | 🌐 其他来源补全（完整 / 部分） | 🎯 字段完整率 |
| :--- | ---: | ---: | ---: | :--- | ---: |
| **🪙 通货材料** (static.json) | **662** | 662 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **🔎 市集筛选** (filters.json) | **205** | 201 | 🟡 4 项 | 🟢 无需补全 | **98.05%** |
| **📦 装备与暗金** (items.json) | **4379** | 0 | 🟡 3 项 | 完整 4376 / 部分 1 | **99.93%** |
| **⚡ 核心词缀** (stats.json) | **9550** | 9468 | 🟡 24 项 | 完整 58 / 部分 0 | **99.75%** |

> 已排除占位项及无可见文本项；物品按名称和基底共同统计。完整率反映字段齐备程度，不代表全部译文已验证。

---

## 📁 产物输出与引用说明

- **基础字典输出路径**：`dict/tw/`
  - `dict/tw/static.json`（通货材料：100.00% 字段完整率）
  - `dict/tw/filters.json`（市集筛选：98.05% 字段完整率）
  - `dict/tw/items.json`（装备与暗金：99.93% 字段完整率）
  - `dict/tw/stats.json`（核心词缀：99.75% 字段完整率）

---

## 🔍 待补全的装备明细清单 (3 项)

| 序号 | 分类 | 英文物品 | 待补全字段 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>currency</code> | <code>Aldur's Legacy</code> | 基底 | 缺失或保留原文 |
| 2 | <code>gem</code> | <code>Cloak of Darkness</code> | 基底 | 缺失或保留原文 |
| 3 | <code>weapon</code> | <code>Guiding Palm Shrine Sceptre (Legacy)</code> | 名称 | 部分翻译 |

---

## 🔍 待核对的核心词缀明细清单 (24 条)

| 序号 | 词缀分类 | 机器 ID | 英文词缀原文 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>explicit</code> | <code>explicit.forgemarked&#124;19</code> | <code>Upgrading Forgemark (Jewellery)</code> | 缺失或保留原文 |
| 2 | <code>explicit</code> | <code>explicit.stat_1138742368</code> | <code>Increases and Reductions to Light Radius also apply to Area of Effect at #% of their value</code> | 缺失或保留原文 |
| 3 | <code>explicit</code> | <code>explicit.stat_2103621252</code> | <code>Eat a Soul when you Hit a Unique Enemy, no more than once every second</code> | 缺失或保留原文 |
| 4 | <code>explicit</code> | <code>explicit.stat_2262081212</code> | <code>Every 4 seconds, Recover 4 Life for every 0.5 Life Recovery per second from Regeneration</code> | 缺失或保留原文 |
| 5 | <code>explicit</code> | <code>explicit.stat_2540310085</code> | <code>Ambushing Hits inflict Poison</code> | 缺失或保留原文 |
| 6 | <code>explicit</code> | <code>explicit.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 7 | <code>explicit</code> | <code>explicit.stat_3509044263</code> | <code>Unaffected by Bleeding</code> | 缺失或保留原文 |
| 8 | <code>explicit</code> | <code>explicit.stat_3614871769</code> | <code>DNT-UNUSED Life Recovery from Flasks applies to Runic Ward instead during Effect</code> | 缺失或保留原文 |
| 9 | <code>explicit</code> | <code>explicit.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 10 | <code>explicit</code> | <code>explicit.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 11 | <code>explicit</code> | <code>explicit.stat_679019978</code> | <code>#% of Damage is taken from Mana before Life while not on Low Mana</code> | 缺失或保留原文 |
| 12 | <code>explicit</code> | <code>explicit.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 13 | <code>implicit</code> | <code>implicit.stat_3691641145</code> | <code>#% increased Damage taken</code> | 缺失或保留原文 |
| 14 | <code>implicit</code> | <code>implicit.stat_955611304</code> | <code>Maintain Ready Stance when you Parry</code> | 缺失或保留原文 |
| 15 | <code>crafted</code> | <code>crafted.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 16 | <code>crafted</code> | <code>crafted.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 17 | <code>crafted</code> | <code>crafted.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 18 | <code>crafted</code> | <code>crafted.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 19 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;6475</code> | <code>Allocates Vial of Blood</code> | 缺失或保留原文 |
| 20 | <code>rune</code> | <code>rune.stat_1914815166</code> | <code>Recover #% of maximum Life over 2 Seconds when you use a Command Skill</code> | 缺失或保留原文 |
| 21 | <code>rune</code> | <code>rune.stat_2621116283</code> | <code>Gain #% of damage as Fire damage per 2% Chance to Block</code> | 缺失或保留原文 |
| 22 | <code>rune</code> | <code>rune.stat_3257561708</code> | <code>When you generate an Endurance Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 23 | <code>rune</code> | <code>rune.stat_3353733343</code> | <code>When you generate a Frenzy Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 24 | <code>rune</code> | <code>rune.stat_4253454700</code> | <code>#% Chance to Block</code> | 缺失或保留原文 |

---

## 🔄 本次版本实质变动明细 (Diff Changes)

### 📦 装备与暗金变动 (items.json)

> 🟢 无内容变动

### ⚡ 核心词缀变动 (stats.json)

**🟡 翻译与原文变更 (8 项)**

- <code>[crafted] Notable Passive Skills in Radius also grant #% to Lightning Resistance</code>：<code>（空）</code> ➜ **<code>範圍內核心天賦也會賦予 #%閃電抗性</code>**
- <code>[crafted] Notable Passive Skills in Radius also grant #% to Cold Resistance</code>：<code>（空）</code> ➜ **<code>範圍內核心天賦也會賦予 #%冰冷抗性</code>**
- <code>[desecrated] Attacks with this Weapon Penetrate #% Chaos Resistance</code>：<code>（空）</code> ➜ **<code>此武器的攻擊穿透#%的混沌抗性</code>**
- <code>[explicit] Notable Passive Skills in Radius also grant #% to Lightning Resistance</code>：<code>（空）</code> ➜ **<code>範圍內核心天賦也會賦予 #%閃電抗性</code>**
- <code>[explicit] Attacks with this Weapon Penetrate #% Chaos Resistance</code>：<code>（空）</code> ➜ **<code>此武器的攻擊穿透#%的混沌抗性</code>**
- <code>[explicit] Notable Passive Skills in Radius also grant #% to Cold Resistance</code>：<code>（空）</code> ➜ **<code>範圍內核心天賦也會賦予 #%冰冷抗性</code>**
- <code>[fractured] Notable Passive Skills in Radius also grant #% to Cold Resistance</code>：<code>（空）</code> ➜ **<code>範圍內核心天賦也會賦予 #%冰冷抗性</code>**
- <code>[rune] Bonded: #% Surpassing chance for Slam Skills you use yourself to cause an Aftershock</code>：<code>由你自身使用的重擊技能有#%滿溢機率造成餘震</code> ➜ **<code>命定: 由你自身使用的重擊技能有#%滿溢機率造成餘震</code>**

**🟢 新增 (33 项)**

- <code>[crafted] Allocates Necrolyte</code> ➜ <code>配置瘟疫法師</code>
- <code>[crafted] Allocates For Justice</code> ➜ <code>配置為了正義</code>
- <code>[crafted] Allocates Sweeping Flame</code> ➜ <code>配置橫掃烈焰</code>
- <code>[crafted] Allocates Apostle of Decay</code> ➜ <code>配置衰敗使徒</code>
- <code>[crafted] Allocates Dekhara Swiftness</code> ➜ <code>配置部下迅捷</code>
- <code>[crafted] Allocates Weary Traveller</code> ➜ <code>配置疲憊旅者</code>
- <code>[crafted] Allocates Prospero's Pact</code> ➜ <code>配置普洛斯彼羅的協議</code>
- <code>[crafted] Allocates Battle Dance</code> ➜ <code>配置戰舞</code>
- <code>[crafted] Allocates Blade Transistor</code> ➜ <code>配置刀刃電晶體</code>
- <code>[crafted] Allocates Celestial Concoction</code> ➜ <code>配置天界調劑</code>
- <code>[crafted] Allocates Cataclysm</code> ➜ <code>配置浩劫</code>
- <code>[crafted] Allocates Stopping Power</code> ➜ <code>配置制止力</code>
- <code>[crafted] Allocates Kaom's Roar</code> ➜ <code>配置岡姆的咆哮</code>
- <code>[crafted] Allocates Stomped</code> ➜ <code>配置踐踏</code>
- <code>[crafted] Allocates Danger Close</code> ➜ <code>配置危險近距</code>
- <code>[crafted] Allocates Crypt Acolyte</code> ➜ <code>配置地穴侍僧</code>
- <code>[explicit] Allocates Necrolyte</code> ➜ <code>配置瘟疫法師</code>
- <code>[explicit] Allocates For Justice</code> ➜ <code>配置為了正義</code>
- <code>[explicit] Allocates Sweeping Flame</code> ➜ <code>配置橫掃烈焰</code>
- <code>[explicit] Allocates Apostle of Decay</code> ➜ <code>配置衰敗使徒</code>
- <code>[explicit] Allocates Dekhara Swiftness</code> ➜ <code>配置部下迅捷</code>
- <code>[explicit] Allocates Weary Traveller</code> ➜ <code>配置疲憊旅者</code>
- <code>[explicit] Allocates Battle Dance</code> ➜ <code>配置戰舞</code>
- <code>[explicit] Allocates Blade Transistor</code> ➜ <code>配置刀刃電晶體</code>
- <code>[explicit] Allocates Celestial Concoction</code> ➜ <code>配置天界調劑</code>
- <code>[explicit] Allocates Cataclysm</code> ➜ <code>配置浩劫</code>
- <code>[explicit] Allocates Stopping Power</code> ➜ <code>配置制止力</code>
- <code>[explicit] Allocates Kaom's Roar</code> ➜ <code>配置岡姆的咆哮</code>
- <code>[explicit] Allocates Stomped</code> ➜ <code>配置踐踏</code>
- <code>[explicit] Allocates Danger Close</code> ➜ <code>配置危險近距</code>
- <code>[explicit] Allocates Crypt Acolyte</code> ➜ <code>配置地穴侍僧</code>
- <code>[fractured] Allocates Rallying Icon</code> ➜ <code>配置激勵圖樣</code>
- <code>[rune] #% increased Damage while on Low Mana</code> ➜ <code>貧魔時增加#%傷害</code>

### 🪙 通货材料变动 (static.json)

> 🟢 无内容变动

### 🔎 市集筛选变动 (filters.json)

> 🟢 无内容变动

[完整差异数据](CHANGELOG.diff.json)
