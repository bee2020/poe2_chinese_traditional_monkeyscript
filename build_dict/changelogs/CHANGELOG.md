# POE2 官方交易字典最新编译报告 (CHANGELOG)

> 🕒 报告时间（北京时间）：2026/12/17 13:06:16

---

## 📊 编译结果与覆盖率指标总览

| 业务模块 | 有效总条目 | 官方台服完整对齐 | ⚠️ 待补全/保留原文 | 🌐 其他来源补全（完整 / 部分） | 🎯 字段完整率 |
| :--- | ---: | ---: | ---: | :--- | ---: |
| **🪙 通货材料** (static.json) | **662** | 662 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **🔎 市集筛选** (filters.json) | **205** | 201 | 🟡 4 项 | 🟢 无需补全 | **98.05%** |
| **📦 装备与暗金** (items.json) | **4378** | 0 | 🟡 10 项 | 完整 4368 / 部分 3 | **99.77%** |
| **⚡ 核心词缀** (stats.json) | **9447** | 9288 | 🟡 101 项 | 完整 58 / 部分 0 | **98.93%** |

> 已排除占位项及无可见文本项；物品按名称和基底共同统计。完整率反映字段齐备程度，不代表全部译文已验证。

---

## 📁 产物输出与引用说明

- **基础字典输出路径**：`dict/tw/`
  - `dict/tw/static.json`（通货材料：100.00% 字段完整率）
  - `dict/tw/filters.json`（市集筛选：98.05% 字段完整率）
  - `dict/tw/items.json`（装备与暗金：99.77% 字段完整率）
  - `dict/tw/stats.json`（核心词缀：98.93% 字段完整率）

---

## 🔍 待补全的装备明细清单 (10 项)

| 序号 | 分类 | 英文物品 | 待补全字段 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>armour</code> | <code>Forbidden Gaze Chain Tiara</code> | 名称 | 部分翻译 |
| 2 | <code>armour</code> | <code>Runeforged Aureate Targe</code> | 基底 | 缺失或保留原文 |
| 3 | <code>armour</code> | <code>Runemastered Studded Boots</code> | 基底 | 缺失或保留原文 |
| 4 | <code>armour</code> | <code>Thunderstep Runemastered Studded Boots</code> | 基底 | 部分翻译 |
| 5 | <code>currency</code> | <code>Aldur's Legacy</code> | 基底 | 缺失或保留原文 |
| 6 | <code>currency</code> | <code>Sanguar Oil</code> | 基底 | 缺失或保留原文 |
| 7 | <code>currency</code> | <code>Sanguar Resin</code> | 基底 | 缺失或保留原文 |
| 8 | <code>currency</code> | <code>Sanguar Thread</code> | 基底 | 缺失或保留原文 |
| 9 | <code>gem</code> | <code>Cloak of Darkness</code> | 基底 | 缺失或保留原文 |
| 10 | <code>weapon</code> | <code>Guiding Palm Shrine Sceptre (Legacy)</code> | 名称 | 部分翻译 |

---

## 🔍 待核对的核心词缀明细清单 (101 条)

