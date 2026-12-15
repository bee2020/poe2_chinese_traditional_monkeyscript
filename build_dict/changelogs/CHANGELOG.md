# POE2 官方交易字典最新编译报告 (CHANGELOG)

> 🕒 报告时间（北京时间）：2026/12/16 02:55:59

---

## 📊 编译结果与覆盖率指标总览

| 业务模块 | 有效总条目 | 官方台服完整对齐 | ⚠️ 待补全/保留原文 | 🌐 其他来源补全（完整 / 部分） | 🎯 字段完整率 |
| :--- | ---: | ---: | ---: | :--- | ---: |
| **🪙 通货材料** (static.json) | **662** | 662 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **🔎 市集筛选** (filters.json) | **202** | 202 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **📦 装备与暗金** (items.json) | **4375** | 0 | 🟡 4 项 | 完整 4371 / 部分 2 | **99.91%** |
| **⚡ 核心词缀** (stats.json) | **9362** | 9145 | 🟡 161 项 | 完整 56 / 部分 0 | **98.28%** |

> 已排除占位项及无可见文本项；物品按名称和基底共同统计。完整率反映字段齐备程度，不代表全部译文已验证。

---

## 📁 产物输出与引用说明

- **基础字典输出路径**：`dict/tw/`
  - `dict/tw/static.json`（通货材料：100.00% 字段完整率）
  - `dict/tw/filters.json`（市集筛选：100.00% 字段完整率）
  - `dict/tw/items.json`（装备与暗金：99.91% 字段完整率）
  - `dict/tw/stats.json`（核心词缀：98.28% 字段完整率）

---

## 🔍 待补全的装备明细清单 (4 项)

| 序号 | 分类 | 英文物品 | 待补全字段 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>armour</code> | <code>Forbidden Gaze Chain Tiara</code> | 名称 | 部分翻译 |
| 2 | <code>currency</code> | <code>Aldur's Legacy</code> | 基底 | 缺失或保留原文 |
| 3 | <code>gem</code> | <code>Cloak of Darkness</code> | 基底 | 缺失或保留原文 |
| 4 | <code>weapon</code> | <code>Guiding Palm Shrine Sceptre (Legacy)</code> | 名称 | 部分翻译 |

---

## 🔍 待核对的核心词缀明细清单 (161 条)

