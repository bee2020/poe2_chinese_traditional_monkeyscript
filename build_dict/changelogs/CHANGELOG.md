# POE2 官方交易字典最新编译报告 (CHANGELOG)

> 🕒 报告时间（北京时间）：2026/12/14 21:07:34

---

## 📊 编译结果与覆盖率指标总览

| 业务模块 | 有效总条目 | 官方台服完整对齐 | ⚠️ 待补全/保留原文 | 🌐 其他来源补全（完整 / 部分） | 🎯 字段完整率 |
| :--- | ---: | ---: | ---: | :--- | ---: |
| **🪙 通货材料** (static.json) | **662** | 662 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **🔎 市集筛选** (filters.json) | **202** | 202 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **📦 装备与暗金** (items.json) | **4369** | 0 | 🟡 10 项 | 完整 4359 / 部分 8 | **99.77%** |
| **⚡ 核心词缀** (stats.json) | **9325** | 8943 | 🟡 315 项 | 完整 67 / 部分 0 | **96.62%** |

> 已排除占位项及无可见文本项；物品按名称和基底共同统计。完整率反映字段齐备程度，不代表全部译文已验证。

---

## 📁 产物输出与引用说明

- **基础字典输出路径**：`dict/tw/`
  - `dict/tw/static.json`（通货材料：100.00% 字段完整率）
  - `dict/tw/filters.json`（市集筛选：100.00% 字段完整率）
  - `dict/tw/items.json`（装备与暗金：99.77% 字段完整率）
  - `dict/tw/stats.json`（核心词缀：96.62% 字段完整率）

---

## 🔍 待补全的装备明细清单 (10 项)

| 序号 | 分类 | 英文物品 | 待补全字段 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>accessory</code> | <code>Belmund's Bandolier Loaded Belt</code> | 名称 | 部分翻译 |
| 2 | <code>accessory</code> | <code>Reins of the Lord Scarlet Pendant</code> | 名称 | 部分翻译 |
| 3 | <code>armour</code> | <code>Forbidden Gaze Chain Tiara</code> | 名称 | 部分翻译 |
| 4 | <code>currency</code> | <code>Aldur's Legacy</code> | 基底 | 缺失或保留原文 |
| 5 | <code>flask</code> | <code>Cradle of Blood Anemic Flask</code> | 名称 | 部分翻译 |
| 6 | <code>gem</code> | <code>Cloak of Darkness</code> | 基底 | 缺失或保留原文 |
| 7 | <code>weapon</code> | <code>Penance Conscripted Instrument</code> | 名称 | 部分翻译 |
| 8 | <code>weapon</code> | <code>Sable Edge Covetous Blade</code> | 名称 | 部分翻译 |
| 9 | <code>weapon</code> | <code>Guiding Palm Shrine Sceptre (Legacy)</code> | 名称 | 部分翻译 |
| 10 | <code>weapon</code> | <code>Belmund's Bane Winged Dagger</code> | 名称 | 部分翻译 |

---

## 🔍 待核对的核心词缀明细清单 (315 条)