| 序号 | 词缀分类 | 机器 ID | 英文词缀原文 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>explicit</code> | <code>explicit.forgemarked&#124;10</code> | <code>Forgemark (Jewel)</code> | 缺失或保留原文 |
| 2 | <code>explicit</code> | <code>explicit.forgemarked&#124;14</code> | <code>Bloodmarked by Sevira (Jewellery)</code> | 缺失或保留原文 |
| 3 | <code>explicit</code> | <code>explicit.forgemarked&#124;19</code> | <code>Upgrading Forgemark (Jewellery)</code> | 缺失或保留原文 |
| 4 | <code>explicit</code> | <code>explicit.forgemarked&#124;3</code> | <code>Perfect Forgemark (Weapons)</code> | 缺失或保留原文 |
| 5 | <code>explicit</code> | <code>explicit.stat_101185621</code> | <code>Trigger Accelerated Growth when you Drench an enemy</code> | 缺失或保留原文 |
| 6 | <code>explicit</code> | <code>explicit.stat_1138742368</code> | <code>Increases and Reductions to Light Radius also apply to Area of Effect at #% of their value</code> | 缺失或保留原文 |
| 7 | <code>explicit</code> | <code>explicit.stat_1400313697</code> | <code>Increases and Reductions to  Cold and Lightning Damage in Radius are transformed to apply to Fire Damage</code> | 缺失或保留原文 |
| 8 | <code>explicit</code> | <code>explicit.stat_1516616862</code> | <code>Walking Calamity remains active in Werewolf and Wyvern Forms</code> | 缺失或保留原文 |
| 9 | <code>explicit</code> | <code>explicit.stat_1687542781</code> | <code>Notable Passive Skills in Radius also grant #% to Lightning Resistance</code> | 缺失或保留原文 |
| 10 | <code>explicit</code> | <code>explicit.stat_1855381243</code> | <code>#% increased Damage over Time per 100 maximum Life</code> | 缺失或保留原文 |
| 11 | <code>explicit</code> | <code>explicit.stat_1969228249</code> | <code>#% increased Decay inflicted per 100 maximum Life</code> | 缺失或保留原文 |
| 12 | <code>explicit</code> | <code>explicit.stat_2083919829</code> | <code>Trigger Elemental Discharge when you Consume Ignite</code> | 缺失或保留原文 |
| 13 | <code>explicit</code> | <code>explicit.stat_2103621252</code> | <code>Eat a Soul when you Hit a Unique Enemy, no more than once every second</code> | 缺失或保留原文 |
| 14 | <code>explicit</code> | <code>explicit.stat_2262081212</code> | <code>Every 4 seconds, Recover 4 Life for every 0.5 Life Recovery per second from Regeneration</code> | 缺失或保留原文 |
| 15 | <code>explicit</code> | <code>explicit.stat_2540310085</code> | <code>Ambushing Hits inflict Poison</code> | 缺失或保留原文 |
| 16 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;15</code> | <code>Grants Greater Assault Affinity</code> | 缺失或保留原文 |
| 17 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;3</code> | <code>Grants Greater Fulmination Affinity</code> | 缺失或保留原文 |
| 18 | <code>explicit</code> | <code>explicit.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 19 | <code>explicit</code> | <code>explicit.stat_2954116742&#124;23557</code> | <code>Allocates Tawhoa's Overgrowth</code> | 缺失或保留原文 |
| 20 | <code>explicit</code> | <code>explicit.stat_2954116742&#124;24344</code> | <code>Allocates Viridi's Will</code> | 缺失或保留原文 |
| 21 | <code>explicit</code> | <code>explicit.stat_2954116742&#124;44322</code> | <code>Allocates Substitution</code> | 缺失或保留原文 |
| 22 | <code>explicit</code> | <code>explicit.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 23 | <code>explicit</code> | <code>explicit.stat_3614871769</code> | <code>DNT-UNUSED Life Recovery from Flasks applies to Runic Ward instead during Effect</code> | 缺失或保留原文 |
| 24 | <code>explicit</code> | <code>explicit.stat_3762412853</code> | <code>Attacks with this Weapon Penetrate #% Chaos Resistance</code> | 缺失或保留原文 |
| 25 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;35</code> | <code>Arcane Archery</code> | 缺失或保留原文 |
| 26 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;36</code> | <code>Embrace the Night</code> | 缺失或保留原文 |
| 27 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;37</code> | <code>Trarthan Rebellion Technique</code> | 缺失或保留原文 |
| 28 | <code>explicit</code> | <code>explicit.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 29 | <code>explicit</code> | <code>explicit.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 30 | <code>explicit</code> | <code>explicit.stat_4055634389</code> | <code>Minions deal #% increased Damage per 100 of your maximum Life</code> | 缺失或保留原文 |
| 31 | <code>explicit</code> | <code>explicit.stat_4239475342</code> | <code>Minions have #% increased Critical Hit Chance per 100 of your maximum Life</code> | 缺失或保留原文 |
| 32 | <code>explicit</code> | <code>explicit.stat_4272554393</code> | <code>Inflicts Corrupted Blood equal to #% of Physical Hit Damage</code> | 缺失或保留原文 |
| 33 | <code>explicit</code> | <code>explicit.stat_448592698&#124;248</code> | <code>+# to Level of all Blade Plunge Skills</code> | 缺失或保留原文 |
| 34 | <code>explicit</code> | <code>explicit.stat_448592698&#124;258</code> | <code>+# to Level of all Echoing Strikes Skills</code> | 缺失或保留原文 |
| 35 | <code>explicit</code> | <code>explicit.stat_448592698&#124;290</code> | <code>+# to Level of all Eclipse Skills</code> | 缺失或保留原文 |
| 36 | <code>explicit</code> | <code>explicit.stat_448592698&#124;291</code> | <code>+# to Level of all Jagged Edge Skills</code> | 缺失或保留原文 |
| 37 | <code>explicit</code> | <code>explicit.stat_448592698&#124;293</code> | <code>+# to Level of all Duplicity Skills</code> | 缺失或保留原文 |
| 38 | <code>explicit</code> | <code>explicit.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 39 | <code>explicit</code> | <code>explicit.stat_679019978</code> | <code>#% of Damage is taken from Mana before Life while not on Low Mana</code> | 缺失或保留原文 |
| 40 | <code>explicit</code> | <code>explicit.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 41 | <code>implicit</code> | <code>implicit.stat_2515915065</code> | <code>Fangs of Agnar inflicts Bleeding</code> | 缺失或保留原文 |
| 42 | <code>implicit</code> | <code>implicit.stat_3691641145</code> | <code>#% increased Damage taken</code> | 缺失或保留原文 |
| 43 | <code>implicit</code> | <code>implicit.stat_955611304</code> | <code>Maintain Ready Stance when you Parry</code> | 缺失或保留原文 |
| 44 | <code>fractured</code> | <code>fractured.forgemarked&#124;10</code> | <code>Forgemark (Jewel)</code> | 缺失或保留原文 |
| 45 | <code>fractured</code> | <code>fractured.forgemarked&#124;14</code> | <code>Bloodmarked by Sevira (Jewellery)</code> | 缺失或保留原文 |
| 46 | <code>fractured</code> | <code>fractured.forgemarked&#124;3</code> | <code>Perfect Forgemark (Weapons)</code> | 缺失或保留原文 |
| 47 | <code>fractured</code> | <code>fractured.stat_101185621</code> | <code>Trigger Accelerated Growth when you Drench an enemy</code> | 缺失或保留原文 |
| 48 | <code>fractured</code> | <code>fractured.stat_1516616862</code> | <code>Walking Calamity remains active in Werewolf and Wyvern Forms</code> | 缺失或保留原文 |
| 49 | <code>fractured</code> | <code>fractured.stat_2083919829</code> | <code>Trigger Elemental Discharge when you Consume Ignite</code> | 缺失或保留原文 |
| 50 | <code>fractured</code> | <code>fractured.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 51 | <code>fractured</code> | <code>fractured.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 52 | <code>fractured</code> | <code>fractured.stat_4272554393</code> | <code>Inflicts Corrupted Blood equal to #% of Physical Hit Damage</code> | 缺失或保留原文 |
| 53 | <code>crafted</code> | <code>crafted.stat_1400313697</code> | <code>Increases and Reductions to  Cold and Lightning Damage in Radius are transformed to apply to Fire Damage</code> | 缺失或保留原文 |
| 54 | <code>crafted</code> | <code>crafted.stat_1687542781</code> | <code>Notable Passive Skills in Radius also grant #% to Lightning Resistance</code> | 缺失或保留原文 |
| 55 | <code>crafted</code> | <code>crafted.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 56 | <code>crafted</code> | <code>crafted.stat_2954116742&#124;23557</code> | <code>Allocates Tawhoa's Overgrowth</code> | 缺失或保留原文 |
| 57 | <code>crafted</code> | <code>crafted.stat_2954116742&#124;24344</code> | <code>Allocates Viridi's Will</code> | 缺失或保留原文 |
| 58 | <code>crafted</code> | <code>crafted.stat_2954116742&#124;44322</code> | <code>Allocates Substitution</code> | 缺失或保留原文 |
| 59 | <code>crafted</code> | <code>crafted.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 60 | <code>crafted</code> | <code>crafted.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 61 | <code>crafted</code> | <code>crafted.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 62 | <code>crafted</code> | <code>crafted.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 63 | <code>crafted</code> | <code>crafted.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 64 | <code>enchant</code> | <code>enchant.stat_1030618737</code> | <code>When stealing #, instead gain a random Rare Monster Modifier for 20 seconds</code> | 缺失或保留原文 |
| 65 | <code>enchant</code> | <code>enchant.stat_1263439668</code> | <code>When stealing #, instead gain a random Shrine buff for 20 seconds</code> | 缺失或保留原文 |
| 66 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;14865</code> | <code>Allocates Grandstanding</code> | 缺失或保留原文 |
| 67 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;15740</code> | <code>Allocates Conjurer's Cocktail</code> | 缺失或保留原文 |
| 68 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;23557</code> | <code>Allocates Tawhoa's Overgrowth</code> | 缺失或保留原文 |
| 69 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;23935</code> | <code>Allocates Hinekora's Fury</code> | 缺失或保留原文 |
| 70 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;24344</code> | <code>Allocates Viridi's Will</code> | 缺失或保留原文 |
| 71 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;29530</code> | <code>Allocates Solaris' Wrath</code> | 缺失或保留原文 |
| 72 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;32094</code> | <code>Allocates Congelation</code> | 缺失或保留原文 |
| 73 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;32979</code> | <code>Allocates Blademaster</code> | 缺失或保留原文 |
| 74 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;33755</code> | <code>Allocates Instilled Venom</code> | 缺失或保留原文 |
| 75 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;40926</code> | <code>Allocates Despoliation</code> | 缺失或保留原文 |
| 76 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;44322</code> | <code>Allocates Substitution</code> | 缺失或保留原文 |
| 77 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;44914</code> | <code>Allocates Eye for Trouble</code> | 缺失或保留原文 |
| 78 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;47490</code> | <code>Allocates For Honour</code> | 缺失或保留原文 |
| 79 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;4914</code> | <code>Allocates Deep Chalice</code> | 缺失或保留原文 |
| 80 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;49770</code> | <code>Allocates Blade Transistor</code> | 缺失或保留原文 |
| 81 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;52880</code> | <code>Allocates Vampiric Transfusion</code> | 缺失或保留原文 |
| 82 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;53835</code> | <code>Allocates Lunaris' Despair</code> | 缺失或保留原文 |
| 83 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;55982</code> | <code>Allocates Necrosectomy</code> | 缺失或保留原文 |
| 84 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;56959</code> | <code>Allocates Groundbreaking</code> | 缺失或保留原文 |
| 85 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;6475</code> | <code>Allocates Vial of Blood</code> | 缺失或保留原文 |
| 86 | <code>enchant</code> | <code>enchant.stat_3139889462</code> | <code>When stealing #, instead gain a random Abyss Modifier for 20 seconds</code> | 缺失或保留原文 |
| 87 | <code>enchant</code> | <code>enchant.stat_4029996157</code> | <code>When stealing #, instead become possessed by a random Azmerian Spirit for 20 seconds</code> | 缺失或保留原文 |
| 88 | <code>enchant</code> | <code>enchant.stat_507999380</code> | <code>When stealing #, instead gain a random Runic Modifier for 20 seconds</code> | 缺失或保留原文 |
| 89 | <code>rune</code> | <code>rune.stat_1062190843</code> | <code># to Level of all Storm Skill Gems</code> | 缺失或保留原文 |
| 90 | <code>rune</code> | <code>rune.stat_1078570138</code> | <code># to Level of all Hazard Skill Gems</code> | 缺失或保留原文 |
| 91 | <code>rune</code> | <code>rune.stat_1914815166</code> | <code>Recover #% of maximum Life over 2 Seconds when you use a Command Skill</code> | 缺失或保留原文 |
| 92 | <code>rune</code> | <code>rune.stat_2621116283</code> | <code>Gain #% of damage as Fire damage per 2% Chance to Block</code> | 缺失或保留原文 |
| 93 | <code>rune</code> | <code>rune.stat_3257561708</code> | <code>When you generate an Endurance Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 94 | <code>rune</code> | <code>rune.stat_3353733343</code> | <code>When you generate a Frenzy Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 95 | <code>rune</code> | <code>rune.stat_4253454700</code> | <code>#% Chance to Block</code> | 缺失或保留原文 |
| 96 | <code>rune</code> | <code>rune.stat_4267287107</code> | <code>Bonded: #% increased effects of Rage</code> | 缺失或保留原文 |
| 97 | <code>desecrated</code> | <code>desecrated.stat_3762412853</code> | <code>Attacks with this Weapon Penetrate #% Chaos Resistance</code> | 缺失或保留原文 |
| 98 | <code>skill</code> | <code>skill.cloak_of_darkness</code> | <code>Grants Skill: Level # Cloak of Darkness</code> | 缺失或保留原文 |
| 99 | <code>skill</code> | <code>skill.spirits_of_solerai</code> | <code>Grants Skill: Level # Spirits of Solerai</code> | 缺失或保留原文 |
| 100 | <code>skill</code> | <code>skill.triggered_elemental_discharge_on_consume_ignite</code> | <code>Grants Skill: Level # Elemental Discharge</code> | 缺失或保留原文 |
| 101 | <code>skill</code> | <code>skill.triggered_explosive_growth_spell_on_drench</code> | <code>Grants Skill: Level # Accelerated Growth</code> | 缺失或保留原文 |

