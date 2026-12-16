# POE2 官方交易字典最新编译报告 (CHANGELOG)

> 🕒 报告时间（北京时间）：2026/12/16 19:22:14

---

## 📊 编译结果与覆盖率指标总览

| 业务模块 | 有效总条目 | 官方台服完整对齐 | ⚠️ 待补全/保留原文 | 🌐 其他来源补全（完整 / 部分） | 🎯 字段完整率 |
| :--- | ---: | ---: | ---: | :--- | ---: |
| **🪙 通货材料** (static.json) | **662** | 662 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **🔎 市集筛选** (filters.json) | **205** | 201 | 🟡 4 项 | 🟢 无需补全 | **98.05%** |
| **📦 装备与暗金** (items.json) | **4375** | 0 | 🟡 4 项 | 完整 4371 / 部分 2 | **99.91%** |
| **⚡ 核心词缀** (stats.json) | **9425** | 9224 | 🟡 145 项 | 完整 56 / 部分 0 | **98.46%** |

> 已排除占位项及无可见文本项；物品按名称和基底共同统计。完整率反映字段齐备程度，不代表全部译文已验证。

---

## 📁 产物输出与引用说明

- **基础字典输出路径**：`dict/tw/`
  - `dict/tw/static.json`（通货材料：100.00% 字段完整率）
  - `dict/tw/filters.json`（市集筛选：98.05% 字段完整率）
  - `dict/tw/items.json`（装备与暗金：99.91% 字段完整率）
  - `dict/tw/stats.json`（核心词缀：98.46% 字段完整率）

---

## 🔍 待补全的装备明细清单 (4 项)

| 序号 | 分类 | 英文物品 | 待补全字段 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>armour</code> | <code>Forbidden Gaze Chain Tiara</code> | 名称 | 部分翻译 |
| 2 | <code>currency</code> | <code>Aldur's Legacy</code> | 基底 | 缺失或保留原文 |
| 3 | <code>gem</code> | <code>Cloak of Darkness</code> | 基底 | 缺失或保留原文 |
| 4 | <code>weapon</code> | <code>Guiding Palm Shrine Sceptre (Legacy)</code> | 名称 | 部分翻译 |

---

## 🔍 待核对的核心词缀明细清单 (145 条)