| 序号 | 词缀分类 | 机器 ID | 英文词缀原文 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>explicit</code> | <code>explicit.forgemarked&#124;10</code> | <code>Forgemark (Jewel)</code> | 缺失或保留原文 |
| 2 | <code>explicit</code> | <code>explicit.forgemarked&#124;11</code> | <code>Bloodmarked by Komaki</code> | 缺失或保留原文 |
| 3 | <code>explicit</code> | <code>explicit.forgemarked&#124;12</code> | <code>Bloodmarked by Eldra</code> | 缺失或保留原文 |
| 4 | <code>explicit</code> | <code>explicit.forgemarked&#124;13</code> | <code>Bloodmarked by Rithva</code> | 缺失或保留原文 |
| 5 | <code>explicit</code> | <code>explicit.forgemarked&#124;14</code> | <code>Bloodmarked by Sevira (Jewellery)</code> | 缺失或保留原文 |
| 6 | <code>explicit</code> | <code>explicit.forgemarked&#124;19</code> | <code>Upgrading Forgemark (Jewellery)</code> | 缺失或保留原文 |
| 7 | <code>explicit</code> | <code>explicit.forgemarked&#124;2</code> | <code>Greater Forgemark (Weapons)</code> | 缺失或保留原文 |
| 8 | <code>explicit</code> | <code>explicit.forgemarked&#124;3</code> | <code>Perfect Forgemark (Weapons)</code> | 缺失或保留原文 |
| 9 | <code>explicit</code> | <code>explicit.forgemarked&#124;8</code> | <code>Greater Forgemark (Jewellery)</code> | 缺失或保留原文 |
| 10 | <code>explicit</code> | <code>explicit.stat_101185621</code> | <code>Trigger Accelerated Growth when you Drench an enemy</code> | 缺失或保留原文 |
| 11 | <code>explicit</code> | <code>explicit.stat_1094683419</code> | <code>Skills which can be boosted by Elemental Ground Surfaces can also be Boosted by Blood Ground</code> | 缺失或保留原文 |
| 12 | <code>explicit</code> | <code>explicit.stat_1138742368</code> | <code>Increases and Reductions to Light Radius also apply to Area of Effect at #% of their value</code> | 缺失或保留原文 |
| 13 | <code>explicit</code> | <code>explicit.stat_1161309333</code> | <code>Sword Skills Convert #% of Physical Damage to Chaos Damage</code> | 缺失或保留原文 |
| 14 | <code>explicit</code> | <code>explicit.stat_1292410993</code> | <code>#% increased effect of Small Passive Skills</code> | 缺失或保留原文 |
| 15 | <code>explicit</code> | <code>explicit.stat_1356088065</code> | <code>#% chance for Recouped Life or Mana to have #% increased Recoup Speed</code> | 缺失或保留原文 |
| 16 | <code>explicit</code> | <code>explicit.stat_1374233449</code> | <code>Trigger Blood Nova when you use a Life Flask</code> | 缺失或保留原文 |
| 17 | <code>explicit</code> | <code>explicit.stat_1400313697</code> | <code>Increases and Reductions to  Cold and Lightning Damage in Radius are transformed to apply to Fire Damage</code> | 缺失或保留原文 |
| 18 | <code>explicit</code> | <code>explicit.stat_1427421137</code> | <code>Enemies in your Storms have #% to all Elemental Resistances</code> | 缺失或保留原文 |
| 19 | <code>explicit</code> | <code>explicit.stat_1471804875</code> | <code>#% more Spell Damage while wielding a Melee Weapon</code> | 缺失或保留原文 |
| 20 | <code>explicit</code> | <code>explicit.stat_1482706356</code> | <code>Inactive Ammunition Skills Overload a bolt every second</code> | 缺失或保留原文 |
| 21 | <code>explicit</code> | <code>explicit.stat_1516616862</code> | <code>Walking Calamity remains active in Werewolf and Wyvern Forms</code> | 缺失或保留原文 |
| 22 | <code>explicit</code> | <code>explicit.stat_1549421412</code> | <code>Trigger Flesh Chunks on kill</code> | 缺失或保留原文 |
| 23 | <code>explicit</code> | <code>explicit.stat_1571939898</code> | <code>Skills have #% chance to not expend their Cooldowns when used</code> | 缺失或保留原文 |
| 24 | <code>explicit</code> | <code>explicit.stat_1574835914</code> | <code>Losing Life causes you to gain that much Corrupted Blood</code> | 缺失或保留原文 |
| 25 | <code>explicit</code> | <code>explicit.stat_1687542781</code> | <code>Notable Passive Skills in Radius also grant #% to Lightning Resistance</code> | 缺失或保留原文 |
| 26 | <code>explicit</code> | <code>explicit.stat_1855381243</code> | <code>#% increased Damage over Time per 100 maximum Life</code> | 缺失或保留原文 |
| 27 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;10</code> | <code>Grants Lesser Elusion Affinity</code> | 缺失或保留原文 |
| 28 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;14</code> | <code>Grants Lesser Influence Affinity</code> | 缺失或保留原文 |
| 29 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;16</code> | <code>Grants Lesser Arcana Affinity</code> | 缺失或保留原文 |
| 30 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;17</code> | <code>Grants Lesser Defiance Affinity</code> | 缺失或保留原文 |
| 31 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;2</code> | <code>Grants Lesser Glacial Affinity</code> | 缺失或保留原文 |
| 32 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;6</code> | <code>Grants Lesser Leadership Affinity</code> | 缺失或保留原文 |
| 33 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;8</code> | <code>Grants Lesser Anima Affinity</code> | 缺失或保留原文 |
| 34 | <code>explicit</code> | <code>explicit.stat_1867725690</code> | <code>Hits with this Weapon have #% chance to Trigger Molten Shower per 25 Strength</code> | 缺失或保留原文 |
| 35 | <code>explicit</code> | <code>explicit.stat_1870879728</code> | <code>Deflecting grants a Frenzy Charge if you haven't Deflected Recently</code> | 缺失或保留原文 |
| 36 | <code>explicit</code> | <code>explicit.stat_1926991362</code> | <code>Warcries inflict Blind</code> | 缺失或保留原文 |
| 37 | <code>explicit</code> | <code>explicit.stat_1929400924</code> | <code>Targets you have Extracted Impale from cannot ever recover life</code> | 缺失或保留原文 |
| 38 | <code>explicit</code> | <code>explicit.stat_1969228249</code> | <code>#% increased Decay inflicted per 100 maximum Life</code> | 缺失或保留原文 |
| 39 | <code>explicit</code> | <code>explicit.stat_2055963604</code> | <code>#% increased Attack Speed while Leeching</code> | 缺失或保留原文 |
| 40 | <code>explicit</code> | <code>explicit.stat_2075618365</code> | <code>#% increased Spell Damage per 10 Unreserved Spirit</code> | 缺失或保留原文 |
| 41 | <code>explicit</code> | <code>explicit.stat_2083919829</code> | <code>Trigger Elemental Discharge when you Consume Ignite</code> | 缺失或保留原文 |
| 42 | <code>explicit</code> | <code>explicit.stat_2103621252</code> | <code>Eat a Soul when you Hit a Unique Enemy, no more than once every second</code> | 缺失或保留原文 |
| 43 | <code>explicit</code> | <code>explicit.stat_2256799691</code> | <code>Enemies killed with this Weapon explode, dealing #% of their maximum Life as Physical Damage per Impale on them to targets within 2 metres</code> | 缺失或保留原文 |
| 44 | <code>explicit</code> | <code>explicit.stat_227374493</code> | <code>#% increased Movement Speed Penalty while Readied</code> | 缺失或保留原文 |
| 45 | <code>explicit</code> | <code>explicit.stat_2274473678</code> | <code>Gain Combo from all Attack Hits</code> | 缺失或保留原文 |
| 46 | <code>explicit</code> | <code>explicit.stat_2316395378</code> | <code>Gain 1 Entropic Wasting every # seconds if you haven't Perfectly Timed a Skill Recently</code> | 缺失或保留原文 |
| 47 | <code>explicit</code> | <code>explicit.stat_2352969338</code> | <code>Opening Blows Leech #% of Physical Attack Damage as Life</code> | 缺失或保留原文 |
| 48 | <code>explicit</code> | <code>explicit.stat_2422708892&#124;14793</code> | <code>Passives in Radius of Embrace the Night can be Allocated without being connected to your tree</code> | 缺失或保留原文 |
| 49 | <code>explicit</code> | <code>explicit.stat_2422708892&#124;33255</code> | <code>Passives in Radius of Emergency Aid can be Allocated without being connected to your tree</code> | 缺失或保留原文 |
| 50 | <code>explicit</code> | <code>explicit.stat_2422708892&#124;33420</code> | <code>Passives in Radius of Trarthan Ingenuity can be Allocated without being connected to your tree</code> | 缺失或保留原文 |
| 51 | <code>explicit</code> | <code>explicit.stat_2422708892&#124;55208</code> | <code>Passives in Radius of Arcane Archery can be Allocated without being connected to your tree</code> | 缺失或保留原文 |
| 52 | <code>explicit</code> | <code>explicit.stat_2422708892&#124;59451</code> | <code>Passives in Radius of Withering Disintegration can be Allocated without being connected to your tree</code> | 缺失或保留原文 |
| 53 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;10</code> | <code>Grants Greater Elusion Affinity</code> | 缺失或保留原文 |
| 54 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;11</code> | <code>Grants Greater Aegis Affinity</code> | 缺失或保留原文 |
| 55 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;12</code> | <code>Grants Greater Menace Affinity</code> | 缺失或保留原文 |
| 56 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;13</code> | <code>Grants Greater Agility Affinity</code> | 缺失或保留原文 |
| 57 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;14</code> | <code>Grants Greater Influence Affinity</code> | 缺失或保留原文 |
| 58 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;15</code> | <code>Grants Greater Assault Affinity</code> | 缺失或保留原文 |
| 59 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;16</code> | <code>Grants Greater Arcana Affinity</code> | 缺失或保留原文 |
| 60 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;17</code> | <code>Grants Greater Defiance Affinity</code> | 缺失或保留原文 |
| 61 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;18</code> | <code>Grants Greater Wasting Affinity</code> | 缺失或保留原文 |
| 62 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;19</code> | <code>Grants Greater Bewitchment Affinity</code> | 缺失或保留原文 |
| 63 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;2</code> | <code>Grants Greater Glacial Affinity</code> | 缺失或保留原文 |
| 64 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;3</code> | <code>Grants Greater Fulmination Affinity</code> | 缺失或保留原文 |
| 65 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;4</code> | <code>Grants Greater Entropy Affinity</code> | 缺失或保留原文 |
| 66 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;5</code> | <code>Grants Greater Impact Affinity</code> | 缺失或保留原文 |
| 67 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;6</code> | <code>Grants Greater Leadership Affinity</code> | 缺失或保留原文 |
| 68 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;7</code> | <code>Grants Greater Vitae Affinity</code> | 缺失或保留原文 |
| 69 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;8</code> | <code>Grants Greater Anima Affinity</code> | 缺失或保留原文 |
| 70 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;9</code> | <code>Grants Greater Resilience Affinity</code> | 缺失或保留原文 |
| 71 | <code>explicit</code> | <code>explicit.stat_2606784727</code> | <code>On Freezing Enemies create Chilled Ground</code> | 缺失或保留原文 |
| 72 | <code>explicit</code> | <code>explicit.stat_2684397842</code> | <code>Take # Chaos Damage per second per Entropic Wasting while not on Low Life</code> | 缺失或保留原文 |
| 73 | <code>explicit</code> | <code>explicit.stat_2712223935</code> | <code>#% reduced Armour Break taken</code> | 缺失或保留原文 |
| 74 | <code>explicit</code> | <code>explicit.stat_2853293879</code> | <code>Lose all Entropic Wasting when you Perfectly Time a Skill</code> | 缺失或保留原文 |
| 75 | <code>explicit</code> | <code>explicit.stat_2880392358</code> | <code>Invocated Spells deal #% increased Damage</code> | 缺失或保留原文 |
| 76 | <code>explicit</code> | <code>explicit.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 77 | <code>explicit</code> | <code>explicit.stat_2951841104</code> | <code>Shrine Buffs you gain become Vampiric Shrine Buffs</code> | 缺失或保留原文 |
| 78 | <code>explicit</code> | <code>explicit.stat_2954116742&#124;10201</code> | <code>Allocates Short Temper</code> | 缺失或保留原文 |
| 79 | <code>explicit</code> | <code>explicit.stat_2954116742&#124;23685</code> | <code>Allocates Emergency Cork</code> | 缺失或保留原文 |
| 80 | <code>explicit</code> | <code>explicit.stat_2954116742&#124;44322</code> | <code>Allocates Substitution</code> | 缺失或保留原文 |
| 81 | <code>explicit</code> | <code>explicit.stat_2957328852</code> | <code>Your Strikes are Vampirically Boosted once every 6 seconds</code> | 缺失或保留原文 |
| 82 | <code>explicit</code> | <code>explicit.stat_2976823491</code> | <code>Inflict Haunted for # second on Blinding an enemy</code> | 缺失或保留原文 |
| 83 | <code>explicit</code> | <code>explicit.stat_3114348029</code> | <code>Spend an Endurance Charge if able when you Slam to Trigger Crater</code> | 缺失或保留原文 |
| 84 | <code>explicit</code> | <code>explicit.stat_3201613524</code> | <code>Grants Skill: Withering Presence</code> | 缺失或保留原文 |
| 85 | <code>explicit</code> | <code>explicit.stat_3348123876</code> | <code>#% of Elemental Damage taken Recouped as Life</code> | 缺失或保留原文 |
| 86 | <code>explicit</code> | <code>explicit.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 87 | <code>explicit</code> | <code>explicit.stat_3386654651</code> | <code>Hits with this Weapon Impale</code> | 缺失或保留原文 |
| 88 | <code>explicit</code> | <code>explicit.stat_3419511257</code> | <code>Break #% of Armour on Heavy Stunning an Enemy</code> | 缺失或保留原文 |
| 89 | <code>explicit</code> | <code>explicit.stat_3471964705</code> | <code>Lunar Blessing remains active in Bear and Wyvern Forms</code> | 缺失或保留原文 |
| 90 | <code>explicit</code> | <code>explicit.stat_3481131474</code> | <code>+1% to Maximum Cold Resistance per Blue Support Gem Socketed</code> | 缺失或保留原文 |
| 91 | <code>explicit</code> | <code>explicit.stat_3504276588</code> | <code>Trigger Suspend in Time on casting a Spell</code> | 缺失或保留原文 |
| 92 | <code>explicit</code> | <code>explicit.stat_3614871769</code> | <code>DNT-UNUSED Life Recovery from Flasks applies to Runic Ward instead during Effect</code> | 缺失或保留原文 |
| 93 | <code>explicit</code> | <code>explicit.stat_3710790978</code> | <code>Invocated Spells deal #% more Damage</code> | 缺失或保留原文 |
| 94 | <code>explicit</code> | <code>explicit.stat_3762412853</code> | <code>Attacks with this Weapon Penetrate #% Chaos Resistance</code> | 缺失或保留原文 |
| 95 | <code>explicit</code> | <code>explicit.stat_3793216008</code> | <code>Pinned you inflict on Rare or Unique targets can be Consumed # time before being removed</code> | 缺失或保留原文 |
| 96 | <code>explicit</code> | <code>explicit.stat_3799657280</code> | <code>Skills which leap into the air Trigger Thunderous Impact when you land</code> | 缺失或保留原文 |
| 97 | <code>explicit</code> | <code>explicit.stat_3810671395</code> | <code>+1% to Maximum Fire Resistance per Red Support Gem Socketed</code> | 缺失或保留原文 |
| 98 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;34</code> | <code>Indomitable Will</code> | 缺失或保留原文 |
| 99 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;35</code> | <code>Arcane Archery</code> | 缺失或保留原文 |
| 100 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;36</code> | <code>Embrace the Night</code> | 缺失或保留原文 |
| 101 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;37</code> | <code>Trarthan Rebellion Technique</code> | 缺失或保留原文 |
| 102 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;38</code> | <code>Emergency Aid</code> | 缺失或保留原文 |
| 103 | <code>explicit</code> | <code>explicit.stat_3834562438</code> | <code>Gain # Darkness on Hit with Chaos Skills</code> | 缺失或保留原文 |
| 104 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;1</code> | <code>Grants Moderate Molten Affinity</code> | 缺失或保留原文 |
| 105 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;13</code> | <code>Grants Moderate Subdual Affinity</code> | 缺失或保留原文 |
| 106 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;16</code> | <code>Grants Moderate Root Affinity</code> | 缺失或保留原文 |
| 107 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;17</code> | <code>Grants Moderate Leadership Affinity</code> | 缺失或保留原文 |
| 108 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;2</code> | <code>Grants Moderate Scorching Affinity</code> | 缺失或保留原文 |
| 109 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;21</code> | <code>Grants Moderate Vitae Affinity</code> | 缺失或保留原文 |
| 110 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;22</code> | <code>Grants Moderate Thirst Affinity</code> | 缺失或保留原文 |
| 111 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;23</code> | <code>Grants Moderate Hunger Affinity</code> | 缺失或保留原文 |
| 112 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;25</code> | <code>Grants Moderate Anima Affinity</code> | 缺失或保留原文 |
| 113 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;26</code> | <code>Grants Moderate Welling Affinity</code> | 缺失或保留原文 |
| 114 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;27</code> | <code>Grants Moderate Satiety Affinity</code> | 缺失或保留原文 |
| 115 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;28</code> | <code>Grants Moderate Resilience Affinity</code> | 缺失或保留原文 |
| 116 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;29</code> | <code>Grants Moderate Elusion Affinity</code> | 缺失或保留原文 |
| 117 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;3</code> | <code>Grants Moderate Infernal Affinity</code> | 缺失或保留原文 |
| 118 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;30</code> | <code>Grants Moderate Aegis Affinity</code> | 缺失或保留原文 |
| 119 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;32</code> | <code>Grants Moderate Marksman Affinity</code> | 缺失或保留原文 |
| 120 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;33</code> | <code>Grants Moderate Reaper Affinity</code> | 缺失或保留原文 |
| 121 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;34</code> | <code>Grants Moderate Skulking Affinity</code> | 缺失或保留原文 |
| 122 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;36</code> | <code>Grants Moderate Tumble Affinity</code> | 缺失或保留原文 |
| 123 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;37</code> | <code>Grants Moderate Alacrity Affinity</code> | 缺失或保留原文 |
| 124 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;38</code> | <code>Grants Moderate Influence Affinity</code> | 缺失或保留原文 |
| 125 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;4</code> | <code>Grants Moderate Glacial Affinity</code> | 缺失或保留原文 |
| 126 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;43</code> | <code>Grants Moderate Berserk Affinity</code> | 缺失或保留原文 |
| 127 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;45</code> | <code>Grants Moderate Boast Affinity</code> | 缺失或保留原文 |
| 128 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;46</code> | <code>Grants Moderate Monument Affinity</code> | 缺失或保留原文 |
| 129 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;47</code> | <code>Grants Moderate Siege Affinity</code> | 缺失或保留原文 |
| 130 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;48</code> | <code>Grants Moderate Slinger Affinity</code> | 缺失或保留原文 |
| 131 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;50</code> | <code>Grants Moderate Principle Affinity</code> | 缺失或保留原文 |
| 132 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;51</code> | <code>Grants Moderate Dispersion Affinity</code> | 缺失或保留原文 |
| 133 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;52</code> | <code>Grants Moderate Insulation Affinity</code> | 缺失或保留原文 |
| 134 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;54</code> | <code>Grants Moderate Order Affinity</code> | 缺失或保留原文 |
| 135 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;55</code> | <code>Grants Moderate Virulence Affinity</code> | 缺失或保留原文 |
| 136 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;56</code> | <code>Grants Moderate Anemia Affinity</code> | 缺失或保留原文 |
| 137 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;57</code> | <code>Grants Moderate Bewitchment Affinity</code> | 缺失或保留原文 |
| 138 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;58</code> | <code>Grants Moderate Ruination Affinity</code> | 缺失或保留原文 |
| 139 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;7</code> | <code>Grants Moderate Fulmination Affinity</code> | 缺失或保留原文 |
| 140 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;8</code> | <code>Grants Moderate Static Affinity</code> | 缺失或保留原文 |
| 141 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;9</code> | <code>Grants Moderate Charged Affinity</code> | 缺失或保留原文 |
| 142 | <code>explicit</code> | <code>explicit.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 143 | <code>explicit</code> | <code>explicit.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 144 | <code>explicit</code> | <code>explicit.stat_4055634389</code> | <code>Minions deal #% increased Damage per 100 of your maximum Life</code> | 缺失或保留原文 |
| 145 | <code>explicit</code> | <code>explicit.stat_4097332380</code> | <code>Trigger Engulf In Darkness on Hit with Chaos Skills</code> | 缺失或保留原文 |
| 146 | <code>explicit</code> | <code>explicit.stat_4101210464</code> | <code>Trigger Skittering Stone on Slam</code> | 缺失或保留原文 |
| 147 | <code>explicit</code> | <code>explicit.stat_4116806996</code> | <code>Extracting Impales causes you to recover #% of Extracted damage as life over 4 seconds</code> | 缺失或保留原文 |
| 148 | <code>explicit</code> | <code>explicit.stat_4155166839</code> | <code>+1% to Maximum Lightning Resistance per Green Support Gem Socketed</code> | 缺失或保留原文 |
| 149 | <code>explicit</code> | <code>explicit.stat_4172329735</code> | <code>Trigger Ice Fragments when you Hit a Frozen enemy</code> | 缺失或保留原文 |
| 150 | <code>explicit</code> | <code>explicit.stat_4191816293</code> | <code>#% increased Mana Regeneration Rate per 10 Reserved Spirit</code> | 缺失或保留原文 |
| 151 | <code>explicit</code> | <code>explicit.stat_4224337800</code> | <code>Life Leech effects are not removed when Unreserved Life is Filled</code> | 缺失或保留原文 |
| 152 | <code>explicit</code> | <code>explicit.stat_4239475342</code> | <code>Minions have #% increased Critical Hit Chance per 100 of your maximum Life</code> | 缺失或保留原文 |
| 153 | <code>explicit</code> | <code>explicit.stat_4272554393</code> | <code>Inflicts Corrupted Blood equal to #% of Physical Hit Damage</code> | 缺失或保留原文 |
| 154 | <code>explicit</code> | <code>explicit.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 155 | <code>explicit</code> | <code>explicit.stat_482932755</code> | <code>#% increased additional Life Loss from Corrupted Blood</code> | 缺失或保留原文 |
| 156 | <code>explicit</code> | <code>explicit.stat_608798325</code> | <code>Spend a Power Charge if able when you Hit an enemy to Trigger Moonbeams</code> | 缺失或保留原文 |
| 157 | <code>explicit</code> | <code>explicit.stat_623135279</code> | <code>When Corrupted Blood reaches half your maximum Life, remove it to gain Petrified Blood</code> | 缺失或保留原文 |
| 158 | <code>explicit</code> | <code>explicit.stat_650991853</code> | <code>Skills can build and retain Combo regardless of Weapon Set</code> | 缺失或保留原文 |
| 159 | <code>explicit</code> | <code>explicit.stat_679019978</code> | <code>#% of Damage is taken from Mana before Life while not on Low Mana</code> | 缺失或保留原文 |
| 160 | <code>explicit</code> | <code>explicit.stat_784771706</code> | <code>Trigger Toxic Pustule when you Poison an enemy</code> | 缺失或保留原文 |
| 161 | <code>explicit</code> | <code>explicit.stat_860496443</code> | <code>Physical Spell Hits inflict Bleeding</code> | 缺失或保留原文 |
| 162 | <code>explicit</code> | <code>explicit.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 163 | <code>implicit</code> | <code>implicit.stat_2515915065</code> | <code>Fangs of Agnar inflicts Bleeding</code> | 缺失或保留原文 |
| 164 | <code>implicit</code> | <code>implicit.stat_3324146951</code> | <code>Your Sand Disks deal #% more Damage against Frozen enemies</code> | 缺失或保留原文 |
| 165 | <code>implicit</code> | <code>implicit.stat_3691641145</code> | <code>#% increased Damage taken</code> | 缺失或保留原文 |
| 166 | <code>implicit</code> | <code>implicit.stat_955611304</code> | <code>Maintain Ready Stance when you Parry</code> | 缺失或保留原文 |
| 167 | <code>fractured</code> | <code>fractured.forgemarked&#124;11</code> | <code>Bloodmarked by Komaki</code> | 缺失或保留原文 |
| 168 | <code>fractured</code> | <code>fractured.forgemarked&#124;2</code> | <code>Greater Forgemark (Weapons)</code> | 缺失或保留原文 |
| 169 | <code>fractured</code> | <code>fractured.stat_101185621</code> | <code>Trigger Accelerated Growth when you Drench an enemy</code> | 缺失或保留原文 |
| 170 | <code>fractured</code> | <code>fractured.stat_1094683419</code> | <code>Skills which can be boosted by Elemental Ground Surfaces can also be Boosted by Blood Ground</code> | 缺失或保留原文 |
| 171 | <code>fractured</code> | <code>fractured.stat_1374233449</code> | <code>Trigger Blood Nova when you use a Life Flask</code> | 缺失或保留原文 |
| 172 | <code>fractured</code> | <code>fractured.stat_1427421137</code> | <code>Enemies in your Storms have #% to all Elemental Resistances</code> | 缺失或保留原文 |
| 173 | <code>fractured</code> | <code>fractured.stat_1516616862</code> | <code>Walking Calamity remains active in Werewolf and Wyvern Forms</code> | 缺失或保留原文 |
| 174 | <code>fractured</code> | <code>fractured.stat_1549421412</code> | <code>Trigger Flesh Chunks on kill</code> | 缺失或保留原文 |
| 175 | <code>fractured</code> | <code>fractured.stat_1926991362</code> | <code>Warcries inflict Blind</code> | 缺失或保留原文 |
| 176 | <code>fractured</code> | <code>fractured.stat_2083919829</code> | <code>Trigger Elemental Discharge when you Consume Ignite</code> | 缺失或保留原文 |
| 177 | <code>fractured</code> | <code>fractured.stat_2352969338</code> | <code>Opening Blows Leech #% of Physical Attack Damage as Life</code> | 缺失或保留原文 |
| 178 | <code>fractured</code> | <code>fractured.stat_2712223935</code> | <code>#% reduced Armour Break taken</code> | 缺失或保留原文 |
| 179 | <code>fractured</code> | <code>fractured.stat_2951841104</code> | <code>Shrine Buffs you gain become Vampiric Shrine Buffs</code> | 缺失或保留原文 |
| 180 | <code>fractured</code> | <code>fractured.stat_2976823491</code> | <code>Inflict Haunted for # second on Blinding an enemy</code> | 缺失或保留原文 |
| 181 | <code>fractured</code> | <code>fractured.stat_3114348029</code> | <code>Spend an Endurance Charge if able when you Slam to Trigger Crater</code> | 缺失或保留原文 |
| 182 | <code>fractured</code> | <code>fractured.stat_3201613524</code> | <code>Grants Skill: Withering Presence</code> | 缺失或保留原文 |
| 183 | <code>fractured</code> | <code>fractured.stat_3348123876</code> | <code>#% of Elemental Damage taken Recouped as Life</code> | 缺失或保留原文 |
| 184 | <code>fractured</code> | <code>fractured.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 185 | <code>fractured</code> | <code>fractured.stat_3419511257</code> | <code>Break #% of Armour on Heavy Stunning an Enemy</code> | 缺失或保留原文 |
| 186 | <code>fractured</code> | <code>fractured.stat_3471964705</code> | <code>Lunar Blessing remains active in Bear and Wyvern Forms</code> | 缺失或保留原文 |
| 187 | <code>fractured</code> | <code>fractured.stat_3793216008</code> | <code>Pinned you inflict on Rare or Unique targets can be Consumed # time before being removed</code> | 缺失或保留原文 |
| 188 | <code>fractured</code> | <code>fractured.stat_3834562438</code> | <code>Gain # Darkness on Hit with Chaos Skills</code> | 缺失或保留原文 |
| 189 | <code>fractured</code> | <code>fractured.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 190 | <code>fractured</code> | <code>fractured.stat_4097332380</code> | <code>Trigger Engulf In Darkness on Hit with Chaos Skills</code> | 缺失或保留原文 |
| 191 | <code>fractured</code> | <code>fractured.stat_4101210464</code> | <code>Trigger Skittering Stone on Slam</code> | 缺失或保留原文 |
| 192 | <code>fractured</code> | <code>fractured.stat_4172329735</code> | <code>Trigger Ice Fragments when you Hit a Frozen enemy</code> | 缺失或保留原文 |
| 193 | <code>fractured</code> | <code>fractured.stat_4272554393</code> | <code>Inflicts Corrupted Blood equal to #% of Physical Hit Damage</code> | 缺失或保留原文 |
| 194 | <code>fractured</code> | <code>fractured.stat_608798325</code> | <code>Spend a Power Charge if able when you Hit an enemy to Trigger Moonbeams</code> | 缺失或保留原文 |
| 195 | <code>fractured</code> | <code>fractured.stat_784771706</code> | <code>Trigger Toxic Pustule when you Poison an enemy</code> | 缺失或保留原文 |
| 196 | <code>fractured</code> | <code>fractured.stat_860496443</code> | <code>Physical Spell Hits inflict Bleeding</code> | 缺失或保留原文 |
| 197 | <code>crafted</code> | <code>crafted.stat_1400313697</code> | <code>Increases and Reductions to  Cold and Lightning Damage in Radius are transformed to apply to Fire Damage</code> | 缺失或保留原文 |
| 198 | <code>crafted</code> | <code>crafted.stat_1687542781</code> | <code>Notable Passive Skills in Radius also grant #% to Lightning Resistance</code> | 缺失或保留原文 |
| 199 | <code>crafted</code> | <code>crafted.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 200 | <code>crafted</code> | <code>crafted.stat_2954116742&#124;10201</code> | <code>Allocates Short Temper</code> | 缺失或保留原文 |
| 201 | <code>crafted</code> | <code>crafted.stat_2954116742&#124;23685</code> | <code>Allocates Emergency Cork</code> | 缺失或保留原文 |
| 202 | <code>crafted</code> | <code>crafted.stat_2954116742&#124;44322</code> | <code>Allocates Substitution</code> | 缺失或保留原文 |
| 203 | <code>crafted</code> | <code>crafted.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 204 | <code>crafted</code> | <code>crafted.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 205 | <code>crafted</code> | <code>crafted.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 206 | <code>crafted</code> | <code>crafted.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 207 | <code>crafted</code> | <code>crafted.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 208 | <code>enchant</code> | <code>enchant.stat_1030618737</code> | <code>When stealing #, instead gain a random Rare Monster Modifier for 20 seconds</code> | 缺失或保留原文 |
| 209 | <code>enchant</code> | <code>enchant.stat_1263439668</code> | <code>When stealing #, instead gain a random Shrine buff for 20 seconds</code> | 缺失或保留原文 |
| 210 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;10048</code> | <code>Allocates Greatsword</code> | 缺失或保留原文 |
| 211 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;10201</code> | <code>Allocates Short Temper</code> | 缺失或保留原文 |
| 212 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;11645</code> | <code>Allocates Glaciated</code> | 缺失或保留原文 |
| 213 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;1403</code> | <code>Allocates Mechanical Genius</code> | 缺失或保留原文 |
| 214 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;143</code> | <code>Allocates Blackfire Brew</code> | 缺失或保留原文 |
| 215 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;14559</code> | <code>Allocates Prospero's Due</code> | 缺失或保留原文 |
| 216 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;1466</code> | <code>Allocates Clawed Hammer</code> | 缺失或保留原文 |
| 217 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;14865</code> | <code>Allocates Grandstanding</code> | 缺失或保留原文 |
| 218 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;15435</code> | <code>Allocates Perpetual Motion</code> | 缺失或保留原文 |
| 219 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;15740</code> | <code>Allocates Conjurer's Cocktail</code> | 缺失或保留原文 |
| 220 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;1594</code> | <code>Allocates Spring Forest</code> | 缺失或保留原文 |
| 221 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;16330</code> | <code>Allocates A Thirst for More</code> | 缺失或保留原文 |
| 222 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;16820</code> | <code>Allocates Heart of the Brave</code> | 缺失或保留原文 |
| 223 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;19195</code> | <code>Allocates Grounded Chalice</code> | 缺失或保留原文 |
| 224 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;20827</code> | <code>Allocates Full Counter</code> | 缺失或保留原文 |
| 225 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;23537</code> | <code>Allocates Champion of Theopolis</code> | 缺失或保留原文 |
| 226 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;23557</code> | <code>Allocates Tawhoa's Overgrowth</code> | 缺失或保留原文 |
| 227 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;23685</code> | <code>Allocates Emergency Cork</code> | 缺失或保留原文 |
| 228 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;23935</code> | <code>Allocates Hinekora's Fury</code> | 缺失或保留原文 |
| 229 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;24344</code> | <code>Allocates Viridi's Will</code> | 缺失或保留原文 |
| 230 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;26278</code> | <code>Allocates Giants Bellow</code> | 缺失或保留原文 |
| 231 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;28195</code> | <code>Allocates Potent Port</code> | 缺失或保留原文 |
| 232 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;29274</code> | <code>Allocates Strong Brew</code> | 缺失或保留原文 |
| 233 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;29530</code> | <code>Allocates Solaris' Wrath</code> | 缺失或保留原文 |
| 234 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;29726</code> | <code>Allocates Catalytic Trigger</code> | 缺失或保留原文 |
| 235 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;31356</code> | <code>Allocates Avalanche</code> | 缺失或保留原文 |
| 236 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;31755</code> | <code>Allocates Vivisection</code> | 缺失或保留原文 |
| 237 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;32094</code> | <code>Allocates Congelation</code> | 缺失或保留原文 |
| 238 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;32979</code> | <code>Allocates Blademaster</code> | 缺失或保留原文 |
| 239 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;33755</code> | <code>Allocates Instilled Venom</code> | 缺失或保留原文 |
| 240 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;35220</code> | <code>Allocates Ruination</code> | 缺失或保留原文 |
| 241 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;35356</code> | <code>Allocates Conjurer's Catalyst</code> | 缺失或保留原文 |
| 242 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;3608</code> | <code>Allocates Battle Dance</code> | 缺失或保留原文 |
| 243 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;36776</code> | <code>Allocates Veil Beyond Death</code> | 缺失或保留原文 |
| 244 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;40904</code> | <code>Allocates Vastiri Storm</code> | 缺失或保留原文 |
| 245 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;40926</code> | <code>Allocates Despoliation</code> | 缺失或保留原文 |
| 246 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;44322</code> | <code>Allocates Substitution</code> | 缺失或保留原文 |
| 247 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;44914</code> | <code>Allocates Eye for Trouble</code> | 缺失或保留原文 |
| 248 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;47490</code> | <code>Allocates For Honour</code> | 缺失或保留原文 |
| 249 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;47569</code> | <code>Allocates A Debt to Darkness</code> | 缺失或保留原文 |
| 250 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;47994</code> | <code>Allocates Careful Planning</code> | 缺失或保留原文 |
| 251 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;4914</code> | <code>Allocates Deep Chalice</code> | 缺失或保留原文 |
| 252 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;49467</code> | <code>Allocates Vampiric Embrace</code> | 缺失或保留原文 |
| 253 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;49770</code> | <code>Allocates Blade Transistor</code> | 缺失或保留原文 |
| 254 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;50362</code> | <code>Allocates Spring Well</code> | 缺失或保留原文 |
| 255 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;5207</code> | <code>Allocates Dissimulation</code> | 缺失或保留原文 |
| 256 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;52308</code> | <code>Allocates Ready to Strike</code> | 缺失或保留原文 |
| 257 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;52880</code> | <code>Allocates Vampiric Transfusion</code> | 缺失或保留原文 |
| 258 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;52977</code> | <code>Allocates Excruciation</code> | 缺失或保留原文 |
| 259 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;53237</code> | <code>Allocates Bladekeeper</code> | 缺失或保留原文 |
| 260 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;53287</code> | <code>Allocates Engineering Enigma</code> | 缺失或保留原文 |
| 261 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;53600</code> | <code>Allocates Throne of Blades</code> | 缺失或保留原文 |
| 262 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;53835</code> | <code>Allocates Lunaris' Despair</code> | 缺失或保留原文 |
| 263 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;54425</code> | <code>Allocates Celestial Concoction</code> | 缺失或保留原文 |
| 264 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;54603</code> | <code>Allocates Cataclysm</code> | 缺失或保留原文 |
| 265 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;55114</code> | <code>Allocates Specialty Sapper</code> | 缺失或保留原文 |
| 266 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;55449</code> | <code>Allocates Stopping Power</code> | 缺失或保留原文 |
| 267 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;55982</code> | <code>Allocates Necrosectomy</code> | 缺失或保留原文 |
| 268 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;56156</code> | <code>Allocates Tempered Chalice</code> | 缺失或保留原文 |
| 269 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;5660</code> | <code>Allocates Hinekora's Protection</code> | 缺失或保留原文 |
| 270 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;56959</code> | <code>Allocates Groundbreaking</code> | 缺失或保留原文 |
| 271 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;5780</code> | <code>Allocates Forager</code> | 缺失或保留原文 |
| 272 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;63086</code> | <code>Allocates Strike Fast</code> | 缺失或保留原文 |
| 273 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;6475</code> | <code>Allocates Vial of Blood</code> | 缺失或保留原文 |
| 274 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;665</code> | <code>Allocates Rivers of Blood</code> | 缺失或保留原文 |
| 275 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;6681</code> | <code>Allocates Ancestral Blockade</code> | 缺失或保留原文 |
| 276 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;7706</code> | <code>Allocates Crypt Acolyte</code> | 缺失或保留原文 |
| 277 | <code>enchant</code> | <code>enchant.stat_3139889462</code> | <code>When stealing #, instead gain a random Abyss Modifier for 20 seconds</code> | 缺失或保留原文 |
| 278 | <code>enchant</code> | <code>enchant.stat_4029996157</code> | <code>When stealing #, instead become possessed by a random Azmerian Spirit for 20 seconds</code> | 缺失或保留原文 |
| 279 | <code>enchant</code> | <code>enchant.stat_507999380</code> | <code>When stealing #, instead gain a random Runic Modifier for 20 seconds</code> | 缺失或保留原文 |
| 280 | <code>rune</code> | <code>rune.stat_1062190843</code> | <code># to Level of all Storm Skill Gems</code> | 缺失或保留原文 |
| 281 | <code>rune</code> | <code>rune.stat_1078570138</code> | <code># to Level of all Hazard Skill Gems</code> | 缺失或保留原文 |
| 282 | <code>rune</code> | <code>rune.stat_1839315243</code> | <code># to Level of all Slam Skill Gems</code> | 缺失或保留原文 |
| 283 | <code>rune</code> | <code>rune.stat_1914815166</code> | <code>Recover #% of maximum Life over 2 Seconds when you use a Command Skill</code> | 缺失或保留原文 |
| 284 | <code>rune</code> | <code>rune.stat_227374493</code> | <code>#% increased Movement Speed Penalty while Readied</code> | 缺失或保留原文 |
| 285 | <code>rune</code> | <code>rune.stat_2621116283</code> | <code>Gain #% of damage as Fire damage per 2% Chance to Block</code> | 缺失或保留原文 |
| 286 | <code>rune</code> | <code>rune.stat_3257561708</code> | <code>When you generate an Endurance Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 287 | <code>rune</code> | <code>rune.stat_3353733343</code> | <code>When you generate a Frenzy Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 288 | <code>rune</code> | <code>rune.stat_4267287107</code> | <code>Bonded: #% increased effects of Rage</code> | 缺失或保留原文 |
| 289 | <code>desecrated</code> | <code>desecrated.stat_1471804875</code> | <code>#% more Spell Damage while wielding a Melee Weapon</code> | 缺失或保留原文 |
| 290 | <code>desecrated</code> | <code>desecrated.stat_227374493</code> | <code>#% increased Movement Speed Penalty while Readied</code> | 缺失或保留原文 |
| 291 | <code>desecrated</code> | <code>desecrated.stat_2880392358</code> | <code>Invocated Spells deal #% increased Damage</code> | 缺失或保留原文 |
| 292 | <code>desecrated</code> | <code>desecrated.stat_3710790978</code> | <code>Invocated Spells deal #% more Damage</code> | 缺失或保留原文 |
| 293 | <code>desecrated</code> | <code>desecrated.stat_3762412853</code> | <code>Attacks with this Weapon Penetrate #% Chaos Resistance</code> | 缺失或保留原文 |
| 294 | <code>skill</code> | <code>skill.batwing_brume</code> | <code>Grants Skill: Level # Batwing Brume</code> | 缺失或保留原文 |
| 295 | <code>skill</code> | <code>skill.blood_harvest_reservation</code> | <code>Grants Skill: Level # Feasting Blade</code> | 缺失或保留原文 |
| 296 | <code>skill</code> | <code>skill.cloak_of_darkness</code> | <code>Grants Skill: Level # Cloak of Darkness</code> | 缺失或保留原文 |
| 297 | <code>skill</code> | <code>skill.engulfed_in_darkness</code> | <code>Grants Skill: Level # Grasp of Darkness</code> | 缺失或保留原文 |
| 298 | <code>skill</code> | <code>skill.graven_stakes_ammo</code> | <code>Grants Skill: Level # Load Graven Stakes</code> | 缺失或保留原文 |
| 299 | <code>skill</code> | <code>skill.grim_bargain</code> | <code>Grants Skill: Level # Grim Bargain</code> | 缺失或保留原文 |
| 300 | <code>skill</code> | <code>skill.jagged_edge</code> | <code>Grants Skill: Level # Jagged Edge</code> | 缺失或保留原文 |
| 301 | <code>skill</code> | <code>skill.parts_scavenger</code> | <code>Grants Skill: Level # Scrap Collector</code> | 缺失或保留原文 |
| 302 | <code>skill</code> | <code>skill.perfect_draw</code> | <code>Grants Skill: Level # Perfect Draw</code> | 缺失或保留原文 |
| 303 | <code>skill</code> | <code>skill.seething_metal</code> | <code>Grants Skill: Level # Seething Metal</code> | 缺失或保留原文 |
| 304 | <code>skill</code> | <code>skill.spirits_of_solerai</code> | <code>Grants Skill: Level # Spirits of Solerai</code> | 缺失或保留原文 |
| 305 | <code>skill</code> | <code>skill.suspend_in_time</code> | <code>Grants Skill: Level # Suspend in Time</code> | 缺失或保留原文 |
| 306 | <code>skill</code> | <code>skill.triggered_blood_nova_from_life_flask</code> | <code>Grants Skill: Level # Blood Nova</code> | 缺失或保留原文 |
| 307 | <code>skill</code> | <code>skill.triggered_crater_from_endurance_charge</code> | <code>Grants Skill: Level # Crater</code> | 缺失或保留原文 |
| 308 | <code>skill</code> | <code>skill.triggered_elemental_discharge_on_consume_ignite</code> | <code>Grants Skill: Level # Elemental Discharge</code> | 缺失或保留原文 |
| 309 | <code>skill</code> | <code>skill.triggered_empowered_moonbeam_from_power_charge</code> | <code>Grants Skill: Level # Moonbeam</code> | 缺失或保留原文 |
| 310 | <code>skill</code> | <code>skill.triggered_explosive_growth_spell_on_drench</code> | <code>Grants Skill: Level # Accelerated Growth</code> | 缺失或保留原文 |
| 311 | <code>skill</code> | <code>skill.triggered_flesh_chunks_on_kill</code> | <code>Grants Skill: Level # Flesh Chunks</code> | 缺失或保留原文 |
| 312 | <code>skill</code> | <code>skill.triggered_hatching_elementals_on_slam</code> | <code>Grants Skill: Level # Skittering Stone</code> | 缺失或保留原文 |
| 313 | <code>skill</code> | <code>skill.triggered_ice_fragments_attack_on_hit</code> | <code>Grants Skill: Level # Ice Fragments</code> | 缺失或保留原文 |
| 314 | <code>skill</code> | <code>skill.triggered_thunderous_impact</code> | <code>Grants Skill: Level # Thunderous Impact</code> | 缺失或保留原文 |
| 315 | <code>skill</code> | <code>skill.triggered_toxic_pustule_on_poison</code> | <code>Grants Skill: Level # Poison Pustule</code> | 缺失或保留原文 |