| 序号 | 词缀分类 | 机器 ID | 英文词缀原文 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>explicit</code> | <code>explicit.forgemarked&#124;10</code> | <code>Forgemark (Jewel)</code> | 缺失或保留原文 |
| 2 | <code>explicit</code> | <code>explicit.forgemarked&#124;12</code> | <code>Bloodmarked by Eldra</code> | 缺失或保留原文 |
| 3 | <code>explicit</code> | <code>explicit.forgemarked&#124;13</code> | <code>Bloodmarked by Rithva</code> | 缺失或保留原文 |
| 4 | <code>explicit</code> | <code>explicit.forgemarked&#124;14</code> | <code>Bloodmarked by Sevira (Jewellery)</code> | 缺失或保留原文 |
| 5 | <code>explicit</code> | <code>explicit.forgemarked&#124;19</code> | <code>Upgrading Forgemark (Jewellery)</code> | 缺失或保留原文 |
| 6 | <code>explicit</code> | <code>explicit.forgemarked&#124;3</code> | <code>Perfect Forgemark (Weapons)</code> | 缺失或保留原文 |
| 7 | <code>explicit</code> | <code>explicit.forgemarked&#124;6</code> | <code>Perfect Forgemark (Armour)</code> | 缺失或保留原文 |
| 8 | <code>explicit</code> | <code>explicit.stat_101185621</code> | <code>Trigger Accelerated Growth when you Drench an enemy</code> | 缺失或保留原文 |
| 9 | <code>explicit</code> | <code>explicit.stat_1138742368</code> | <code>Increases and Reductions to Light Radius also apply to Area of Effect at #% of their value</code> | 缺失或保留原文 |
| 10 | <code>explicit</code> | <code>explicit.stat_1292410993</code> | <code>#% increased effect of Small Passive Skills</code> | 缺失或保留原文 |
| 11 | <code>explicit</code> | <code>explicit.stat_1400313697</code> | <code>Increases and Reductions to  Cold and Lightning Damage in Radius are transformed to apply to Fire Damage</code> | 缺失或保留原文 |
| 12 | <code>explicit</code> | <code>explicit.stat_1471804875</code> | <code>#% more Spell Damage while wielding a Melee Weapon</code> | 缺失或保留原文 |
| 13 | <code>explicit</code> | <code>explicit.stat_1516616862</code> | <code>Walking Calamity remains active in Werewolf and Wyvern Forms</code> | 缺失或保留原文 |
| 14 | <code>explicit</code> | <code>explicit.stat_1687542781</code> | <code>Notable Passive Skills in Radius also grant #% to Lightning Resistance</code> | 缺失或保留原文 |
| 15 | <code>explicit</code> | <code>explicit.stat_1855381243</code> | <code>#% increased Damage over Time per 100 maximum Life</code> | 缺失或保留原文 |
| 16 | <code>explicit</code> | <code>explicit.stat_1969228249</code> | <code>#% increased Decay inflicted per 100 maximum Life</code> | 缺失或保留原文 |
| 17 | <code>explicit</code> | <code>explicit.stat_2083919829</code> | <code>Trigger Elemental Discharge when you Consume Ignite</code> | 缺失或保留原文 |
| 18 | <code>explicit</code> | <code>explicit.stat_2103621252</code> | <code>Eat a Soul when you Hit a Unique Enemy, no more than once every second</code> | 缺失或保留原文 |
| 19 | <code>explicit</code> | <code>explicit.stat_2274473678</code> | <code>Gain Combo from all Attack Hits</code> | 缺失或保留原文 |
| 20 | <code>explicit</code> | <code>explicit.stat_2352969338</code> | <code>Opening Blows Leech #% of Physical Attack Damage as Life</code> | 缺失或保留原文 |
| 21 | <code>explicit</code> | <code>explicit.stat_2422708892&#124;14793</code> | <code>Passives in Radius of Embrace the Night can be Allocated without being connected to your tree</code> | 缺失或保留原文 |
| 22 | <code>explicit</code> | <code>explicit.stat_2422708892&#124;33420</code> | <code>Passives in Radius of Trarthan Ingenuity can be Allocated without being connected to your tree</code> | 缺失或保留原文 |
| 23 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;10</code> | <code>Grants Greater Elusion Affinity</code> | 缺失或保留原文 |
| 24 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;11</code> | <code>Grants Greater Aegis Affinity</code> | 缺失或保留原文 |
| 25 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;12</code> | <code>Grants Greater Menace Affinity</code> | 缺失或保留原文 |
| 26 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;13</code> | <code>Grants Greater Agility Affinity</code> | 缺失或保留原文 |
| 27 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;15</code> | <code>Grants Greater Assault Affinity</code> | 缺失或保留原文 |
| 28 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;16</code> | <code>Grants Greater Arcana Affinity</code> | 缺失或保留原文 |
| 29 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;19</code> | <code>Grants Greater Bewitchment Affinity</code> | 缺失或保留原文 |
| 30 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;3</code> | <code>Grants Greater Fulmination Affinity</code> | 缺失或保留原文 |
| 31 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;4</code> | <code>Grants Greater Entropy Affinity</code> | 缺失或保留原文 |
| 32 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;7</code> | <code>Grants Greater Vitae Affinity</code> | 缺失或保留原文 |
| 33 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;8</code> | <code>Grants Greater Anima Affinity</code> | 缺失或保留原文 |
| 34 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;9</code> | <code>Grants Greater Resilience Affinity</code> | 缺失或保留原文 |
| 35 | <code>explicit</code> | <code>explicit.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 36 | <code>explicit</code> | <code>explicit.stat_2951841104</code> | <code>Shrine Buffs you gain become Vampiric Shrine Buffs</code> | 缺失或保留原文 |
| 37 | <code>explicit</code> | <code>explicit.stat_2954116742&#124;23557</code> | <code>Allocates Tawhoa's Overgrowth</code> | 缺失或保留原文 |
| 38 | <code>explicit</code> | <code>explicit.stat_2954116742&#124;24344</code> | <code>Allocates Viridi's Will</code> | 缺失或保留原文 |
| 39 | <code>explicit</code> | <code>explicit.stat_2954116742&#124;44322</code> | <code>Allocates Substitution</code> | 缺失或保留原文 |
| 40 | <code>explicit</code> | <code>explicit.stat_2954116742&#124;63086</code> | <code>Allocates Strike Fast</code> | 缺失或保留原文 |
| 41 | <code>explicit</code> | <code>explicit.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 42 | <code>explicit</code> | <code>explicit.stat_3471964705</code> | <code>Lunar Blessing remains active in Bear and Wyvern Forms</code> | 缺失或保留原文 |
| 43 | <code>explicit</code> | <code>explicit.stat_3614871769</code> | <code>DNT-UNUSED Life Recovery from Flasks applies to Runic Ward instead during Effect</code> | 缺失或保留原文 |
| 44 | <code>explicit</code> | <code>explicit.stat_3762412853</code> | <code>Attacks with this Weapon Penetrate #% Chaos Resistance</code> | 缺失或保留原文 |
| 45 | <code>explicit</code> | <code>explicit.stat_3799657280</code> | <code>Skills which leap into the air Trigger Thunderous Impact when you land</code> | 缺失或保留原文 |
| 46 | <code>explicit</code> | <code>explicit.stat_3810671395</code> | <code>+1% to Maximum Fire Resistance per Red Support Gem Socketed</code> | 缺失或保留原文 |
| 47 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;35</code> | <code>Arcane Archery</code> | 缺失或保留原文 |
| 48 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;36</code> | <code>Embrace the Night</code> | 缺失或保留原文 |
| 49 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;37</code> | <code>Trarthan Rebellion Technique</code> | 缺失或保留原文 |
| 50 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;38</code> | <code>Emergency Aid</code> | 缺失或保留原文 |
| 51 | <code>explicit</code> | <code>explicit.stat_3834562438</code> | <code>Gain # Darkness on Hit with Chaos Skills</code> | 缺失或保留原文 |
| 52 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;2</code> | <code>Grants Moderate Scorching Affinity</code> | 缺失或保留原文 |
| 53 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;21</code> | <code>Grants Moderate Vitae Affinity</code> | 缺失或保留原文 |
| 54 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;3</code> | <code>Grants Moderate Infernal Affinity</code> | 缺失或保留原文 |
| 55 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;30</code> | <code>Grants Moderate Aegis Affinity</code> | 缺失或保留原文 |
| 56 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;52</code> | <code>Grants Moderate Insulation Affinity</code> | 缺失或保留原文 |
| 57 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;54</code> | <code>Grants Moderate Order Affinity</code> | 缺失或保留原文 |
| 58 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;56</code> | <code>Grants Moderate Anemia Affinity</code> | 缺失或保留原文 |
| 59 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;9</code> | <code>Grants Moderate Charged Affinity</code> | 缺失或保留原文 |
| 60 | <code>explicit</code> | <code>explicit.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 61 | <code>explicit</code> | <code>explicit.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 62 | <code>explicit</code> | <code>explicit.stat_4055634389</code> | <code>Minions deal #% increased Damage per 100 of your maximum Life</code> | 缺失或保留原文 |
| 63 | <code>explicit</code> | <code>explicit.stat_4172329735</code> | <code>Trigger Ice Fragments when you Hit a Frozen enemy</code> | 缺失或保留原文 |
| 64 | <code>explicit</code> | <code>explicit.stat_4239475342</code> | <code>Minions have #% increased Critical Hit Chance per 100 of your maximum Life</code> | 缺失或保留原文 |
| 65 | <code>explicit</code> | <code>explicit.stat_4272554393</code> | <code>Inflicts Corrupted Blood equal to #% of Physical Hit Damage</code> | 缺失或保留原文 |
| 66 | <code>explicit</code> | <code>explicit.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 67 | <code>explicit</code> | <code>explicit.stat_650991853</code> | <code>Skills can build and retain Combo regardless of Weapon Set</code> | 缺失或保留原文 |
| 68 | <code>explicit</code> | <code>explicit.stat_679019978</code> | <code>#% of Damage is taken from Mana before Life while not on Low Mana</code> | 缺失或保留原文 |
| 69 | <code>explicit</code> | <code>explicit.stat_860496443</code> | <code>Physical Spell Hits inflict Bleeding</code> | 缺失或保留原文 |
| 70 | <code>explicit</code> | <code>explicit.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 71 | <code>implicit</code> | <code>implicit.stat_2515915065</code> | <code>Fangs of Agnar inflicts Bleeding</code> | 缺失或保留原文 |
| 72 | <code>implicit</code> | <code>implicit.stat_3691641145</code> | <code>#% increased Damage taken</code> | 缺失或保留原文 |
| 73 | <code>implicit</code> | <code>implicit.stat_955611304</code> | <code>Maintain Ready Stance when you Parry</code> | 缺失或保留原文 |
| 74 | <code>fractured</code> | <code>fractured.forgemarked&#124;10</code> | <code>Forgemark (Jewel)</code> | 缺失或保留原文 |
| 75 | <code>fractured</code> | <code>fractured.forgemarked&#124;12</code> | <code>Bloodmarked by Eldra</code> | 缺失或保留原文 |
| 76 | <code>fractured</code> | <code>fractured.forgemarked&#124;13</code> | <code>Bloodmarked by Rithva</code> | 缺失或保留原文 |
| 77 | <code>fractured</code> | <code>fractured.forgemarked&#124;14</code> | <code>Bloodmarked by Sevira (Jewellery)</code> | 缺失或保留原文 |
| 78 | <code>fractured</code> | <code>fractured.forgemarked&#124;3</code> | <code>Perfect Forgemark (Weapons)</code> | 缺失或保留原文 |
| 79 | <code>fractured</code> | <code>fractured.forgemarked&#124;6</code> | <code>Perfect Forgemark (Armour)</code> | 缺失或保留原文 |
| 80 | <code>fractured</code> | <code>fractured.stat_101185621</code> | <code>Trigger Accelerated Growth when you Drench an enemy</code> | 缺失或保留原文 |
| 81 | <code>fractured</code> | <code>fractured.stat_1516616862</code> | <code>Walking Calamity remains active in Werewolf and Wyvern Forms</code> | 缺失或保留原文 |
| 82 | <code>fractured</code> | <code>fractured.stat_2083919829</code> | <code>Trigger Elemental Discharge when you Consume Ignite</code> | 缺失或保留原文 |
| 83 | <code>fractured</code> | <code>fractured.stat_2352969338</code> | <code>Opening Blows Leech #% of Physical Attack Damage as Life</code> | 缺失或保留原文 |
| 84 | <code>fractured</code> | <code>fractured.stat_2951841104</code> | <code>Shrine Buffs you gain become Vampiric Shrine Buffs</code> | 缺失或保留原文 |
| 85 | <code>fractured</code> | <code>fractured.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 86 | <code>fractured</code> | <code>fractured.stat_3471964705</code> | <code>Lunar Blessing remains active in Bear and Wyvern Forms</code> | 缺失或保留原文 |
| 87 | <code>fractured</code> | <code>fractured.stat_3834562438</code> | <code>Gain # Darkness on Hit with Chaos Skills</code> | 缺失或保留原文 |
| 88 | <code>fractured</code> | <code>fractured.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 89 | <code>fractured</code> | <code>fractured.stat_4172329735</code> | <code>Trigger Ice Fragments when you Hit a Frozen enemy</code> | 缺失或保留原文 |
| 90 | <code>fractured</code> | <code>fractured.stat_4272554393</code> | <code>Inflicts Corrupted Blood equal to #% of Physical Hit Damage</code> | 缺失或保留原文 |
| 91 | <code>fractured</code> | <code>fractured.stat_860496443</code> | <code>Physical Spell Hits inflict Bleeding</code> | 缺失或保留原文 |
| 92 | <code>crafted</code> | <code>crafted.stat_1400313697</code> | <code>Increases and Reductions to  Cold and Lightning Damage in Radius are transformed to apply to Fire Damage</code> | 缺失或保留原文 |
| 93 | <code>crafted</code> | <code>crafted.stat_1687542781</code> | <code>Notable Passive Skills in Radius also grant #% to Lightning Resistance</code> | 缺失或保留原文 |
| 94 | <code>crafted</code> | <code>crafted.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 95 | <code>crafted</code> | <code>crafted.stat_2954116742&#124;23557</code> | <code>Allocates Tawhoa's Overgrowth</code> | 缺失或保留原文 |
| 96 | <code>crafted</code> | <code>crafted.stat_2954116742&#124;24344</code> | <code>Allocates Viridi's Will</code> | 缺失或保留原文 |
| 97 | <code>crafted</code> | <code>crafted.stat_2954116742&#124;44322</code> | <code>Allocates Substitution</code> | 缺失或保留原文 |
| 98 | <code>crafted</code> | <code>crafted.stat_2954116742&#124;63086</code> | <code>Allocates Strike Fast</code> | 缺失或保留原文 |
| 99 | <code>crafted</code> | <code>crafted.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 100 | <code>crafted</code> | <code>crafted.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 101 | <code>crafted</code> | <code>crafted.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 102 | <code>crafted</code> | <code>crafted.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 103 | <code>crafted</code> | <code>crafted.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 104 | <code>enchant</code> | <code>enchant.stat_1030618737</code> | <code>When stealing #, instead gain a random Rare Monster Modifier for 20 seconds</code> | 缺失或保留原文 |
| 105 | <code>enchant</code> | <code>enchant.stat_1263439668</code> | <code>When stealing #, instead gain a random Shrine buff for 20 seconds</code> | 缺失或保留原文 |
| 106 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;10048</code> | <code>Allocates Greatsword</code> | 缺失或保留原文 |
| 107 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;1403</code> | <code>Allocates Mechanical Genius</code> | 缺失或保留原文 |
| 108 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;1466</code> | <code>Allocates Clawed Hammer</code> | 缺失或保留原文 |
| 109 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;14865</code> | <code>Allocates Grandstanding</code> | 缺失或保留原文 |
| 110 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;15740</code> | <code>Allocates Conjurer's Cocktail</code> | 缺失或保留原文 |
| 111 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;16330</code> | <code>Allocates A Thirst for More</code> | 缺失或保留原文 |
| 112 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;23557</code> | <code>Allocates Tawhoa's Overgrowth</code> | 缺失或保留原文 |
| 113 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;23935</code> | <code>Allocates Hinekora's Fury</code> | 缺失或保留原文 |
| 114 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;24344</code> | <code>Allocates Viridi's Will</code> | 缺失或保留原文 |
| 115 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;26278</code> | <code>Allocates Giants Bellow</code> | 缺失或保留原文 |
| 116 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;28195</code> | <code>Allocates Potent Port</code> | 缺失或保留原文 |
| 117 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;29530</code> | <code>Allocates Solaris' Wrath</code> | 缺失或保留原文 |
| 118 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;29726</code> | <code>Allocates Catalytic Trigger</code> | 缺失或保留原文 |
| 119 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;31755</code> | <code>Allocates Vivisection</code> | 缺失或保留原文 |
| 120 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;32094</code> | <code>Allocates Congelation</code> | 缺失或保留原文 |
| 121 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;32979</code> | <code>Allocates Blademaster</code> | 缺失或保留原文 |
| 122 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;33755</code> | <code>Allocates Instilled Venom</code> | 缺失或保留原文 |
| 123 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;3608</code> | <code>Allocates Battle Dance</code> | 缺失或保留原文 |
| 124 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;40904</code> | <code>Allocates Vastiri Storm</code> | 缺失或保留原文 |
| 125 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;40926</code> | <code>Allocates Despoliation</code> | 缺失或保留原文 |
| 126 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;44322</code> | <code>Allocates Substitution</code> | 缺失或保留原文 |
| 127 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;44914</code> | <code>Allocates Eye for Trouble</code> | 缺失或保留原文 |
| 128 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;47490</code> | <code>Allocates For Honour</code> | 缺失或保留原文 |
| 129 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;47994</code> | <code>Allocates Careful Planning</code> | 缺失或保留原文 |
| 130 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;4914</code> | <code>Allocates Deep Chalice</code> | 缺失或保留原文 |
| 131 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;49467</code> | <code>Allocates Vampiric Embrace</code> | 缺失或保留原文 |
| 132 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;49770</code> | <code>Allocates Blade Transistor</code> | 缺失或保留原文 |
| 133 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;52880</code> | <code>Allocates Vampiric Transfusion</code> | 缺失或保留原文 |
| 134 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;53835</code> | <code>Allocates Lunaris' Despair</code> | 缺失或保留原文 |
| 135 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;54425</code> | <code>Allocates Celestial Concoction</code> | 缺失或保留原文 |
| 136 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;54603</code> | <code>Allocates Cataclysm</code> | 缺失或保留原文 |
| 137 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;55449</code> | <code>Allocates Stopping Power</code> | 缺失或保留原文 |
| 138 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;55982</code> | <code>Allocates Necrosectomy</code> | 缺失或保留原文 |
| 139 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;56959</code> | <code>Allocates Groundbreaking</code> | 缺失或保留原文 |
| 140 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;63086</code> | <code>Allocates Strike Fast</code> | 缺失或保留原文 |
| 141 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;6475</code> | <code>Allocates Vial of Blood</code> | 缺失或保留原文 |
| 142 | <code>enchant</code> | <code>enchant.stat_3139889462</code> | <code>When stealing #, instead gain a random Abyss Modifier for 20 seconds</code> | 缺失或保留原文 |
| 143 | <code>enchant</code> | <code>enchant.stat_4029996157</code> | <code>When stealing #, instead become possessed by a random Azmerian Spirit for 20 seconds</code> | 缺失或保留原文 |
| 144 | <code>enchant</code> | <code>enchant.stat_507999380</code> | <code>When stealing #, instead gain a random Runic Modifier for 20 seconds</code> | 缺失或保留原文 |
| 145 | <code>rune</code> | <code>rune.stat_1062190843</code> | <code># to Level of all Storm Skill Gems</code> | 缺失或保留原文 |
| 146 | <code>rune</code> | <code>rune.stat_1078570138</code> | <code># to Level of all Hazard Skill Gems</code> | 缺失或保留原文 |
| 147 | <code>rune</code> | <code>rune.stat_1839315243</code> | <code># to Level of all Slam Skill Gems</code> | 缺失或保留原文 |
| 148 | <code>rune</code> | <code>rune.stat_1914815166</code> | <code>Recover #% of maximum Life over 2 Seconds when you use a Command Skill</code> | 缺失或保留原文 |
| 149 | <code>rune</code> | <code>rune.stat_2621116283</code> | <code>Gain #% of damage as Fire damage per 2% Chance to Block</code> | 缺失或保留原文 |
| 150 | <code>rune</code> | <code>rune.stat_3257561708</code> | <code>When you generate an Endurance Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 151 | <code>rune</code> | <code>rune.stat_3353733343</code> | <code>When you generate a Frenzy Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 152 | <code>rune</code> | <code>rune.stat_4267287107</code> | <code>Bonded: #% increased effects of Rage</code> | 缺失或保留原文 |
| 153 | <code>desecrated</code> | <code>desecrated.stat_1471804875</code> | <code>#% more Spell Damage while wielding a Melee Weapon</code> | 缺失或保留原文 |
| 154 | <code>desecrated</code> | <code>desecrated.stat_3762412853</code> | <code>Attacks with this Weapon Penetrate #% Chaos Resistance</code> | 缺失或保留原文 |
| 155 | <code>skill</code> | <code>skill.cloak_of_darkness</code> | <code>Grants Skill: Level # Cloak of Darkness</code> | 缺失或保留原文 |
| 156 | <code>skill</code> | <code>skill.grim_bargain</code> | <code>Grants Skill: Level # Grim Bargain</code> | 缺失或保留原文 |
| 157 | <code>skill</code> | <code>skill.spirits_of_solerai</code> | <code>Grants Skill: Level # Spirits of Solerai</code> | 缺失或保留原文 |
| 158 | <code>skill</code> | <code>skill.triggered_elemental_discharge_on_consume_ignite</code> | <code>Grants Skill: Level # Elemental Discharge</code> | 缺失或保留原文 |
| 159 | <code>skill</code> | <code>skill.triggered_explosive_growth_spell_on_drench</code> | <code>Grants Skill: Level # Accelerated Growth</code> | 缺失或保留原文 |
| 160 | <code>skill</code> | <code>skill.triggered_ice_fragments_attack_on_hit</code> | <code>Grants Skill: Level # Ice Fragments</code> | 缺失或保留原文 |
| 161 | <code>skill</code> | <code>skill.triggered_thunderous_impact</code> | <code>Grants Skill: Level # Thunderous Impact</code> | 缺失或保留原文 |