| 序号 | 词缀分类 | 机器 ID | 英文词缀原文 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>explicit</code> | <code>explicit.forgemarked&#124;10</code> | <code>Forgemark (Jewel)</code> | 缺失或保留原文 |
| 2 | <code>explicit</code> | <code>explicit.forgemarked&#124;12</code> | <code>Bloodmarked by Eldra</code> | 缺失或保留原文 |
| 3 | <code>explicit</code> | <code>explicit.forgemarked&#124;14</code> | <code>Bloodmarked by Sevira (Jewellery)</code> | 缺失或保留原文 |
| 4 | <code>explicit</code> | <code>explicit.forgemarked&#124;19</code> | <code>Upgrading Forgemark (Jewellery)</code> | 缺失或保留原文 |
| 5 | <code>explicit</code> | <code>explicit.forgemarked&#124;3</code> | <code>Perfect Forgemark (Weapons)</code> | 缺失或保留原文 |
| 6 | <code>explicit</code> | <code>explicit.forgemarked&#124;6</code> | <code>Perfect Forgemark (Armour)</code> | 缺失或保留原文 |
| 7 | <code>explicit</code> | <code>explicit.stat_101185621</code> | <code>Trigger Accelerated Growth when you Drench an enemy</code> | 缺失或保留原文 |
| 8 | <code>explicit</code> | <code>explicit.stat_1138742368</code> | <code>Increases and Reductions to Light Radius also apply to Area of Effect at #% of their value</code> | 缺失或保留原文 |
| 9 | <code>explicit</code> | <code>explicit.stat_1400313697</code> | <code>Increases and Reductions to  Cold and Lightning Damage in Radius are transformed to apply to Fire Damage</code> | 缺失或保留原文 |
| 10 | <code>explicit</code> | <code>explicit.stat_1516616862</code> | <code>Walking Calamity remains active in Werewolf and Wyvern Forms</code> | 缺失或保留原文 |
| 11 | <code>explicit</code> | <code>explicit.stat_1687542781</code> | <code>Notable Passive Skills in Radius also grant #% to Lightning Resistance</code> | 缺失或保留原文 |
| 12 | <code>explicit</code> | <code>explicit.stat_1855381243</code> | <code>#% increased Damage over Time per 100 maximum Life</code> | 缺失或保留原文 |
| 13 | <code>explicit</code> | <code>explicit.stat_1969228249</code> | <code>#% increased Decay inflicted per 100 maximum Life</code> | 缺失或保留原文 |
| 14 | <code>explicit</code> | <code>explicit.stat_2083919829</code> | <code>Trigger Elemental Discharge when you Consume Ignite</code> | 缺失或保留原文 |
| 15 | <code>explicit</code> | <code>explicit.stat_2103621252</code> | <code>Eat a Soul when you Hit a Unique Enemy, no more than once every second</code> | 缺失或保留原文 |
| 16 | <code>explicit</code> | <code>explicit.stat_2352969338</code> | <code>Opening Blows Leech #% of Physical Attack Damage as Life</code> | 缺失或保留原文 |
| 17 | <code>explicit</code> | <code>explicit.stat_2422708892&#124;14793</code> | <code>Passives in Radius of Embrace the Night can be Allocated without being connected to your tree</code> | 缺失或保留原文 |
| 18 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;10</code> | <code>Grants Greater Elusion Affinity</code> | 缺失或保留原文 |
| 19 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;11</code> | <code>Grants Greater Aegis Affinity</code> | 缺失或保留原文 |
| 20 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;13</code> | <code>Grants Greater Agility Affinity</code> | 缺失或保留原文 |
| 21 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;15</code> | <code>Grants Greater Assault Affinity</code> | 缺失或保留原文 |
| 22 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;16</code> | <code>Grants Greater Arcana Affinity</code> | 缺失或保留原文 |
| 23 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;19</code> | <code>Grants Greater Bewitchment Affinity</code> | 缺失或保留原文 |
| 24 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;3</code> | <code>Grants Greater Fulmination Affinity</code> | 缺失或保留原文 |
| 25 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;4</code> | <code>Grants Greater Entropy Affinity</code> | 缺失或保留原文 |
| 26 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;7</code> | <code>Grants Greater Vitae Affinity</code> | 缺失或保留原文 |
| 27 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;8</code> | <code>Grants Greater Anima Affinity</code> | 缺失或保留原文 |
| 28 | <code>explicit</code> | <code>explicit.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 29 | <code>explicit</code> | <code>explicit.stat_2951841104</code> | <code>Shrine Buffs you gain become Vampiric Shrine Buffs</code> | 缺失或保留原文 |
| 30 | <code>explicit</code> | <code>explicit.stat_2954116742&#124;23557</code> | <code>Allocates Tawhoa's Overgrowth</code> | 缺失或保留原文 |
| 31 | <code>explicit</code> | <code>explicit.stat_2954116742&#124;24344</code> | <code>Allocates Viridi's Will</code> | 缺失或保留原文 |
| 32 | <code>explicit</code> | <code>explicit.stat_2954116742&#124;44322</code> | <code>Allocates Substitution</code> | 缺失或保留原文 |
| 33 | <code>explicit</code> | <code>explicit.stat_2954116742&#124;63086</code> | <code>Allocates Strike Fast</code> | 缺失或保留原文 |
| 34 | <code>explicit</code> | <code>explicit.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 35 | <code>explicit</code> | <code>explicit.stat_3471964705</code> | <code>Lunar Blessing remains active in Bear and Wyvern Forms</code> | 缺失或保留原文 |
| 36 | <code>explicit</code> | <code>explicit.stat_3614871769</code> | <code>DNT-UNUSED Life Recovery from Flasks applies to Runic Ward instead during Effect</code> | 缺失或保留原文 |
| 37 | <code>explicit</code> | <code>explicit.stat_3762412853</code> | <code>Attacks with this Weapon Penetrate #% Chaos Resistance</code> | 缺失或保留原文 |
| 38 | <code>explicit</code> | <code>explicit.stat_3799657280</code> | <code>Skills which leap into the air Trigger Thunderous Impact when you land</code> | 缺失或保留原文 |
| 39 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;35</code> | <code>Arcane Archery</code> | 缺失或保留原文 |
| 40 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;36</code> | <code>Embrace the Night</code> | 缺失或保留原文 |
| 41 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;37</code> | <code>Trarthan Rebellion Technique</code> | 缺失或保留原文 |
| 42 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;38</code> | <code>Emergency Aid</code> | 缺失或保留原文 |
| 43 | <code>explicit</code> | <code>explicit.stat_3834562438</code> | <code>Gain # Darkness on Hit with Chaos Skills</code> | 缺失或保留原文 |
| 44 | <code>explicit</code> | <code>explicit.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 45 | <code>explicit</code> | <code>explicit.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 46 | <code>explicit</code> | <code>explicit.stat_4055634389</code> | <code>Minions deal #% increased Damage per 100 of your maximum Life</code> | 缺失或保留原文 |
| 47 | <code>explicit</code> | <code>explicit.stat_4172329735</code> | <code>Trigger Ice Fragments when you Hit a Frozen enemy</code> | 缺失或保留原文 |
| 48 | <code>explicit</code> | <code>explicit.stat_4239475342</code> | <code>Minions have #% increased Critical Hit Chance per 100 of your maximum Life</code> | 缺失或保留原文 |
| 49 | <code>explicit</code> | <code>explicit.stat_4272554393</code> | <code>Inflicts Corrupted Blood equal to #% of Physical Hit Damage</code> | 缺失或保留原文 |
| 50 | <code>explicit</code> | <code>explicit.stat_448592698&#124;248</code> | <code>+# to Level of all Blade Plunge Skills</code> | 缺失或保留原文 |
| 51 | <code>explicit</code> | <code>explicit.stat_448592698&#124;253</code> | <code>+# to Level of all Engage Skills</code> | 缺失或保留原文 |
| 52 | <code>explicit</code> | <code>explicit.stat_448592698&#124;258</code> | <code>+# to Level of all Echoing Strikes Skills</code> | 缺失或保留原文 |
| 53 | <code>explicit</code> | <code>explicit.stat_448592698&#124;260</code> | <code>+# to Level of all Slicing Winds Skills</code> | 缺失或保留原文 |
| 54 | <code>explicit</code> | <code>explicit.stat_448592698&#124;263</code> | <code>+# to Level of all Intimidate Skills</code> | 缺失或保留原文 |
| 55 | <code>explicit</code> | <code>explicit.stat_448592698&#124;282</code> | <code>+# to Level of all Whispers of the Damned Skills</code> | 缺失或保留原文 |
| 56 | <code>explicit</code> | <code>explicit.stat_448592698&#124;290</code> | <code>+# to Level of all Eclipse Skills</code> | 缺失或保留原文 |
| 57 | <code>explicit</code> | <code>explicit.stat_448592698&#124;291</code> | <code>+# to Level of all Jagged Edge Skills</code> | 缺失或保留原文 |
| 58 | <code>explicit</code> | <code>explicit.stat_448592698&#124;293</code> | <code>+# to Level of all Duplicity Skills</code> | 缺失或保留原文 |
| 59 | <code>explicit</code> | <code>explicit.stat_448592698&#124;300</code> | <code>+# to Level of all Molten Forge Skills</code> | 缺失或保留原文 |
| 60 | <code>explicit</code> | <code>explicit.stat_448592698&#124;301</code> | <code>+# to Level of all Weaver's Trap Skills</code> | 缺失或保留原文 |
| 61 | <code>explicit</code> | <code>explicit.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 62 | <code>explicit</code> | <code>explicit.stat_650991853</code> | <code>Skills can build and retain Combo regardless of Weapon Set</code> | 缺失或保留原文 |
| 63 | <code>explicit</code> | <code>explicit.stat_679019978</code> | <code>#% of Damage is taken from Mana before Life while not on Low Mana</code> | 缺失或保留原文 |
| 64 | <code>explicit</code> | <code>explicit.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 65 | <code>implicit</code> | <code>implicit.stat_2515915065</code> | <code>Fangs of Agnar inflicts Bleeding</code> | 缺失或保留原文 |
| 66 | <code>implicit</code> | <code>implicit.stat_3691641145</code> | <code>#% increased Damage taken</code> | 缺失或保留原文 |
| 67 | <code>implicit</code> | <code>implicit.stat_955611304</code> | <code>Maintain Ready Stance when you Parry</code> | 缺失或保留原文 |
| 68 | <code>fractured</code> | <code>fractured.forgemarked&#124;10</code> | <code>Forgemark (Jewel)</code> | 缺失或保留原文 |
| 69 | <code>fractured</code> | <code>fractured.forgemarked&#124;12</code> | <code>Bloodmarked by Eldra</code> | 缺失或保留原文 |
| 70 | <code>fractured</code> | <code>fractured.forgemarked&#124;14</code> | <code>Bloodmarked by Sevira (Jewellery)</code> | 缺失或保留原文 |
| 71 | <code>fractured</code> | <code>fractured.forgemarked&#124;3</code> | <code>Perfect Forgemark (Weapons)</code> | 缺失或保留原文 |
| 72 | <code>fractured</code> | <code>fractured.forgemarked&#124;6</code> | <code>Perfect Forgemark (Armour)</code> | 缺失或保留原文 |
| 73 | <code>fractured</code> | <code>fractured.stat_101185621</code> | <code>Trigger Accelerated Growth when you Drench an enemy</code> | 缺失或保留原文 |
| 74 | <code>fractured</code> | <code>fractured.stat_1516616862</code> | <code>Walking Calamity remains active in Werewolf and Wyvern Forms</code> | 缺失或保留原文 |
| 75 | <code>fractured</code> | <code>fractured.stat_2083919829</code> | <code>Trigger Elemental Discharge when you Consume Ignite</code> | 缺失或保留原文 |
| 76 | <code>fractured</code> | <code>fractured.stat_2352969338</code> | <code>Opening Blows Leech #% of Physical Attack Damage as Life</code> | 缺失或保留原文 |
| 77 | <code>fractured</code> | <code>fractured.stat_2951841104</code> | <code>Shrine Buffs you gain become Vampiric Shrine Buffs</code> | 缺失或保留原文 |
| 78 | <code>fractured</code> | <code>fractured.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 79 | <code>fractured</code> | <code>fractured.stat_3471964705</code> | <code>Lunar Blessing remains active in Bear and Wyvern Forms</code> | 缺失或保留原文 |
| 80 | <code>fractured</code> | <code>fractured.stat_3834562438</code> | <code>Gain # Darkness on Hit with Chaos Skills</code> | 缺失或保留原文 |
| 81 | <code>fractured</code> | <code>fractured.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 82 | <code>fractured</code> | <code>fractured.stat_4172329735</code> | <code>Trigger Ice Fragments when you Hit a Frozen enemy</code> | 缺失或保留原文 |
| 83 | <code>fractured</code> | <code>fractured.stat_4272554393</code> | <code>Inflicts Corrupted Blood equal to #% of Physical Hit Damage</code> | 缺失或保留原文 |
| 84 | <code>crafted</code> | <code>crafted.stat_1400313697</code> | <code>Increases and Reductions to  Cold and Lightning Damage in Radius are transformed to apply to Fire Damage</code> | 缺失或保留原文 |
| 85 | <code>crafted</code> | <code>crafted.stat_1687542781</code> | <code>Notable Passive Skills in Radius also grant #% to Lightning Resistance</code> | 缺失或保留原文 |
| 86 | <code>crafted</code> | <code>crafted.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 87 | <code>crafted</code> | <code>crafted.stat_2954116742&#124;23557</code> | <code>Allocates Tawhoa's Overgrowth</code> | 缺失或保留原文 |
| 88 | <code>crafted</code> | <code>crafted.stat_2954116742&#124;24344</code> | <code>Allocates Viridi's Will</code> | 缺失或保留原文 |
| 89 | <code>crafted</code> | <code>crafted.stat_2954116742&#124;44322</code> | <code>Allocates Substitution</code> | 缺失或保留原文 |
| 90 | <code>crafted</code> | <code>crafted.stat_2954116742&#124;63086</code> | <code>Allocates Strike Fast</code> | 缺失或保留原文 |
| 91 | <code>crafted</code> | <code>crafted.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 92 | <code>crafted</code> | <code>crafted.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 93 | <code>crafted</code> | <code>crafted.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 94 | <code>crafted</code> | <code>crafted.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 95 | <code>crafted</code> | <code>crafted.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 96 | <code>enchant</code> | <code>enchant.stat_1030618737</code> | <code>When stealing #, instead gain a random Rare Monster Modifier for 20 seconds</code> | 缺失或保留原文 |
| 97 | <code>enchant</code> | <code>enchant.stat_1263439668</code> | <code>When stealing #, instead gain a random Shrine buff for 20 seconds</code> | 缺失或保留原文 |
| 98 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;1403</code> | <code>Allocates Mechanical Genius</code> | 缺失或保留原文 |
| 99 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;1466</code> | <code>Allocates Clawed Hammer</code> | 缺失或保留原文 |
| 100 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;14865</code> | <code>Allocates Grandstanding</code> | 缺失或保留原文 |
| 101 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;15740</code> | <code>Allocates Conjurer's Cocktail</code> | 缺失或保留原文 |
| 102 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;16330</code> | <code>Allocates A Thirst for More</code> | 缺失或保留原文 |
| 103 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;23557</code> | <code>Allocates Tawhoa's Overgrowth</code> | 缺失或保留原文 |
| 104 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;23935</code> | <code>Allocates Hinekora's Fury</code> | 缺失或保留原文 |
| 105 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;24344</code> | <code>Allocates Viridi's Will</code> | 缺失或保留原文 |
| 106 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;26278</code> | <code>Allocates Giants Bellow</code> | 缺失或保留原文 |
| 107 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;28195</code> | <code>Allocates Potent Port</code> | 缺失或保留原文 |
| 108 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;29530</code> | <code>Allocates Solaris' Wrath</code> | 缺失或保留原文 |
| 109 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;31755</code> | <code>Allocates Vivisection</code> | 缺失或保留原文 |
| 110 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;32094</code> | <code>Allocates Congelation</code> | 缺失或保留原文 |
| 111 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;32979</code> | <code>Allocates Blademaster</code> | 缺失或保留原文 |
| 112 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;33755</code> | <code>Allocates Instilled Venom</code> | 缺失或保留原文 |
| 113 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;3608</code> | <code>Allocates Battle Dance</code> | 缺失或保留原文 |
| 114 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;40926</code> | <code>Allocates Despoliation</code> | 缺失或保留原文 |
| 115 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;44322</code> | <code>Allocates Substitution</code> | 缺失或保留原文 |
| 116 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;44914</code> | <code>Allocates Eye for Trouble</code> | 缺失或保留原文 |
| 117 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;47490</code> | <code>Allocates For Honour</code> | 缺失或保留原文 |
| 118 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;4914</code> | <code>Allocates Deep Chalice</code> | 缺失或保留原文 |
| 119 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;49770</code> | <code>Allocates Blade Transistor</code> | 缺失或保留原文 |
| 120 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;52880</code> | <code>Allocates Vampiric Transfusion</code> | 缺失或保留原文 |
| 121 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;53835</code> | <code>Allocates Lunaris' Despair</code> | 缺失或保留原文 |
| 122 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;54425</code> | <code>Allocates Celestial Concoction</code> | 缺失或保留原文 |
| 123 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;55982</code> | <code>Allocates Necrosectomy</code> | 缺失或保留原文 |
| 124 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;56959</code> | <code>Allocates Groundbreaking</code> | 缺失或保留原文 |
| 125 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;63086</code> | <code>Allocates Strike Fast</code> | 缺失或保留原文 |
| 126 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;6475</code> | <code>Allocates Vial of Blood</code> | 缺失或保留原文 |
| 127 | <code>enchant</code> | <code>enchant.stat_3139889462</code> | <code>When stealing #, instead gain a random Abyss Modifier for 20 seconds</code> | 缺失或保留原文 |
| 128 | <code>enchant</code> | <code>enchant.stat_4029996157</code> | <code>When stealing #, instead become possessed by a random Azmerian Spirit for 20 seconds</code> | 缺失或保留原文 |
| 129 | <code>enchant</code> | <code>enchant.stat_507999380</code> | <code>When stealing #, instead gain a random Runic Modifier for 20 seconds</code> | 缺失或保留原文 |
| 130 | <code>rune</code> | <code>rune.stat_1062190843</code> | <code># to Level of all Storm Skill Gems</code> | 缺失或保留原文 |
| 131 | <code>rune</code> | <code>rune.stat_1078570138</code> | <code># to Level of all Hazard Skill Gems</code> | 缺失或保留原文 |
| 132 | <code>rune</code> | <code>rune.stat_1839315243</code> | <code># to Level of all Slam Skill Gems</code> | 缺失或保留原文 |
| 133 | <code>rune</code> | <code>rune.stat_1914815166</code> | <code>Recover #% of maximum Life over 2 Seconds when you use a Command Skill</code> | 缺失或保留原文 |
| 134 | <code>rune</code> | <code>rune.stat_2621116283</code> | <code>Gain #% of damage as Fire damage per 2% Chance to Block</code> | 缺失或保留原文 |
| 135 | <code>rune</code> | <code>rune.stat_3257561708</code> | <code>When you generate an Endurance Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 136 | <code>rune</code> | <code>rune.stat_3353733343</code> | <code>When you generate a Frenzy Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 137 | <code>rune</code> | <code>rune.stat_4267287107</code> | <code>Bonded: #% increased effects of Rage</code> | 缺失或保留原文 |
| 138 | <code>desecrated</code> | <code>desecrated.stat_3762412853</code> | <code>Attacks with this Weapon Penetrate #% Chaos Resistance</code> | 缺失或保留原文 |
| 139 | <code>skill</code> | <code>skill.cloak_of_darkness</code> | <code>Grants Skill: Level # Cloak of Darkness</code> | 缺失或保留原文 |
| 140 | <code>skill</code> | <code>skill.grim_bargain</code> | <code>Grants Skill: Level # Grim Bargain</code> | 缺失或保留原文 |
| 141 | <code>skill</code> | <code>skill.spirits_of_solerai</code> | <code>Grants Skill: Level # Spirits of Solerai</code> | 缺失或保留原文 |
| 142 | <code>skill</code> | <code>skill.triggered_elemental_discharge_on_consume_ignite</code> | <code>Grants Skill: Level # Elemental Discharge</code> | 缺失或保留原文 |
| 143 | <code>skill</code> | <code>skill.triggered_explosive_growth_spell_on_drench</code> | <code>Grants Skill: Level # Accelerated Growth</code> | 缺失或保留原文 |
| 144 | <code>skill</code> | <code>skill.triggered_ice_fragments_attack_on_hit</code> | <code>Grants Skill: Level # Ice Fragments</code> | 缺失或保留原文 |
| 145 | <code>skill</code> | <code>skill.triggered_thunderous_impact</code> | <code>Grants Skill: Level # Thunderous Impact</code> | 缺失或保留原文 |