---

## 🔄 本次版本实质变动明细 (Diff Changes)

### 📦 装备与暗金变动 (items.json)

**🟢 新增 (29 项)**

- <code>[armour] Runeforged Adorned Coat</code> ➜ <code>符鍛飾裝大衣</code>
- <code>[armour] Runeforged Aegis Buckler</code> ➜ <code>符鍛神禦輕盾</code>
- <code>[armour] Runeforged Assassin Garb</code> ➜ <code>符鍛刺客裝束</code>
- <code>[armour] Runeforged Deified Crest Shield</code> ➜ <code>符鍛神化紋章盾</code>
- <code>[armour] Runeforged Overclad Armour</code> ➜ <code>符鍛超載護甲</code>
- <code>[armour] Runemastered Torment Jacket</code> ➜ <code>符煉苦難外衣</code>
- <code>[armour] Zerphi's Serape Runemastered Torment Jacket</code> ➜ <code>澤菲披肩 符煉苦難外衣</code>
- <code>[currency] Legacy of Aegis Aurora</code> ➜ <code>傳承．幻芒聖盾</code>
- <code>[currency] Legacy of Bluetongue</code> ➜ <code>傳承．藍舌</code>
- <code>[currency] Legacy of Ervig's Cane</code> ➜ <code>傳承．厄維格之杖</code>
- <code>[currency] Legacy of Seske's Spoon</code> ➜ <code>傳承．瑟絲可的湯匙</code>
- <code>[flask] Anemic Flask</code> ➜ <code>貧血藥劑</code>
- <code>[flask] Cradle of Blood Anemic Flask</code> ➜ <code>Cradle of Blood 貧血藥劑</code>
- <code>[gem] Greatwolf's Bane</code> ➜ <code>巨狼之災</code>
- <code>[gem] Lightning Inhibitor</code> ➜ <code>閃電抑制</code>
- <code>[gem] Lundara's Gale</code> ➜ <code>倫達之風</code>
- <code>[gem] Meginord's Pride</code> ➜ <code>梅吉諾德的驕傲</code>
- <code>[gem] Sand and Death</code> ➜ <code>沙與死</code>
- <code>[gem] Sevira's Devotion</code> ➜ <code>瑟薇拉的虔誠</code>
- <code>[gem] Sevira's Malice</code> ➜ <code>瑟薇拉的怨恨</code>
- <code>[gem] Silas' Hunger</code> ➜ <code>賽拉斯的饑渴</code>
- <code>[gem] Solerai's Spite</code> ➜ <code>索拉萊的憎恨</code>
- <code>[gem] Viridi's Lead</code> ➜ <code>維里迪的指引</code>
- <code>[map] Sevira's First Signet</code> ➜ <code>瑟薇拉的第一圖印</code>
- <code>[map] Sevira's Second Signet</code> ➜ <code>瑟薇拉的第二圖印</code>
- <code>[weapon] Covetous Blade</code> ➜ <code>貪婪之劍</code>
- <code>[weapon] Sable Edge Covetous Blade</code> ➜ <code>Sable Edge 貪婪之劍</code>
- <code>[weapon] Winged Dagger</code> ➜ <code>羽翼匕首</code>
- <code>[weapon] Belmund's Bane Winged Dagger</code> ➜ <code>Belmund's Bane 羽翼匕首</code>