---

## 🔄 本次版本实质变动明细 (Diff Changes)

### 📦 装备与暗金变动 (items.json)

**🟡 翻译与原文变更 (6 项)**

- <code>[accessory] Belmund's Bandolier Loaded Belt</code> · 名称：<code>（空）</code> ➜ **<code>貝爾蒙德的彈袋 負載重腰</code>**
- <code>[accessory] Reins of the Lord Scarlet Pendant</code> · 名称：<code>（空）</code> ➜ **<code>君主之韁 緋紅吊墜</code>**
- <code>[flask] Cradle of Blood Anemic Flask</code> · 名称：<code>（空）</code> ➜ **<code>鮮血搖籃 貧血藥劑</code>**
- <code>[weapon] Penance Conscripted Instrument</code> · 名称：<code>（空）</code> ➜ **<code>贖罪 徵召樂器</code>**
- <code>[weapon] Sable Edge Covetous Blade</code> · 名称：<code>（空）</code> ➜ **<code>漆黑之刃 貪婪之劍</code>**
- <code>[weapon] Belmund's Bane Winged Dagger</code> · 名称：<code>（空）</code> ➜ **<code>貝爾蒙德之災 羽翼匕首</code>**

**🟢 新增 (6 项)**

- <code>[armour] Runeforged Grand Targe</code> ➜ <code>符鍛宏偉圓盾</code>
- <code>[armour] Runemastered Buckled Wraps</code> ➜ <code>符煉帶扣裹手</code>
- <code>[armour] Killjoy Runemastered Buckled Wraps</code> ➜ <code>掃興之人 符煉帶扣裹手</code>
- <code>[currency] Legacy of Greentusk</code> ➜ <code>傳承．綠獠牙</code>
- <code>[gem] Fire Inhibitor</code> ➜ <code>火焰抑制</code>
- <code>[gem] Hyrri's Draw</code> ➜ <code>西里的牽引</code>