---

## 🔄 本次版本实质变动明细 (Diff Changes)

### 📦 装备与暗金变动 (items.json)

**🟡 翻译与原文变更 (83 项)**

- <code>[accessory] Belmund's Bandolier Loaded Belt</code> · 名称：<code>貝爾蒙德的彈袋 負載重腰</code> ➜ **<code>貝爾蒙德的彈袋</code>**
- <code>[accessory] Nighthowl Lunar Amulet</code> · 名称：<code>夜嚎 月神項鍊</code> ➜ **<code>夜嚎</code>**
- <code>[accessory] Molten Tenet Plate Belt</code> · 名称：<code>熔火信條 板甲腰帶</code> ➜ **<code>熔火信條</code>**
- <code>[accessory] Reins of the Lord Scarlet Pendant</code> · 名称：<code>君主之韁 緋紅吊墜</code> ➜ **<code>君主之韁</code>**
- <code>[accessory] Hinekora's Will Stellar Amulet</code> · 名称：<code>悉妮蔻拉之志 恆星項鍊</code> ➜ **<code>悉妮蔻拉之志</code>**
- <code>[armour] Pledge of Absolution Burnished Gauntlets</code> · 名称：<code>赦免宣言 拋光護手</code> ➜ **<code>赦免宣言</code>**
- <code>[armour] The Leviathan Chieftain Cuirass</code> · 名称：<code>利維坦 酋長胸甲</code> ➜ **<code>利維坦</code>**
- <code>[armour] The Honoured Dead Closed Helm</code> · 名称：<code>光榮死者 緊閉之盔</code> ➜ **<code>光榮死者</code>**
- <code>[armour] Seven-League Step Featherweight Boots</code> · 名称：<code>盟誓之跡 羽翼輕鞋</code> ➜ **<code>盟誓之跡</code>**
- <code>[armour] Blood Price Fierce Greathelm</code> · 名称：<code>血償</code> ➜ **<code>血之代價</code>**
- <code>[armour] Nightwalker Frayed Shoes</code> · 名称：<code>夜行者 磨損輕鞋</code> ➜ **<code>夜行者</code>**
- <code>[armour] The Biting Gale Full Plate</code> · 名称：<code>噬咬狂風 連身鎧甲</code> ➜ **<code>噬咬狂風</code>**
- <code>[armour] Stalwart Ode Laminate Buckler</code> · 名称：<code>堅毅頌歌 層壓輕盾</code> ➜ **<code>堅毅頌歌</code>**
- <code>[armour] The Wanderer Leather Vest</code> · 名称：<code>漂泊旅者 皮革背心</code> ➜ **<code>漂泊旅者</code>**
- <code>[armour] Zerphi's Serape Reckoner Jacket</code> · 名称：<code>澤菲披肩</code> ➜ **<code>澤佛伊披肩</code>**
- <code>[armour] Pledge of Absolution Runemastered Burnished Gauntlets</code> · 名称：<code>赦免宣言 拋光護手</code> ➜ **<code>赦免宣言</code>**
- <code>[armour] Blood Price Runemastered Fierce Greathelm</code> · 名称：<code>血償</code> ➜ **<code>血之代價</code>**
- <code>[armour] The Biting Gale Runemastered Full Plate</code> · 名称：<code>噬咬狂風 連身鎧甲</code> ➜ **<code>噬咬狂風</code>**
- <code>[armour] Zerphi's Serape Runemastered Scalper's Jacket (Legacy)</code> · 名称：<code>澤菲披肩</code> ➜ **<code>澤佛伊披肩</code>**
- <code>[armour] Zerphi's Serape Runemastered Torment Jacket</code> · 名称：<code>澤菲披肩</code> ➜ **<code>澤佛伊披肩</code>**
- <code>[armour] Vow of Naoma Runemastered Wayfarer Jacket</code> · 名称：<code>納歐瑪之誓 旅人外衣</code> ➜ **<code>納歐瑪之誓</code>**
- <code>[armour] Zerphi's Serape Scalper's Jacket (Legacy)</code> · 名称：<code>澤菲披肩</code> ➜ **<code>澤佛伊披肩</code>**
- <code>[armour] Fidelio Shaded Mask</code> · 名称：<code>費德里歐 陰影之面</code> ➜ **<code>費德里歐</code>**
- <code>[armour] Dreamer's Benediction Spiral Wraps</code> · 名称：<code>幻夢者之賜福 盤繞裹手</code> ➜ **<code>幻夢者之賜福</code>**
- <code>[armour] Thunderstep Studded Boots</code> · 名称：<code>雷霆步伐 鉚釘長靴</code> ➜ **<code>雷霆步伐</code>**
- <code>[armour] Caged Mammoth Titan Mitts</code> · 名称：<code>Caged Mammoth 泰坦長手套</code> ➜ **<code>囚籠猛獸</code>**
- <code>[armour] Vow of Naoma Wayfarer Jacket</code> · 名称：<code>納歐瑪之誓 旅人外衣</code> ➜ **<code>納歐瑪之誓</code>**
- <code>[flask] Cradle of Blood Anemic Flask</code> · 名称：<code>鮮血搖籃 貧血藥劑</code> ➜ **<code>鮮血搖籃</code>**
- <code>[gem] Biting Frost I</code> · 基底：<code>刺骨冰霜I</code> ➜ **<code>刺骨冰霜 I</code>**
- <code>[gem] Biting Frost II</code> · 基底：<code>刺骨冰霜II</code> ➜ **<code>刺骨冰霜 II</code>**
- <code>[gem] Bloodthirst</code> · 基底：<code>渴血</code> ➜ **<code>渴血輔助</code>**
- <code>[gem] Bone Shrapnel</code> · 基底：<code>骨片</code> ➜ **<code>骨片爆炸</code>**
- <code>[gem] Combo Finisher I</code> · 基底：<code>連擊終結輔助 I</code> ➜ **<code>連擊終結 I</code>**
- <code>[gem] Combo Finisher II</code> · 基底：<code>連擊終結輔助 II</code> ➜ **<code>連擊終結 II</code>**
- <code>[gem] Compound Fracture</code> · 基底：<code>殘破</code> ➜ **<code>破裂累積</code>**
- <code>[gem] Decay</code> · 基底：<code>腐蝕</code> ➜ **<code>衰敗</code>**
- <code>[gem] First Blood</code> · 基底：<code>浴血鬥士</code> ➜ **<code>第一滴血</code>**
- <code>[gem] Harmonic Remnants I</code> · 基底：<code>和諧的痕跡 I</code> ➜ **<code>和諧痕跡 I</code>**
- <code>[gem] Harmonic Remnants II</code> · 基底：<code>和諧的痕跡 II</code> ➜ **<code>和諧痕跡 II</code>**
- <code>[gem] Holy Descent</code> · 基底：<code>神聖血統</code> ➜ **<code>神聖降臨</code>**
- <code>[gem] Living Lightning II</code> · 基底：<code>活躍閃電 II</code> ➜ **<code>活體閃電 II</code>**
- <code>[gem] Pinned</code> · 基底：<code>被釘身</code> ➜ **<code>釘身</code>**
- <code>[gem] Punch Through</code> · 基底：<code>透勁拳</code> ➜ **<code>貫穿打擊</code>**
- <code>[gem] Sitting Duck</code> · 基底：<code>待宰羔羊</code> ➜ **<code>活靶</code>**
- <code>[gem] Upwelling II</code> · 基底：<code>湧升流 I</code> ➜ **<code>湧升流 II</code>**
- <code>[gem] Withering Presence</code> · 基底：<code>凋零光環</code> ➜ **<code>凋零存在</code>**
- <code>[jewel] Pale Sovereign's Demand Diamond</code> · 名称：<code>蒼白君主的號令 鑽石</code> ➜ **<code>蒼白君主的號令</code>**
- <code>[weapon] Hiltless Arced Blade</code> · 名称：<code>長卷 Acred Blade</code> ➜ **<code>長卷</code>**
- <code>[weapon] Ako's Answer Barrier Quarterstaff</code> · 名称：<code>艾寇的答案 屏障細杖</code> ➜ **<code>艾寇的答案</code>**
- <code>[weapon] Bastard Sword</code> · 基底：<code>半手劍</code> ➜ **<code>重劍</code>**