---

## 🔄 本次版本实质变动明细 (Diff Changes)

### 📦 装备与暗金变动 (items.json)

**🟢 新增 (6 项)**

- <code>[armour] Runeforged Aureate Targe</code>
- <code>[armour] Runemastered Studded Boots</code>
- <code>[armour] Thunderstep Runemastered Studded Boots</code> ➜ <code>雷霆步伐 Runemastered Studded Boots</code>
- <code>[currency] Sanguar Oil</code>
- <code>[currency] Sanguar Resin</code>
- <code>[currency] Sanguar Thread</code>

**🔴 删除： (3 项)**

- <code>[currency] Crimson Copper</code> ➜ <code>腥紅銅錠</code>
- <code>[currency] Crimson Leather</code> ➜ <code>腥紅皮革</code>
- <code>[currency] Crimson Silver</code> ➜ <code>腥紅銀錠</code>

### ⚡ 核心词缀变动 (stats.json)

**🟡 翻译与原文变更 (47 项)**

- <code>[crafted] Allocates Strike Fast</code>：<code>（空）</code> ➜ **<code>配置打的快</code>**
- <code>[enchant] Allocates Mechanical Genius</code>：<code>（空）</code> ➜ **<code>配置機械天才</code>**
- <code>[enchant] Allocates Clawed Hammer</code>：<code>（空）</code> ➜ **<code>配置羊角錘</code>**
- <code>[enchant] Allocates A Thirst for More</code>：<code>（空）</code> ➜ **<code>配置渴求更多</code>**
- <code>[enchant] Allocates Giants Bellow</code>：<code>（空）</code> ➜ **<code>配置巨人咆哮</code>**
- <code>[enchant] Allocates Potent Port</code>：<code>（空）</code> ➜ **<code>配置強勁烈酒</code>**
- <code>[enchant] Allocates Vivisection</code>：<code>（空）</code> ➜ **<code>配置活體解剖</code>**
- <code>[enchant] Allocates Battle Dance</code>：<code>（空）</code> ➜ **<code>配置戰舞</code>**
- <code>[enchant] Allocates Celestial Concoction</code>：<code>（空）</code> ➜ **<code>配置天界調劑</code>**
- <code>[enchant] Allocates Strike Fast</code>：<code>（空）</code> ➜ **<code>配置打的快</code>**
- <code>[explicit] Bloodmarked by Eldra</code>：<code>（空）</code> ➜ **<code>艾爾德拉的鮮血標記</code>**
- <code>[explicit] Perfect Forgemark (Armour)</code>：<code>（空）</code> ➜ **<code>完美熔爐標記 (護甲)</code>**
- <code>[explicit] Opening Blows Leech #% of Physical Attack Damage as Life</code>：<code>（空）</code> ➜ **<code>起手打擊會偷取等同於#%的物理攻擊傷害為生命</code>**
- <code>[explicit] Passives in Radius of Embrace the Night can be Allocated without being connected to your tree</code>：<code>（空）</code> ➜ **<code>範圍擁抱黑夜內的天賦可以在沒有連結你的天賦樹下被配置</code>**
- <code>[explicit] Grants Greater Elusion Affinity</code>：<code>（空）</code> ➜ **<code>賦予Greater Elusion Affinity</code>**
- <code>[explicit] Grants Greater Aegis Affinity</code>：<code>（空）</code> ➜ **<code>賦予Greater Aegis Affinity</code>**
- <code>[explicit] Grants Greater Agility Affinity</code>：<code>（空）</code> ➜ **<code>賦予Greater Agility Affinity</code>**
- <code>[explicit] Grants Greater Arcana Affinity</code>：<code>（空）</code> ➜ **<code>賦予Greater Arcana Affinity</code>**
- <code>[explicit] Grants Greater Bewitchment Affinity</code>：<code>（空）</code> ➜ **<code>賦予Greater Bewitchment Affinity</code>**
- <code>[explicit] Grants Greater Entropy Affinity</code>：<code>（空）</code> ➜ **<code>賦予Greater Entropy Affinity</code>**
- <code>[explicit] Grants Greater Vitae Affinity</code>：<code>（空）</code> ➜ **<code>賦予Greater Vitae Affinity</code>**
- <code>[explicit] Grants Greater Anima Affinity</code>：<code>（空）</code> ➜ **<code>賦予Greater Anima Affinity</code>**
- <code>[explicit] Shrine Buffs you gain become Vampiric Shrine Buffs</code>：<code>（空）</code> ➜ **<code>你所獲得的神殿增益會改為吸血神殿增益</code>**
- <code>[explicit] Allocates Strike Fast</code>：<code>（空）</code> ➜ **<code>配置打的快</code>**
- <code>[explicit] Lunar Blessing remains active in Bear and Wyvern Forms</code>：<code>（空）</code> ➜ **<code>月光賜福會於巨熊和飛龍型態期間保持啟用</code>**
- <code>[explicit] Skills which leap into the air Trigger Thunderous Impact when you land</code>：<code>（空）</code> ➜ **<code>會躍至空中的技能會於落地時觸發雷霆衝擊</code>**
- <code>[explicit] Emergency Aid</code>：<code>（空）</code> ➜ **<code>緊急援助</code>**
- <code>[explicit] Gain # Darkness on Hit with Chaos Skills</code>：<code>（空）</code> ➜ **<code>混沌技能擊中時獲得#黑暗</code>**
- <code>[explicit] Trigger Ice Fragments when you Hit a Frozen enemy</code>：<code>（空）</code> ➜ **<code>當你擊中一名冰凍敵人時，觸發寒冰碎片</code>**
- <code>[explicit] +# to Level of all Engage Skills</code>：<code>（空）</code> ➜ **<code>全部無畏突刺技能+#等級</code>**
- <code>[explicit] +# to Level of all Slicing Winds Skills</code>：<code>（空）</code> ➜ **<code>全部風切居合技能+#等級</code>**
- <code>[explicit] +# to Level of all Intimidate Skills</code>：<code>（空）</code> ➜ **<code>全部威嚇技能+#等級</code>**
- <code>[explicit] +# to Level of all Whispers of the Damned Skills</code>：<code>（空）</code> ➜ **<code>全部詛亡低語技能+#等級</code>**
- <code>[explicit] +# to Level of all Molten Forge Skills</code>：<code>（空）</code> ➜ **<code>全部炎火熔爐技能+#等級</code>**
- <code>[explicit] +# to Level of all Weaver's Trap Skills</code>：<code>（空）</code> ➜ **<code>全部編織者陷阱技能+#等級</code>**
- <code>[explicit] Skills can build and retain Combo regardless of Weapon Set</code>：<code>（空）</code> ➜ **<code>技能可以無視武器組合累積並維持連擊數</code>**
- <code>[fractured] Bloodmarked by Eldra</code>：<code>（空）</code> ➜ **<code>艾爾德拉的鮮血標記</code>**
- <code>[fractured] Perfect Forgemark (Armour)</code>：<code>（空）</code> ➜ **<code>完美熔爐標記 (護甲)</code>**
- <code>[fractured] Opening Blows Leech #% of Physical Attack Damage as Life</code>：<code>（空）</code> ➜ **<code>起手打擊會偷取等同於#%的物理攻擊傷害為生命</code>**
- <code>[fractured] Shrine Buffs you gain become Vampiric Shrine Buffs</code>：<code>（空）</code> ➜ **<code>你所獲得的神殿增益會改為吸血神殿增益</code>**
- <code>[fractured] Lunar Blessing remains active in Bear and Wyvern Forms</code>：<code>（空）</code> ➜ **<code>月光賜福會於巨熊和飛龍型態期間保持啟用</code>**
- <code>[fractured] Gain # Darkness on Hit with Chaos Skills</code>：<code>（空）</code> ➜ **<code>混沌技能擊中時獲得#黑暗</code>**
- <code>[fractured] Trigger Ice Fragments when you Hit a Frozen enemy</code>：<code>（空）</code> ➜ **<code>當你擊中一名冰凍敵人時，觸發寒冰碎片</code>**
- <code>[rune] # to Level of all Slam Skill Gems</code>：<code>（空）</code> ➜ **<code>#全部重擊技能寶石等級</code>**
- <code>[skill] Grants Skill: Level # Grim Bargain</code>：<code>（空）</code> ➜ **<code>賦予技能: 等級 # 幽冥血契</code>**
- <code>[skill] Grants Skill: Level # Ice Fragments</code>：<code>（空）</code> ➜ **<code>賦予技能: 等級 # 寒冰碎片</code>**
- <code>[skill] Grants Skill: Level # Thunderous Impact</code>：<code>（空）</code> ➜ **<code>賦予技能: 等級 # 雷霆衝擊</code>**