### ⚡ 核心词缀变动 (stats.json)

**🟡 翻译与原文变更 (120 项)**

- <code>[desecrated] # to maximum number of Summoned Totems which use Melee Attacks</code>：<code>（空）</code> ➜ **<code>#個已召喚使用近戰攻擊的圖騰上限</code>**
- <code>[desecrated] Small Passive Skills in Radius also grant #% increased Damage with Daggers</code>：<code>（空）</code> ➜ **<code>範圍內小型天賦也會賦予 增加#%匕首傷害</code>**
- <code>[desecrated] Dagger Skills have #% chance to double number of Projectiles fired</code>：<code>（空）</code> ➜ **<code>匕首技能有#%機率使發射的投射物數量加倍</code>**
- <code>[desecrated] Sword Skills used from Ready Stance have #% chance to be Echoed</code>：<code>（空）</code> ➜ **<code>從準備姿態下使用的劍技能有#%機率會被迴響</code>**
- <code>[desecrated] #% increased Mana Cost Efficiency of Channelling Skills</code>：<code>（空）</code> ➜ **<code>增加#%引導技能的魔力消耗效用</code>**
- <code>[desecrated] # metres to Melee Strike Range with Daggers</code>：<code>（空）</code> ➜ **<code>持有匕首時，近戰打擊範圍#公尺</code>**
- <code>[desecrated] # to maximum number of Summoned Totems which cast Spells</code>：<code>（空）</code> ➜ **<code>#個已召喚施放法術的圖騰上限</code>**
- <code>[desecrated] #% increased Damage over Time</code>：<code>（空）</code> ➜ **<code>增加#%持續傷害</code>**
- <code>[enchant] Allocates Necrolyte</code>：<code>（空）</code> ➜ **<code>配置瘟疫法師</code>**
- <code>[enchant] Allocates Might of the Ossuary</code>：<code>（空）</code> ➜ **<code>配置葬骨禮堂之力</code>**
- <code>[enchant] Allocates For Justice</code>：<code>（空）</code> ➜ **<code>配置為了正義</code>**
- <code>[enchant] Allocates Deceptive Coin</code>：<code>（空）</code> ➜ **<code>配置詭詐硬幣</code>**
- <code>[enchant] Allocates Sweeping Flame</code>：<code>（空）</code> ➜ **<code>配置橫掃烈焰</code>**
- <code>[enchant] Allocates Blade Capacitor</code>：<code>（空）</code> ➜ **<code>配置刀刃電容器</code>**
- <code>[enchant] Allocates Whispers from the Dark</code>：<code>（空）</code> ➜ **<code>配置來自黑暗的低語</code>**
- <code>[enchant] Allocates Dekhara Swiftness</code>：<code>（空）</code> ➜ **<code>配置部下迅捷</code>**
- <code>[enchant] Allocates Weary Traveller</code>：<code>（空）</code> ➜ **<code>配置疲憊旅者</code>**
- <code>[enchant] Allocates Ancestral Boon</code>：<code>（空）</code> ➜ **<code>配置先祖恩賜</code>**
- <code>[enchant] Allocates Autumn Forest</code>：<code>（空）</code> ➜ **<code>配置深秋密林</code>**
- <code>[enchant] Allocates Eternal Agony</code>：<code>（空）</code> ➜ **<code>配置永恆苦痛</code>**
- <code>[enchant] Allocates Fortified Flask</code>：<code>（空）</code> ➜ **<code>配置護體藥劑</code>**
- <code>[enchant] Allocates For Battle</code>：<code>（空）</code> ➜ **<code>配置為了戰鬥</code>**
- <code>[enchant] Allocates Sanguinic Corruption</code>：<code>（空）</code> ➜ **<code>配置腥紅腐化</code>**
- <code>[enchant] Allocates Blighted Barbs</code>：<code>（空）</code> ➜ **<code>配置凋落尖刺</code>**
- <code>[enchant] Allocates Kaom's Roar</code>：<code>（空）</code> ➜ **<code>配置岡姆的咆哮</code>**
- <code>[enchant] Allocates Lasting Anguish</code>：<code>（空）</code> ➜ **<code>配置無盡苦痛</code>**
- <code>[enchant] Allocates Danger Close</code>：<code>（空）</code> ➜ **<code>配置危險近距</code>**
- <code>[explicit] Allies in your Presence gain #% of the total Armour on your equipped Armour Items Allies in your Presence gain #% of the total Evasion on your equipped Armour Items</code>：<code>（空）</code> ➜ **<code>你存在範圍內的友方 獲得等同於#%總裝備護甲物品的護甲 你存在範圍內的友方 獲得等同於#%總裝備護甲物品的閃避</code>**
- <code>[explicit] # to maximum number of Summoned Totems which use Melee Attacks</code>：<code>（空）</code> ➜ **<code>#個已召喚使用近戰攻擊的圖騰上限</code>**
- <code>[explicit] #% chance when you Reload an empty clip for that Crossbow skill to not expend Ammunition for 4 seconds</code>：<code>（空）</code> ➜ **<code>當你裝填空彈匣時，有#%機率使該十字弓技能在 4 秒內不消耗彈藥</code>**
- <code>[explicit] #% increased Cost Efficiency of Skills used by Totems</code>：<code>（空）</code> ➜ **<code>增加#%由圖騰使用的技能消耗效用</code>**
- <code>[explicit] Small Passive Skills in Radius also grant #% increased Damage with Daggers</code>：<code>（空）</code> ➜ **<code>範圍內小型天賦也會賦予 增加#%匕首傷害</code>**
- <code>[explicit] Dagger Skills have #% chance to double number of Projectiles fired</code>：<code>（空）</code> ➜ **<code>匕首技能有#%機率使發射的投射物數量加倍</code>**
- <code>[explicit] #% increased Experience gained per 5 Player levels</code>：<code>（空）</code> ➜ **<code>每5玩家等級，即增加#%經驗值獲取</code>**
- <code>[explicit] # to Level of all Skills with a Dexterity requirement</code>：<code>（空）</code> ➜ **<code>#全部具有敏捷需求的技能等級</code>**
- <code>[explicit] Hits with this weapon have # to # Added Physical Damage per 10 Spirit</code>：<code>（空）</code> ➜ **<code>以此武器造成的擊中每有10精魂，即擁有#至#附加物理傷害</code>**
- <code>[explicit] #% increased Skill Speed while in Storm Skills you use yourself</code>：<code>（空）</code> ➜ **<code>當你處於由你親自使用的風暴技能中時，增加#%技能速度</code>**
- <code>[explicit] Sword Skills used from Ready Stance have #% chance to be Echoed</code>：<code>（空）</code> ➜ **<code>從準備姿態下使用的劍技能有#%機率會被迴響</code>**
- <code>[explicit] #% increased Mana Cost Efficiency of Channelling Skills</code>：<code>（空）</code> ➜ **<code>增加#%引導技能的魔力消耗效用</code>**
- <code>[explicit] Maximum base Critical Hit Chance for Spells is 15%</code>：<code>（空）</code> ➜ **<code>法術的最大基礎暴擊機率為15%</code>**
- <code>[explicit] Grants Lesser Molten Affinity</code>：<code>（空）</code> ➜ **<code>賦予Lesser Molten Affinity</code>**
- <code>[explicit] Grants Lesser Aegis Affinity</code>：<code>（空）</code> ➜ **<code>賦予Lesser Aegis Affinity</code>**
- <code>[explicit] Grants Lesser Menace Affinity</code>：<code>（空）</code> ➜ **<code>賦予Lesser Menace Affinity</code>**
- <code>[explicit] Grants Lesser Agility Affinity</code>：<code>（空）</code> ➜ **<code>賦予Lesser Agility Affinity</code>**
- <code>[explicit] Grants Lesser Assault Affinity</code>：<code>（空）</code> ➜ **<code>賦予Lesser Assault Affinity</code>**
- <code>[explicit] Grants Lesser Wasting Affinity</code>：<code>（空）</code> ➜ **<code>賦予Lesser Wasting Affinity</code>**
- <code>[explicit] Grants Lesser Bewitchment Affinity</code>：<code>（空）</code> ➜ **<code>賦予Lesser Bewitchment Affinity</code>**
- <code>[explicit] Grants Lesser Fulmination Affinity</code>：<code>（空）</code> ➜ **<code>賦予Lesser Fulmination Affinity</code>**
- <code>[explicit] Grants Lesser Entropy Affinity</code>：<code>（空）</code> ➜ **<code>賦予Lesser Entropy Affinity</code>**
- <code>[explicit] Grants Lesser Impact Affinity</code>：<code>（空）</code> ➜ **<code>賦予Lesser Impact Affinity</code>**