> 仅展示前 50 项，其余 33 项见完整差异文件。

### ⚡ 核心词缀变动 (stats.json)

**🟡 翻译与原文变更 (28 项)**

- <code>[desecrated] #% more Spell Damage while wielding a Melee Weapon</code>：<code>（空）</code> ➜ **<code>裝備近戰武器時有#%更多法術傷害</code>**
- <code>[enchant] Allocates Greatsword</code>：<code>（空）</code> ➜ **<code>配置宏偉巨劍</code>**
- <code>[enchant] Allocates Catalytic Trigger</code>：<code>（空）</code> ➜ **<code>配置催化觸發</code>**
- <code>[enchant] Allocates Vastiri Storm</code>：<code>（空）</code> ➜ **<code>配置瓦斯提里風暴</code>**
- <code>[enchant] Allocates Careful Planning</code>：<code>（空）</code> ➜ **<code>配置審慎計畫</code>**
- <code>[enchant] Allocates Vampiric Embrace</code>：<code>（空）</code> ➜ **<code>配置吸血之擁</code>**
- <code>[enchant] Allocates Cataclysm</code>：<code>（空）</code> ➜ **<code>配置浩劫</code>**
- <code>[enchant] Allocates Stopping Power</code>：<code>（空）</code> ➜ **<code>配置制止力</code>**
- <code>[explicit] Bloodmarked by Rithva</code>：<code>（空）</code> ➜ **<code>瑞瑟瓦的鮮血標記</code>**
- <code>[explicit] #% increased effect of Small Passive Skills</code>：<code>（空）</code> ➜ **<code>增加#%小型天賦效果</code>**
- <code>[explicit] #% more Spell Damage while wielding a Melee Weapon</code>：<code>（空）</code> ➜ **<code>裝備近戰武器時有#%更多法術傷害</code>**
- <code>[explicit] Gain Combo from all Attack Hits</code>：<code>（空）</code> ➜ **<code>從所有攻擊擊中中獲得連擊</code>**
- <code>[explicit] Passives in Radius of Trarthan Ingenuity can be Allocated without being connected to your tree</code>：<code>（空）</code> ➜ **<code>範圍特拉特斯獨創內的天賦可以在沒有連結你的天賦樹下被配置</code>**
- <code>[explicit] Grants Greater Menace Affinity</code>：<code>（空）</code> ➜ **<code>賦予Greater Menace Affinity</code>**
- <code>[explicit] Grants Greater Resilience Affinity</code>：<code>（空）</code> ➜ **<code>賦予Greater Resilience Affinity</code>**
- <code>[explicit] +1% to Maximum Fire Resistance per Red Support Gem Socketed</code>：<code>（空）</code> ➜ **<code>每插入一顆紅色輔助寶石，最大火焰抗性+1%</code>**
- <code>[explicit] Grants Moderate Scorching Affinity</code>：<code>（空）</code> ➜ **<code>賦予Moderate Scorching Affinity</code>**
- <code>[explicit] Grants Moderate Vitae Affinity</code>：<code>（空）</code> ➜ **<code>賦予Moderate Vitae Affinity</code>**
- <code>[explicit] Grants Moderate Infernal Affinity</code>：<code>（空）</code> ➜ **<code>賦予Moderate Infernal Affinity</code>**
- <code>[explicit] Grants Moderate Aegis Affinity</code>：<code>（空）</code> ➜ **<code>賦予Moderate Aegis Affinity</code>**
- <code>[explicit] Grants Moderate Insulation Affinity</code>：<code>（空）</code> ➜ **<code>賦予Moderate Insulation Affinity</code>**
- <code>[explicit] Grants Moderate Order Affinity</code>：<code>（空）</code> ➜ **<code>賦予Moderate Order Affinity</code>**
- <code>[explicit] Grants Moderate Anemia Affinity</code>：<code>（空）</code> ➜ **<code>賦予Moderate Anemia Affinity</code>**
- <code>[explicit] Grants Moderate Charged Affinity</code>：<code>（空）</code> ➜ **<code>賦予Moderate Charged Affinity</code>**
- <code>[explicit] Physical Spell Hits inflict Bleeding</code>：<code>（空）</code> ➜ **<code>物理法術會於擊中時施加流血</code>**
- <code>[fractured] Bloodmarked by Rithva</code>：<code>（空）</code> ➜ **<code>瑞瑟瓦的鮮血標記</code>**
- <code>[fractured] Physical Spell Hits inflict Bleeding</code>：<code>（空）</code> ➜ **<code>物理法術會於擊中時施加流血</code>**
- <code>[rune] Bonded: Gain #% of Damage as Extra Chaos Damage</code>：<code>獲得等同於傷害#%的額外混沌傷害</code> ➜ **<code>命定: 獲得等同於傷害#%的額外混沌傷害</code>**