**🟢 新增 (23 项)**

- <code>[crafted] Allocates Heavy Blade</code> ➜ <code>配置沉重之刃</code>
- <code>[crafted] Allocates Autumn Forest</code> ➜ <code>配置深秋密林</code>
- <code>[crafted] Allocates Spring Well</code> ➜ <code>配置春之井</code>
- <code>[crafted] Allocates Engineering Enigma</code> ➜ <code>配置工程謎團</code>
- <code>[crafted] Allocates Throne of Blades</code> ➜ <code>配置刀刃王座</code>
- <code>[crafted] Allocates Blighted Barbs</code> ➜ <code>配置凋落尖刺</code>
- <code>[explicit] Enemy Critical Hit Chance against you is Unlucky</code> ➜ <code>敵人對你的暴擊率不幸</code>
- <code>[explicit] Every 4 seconds, Recover 4 Life for every 0.5 Life Recovery per second from Regeneration</code> ➜ <code>Every 4 seconds, Recover 4 Life for every 0.5 Life Recovery per second from Regeneration</code>
- <code>[explicit] Ambushing Hits inflict Poison</code> ➜ <code>Ambushing Hits inflict Poison</code>
- <code>[explicit] #% of Elemental Damage is taken from Mana before Life</code> ➜ <code>承受的#%元素傷害在減少生命之前會先減少魔力</code>
- <code>[explicit] Allocates Autumn Forest</code> ➜ <code>配置深秋密林</code>
- <code>[explicit] Allocates Spring Well</code> ➜ <code>配置春之井</code>
- <code>[explicit] Allocates Engineering Enigma</code> ➜ <code>配置工程謎團</code>
- <code>[explicit] Allocates Throne of Blades</code> ➜ <code>配置刀刃王座</code>
- <code>[explicit] Allocates Blighted Barbs</code> ➜ <code>配置凋落尖刺</code>
- <code>[explicit] #% increased Effect of Arcane Surge on you per ten percent missing Mana</code> ➜ <code>每損失10%魔力，增加#%你身上的秘能波動效果</code>
- <code>[explicit] Spells which do not already consume Power Charges consume a Power Charge if able to deal #% more Damage</code> ➜ <code>原先不會消耗暴擊球的法術若允許，則會消耗一顆暴擊球並造成#%更多傷害</code>
- <code>[fractured] #% chance for Flasks you use to not consume Charges</code> ➜ <code>當你使用藥劑時，有#%機率不消耗充能</code>
- <code>[rune] #% increased Damage while on Low Life</code> ➜ <code>貧血狀態時增加#%傷害</code>
- <code>[rune] Bonded: #% increased Energy Shield Recharge Rate</code> ➜ <code>增加#%能量護盾充能率</code>
- <code>[rune] Physical Damage from Hits also Contributes to Shock Chance</code> ➜ <code>擊中的物理傷害也會貢獻至感電機率</code>
- <code>[rune] #% Chance to Block</code>
- <code>[rune] Bonded: Loads an additional bolt</code> ➜ <code>裝填額外1發弩箭</code>

**🔴 删除： (1 项)**

- <code>[explicit] Every 4 seconds, Recover 4 Life for every # Life Recovery per second from Regeneration</code> ➜ <code>每4秒，根據每#每秒回復的生命恢復4生命</code>

### 🪙 通货材料变动 (static.json)

**🟡 翻译与原文变更 (3 项)**

- <code>[Forgemarks] Sanguar Resin</code> · 英文原文：<code>Crimson Copper</code> ➜ **<code>Sanguar Resin</code>**
- <code>[Forgemarks] Sanguar Thread</code> · 英文原文：<code>Crimson Leather</code> ➜ **<code>Sanguar Thread</code>**
- <code>[Forgemarks] Sanguar Oil</code> · 英文原文：<code>Crimson Silver</code> ➜ **<code>Sanguar Oil</code>**

### 🔎 市集筛选变动 (filters.json)

> 🟢 无内容变动

[完整差异数据](CHANGELOG.diff.json)