> 仅展示前 50 项，其余 70 项见完整差异文件。

**🟢 新增 (77 项)**

- <code>[crafted] Allocates Substitution</code>
- <code>[crafted] Notable Passive Skills in Radius also grant #% increased Skill Effect Duration</code> ➜ <code>範圍內核心天賦也會賦予 增加#%技能效果持續時間</code>
- <code>[desecrated] Small Passive Skills in Radius also grant #% increased Damage with Ambushing Skills</code> ➜ <code>範圍內小型天賦也會賦予 增加#%伏擊技能的傷害</code>
- <code>[desecrated] #% Surpassing Chance to create an additional Fissure</code> ➜ <code>#%滿溢機率創造一個額外裂縫</code>
- <code>[desecrated] Notable Passive Skills in Radius also grant Hazards have #% Surpassing Chance to Rearm</code> ➜ <code>範圍內核心天賦也會賦予 危險有#%滿溢機率再次武裝</code>
- <code>[desecrated] Small Passive Skills in Radius also grant #% increased Impale Magnitude</code> ➜ <code>範圍內小型天賦也會賦予 增加#%穿刺幅度</code>
- <code>[desecrated] Notable Passive Skills in Radius also grant #% increased Sand Disk Travel Distance</code> ➜ <code>範圍內核心天賦也會賦予 增加#%沙盤的移動距離</code>
- <code>[desecrated] #% increased Damage with Swords</code> ➜ <code>增加#%劍的傷害</code>
- <code>[explicit] Forgemark (Jewel)</code>
- <code>[explicit] Bloodmarked by Rithva</code>
- <code>[explicit] Bloodmarked by Sevira (Jewellery)</code>
- <code>[explicit] Perfect Forgemark (Weapons)</code>
- <code>[explicit] No Mana Recovery</code> ➜ <code>沒有魔力恢復</code>
- <code>[explicit] Walking Calamity remains active in Werewolf and Wyvern Forms</code>
- <code>[explicit] Grants Skill: Purity of Fire</code> ➜ <code>賦予技能: 火焰淨化</code>
- <code>[explicit] Targets you have Extracted Impale from cannot ever recover life</code>
- <code>[explicit] #% increased Attack Speed while Leeching</code>
- <code>[explicit] Opening Blows Leech #% of Physical Attack Damage as Life</code>
- <code>[explicit] Requires no charge to use</code> ➜ <code>不需充能即可使用</code>
- <code>[explicit] Grants Greater Molten Affinity</code> ➜ <code>賦予Greater Molten Affinity</code>
- <code>[explicit] Grants Greater Aegis Affinity</code>
- <code>[explicit] Grants Greater Menace Affinity</code>
- <code>[explicit] Grants Greater Agility Affinity</code>
- <code>[explicit] Grants Greater Influence Affinity</code>
- <code>[explicit] Grants Greater Wasting Affinity</code>
- <code>[explicit] Grants Greater Bewitchment Affinity</code>
- <code>[explicit] Grants Greater Glacial Affinity</code>
- <code>[explicit] Grants Greater Fulmination Affinity</code>
- <code>[explicit] Grants Greater Anima Affinity</code>
- <code>[explicit] Allocates Substitution</code>
- <code>[explicit] Consumes all charges when used to grant Bloodwell for # seconds</code> ➜ <code>使用時消耗所有充能以獲得鮮血之井，持續#秒</code>
- <code>[explicit] Gains # Charges when you use a skill per 1% of maximum Life in that Skill's Upfront Cost</code> ➜ <code>當你使用技能時，其每有1%最大生命的前期消耗，即獲得#充能</code>
- <code>[explicit] Grants Skill: Purity of Lightning</code> ➜ <code>賦予技能：閃電淨化</code>
- <code>[explicit] Hits with this Weapon Impale</code>
- <code>[explicit] Lunar Blessing remains active in Bear and Wyvern Forms</code>
- <code>[explicit] Bleeding you inflict deals damage #% faster</code> ➜ <code>你造成的流血傷害加速#%</code>
- <code>[explicit] Gain # Darkness on Hit with Chaos Skills</code>
- <code>[explicit] Grants Moderate Horde Affinity</code> ➜ <code>賦予Moderate Horde Affinity</code>
- <code>[explicit] Grants Moderate Ruination Affinity</code>
- <code>[explicit] Trigger Skittering Stone on Slam</code>
- <code>[explicit] Extracting Impales causes you to recover #% of Extracted damage as life over 4 seconds</code>
- <code>[explicit] Life Leech effects are not removed when Unreserved Life is Filled</code>
- <code>[fractured] Bloodmarked by Komaki</code>
- <code>[fractured] Greater Forgemark (Weapons)</code>
- <code>[fractured] Small Passive Skills in Radius also grant #% increased Damage with Ambushing Skills</code> ➜ <code>範圍內小型天賦也會賦予 增加#%伏擊技能的傷害</code>
- <code>[fractured] Small Passive Skills in Radius also grant #% increased Damage with Swords</code> ➜ <code>範圍內小型天賦也會賦予 增加#%劍的傷害</code>
- <code>[fractured] Walking Calamity remains active in Werewolf and Wyvern Forms</code>
- <code>[fractured] Grants Skill: Purity of Fire</code> ➜ <code>賦予技能: 火焰淨化</code>
- <code>[fractured] #% Surpassing Chance to create an additional Fissure</code> ➜ <code>#%滿溢機率創造一個額外裂縫</code>
- <code>[fractured] Notable Passive Skills in Radius also grant Sand Disks have #% increased Area of Effect</code> ➜ <code>範圍內核心天賦也會賦予 沙盤增加#%範圍效果</code>

### 🪙 通货材料变动 (static.json)

> 🟢 无内容变动

### 🔎 市集筛选变动 (filters.json)

> 🟢 无内容变动

[完整差异数据](CHANGELOG.diff.json)