**🟢 新增 (63 项)**

- <code>[crafted] Allocates Prospero's Due</code> ➜ <code>配置普洛斯彼羅之償</code>
- <code>[crafted] Allocates Conjurer's Catalyst</code> ➜ <code>配置巫術師催化劑</code>
- <code>[explicit] Allocates Prospero's Due</code> ➜ <code>配置普洛斯彼羅之償</code>
- <code>[explicit] Allocates Conjurer's Catalyst</code> ➜ <code>配置巫術師催化劑</code>
- <code>[explicit] +# to Level of all Soul Extraction Skills</code> ➜ <code>全部靈魂抽取技能+#等級</code>
- <code>[explicit] +# to Level of all Viper Strike Skills</code> ➜ <code>全部毒蛇打擊技能+#等級</code>
- <code>[explicit] +# to Level of all Earthrend Skills</code> ➜ <code>全部裂地斬技能+#等級</code>
- <code>[explicit] +# to Level of all Blade Plunge Skills</code>
- <code>[explicit] +# to Level of all Arcane Parry Skills</code> ➜ <code>全部祕法招架技能+#等級</code>
- <code>[explicit] +# to Level of all Bloodied Blade Skills</code> ➜ <code>全部浴血之刃技能+#等級</code>
- <code>[explicit] +# to Level of all Sand Scour Skills</code> ➜ <code>全部沙塵斬技能+#等級</code>
- <code>[explicit] +# to Level of all Cyclone Skills</code> ➜ <code>全部旋風斬技能+#等級</code>
- <code>[explicit] +# to Level of all Engage Skills</code>
- <code>[explicit] +# to Level of all Rending Dash Skills</code> ➜ <code>全部風切突刺技能+#等級</code>
- <code>[explicit] +# to Level of all Perforate Skills</code> ➜ <code>全部裂地刺穿技能+#等級</code>
- <code>[explicit] +# to Level of all Charged Slash Skills</code> ➜ <code>全部充能斬技能+#等級</code>
- <code>[explicit] +# to Level of all Haemorrhage Skills</code> ➜ <code>全部弒血連斬技能+#等級</code>
- <code>[explicit] +# to Level of all Echoing Strikes Skills</code>
- <code>[explicit] +# to Level of all Worldcutter Skills</code> ➜ <code>全部滅世天切技能+#等級</code>
- <code>[explicit] +# to Level of all Slicing Winds Skills</code>
- <code>[explicit] +# to Level of all Eviscerate Skills</code> ➜ <code>全部剔骨技能+#等級</code>
- <code>[explicit] +# to Level of all Rain of Steel Skills</code> ➜ <code>全部鋼鐵暴雨技能+#等級</code>
- <code>[explicit] +# to Level of all Intimidate Skills</code>
- <code>[explicit] +# to Level of all Seething Metal Skills</code> ➜ <code>全部狂躁金屬技能+#等級</code>
- <code>[explicit] +# to Level of all Blade Conduit Skills</code> ➜ <code>全部雷刃聚導技能+#等級</code>
- <code>[explicit] +# to Level of all Shroud Skills</code> ➜ <code>全部暗影斗篷技能+#等級</code>
- <code>[explicit] +# to Level of all Poison Trap Skills</code> ➜ <code>全部劇毒陷阱技能+#等級</code>
- <code>[explicit] +# to Level of all Fire Trap Skills</code> ➜ <code>全部火焰陷阱技能+#等級</code>
- <code>[explicit] +# to Level of all Concussive Trap Skills</code> ➜ <code>全部震盪陷阱技能+#等級</code>
- <code>[explicit] +# to Level of all Freezing Trap Skills</code> ➜ <code>全部急凍陷阱技能+#等級</code>
- <code>[explicit] +# to Level of all Electrocution Trap Skills</code> ➜ <code>全部觸電陷阱技能+#等級</code>
- <code>[explicit] +# to Level of all Blood Rage Skills</code> ➜ <code>全部鮮血狂怒技能+#等級</code>
- <code>[explicit] +# to Level of all Detonate Skills</code> ➜ <code>全部引爆技能+#等級</code>
- <code>[explicit] +# to Level of all Ethereal Knives Skills</code> ➜ <code>全部虛空匕首技能+#等級</code>
- <code>[explicit] +# to Level of all Pestilent Volley Skills</code> ➜ <code>全部染疫齊射技能+#等級</code>
- <code>[explicit] +# to Level of all Blade of Night Skills</code> ➜ <code>全部夜刃技能+#等級</code>
- <code>[explicit] +# to Level of all Shadow Assault Skills</code> ➜ <code>全部潛影突襲技能+#等級</code>
- <code>[explicit] +# to Level of all Shadow Extraction Skills</code> ➜ <code>全部潛影撤離技能+#等級</code>
- <code>[explicit] +# to Level of all Whirling Blades Skills</code> ➜ <code>全部迴旋之刃技能+#等級</code>
- <code>[explicit] +# to Level of all Null Trap Skills</code> ➜ <code>全部空無陷阱技能+#等級</code>
- <code>[explicit] +# to Level of all Cluster Trap Skills</code> ➜ <code>全部集束陷阱技能+#等級</code>
- <code>[explicit] +# to Level of all Whispers of the Damned Skills</code>
- <code>[explicit] +# to Level of all Contingency Plan Skills</code> ➜ <code>全部應急計畫技能+#等級</code>
- <code>[explicit] +# to Level of all Blade Vortex Skills</code> ➜ <code>全部飛刃風暴技能+#等級</code>
- <code>[explicit] +# to Level of all Viper's Bite Skills</code> ➜ <code>全部毒蛇噬咬技能+#等級</code>
- <code>[explicit] +# to Level of all Cobra Lash Skills</code> ➜ <code>全部毒蛇鞭笞技能+#等級</code>
- <code>[explicit] +# to Level of all Scrap Collector Skills</code> ➜ <code>全部碎屑回收技能+#等級</code>
- <code>[explicit] +# to Level of all Grim Bargain Skills</code> ➜ <code>全部幽冥血契技能+#等級</code>
- <code>[explicit] +# to Level of all Cloak of Darkness Skills</code> ➜ <code>全部Cloak of Darkness技能+#等級</code>
- <code>[explicit] +# to Level of all Eclipse Skills</code>

### 🪙 通货材料变动 (static.json)

> 🟢 无内容变动

### 🔎 市集筛选变动 (filters.json)

**🟡 翻译与原文变更 (1 项)**

- <code>[type_filters] Item Category / armour.shield</code> · 文本：<code>盾</code> ➜ **<code>Any Shield</code>**
- <code>[type_filters] Item Category / armour.shield</code> · 英文原文：<code>Shield</code> ➜ **<code>Any Shield</code>**

**🟢 新增 (3 项)**

- <code>[type_filters] Item Category / armour.crestshield</code> ➜ <code>Crest Shield</code>
- <code>[type_filters] Item Category / armour.targe</code> ➜ <code>Targe</code>
- <code>[type_filters] Item Category / armour.towershield</code> ➜ <code>Tower Shield</code>

[完整差异数据](CHANGELOG.diff.json)