### ⚡ 核心词缀变动 (stats.json)

**🟡 翻译与原文变更 (206 项)**

- <code>[crafted] Minions Break Armour equal to #% of Physical damage dealt</code>：<code>召喚物破壞的護甲值等同於所造成物理傷害的#%</code> ➜ **<code>召喚物會破壞等同於#%造成物理傷害的護甲</code>**
- <code>[crafted] Allocates Short Temper</code>：<code>（空）</code> ➜ **<code>配置急性子</code>**
- <code>[crafted] Allocates Emergency Cork</code>：<code>（空）</code> ➜ **<code>配置緊急堵漏</code>**
- <code>[crafted] #% of Lightning Damage taken Recouped as Life</code>：<code>所承受閃電傷害的#%補償為生命</code> ➜ **<code>承受的#%閃電傷害補償為生命</code>**
- <code>[desecrated] Notable Passive Skills in Radius also grant #% Surpassing chance to Pierce a target</code>：<code>範圍內核心天賦也會賦予 有#%滿溢機率穿透一名敵人</code> ➜ **<code>範圍內核心天賦也會賦予 有#%滿溢機率穿透一個目標</code>**
- <code>[desecrated] Minions Break Armour equal to #% of Physical damage dealt</code>：<code>召喚物破壞的護甲值等同於所造成物理傷害的#%</code> ➜ **<code>召喚物會破壞等同於#%造成物理傷害的護甲</code>**
- <code>[desecrated] #% increased Movement Speed Penalty while Readied</code>：<code>（空）</code> ➜ **<code>增加#%在準備姿態下移動的移動速度懲罰</code>**
- <code>[desecrated] #% Surpassing chance to Pierce a target</code>：<code>有#%滿溢機率穿透一名敵人</code> ➜ **<code>有#%滿溢機率穿透一個目標</code>**
- <code>[desecrated] #% more Spell Damage with Spells that cost Life</code>：<code>消耗生命的法術會造成#%更多法術傷害</code> ➜ **<code>消耗生命的法術有#%更多法術傷害</code>**
- <code>[desecrated] Invocated Spells deal #% increased Damage</code>：<code>（空）</code> ➜ **<code>祈願法術增加#%造成的傷害</code>**
- <code>[desecrated] Invocated Spells deal #% more Damage</code>：<code>（空）</code> ➜ **<code>已祈求的法術會造成#%更多傷害</code>**
- <code>[enchant] #% Surpassing chance to Pierce a target</code>：<code>有#%滿溢機率穿透一名敵人</code> ➜ **<code>有#%滿溢機率穿透一個目標</code>**
- <code>[enchant] Allocates Short Temper</code>：<code>（空）</code> ➜ **<code>配置急性子</code>**
- <code>[enchant] Allocates Glaciated</code>：<code>（空）</code> ➜ **<code>配置冰封</code>**
- <code>[enchant] Allocates Blackfire Brew</code>：<code>（空）</code> ➜ **<code>配置黑炎密釀</code>**
- <code>[enchant] Allocates Prospero's Due</code>：<code>（空）</code> ➜ **<code>配置普洛斯彼羅之償</code>**
- <code>[enchant] Allocates Perpetual Motion</code>：<code>（空）</code> ➜ **<code>配置永動機</code>**
- <code>[enchant] Allocates Spring Forest</code>：<code>（空）</code> ➜ **<code>配置暖秋密林</code>**
- <code>[enchant] Allocates Heart of the Brave</code>：<code>（空）</code> ➜ **<code>配置勇敢之心</code>**
- <code>[enchant] Allocates Strike True</code>：<code>配置真實打擊</code> ➜ **<code>配置打的好</code>**
- <code>[enchant] Allocates Grounded Chalice</code>：<code>（空）</code> ➜ **<code>配置埋藏聖杯</code>**
- <code>[enchant] Allocates Full Counter</code>：<code>（空）</code> ➜ **<code>配置全面反擊</code>**
- <code>[enchant] Allocates Champion of Theopolis</code>：<code>（空）</code> ➜ **<code>配置費歐普羅斯冠軍</code>**
- <code>[enchant] Allocates Emergency Cork</code>：<code>（空）</code> ➜ **<code>配置緊急堵漏</code>**
- <code>[enchant] Allocates Strong Brew</code>：<code>（空）</code> ➜ **<code>配置強勁燉湯</code>**
- <code>[enchant] Allocates Avalanche</code>：<code>（空）</code> ➜ **<code>配置雪崩</code>**
- <code>[enchant] Allocates Ruination</code>：<code>（空）</code> ➜ **<code>配置崩壞</code>**
- <code>[enchant] Allocates Conjurer's Catalyst</code>：<code>（空）</code> ➜ **<code>配置巫術師催化劑</code>**
- <code>[enchant] Allocates Veil Beyond Death</code>：<code>（空）</code> ➜ **<code>配置死亡彼端之幕</code>**
- <code>[enchant] Allocates A Debt to Darkness</code>：<code>（空）</code> ➜ **<code>配置黑暗之債</code>**
- <code>[enchant] Allocates Spring Well</code>：<code>（空）</code> ➜ **<code>配置春之井</code>**
- <code>[enchant] Allocates Dissimulation</code>：<code>（空）</code> ➜ **<code>配置偽裝</code>**
- <code>[enchant] Allocates Ready to Strike</code>：<code>（空）</code> ➜ **<code>配置蓄勢待擊</code>**
- <code>[enchant] Allocates Excruciation</code>：<code>（空）</code> ➜ **<code>配置折磨</code>**
- <code>[enchant] Allocates Bladekeeper</code>：<code>（空）</code> ➜ **<code>配置護刃者</code>**
- <code>[enchant] Allocates Engineering Enigma</code>：<code>（空）</code> ➜ **<code>配置工程謎團</code>**
- <code>[enchant] Allocates Throne of Blades</code>：<code>（空）</code> ➜ **<code>配置刀刃王座</code>**
- <code>[enchant] Allocates Specialty Sapper</code>：<code>（空）</code> ➜ **<code>配置專業工兵</code>**
- <code>[enchant] Allocates Tempered Chalice</code>：<code>（空）</code> ➜ **<code>配置焠火聖杯</code>**
- <code>[enchant] Allocates Hinekora's Protection</code>：<code>（空）</code> ➜ **<code>配置悉妮蔻拉的庇護</code>**
- <code>[enchant] Allocates Forager</code>：<code>（空）</code> ➜ **<code>配置採集者</code>**
- <code>[enchant] Allocates Rivers of Blood</code>：<code>（空）</code> ➜ **<code>配置血流成河</code>**
- <code>[enchant] Allocates Ancestral Blockade</code>：<code>（空）</code> ➜ **<code>配置先祖壁壘</code>**
- <code>[enchant] Allocates Crypt Acolyte</code>：<code>（空）</code> ➜ **<code>配置地穴侍僧</code>**
- <code>[explicit] Bloodmarked by Komaki</code>：<code>（空）</code> ➜ **<code>科馬凱的鮮血標記</code>**
- <code>[explicit] Greater Forgemark (Weapons)</code>：<code>（空）</code> ➜ **<code>高階熔爐標記 (武器)</code>**
- <code>[explicit] Greater Forgemark (Jewellery)</code>：<code>（空）</code> ➜ **<code>高階熔爐標記 (飾品)</code>**
- <code>[explicit] Skills which can be boosted by Elemental Ground Surfaces can also be Boosted by Blood Ground</code>：<code>（空）</code> ➜ **<code>可以被元素地面強化的技能 同時可以被鮮血地面強化</code>**
- <code>[explicit] Sword Skills Convert #% of Physical Damage to Chaos Damage</code>：<code>（空）</code> ➜ **<code>劍技能會將#%的物理傷害轉換為混沌傷害</code>**
- <code>[explicit] #% of Damage taken from Hits bypasses Energy Shield if Energy Shield is below half</code>：<code>若能量護盾低於一半，承受擊中傷害的#%會穿透能量護盾</code> ➜ **<code>若能量護盾低於一半，承受的#%擊中傷害會穿透能量護盾</code>**

> 仅展示前 50 项，其余 156 项见完整差异文件。

**🟢 新增 (37 项)**

- <code>[crafted] Allocates Glaciated</code> ➜ <code>配置冰封</code>
- <code>[crafted] Allocates Tawhoa's Overgrowth</code>
- <code>[crafted] Allocates Viridi's Will</code>
- <code>[crafted] Allocates Spirit of Daresso</code> ➜ <code>配置德瑞索之靈</code>
- <code>[crafted] Allocates Strike Fast</code>
- <code>[crafted] Allocates Rivers of Blood</code> ➜ <code>配置血流成河</code>
- <code>[desecrated] Small Passive Skills in Radius also grant #% increased Damage with Swords</code> ➜ <code>範圍內小型天賦也會賦予 增加#%劍的傷害</code>
- <code>[desecrated] Notable Passive Skills in Radius also grant #% Surpassing chance to extract an additional Impale</code> ➜ <code>範圍內核心天賦也會賦予 #%滿溢機率穿刺可以被額外抽取一次</code>
- <code>[desecrated] Notable Passive Skills in Radius also grant #% Surpassing Chance to create an additional Fissure</code> ➜ <code>範圍內核心天賦也會賦予 #%滿溢機率創造一個額外裂縫</code>
- <code>[explicit] Perfect Forgemark (Armour)</code>
- <code>[explicit] Perfect Forgemark (Jewellery)</code> ➜ <code>完美熔爐標記 (飾品)</code>
- <code>[explicit] Allocates Glaciated</code> ➜ <code>配置冰封</code>
- <code>[explicit] Allocates Tawhoa's Overgrowth</code>
- <code>[explicit] Allocates Viridi's Will</code>
- <code>[explicit] Allocates Strike Fast</code>
- <code>[explicit] Allocates Rivers of Blood</code> ➜ <code>配置血流成河</code>
- <code>[fractured] Forgemark (Weapons)</code> ➜ <code>熔爐標記 (武器)</code>
- <code>[fractured] Forgemark (Jewel)</code>
- <code>[fractured] Bloodmarked by Eldra</code>
- <code>[fractured] Bloodmarked by Rithva</code>
- <code>[fractured] Bloodmarked by Sevira (Jewellery)</code>
- <code>[fractured] Perfect Forgemark (Weapons)</code>
- <code>[fractured] Greater Forgemark (Armour)</code> ➜ <code>高階熔爐標記 (護甲)</code>
- <code>[fractured] Perfect Forgemark (Armour)</code>
- <code>[fractured] Forgemark (Jewellery)</code> ➜ <code>熔爐標記 (飾品)</code>
- <code>[fractured] Greater Forgemark (Jewellery)</code> ➜ <code>高階熔爐標記 (飾品)</code>
- <code>[fractured] Perfect Forgemark (Jewellery)</code> ➜ <code>完美熔爐標記 (飾品)</code>
- <code>[fractured] Legacy of Amethyst</code> ➜ <code>紫晶之遺</code>
- <code>[fractured] Legacy of Silver</code> ➜ <code>真銀之遺</code>
- <code>[fractured] Legacy of Sulphur</code> ➜ <code>硫磺之遺</code>
- <code>[fractured] Legacy of Topaz</code> ➜ <code>黃玉之遺</code>
- <code>[fractured] Legacy of Gold</code> ➜ <code>黃金之遺</code>
- <code>[fractured] Legacy of Jade</code> ➜ <code>翠玉之遺</code>
- <code>[fractured] Legacy of Quicksilver</code> ➜ <code>水銀之遺</code>
- <code>[fractured] Legacy of Ruby</code> ➜ <code>紅玉之遺</code>
- <code>[rune] Every Rage also grants # Life Regeneration per second</code> ➜ <code>每一盛怒同時會賦予#每秒生命回復</code>
- <code>[rune] Runic Influx</code> ➜ <code>符文湧動</code>

### 🪙 通货材料变动 (static.json)

> 🟢 无内容变动

### 🔎 市集筛选变动 (filters.json)

> 🟢 无内容变动

[完整差异数据](CHANGELOG.diff.json)
