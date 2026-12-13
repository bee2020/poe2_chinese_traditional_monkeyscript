# POE2 官方交易字典最新编译报告 (CHANGELOG)

> 🕒 报告时间（北京时间）：2026/12/13 20:23:43

---

## 📊 编译结果与覆盖率指标总览

| 业务模块 | 有效总条目 | 官方台服完整对齐 | ⚠️ 待补全/保留原文 | 🌐 其他来源补全（完整 / 部分） | 🎯 字段完整率 |
| :--- | ---: | ---: | ---: | :--- | ---: |
| **🪙 通货材料** (static.json) | **662** | 662 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **🔎 市集筛选** (filters.json) | **202** | 202 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **📦 装备与暗金** (items.json) | **4340** | 0 | 🟡 7 项 | 完整 4333 / 部分 5 | **99.84%** |
| **⚡ 核心词缀** (stats.json) | **9248** | 8783 | 🟡 392 项 | 完整 73 / 部分 0 | **95.76%** |

> 已排除占位项及无可见文本项；物品按名称和基底共同统计。完整率反映字段齐备程度，不代表全部译文已验证。

---

## 📁 产物输出与引用说明

- **基础字典输出路径**：`dict/tw/`
  - `dict/tw/static.json`（通货材料：100.00% 字段完整率）
  - `dict/tw/filters.json`（市集筛选：100.00% 字段完整率）
  - `dict/tw/items.json`（装备与暗金：99.84% 字段完整率）
  - `dict/tw/stats.json`（核心词缀：95.76% 字段完整率）

---

## 🔍 待补全的装备明细清单 (7 项)

| 序号 | 分类 | 英文物品 | 待补全字段 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>accessory</code> | <code>Belmund's Bandolier Loaded Belt</code> | 名称 | 部分翻译 |
| 2 | <code>accessory</code> | <code>Reins of the Lord Scarlet Pendant</code> | 名称 | 部分翻译 |
| 3 | <code>armour</code> | <code>Forbidden Gaze Chain Tiara</code> | 名称 | 部分翻译 |
| 4 | <code>currency</code> | <code>Aldur's Legacy</code> | 基底 | 缺失或保留原文 |
| 5 | <code>gem</code> | <code>Cloak of Darkness</code> | 基底 | 缺失或保留原文 |
| 6 | <code>weapon</code> | <code>Penance Conscripted Instrument</code> | 名称 | 部分翻译 |
| 7 | <code>weapon</code> | <code>Guiding Palm Shrine Sceptre (Legacy)</code> | 名称 | 部分翻译 |

---

## 🔍 待核对的核心词缀明细清单 (392 条)

| 序号 | 词缀分类 | 机器 ID | 英文词缀原文 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>explicit</code> | <code>explicit.forgemarked&#124;11</code> | <code>Bloodmarked by Komaki</code> | 缺失或保留原文 |
| 2 | <code>explicit</code> | <code>explicit.forgemarked&#124;12</code> | <code>Bloodmarked by Eldra</code> | 缺失或保留原文 |
| 3 | <code>explicit</code> | <code>explicit.forgemarked&#124;19</code> | <code>Upgrading Forgemark (Jewellery)</code> | 缺失或保留原文 |
| 4 | <code>explicit</code> | <code>explicit.forgemarked&#124;2</code> | <code>Greater Forgemark (Weapons)</code> | 缺失或保留原文 |
| 5 | <code>explicit</code> | <code>explicit.forgemarked&#124;8</code> | <code>Greater Forgemark (Jewellery)</code> | 缺失或保留原文 |
| 6 | <code>explicit</code> | <code>explicit.stat_1004313259</code> | <code>Allies in your Presence gain #% of the total Armour on your equipped Armour Items Allies in your Presence gain #% of the total Evasion on your equipped Armour Items</code> | 缺失或保留原文 |
| 7 | <code>explicit</code> | <code>explicit.stat_101185621</code> | <code>Trigger Accelerated Growth when you Drench an enemy</code> | 缺失或保留原文 |
| 8 | <code>explicit</code> | <code>explicit.stat_102379172</code> | <code># to maximum number of Summoned Totems which use Melee Attacks</code> | 缺失或保留原文 |
| 9 | <code>explicit</code> | <code>explicit.stat_1094683419</code> | <code>Skills which can be boosted by Elemental Ground Surfaces can also be Boosted by Blood Ground</code> | 缺失或保留原文 |
| 10 | <code>explicit</code> | <code>explicit.stat_1138742368</code> | <code>Increases and Reductions to Light Radius also apply to Area of Effect at #% of their value</code> | 缺失或保留原文 |
| 11 | <code>explicit</code> | <code>explicit.stat_1161309333</code> | <code>Sword Skills Convert #% of Physical Damage to Chaos Damage</code> | 缺失或保留原文 |
| 12 | <code>explicit</code> | <code>explicit.stat_1292410993</code> | <code>#% increased effect of Small Passive Skills</code> | 缺失或保留原文 |
| 13 | <code>explicit</code> | <code>explicit.stat_1355293865</code> | <code>#% chance when you Reload an empty clip for that Crossbow skill to not expend Ammunition for 4 seconds</code> | 缺失或保留原文 |
| 14 | <code>explicit</code> | <code>explicit.stat_1356088065</code> | <code>#% chance for Recouped Life or Mana to have #% increased Recoup Speed</code> | 缺失或保留原文 |
| 15 | <code>explicit</code> | <code>explicit.stat_1374233449</code> | <code>Trigger Blood Nova when you use a Life Flask</code> | 缺失或保留原文 |
| 16 | <code>explicit</code> | <code>explicit.stat_1397301201</code> | <code>#% increased Cost Efficiency of Skills used by Totems</code> | 缺失或保留原文 |
| 17 | <code>explicit</code> | <code>explicit.stat_1400313697</code> | <code>Increases and Reductions to  Cold and Lightning Damage in Radius are transformed to apply to Fire Damage</code> | 缺失或保留原文 |
| 18 | <code>explicit</code> | <code>explicit.stat_1427421137</code> | <code>Enemies in your Storms have #% to all Elemental Resistances</code> | 缺失或保留原文 |
| 19 | <code>explicit</code> | <code>explicit.stat_1441232665</code> | <code>Small Passive Skills in Radius also grant #% increased Damage with Daggers</code> | 缺失或保留原文 |
| 20 | <code>explicit</code> | <code>explicit.stat_1441405520</code> | <code>Dagger Skills have #% chance to double number of Projectiles fired</code> | 缺失或保留原文 |
| 21 | <code>explicit</code> | <code>explicit.stat_1465017524</code> | <code>#% increased Experience gained per 5 Player levels</code> | 缺失或保留原文 |
| 22 | <code>explicit</code> | <code>explicit.stat_146924886</code> | <code># to Level of all Skills with a Dexterity requirement</code> | 缺失或保留原文 |
| 23 | <code>explicit</code> | <code>explicit.stat_1471804875</code> | <code>#% more Spell Damage while wielding a Melee Weapon</code> | 缺失或保留原文 |
| 24 | <code>explicit</code> | <code>explicit.stat_1482706356</code> | <code>Inactive Ammunition Skills Overload a bolt every second</code> | 缺失或保留原文 |
| 25 | <code>explicit</code> | <code>explicit.stat_1549421412</code> | <code>Trigger Flesh Chunks on kill</code> | 缺失或保留原文 |
| 26 | <code>explicit</code> | <code>explicit.stat_1571939898</code> | <code>Skills have #% chance to not expend their Cooldowns when used</code> | 缺失或保留原文 |
| 27 | <code>explicit</code> | <code>explicit.stat_1574835914</code> | <code>Losing Life causes you to gain that much Corrupted Blood</code> | 缺失或保留原文 |
| 28 | <code>explicit</code> | <code>explicit.stat_1593330890</code> | <code>Hits with this weapon have # to # Added Physical Damage per 10 Spirit</code> | 缺失或保留原文 |
| 29 | <code>explicit</code> | <code>explicit.stat_1631992509</code> | <code>#% increased Skill Speed while in Storm Skills you use yourself</code> | 缺失或保留原文 |
| 30 | <code>explicit</code> | <code>explicit.stat_1669696904</code> | <code>Sword Skills used from Ready Stance have #% chance to be Echoed</code> | 缺失或保留原文 |
| 31 | <code>explicit</code> | <code>explicit.stat_1687542781</code> | <code>Notable Passive Skills in Radius also grant #% to Lightning Resistance</code> | 缺失或保留原文 |
| 32 | <code>explicit</code> | <code>explicit.stat_179271999</code> | <code>#% increased Mana Cost Efficiency of Channelling Skills</code> | 缺失或保留原文 |
| 33 | <code>explicit</code> | <code>explicit.stat_1853099731</code> | <code>Maximum base Critical Hit Chance for Spells is 15%</code> | 缺失或保留原文 |
| 34 | <code>explicit</code> | <code>explicit.stat_1855381243</code> | <code>#% increased Damage over Time per 100 maximum Life</code> | 缺失或保留原文 |
| 35 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;1</code> | <code>Grants Lesser Molten Affinity</code> | 缺失或保留原文 |
| 36 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;10</code> | <code>Grants Lesser Elusion Affinity</code> | 缺失或保留原文 |
| 37 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;11</code> | <code>Grants Lesser Aegis Affinity</code> | 缺失或保留原文 |
| 38 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;12</code> | <code>Grants Lesser Menace Affinity</code> | 缺失或保留原文 |
| 39 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;13</code> | <code>Grants Lesser Agility Affinity</code> | 缺失或保留原文 |
| 40 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;14</code> | <code>Grants Lesser Influence Affinity</code> | 缺失或保留原文 |
| 41 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;15</code> | <code>Grants Lesser Assault Affinity</code> | 缺失或保留原文 |
| 42 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;16</code> | <code>Grants Lesser Arcana Affinity</code> | 缺失或保留原文 |
| 43 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;17</code> | <code>Grants Lesser Defiance Affinity</code> | 缺失或保留原文 |
| 44 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;18</code> | <code>Grants Lesser Wasting Affinity</code> | 缺失或保留原文 |
| 45 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;19</code> | <code>Grants Lesser Bewitchment Affinity</code> | 缺失或保留原文 |
| 46 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;2</code> | <code>Grants Lesser Glacial Affinity</code> | 缺失或保留原文 |
| 47 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;3</code> | <code>Grants Lesser Fulmination Affinity</code> | 缺失或保留原文 |
| 48 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;4</code> | <code>Grants Lesser Entropy Affinity</code> | 缺失或保留原文 |
| 49 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;5</code> | <code>Grants Lesser Impact Affinity</code> | 缺失或保留原文 |
| 50 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;6</code> | <code>Grants Lesser Leadership Affinity</code> | 缺失或保留原文 |
| 51 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;8</code> | <code>Grants Lesser Anima Affinity</code> | 缺失或保留原文 |
| 52 | <code>explicit</code> | <code>explicit.stat_1867001943&#124;9</code> | <code>Grants Lesser Resilience Affinity</code> | 缺失或保留原文 |
| 53 | <code>explicit</code> | <code>explicit.stat_1867725690</code> | <code>Hits with this Weapon have #% chance to Trigger Molten Shower per 25 Strength</code> | 缺失或保留原文 |
| 54 | <code>explicit</code> | <code>explicit.stat_1870879728</code> | <code>Deflecting grants a Frenzy Charge if you haven't Deflected Recently</code> | 缺失或保留原文 |
| 55 | <code>explicit</code> | <code>explicit.stat_1926991362</code> | <code>Warcries inflict Blind</code> | 缺失或保留原文 |
| 56 | <code>explicit</code> | <code>explicit.stat_1969228249</code> | <code>#% increased Decay inflicted per 100 maximum Life</code> | 缺失或保留原文 |
| 57 | <code>explicit</code> | <code>explicit.stat_2075618365</code> | <code>#% increased Spell Damage per 10 Unreserved Spirit</code> | 缺失或保留原文 |
| 58 | <code>explicit</code> | <code>explicit.stat_2083919829</code> | <code>Trigger Elemental Discharge when you Consume Ignite</code> | 缺失或保留原文 |
| 59 | <code>explicit</code> | <code>explicit.stat_2092597503</code> | <code>Your Sand Disks are Vampiric</code> | 缺失或保留原文 |
| 60 | <code>explicit</code> | <code>explicit.stat_2103621252</code> | <code>Eat a Soul when you Hit a Unique Enemy, no more than once every second</code> | 缺失或保留原文 |
| 61 | <code>explicit</code> | <code>explicit.stat_2256799691</code> | <code>Enemies killed with this Weapon explode, dealing #% of their maximum Life as Physical Damage per Impale on them to targets within 2 metres</code> | 缺失或保留原文 |
| 62 | <code>explicit</code> | <code>explicit.stat_227374493</code> | <code>#% increased Movement Speed Penalty while Readied</code> | 缺失或保留原文 |
| 63 | <code>explicit</code> | <code>explicit.stat_2274473678</code> | <code>Gain Combo from all Attack Hits</code> | 缺失或保留原文 |
| 64 | <code>explicit</code> | <code>explicit.stat_2316395378</code> | <code>Gain 1 Entropic Wasting every # seconds if you haven't Perfectly Timed a Skill Recently</code> | 缺失或保留原文 |
| 65 | <code>explicit</code> | <code>explicit.stat_2340699696</code> | <code># metres to Melee Strike Range with Daggers</code> | 缺失或保留原文 |
| 66 | <code>explicit</code> | <code>explicit.stat_2422708892&#124;14793</code> | <code>Passives in Radius of Embrace the Night can be Allocated without being connected to your tree</code> | 缺失或保留原文 |
| 67 | <code>explicit</code> | <code>explicit.stat_2422708892&#124;16498</code> | <code>Passives in Radius of Indomitable Will can be Allocated without being connected to your tree</code> | 缺失或保留原文 |
| 68 | <code>explicit</code> | <code>explicit.stat_2422708892&#124;33255</code> | <code>Passives in Radius of Emergency Aid can be Allocated without being connected to your tree</code> | 缺失或保留原文 |
| 69 | <code>explicit</code> | <code>explicit.stat_2422708892&#124;33420</code> | <code>Passives in Radius of Trarthan Ingenuity can be Allocated without being connected to your tree</code> | 缺失或保留原文 |
| 70 | <code>explicit</code> | <code>explicit.stat_2422708892&#124;55208</code> | <code>Passives in Radius of Arcane Archery can be Allocated without being connected to your tree</code> | 缺失或保留原文 |
| 71 | <code>explicit</code> | <code>explicit.stat_2422708892&#124;59451</code> | <code>Passives in Radius of Withering Disintegration can be Allocated without being connected to your tree</code> | 缺失或保留原文 |
| 72 | <code>explicit</code> | <code>explicit.stat_2534271310</code> | <code># to maximum number of Summoned Totems which cast Spells</code> | 缺失或保留原文 |
| 73 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;10</code> | <code>Grants Greater Elusion Affinity</code> | 缺失或保留原文 |
| 74 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;15</code> | <code>Grants Greater Assault Affinity</code> | 缺失或保留原文 |
| 75 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;16</code> | <code>Grants Greater Arcana Affinity</code> | 缺失或保留原文 |
| 76 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;17</code> | <code>Grants Greater Defiance Affinity</code> | 缺失或保留原文 |
| 77 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;4</code> | <code>Grants Greater Entropy Affinity</code> | 缺失或保留原文 |
| 78 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;5</code> | <code>Grants Greater Impact Affinity</code> | 缺失或保留原文 |
| 79 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;6</code> | <code>Grants Greater Leadership Affinity</code> | 缺失或保留原文 |
| 80 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;7</code> | <code>Grants Greater Vitae Affinity</code> | 缺失或保留原文 |
| 81 | <code>explicit</code> | <code>explicit.stat_2541588780&#124;9</code> | <code>Grants Greater Resilience Affinity</code> | 缺失或保留原文 |
| 82 | <code>explicit</code> | <code>explicit.stat_2587176568</code> | <code>#% increased Reservation Efficiency of Skills</code> | 缺失或保留原文 |
| 83 | <code>explicit</code> | <code>explicit.stat_2606784727</code> | <code>On Freezing Enemies create Chilled Ground</code> | 缺失或保留原文 |
| 84 | <code>explicit</code> | <code>explicit.stat_2684397842</code> | <code>Take # Chaos Damage per second per Entropic Wasting while not on Low Life</code> | 缺失或保留原文 |
| 85 | <code>explicit</code> | <code>explicit.stat_2712223935</code> | <code>#% reduced Armour Break taken</code> | 缺失或保留原文 |
| 86 | <code>explicit</code> | <code>explicit.stat_2746605664</code> | <code>Place up to your Totem Limit when placing a Ballista Totem</code> | 缺失或保留原文 |
| 87 | <code>explicit</code> | <code>explicit.stat_2762445213</code> | <code>#% of Damage from Hits is taken from your nearest Totem's Life before you</code> | 缺失或保留原文 |
| 88 | <code>explicit</code> | <code>explicit.stat_2796170852</code> | <code>Wayfarer</code> | 缺失或保留原文 |
| 89 | <code>explicit</code> | <code>explicit.stat_2852392113</code> | <code>Impales # time on Hit with Slam Skills</code> | 缺失或保留原文 |
| 90 | <code>explicit</code> | <code>explicit.stat_2853293879</code> | <code>Lose all Entropic Wasting when you Perfectly Time a Skill</code> | 缺失或保留原文 |
| 91 | <code>explicit</code> | <code>explicit.stat_2880392358</code> | <code>Invocated Spells deal #% increased Damage</code> | 缺失或保留原文 |
| 92 | <code>explicit</code> | <code>explicit.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 93 | <code>explicit</code> | <code>explicit.stat_2951841104</code> | <code>Shrine Buffs you gain become Vampiric Shrine Buffs</code> | 缺失或保留原文 |
| 94 | <code>explicit</code> | <code>explicit.stat_2954116742&#124;10201</code> | <code>Allocates Short Temper</code> | 缺失或保留原文 |
| 95 | <code>explicit</code> | <code>explicit.stat_2954116742&#124;23685</code> | <code>Allocates Emergency Cork</code> | 缺失或保留原文 |
| 96 | <code>explicit</code> | <code>explicit.stat_2957328852</code> | <code>Your Strikes are Vampirically Boosted once every 6 seconds</code> | 缺失或保留原文 |
| 97 | <code>explicit</code> | <code>explicit.stat_2976823491</code> | <code>Inflict Haunted for # second on Blinding an enemy</code> | 缺失或保留原文 |
| 98 | <code>explicit</code> | <code>explicit.stat_3114348029</code> | <code>Spend an Endurance Charge if able when you Slam to Trigger Crater</code> | 缺失或保留原文 |
| 99 | <code>explicit</code> | <code>explicit.stat_3201613524</code> | <code>Grants Skill: Withering Presence</code> | 缺失或保留原文 |
| 100 | <code>explicit</code> | <code>explicit.stat_3304468325</code> | <code>#% increased Reservation Efficiency of Totem Skills</code> | 缺失或保留原文 |
| 101 | <code>explicit</code> | <code>explicit.stat_3332968253</code> | <code>Grants Wildwood Empowerment Bonuses based on your Charms</code> | 缺失或保留原文 |
| 102 | <code>explicit</code> | <code>explicit.stat_3348123876</code> | <code>#% of Elemental Damage taken Recouped as Life</code> | 缺失或保留原文 |
| 103 | <code>explicit</code> | <code>explicit.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 104 | <code>explicit</code> | <code>explicit.stat_3419511257</code> | <code>Break #% of Armour on Heavy Stunning an Enemy</code> | 缺失或保留原文 |
| 105 | <code>explicit</code> | <code>explicit.stat_3481131474</code> | <code>+1% to Maximum Cold Resistance per Blue Support Gem Socketed</code> | 缺失或保留原文 |
| 106 | <code>explicit</code> | <code>explicit.stat_3504276588</code> | <code>Trigger Suspend in Time on casting a Spell</code> | 缺失或保留原文 |
| 107 | <code>explicit</code> | <code>explicit.stat_3510243006</code> | <code>Immune to Chill</code> | 缺失或保留原文 |
| 108 | <code>explicit</code> | <code>explicit.stat_3566888924</code> | <code>Trigger Impaling Blade when you Heavy Stun an enemy</code> | 缺失或保留原文 |
| 109 | <code>explicit</code> | <code>explicit.stat_3595175826</code> | <code>The final bolt of Crossbow Attacks inflicts Bleeding on Hit</code> | 缺失或保留原文 |
| 110 | <code>explicit</code> | <code>explicit.stat_3614871769</code> | <code>DNT-UNUSED Life Recovery from Flasks applies to Runic Ward instead during Effect</code> | 缺失或保留原文 |
| 111 | <code>explicit</code> | <code>explicit.stat_3634268666</code> | <code>Minions Revive #% faster if all your Minions are Companions</code> | 缺失或保留原文 |
| 112 | <code>explicit</code> | <code>explicit.stat_3710790978</code> | <code>Invocated Spells deal #% more Damage</code> | 缺失或保留原文 |
| 113 | <code>explicit</code> | <code>explicit.stat_3762412853</code> | <code>Attacks with this Weapon Penetrate #% Chaos Resistance</code> | 缺失或保留原文 |
| 114 | <code>explicit</code> | <code>explicit.stat_3793216008</code> | <code>Pinned you inflict on Rare or Unique targets can be Consumed # time before being removed</code> | 缺失或保留原文 |
| 115 | <code>explicit</code> | <code>explicit.stat_3799657280</code> | <code>Skills which leap into the air Trigger Thunderous Impact when you land</code> | 缺失或保留原文 |
| 116 | <code>explicit</code> | <code>explicit.stat_3810671395</code> | <code>+1% to Maximum Fire Resistance per Red Support Gem Socketed</code> | 缺失或保留原文 |
| 117 | <code>explicit</code> | <code>explicit.stat_3813829651</code> | <code>Repeatable Spells have #% chance to Repeat an additional time</code> | 缺失或保留原文 |
| 118 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;34</code> | <code>Indomitable Will</code> | 缺失或保留原文 |
| 119 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;35</code> | <code>Arcane Archery</code> | 缺失或保留原文 |
| 120 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;36</code> | <code>Embrace the Night</code> | 缺失或保留原文 |
| 121 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;37</code> | <code>Trarthan Rebellion Technique</code> | 缺失或保留原文 |
| 122 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;38</code> | <code>Emergency Aid</code> | 缺失或保留原文 |
| 123 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;1</code> | <code>Grants Moderate Molten Affinity</code> | 缺失或保留原文 |
| 124 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;10</code> | <code>Grants Moderate Entropy Affinity</code> | 缺失或保留原文 |
| 125 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;11</code> | <code>Grants Moderate Viscera Affinity</code> | 缺失或保留原文 |
| 126 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;12</code> | <code>Grants Moderate Lancing Affinity</code> | 缺失或保留原文 |
| 127 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;13</code> | <code>Grants Moderate Subdual Affinity</code> | 缺失或保留原文 |
| 128 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;14</code> | <code>Grants Moderate Crushing Affinity</code> | 缺失或保留原文 |
| 129 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;15</code> | <code>Grants Moderate Osteomancy Affinity</code> | 缺失或保留原文 |
| 130 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;16</code> | <code>Grants Moderate Root Affinity</code> | 缺失或保留原文 |
| 131 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;17</code> | <code>Grants Moderate Leadership Affinity</code> | 缺失或保留原文 |
| 132 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;19</code> | <code>Grants Moderate Bond Affinity</code> | 缺失或保留原文 |
| 133 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;2</code> | <code>Grants Moderate Scorching Affinity</code> | 缺失或保留原文 |
| 134 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;20</code> | <code>Grants Moderate Adjuration Affinity</code> | 缺失或保留原文 |
| 135 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;21</code> | <code>Grants Moderate Vitae Affinity</code> | 缺失或保留原文 |
| 136 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;22</code> | <code>Grants Moderate Thirst Affinity</code> | 缺失或保留原文 |
| 137 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;23</code> | <code>Grants Moderate Hunger Affinity</code> | 缺失或保留原文 |
| 138 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;24</code> | <code>Grants Moderate Sanguimancy Affinity</code> | 缺失或保留原文 |
| 139 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;25</code> | <code>Grants Moderate Anima Affinity</code> | 缺失或保留原文 |
| 140 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;26</code> | <code>Grants Moderate Welling Affinity</code> | 缺失或保留原文 |
| 141 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;27</code> | <code>Grants Moderate Satiety Affinity</code> | 缺失或保留原文 |
| 142 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;28</code> | <code>Grants Moderate Resilience Affinity</code> | 缺失或保留原文 |
| 143 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;29</code> | <code>Grants Moderate Elusion Affinity</code> | 缺失或保留原文 |
| 144 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;3</code> | <code>Grants Moderate Infernal Affinity</code> | 缺失或保留原文 |
| 145 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;30</code> | <code>Grants Moderate Aegis Affinity</code> | 缺失或保留原文 |
| 146 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;31</code> | <code>Grants Moderate Initiative Affinity</code> | 缺失或保留原文 |
| 147 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;32</code> | <code>Grants Moderate Marksman Affinity</code> | 缺失或保留原文 |
| 148 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;33</code> | <code>Grants Moderate Reaper Affinity</code> | 缺失或保留原文 |
| 149 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;34</code> | <code>Grants Moderate Skulking Affinity</code> | 缺失或保留原文 |
| 150 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;35</code> | <code>Grants Moderate Agility Affinity</code> | 缺失或保留原文 |
| 151 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;36</code> | <code>Grants Moderate Tumble Affinity</code> | 缺失或保留原文 |
| 152 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;37</code> | <code>Grants Moderate Alacrity Affinity</code> | 缺失或保留原文 |
| 153 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;38</code> | <code>Grants Moderate Influence Affinity</code> | 缺失或保留原文 |
| 154 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;39</code> | <code>Grants Moderate Vigour Affinity</code> | 缺失或保留原文 |
| 155 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;4</code> | <code>Grants Moderate Glacial Affinity</code> | 缺失或保留原文 |
| 156 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;40</code> | <code>Grants Moderate Morale Affinity</code> | 缺失或保留原文 |
| 157 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;41</code> | <code>Grants Moderate Enhancement Affinity</code> | 缺失或保留原文 |
| 158 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;42</code> | <code>Grants Moderate Bastion Affinity</code> | 缺失或保留原文 |
| 159 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;43</code> | <code>Grants Moderate Berserk Affinity</code> | 缺失或保留原文 |
| 160 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;45</code> | <code>Grants Moderate Boast Affinity</code> | 缺失或保留原文 |
| 161 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;46</code> | <code>Grants Moderate Monument Affinity</code> | 缺失或保留原文 |
| 162 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;47</code> | <code>Grants Moderate Siege Affinity</code> | 缺失或保留原文 |
| 163 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;48</code> | <code>Grants Moderate Slinger Affinity</code> | 缺失或保留原文 |
| 164 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;49</code> | <code>Grants Moderate Idolatry Affinity</code> | 缺失或保留原文 |
| 165 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;5</code> | <code>Grants Moderate Arctic Affinity</code> | 缺失或保留原文 |
| 166 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;50</code> | <code>Grants Moderate Principle Affinity</code> | 缺失或保留原文 |
| 167 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;51</code> | <code>Grants Moderate Dispersion Affinity</code> | 缺失或保留原文 |
| 168 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;52</code> | <code>Grants Moderate Insulation Affinity</code> | 缺失或保留原文 |
| 169 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;53</code> | <code>Grants Moderate Conduction Affinity</code> | 缺失或保留原文 |
| 170 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;54</code> | <code>Grants Moderate Order Affinity</code> | 缺失或保留原文 |
| 171 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;55</code> | <code>Grants Moderate Virulence Affinity</code> | 缺失或保留原文 |
| 172 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;56</code> | <code>Grants Moderate Anemia Affinity</code> | 缺失或保留原文 |
| 173 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;57</code> | <code>Grants Moderate Bewitchment Affinity</code> | 缺失或保留原文 |
| 174 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;59</code> | <code>Grants Moderate Liturgy Affinity</code> | 缺失或保留原文 |
| 175 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;6</code> | <code>Grants Moderate Gelid Affinity</code> | 缺失或保留原文 |
| 176 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;7</code> | <code>Grants Moderate Fulmination Affinity</code> | 缺失或保留原文 |
| 177 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;8</code> | <code>Grants Moderate Static Affinity</code> | 缺失或保留原文 |
| 178 | <code>explicit</code> | <code>explicit.stat_3850797892&#124;9</code> | <code>Grants Moderate Charged Affinity</code> | 缺失或保留原文 |
| 179 | <code>explicit</code> | <code>explicit.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 180 | <code>explicit</code> | <code>explicit.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 181 | <code>explicit</code> | <code>explicit.stat_4055634389</code> | <code>Minions deal #% increased Damage per 100 of your maximum Life</code> | 缺失或保留原文 |
| 182 | <code>explicit</code> | <code>explicit.stat_4084872391</code> | <code>Trigger Blood Pool when your Sand Disks expire</code> | 缺失或保留原文 |
| 183 | <code>explicit</code> | <code>explicit.stat_4097332380</code> | <code>Trigger Engulf In Darkness on Hit with Chaos Skills</code> | 缺失或保留原文 |
| 184 | <code>explicit</code> | <code>explicit.stat_4155166839</code> | <code>+1% to Maximum Lightning Resistance per Green Support Gem Socketed</code> | 缺失或保留原文 |
| 185 | <code>explicit</code> | <code>explicit.stat_4172329735</code> | <code>Trigger Ice Fragments when you Hit a Frozen enemy</code> | 缺失或保留原文 |
| 186 | <code>explicit</code> | <code>explicit.stat_4191110791</code> | <code>Companions gain added Attack damage equal to #% of your main hand Weapon's damage</code> | 缺失或保留原文 |
| 187 | <code>explicit</code> | <code>explicit.stat_4191816293</code> | <code>#% increased Mana Regeneration Rate per 10 Reserved Spirit</code> | 缺失或保留原文 |
| 188 | <code>explicit</code> | <code>explicit.stat_420762674</code> | <code>Allies in your Presence Regenerate Mana equal to #% of your maximum Mana per second</code> | 缺失或保留原文 |
| 189 | <code>explicit</code> | <code>explicit.stat_4223521575</code> | <code>Charms cannot be Used</code> | 缺失或保留原文 |
| 190 | <code>explicit</code> | <code>explicit.stat_4239475342</code> | <code>Minions have #% increased Critical Hit Chance per 100 of your maximum Life</code> | 缺失或保留原文 |
| 191 | <code>explicit</code> | <code>explicit.stat_4272554393</code> | <code>Inflicts Corrupted Blood equal to #% of Physical Hit Damage</code> | 缺失或保留原文 |
| 192 | <code>explicit</code> | <code>explicit.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 193 | <code>explicit</code> | <code>explicit.stat_469662523</code> | <code>Regenerate Mana equal to #% of maximum Life per second</code> | 缺失或保留原文 |
| 194 | <code>explicit</code> | <code>explicit.stat_482932755</code> | <code>#% increased additional Life Loss from Corrupted Blood</code> | 缺失或保留原文 |
| 195 | <code>explicit</code> | <code>explicit.stat_608798325</code> | <code>Spend a Power Charge if able when you Hit an enemy to Trigger Moonbeams</code> | 缺失或保留原文 |
| 196 | <code>explicit</code> | <code>explicit.stat_623135279</code> | <code>When Corrupted Blood reaches half your maximum Life, remove it to gain Petrified Blood</code> | 缺失或保留原文 |
| 197 | <code>explicit</code> | <code>explicit.stat_650991853</code> | <code>Skills can build and retain Combo regardless of Weapon Set</code> | 缺失或保留原文 |
| 198 | <code>explicit</code> | <code>explicit.stat_679019978</code> | <code>#% of Damage is taken from Mana before Life while not on Low Mana</code> | 缺失或保留原文 |
| 199 | <code>explicit</code> | <code>explicit.stat_763210054</code> | <code># to Armour and Evasion Rating</code> | 缺失或保留原文 |
| 200 | <code>explicit</code> | <code>explicit.stat_784771706</code> | <code>Trigger Toxic Pustule when you Poison an enemy</code> | 缺失或保留原文 |
| 201 | <code>explicit</code> | <code>explicit.stat_791835907</code> | <code>#% to Spell Critical Hit Chance</code> | 缺失或保留原文 |
| 202 | <code>explicit</code> | <code>explicit.stat_839061788</code> | <code>Allies in your Presence Regenerate Life equal to #% of your maximum Life per second</code> | 缺失或保留原文 |
| 203 | <code>explicit</code> | <code>explicit.stat_860496443</code> | <code>Physical Spell Hits inflict Bleeding</code> | 缺失或保留原文 |
| 204 | <code>explicit</code> | <code>explicit.stat_888649875</code> | <code>Attacks using your Weapons have Added Physical Damage equal to #% of the Accuracy Rating on the Weapon</code> | 缺失或保留原文 |
| 205 | <code>explicit</code> | <code>explicit.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 206 | <code>explicit</code> | <code>explicit.stat_960127487</code> | <code>Lightning damage from Hits does not Contribute to Shock Chance</code> | 缺失或保留原文 |
| 207 | <code>explicit</code> | <code>explicit.stat_967627487</code> | <code>#% increased Damage over Time</code> | 缺失或保留原文 |
| 208 | <code>explicit</code> | <code>explicit.stat_993866933</code> | <code>You cannot increase the Rarity of Items found</code> | 缺失或保留原文 |
| 209 | <code>implicit</code> | <code>implicit.stat_2515915065</code> | <code>Fangs of Agnar inflicts Bleeding</code> | 缺失或保留原文 |
| 210 | <code>implicit</code> | <code>implicit.stat_3324146951</code> | <code>Your Sand Disks deal #% more Damage against Frozen enemies</code> | 缺失或保留原文 |
| 211 | <code>implicit</code> | <code>implicit.stat_3691641145</code> | <code>#% increased Damage taken</code> | 缺失或保留原文 |
| 212 | <code>implicit</code> | <code>implicit.stat_3722723498</code> | <code>Ammunition Skills load #% increased number of Bolts</code> | 缺失或保留原文 |
| 213 | <code>implicit</code> | <code>implicit.stat_955611304</code> | <code>Maintain Ready Stance when you Parry</code> | 缺失或保留原文 |
| 214 | <code>fractured</code> | <code>fractured.stat_101185621</code> | <code>Trigger Accelerated Growth when you Drench an enemy</code> | 缺失或保留原文 |
| 215 | <code>fractured</code> | <code>fractured.stat_1094683419</code> | <code>Skills which can be boosted by Elemental Ground Surfaces can also be Boosted by Blood Ground</code> | 缺失或保留原文 |
| 216 | <code>fractured</code> | <code>fractured.stat_1374233449</code> | <code>Trigger Blood Nova when you use a Life Flask</code> | 缺失或保留原文 |
| 217 | <code>fractured</code> | <code>fractured.stat_1427421137</code> | <code>Enemies in your Storms have #% to all Elemental Resistances</code> | 缺失或保留原文 |
| 218 | <code>fractured</code> | <code>fractured.stat_1441232665</code> | <code>Small Passive Skills in Radius also grant #% increased Damage with Daggers</code> | 缺失或保留原文 |
| 219 | <code>fractured</code> | <code>fractured.stat_1549421412</code> | <code>Trigger Flesh Chunks on kill</code> | 缺失或保留原文 |
| 220 | <code>fractured</code> | <code>fractured.stat_1631992509</code> | <code>#% increased Skill Speed while in Storm Skills you use yourself</code> | 缺失或保留原文 |
| 221 | <code>fractured</code> | <code>fractured.stat_1926991362</code> | <code>Warcries inflict Blind</code> | 缺失或保留原文 |
| 222 | <code>fractured</code> | <code>fractured.stat_2083919829</code> | <code>Trigger Elemental Discharge when you Consume Ignite</code> | 缺失或保留原文 |
| 223 | <code>fractured</code> | <code>fractured.stat_2092597503</code> | <code>Your Sand Disks are Vampiric</code> | 缺失或保留原文 |
| 224 | <code>fractured</code> | <code>fractured.stat_2587176568</code> | <code>#% increased Reservation Efficiency of Skills</code> | 缺失或保留原文 |
| 225 | <code>fractured</code> | <code>fractured.stat_2712223935</code> | <code>#% reduced Armour Break taken</code> | 缺失或保留原文 |
| 226 | <code>fractured</code> | <code>fractured.stat_2852392113</code> | <code>Impales # time on Hit with Slam Skills</code> | 缺失或保留原文 |
| 227 | <code>fractured</code> | <code>fractured.stat_2951841104</code> | <code>Shrine Buffs you gain become Vampiric Shrine Buffs</code> | 缺失或保留原文 |
| 228 | <code>fractured</code> | <code>fractured.stat_2976823491</code> | <code>Inflict Haunted for # second on Blinding an enemy</code> | 缺失或保留原文 |
| 229 | <code>fractured</code> | <code>fractured.stat_3114348029</code> | <code>Spend an Endurance Charge if able when you Slam to Trigger Crater</code> | 缺失或保留原文 |
| 230 | <code>fractured</code> | <code>fractured.stat_3201613524</code> | <code>Grants Skill: Withering Presence</code> | 缺失或保留原文 |
| 231 | <code>fractured</code> | <code>fractured.stat_3348123876</code> | <code>#% of Elemental Damage taken Recouped as Life</code> | 缺失或保留原文 |
| 232 | <code>fractured</code> | <code>fractured.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 233 | <code>fractured</code> | <code>fractured.stat_3419511257</code> | <code>Break #% of Armour on Heavy Stunning an Enemy</code> | 缺失或保留原文 |
| 234 | <code>fractured</code> | <code>fractured.stat_3510243006</code> | <code>Immune to Chill</code> | 缺失或保留原文 |
| 235 | <code>fractured</code> | <code>fractured.stat_3566888924</code> | <code>Trigger Impaling Blade when you Heavy Stun an enemy</code> | 缺失或保留原文 |
| 236 | <code>fractured</code> | <code>fractured.stat_3595175826</code> | <code>The final bolt of Crossbow Attacks inflicts Bleeding on Hit</code> | 缺失或保留原文 |
| 237 | <code>fractured</code> | <code>fractured.stat_3793216008</code> | <code>Pinned you inflict on Rare or Unique targets can be Consumed # time before being removed</code> | 缺失或保留原文 |
| 238 | <code>fractured</code> | <code>fractured.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 239 | <code>fractured</code> | <code>fractured.stat_4084872391</code> | <code>Trigger Blood Pool when your Sand Disks expire</code> | 缺失或保留原文 |
| 240 | <code>fractured</code> | <code>fractured.stat_4097332380</code> | <code>Trigger Engulf In Darkness on Hit with Chaos Skills</code> | 缺失或保留原文 |
| 241 | <code>fractured</code> | <code>fractured.stat_4172329735</code> | <code>Trigger Ice Fragments when you Hit a Frozen enemy</code> | 缺失或保留原文 |
| 242 | <code>fractured</code> | <code>fractured.stat_4272554393</code> | <code>Inflicts Corrupted Blood equal to #% of Physical Hit Damage</code> | 缺失或保留原文 |
| 243 | <code>fractured</code> | <code>fractured.stat_608798325</code> | <code>Spend a Power Charge if able when you Hit an enemy to Trigger Moonbeams</code> | 缺失或保留原文 |
| 244 | <code>fractured</code> | <code>fractured.stat_784771706</code> | <code>Trigger Toxic Pustule when you Poison an enemy</code> | 缺失或保留原文 |
| 245 | <code>fractured</code> | <code>fractured.stat_860496443</code> | <code>Physical Spell Hits inflict Bleeding</code> | 缺失或保留原文 |
| 246 | <code>crafted</code> | <code>crafted.stat_1400313697</code> | <code>Increases and Reductions to  Cold and Lightning Damage in Radius are transformed to apply to Fire Damage</code> | 缺失或保留原文 |
| 247 | <code>crafted</code> | <code>crafted.stat_1687542781</code> | <code>Notable Passive Skills in Radius also grant #% to Lightning Resistance</code> | 缺失或保留原文 |
| 248 | <code>crafted</code> | <code>crafted.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 249 | <code>crafted</code> | <code>crafted.stat_2954116742&#124;10201</code> | <code>Allocates Short Temper</code> | 缺失或保留原文 |
| 250 | <code>crafted</code> | <code>crafted.stat_2954116742&#124;23685</code> | <code>Allocates Emergency Cork</code> | 缺失或保留原文 |
| 251 | <code>crafted</code> | <code>crafted.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 252 | <code>crafted</code> | <code>crafted.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 253 | <code>crafted</code> | <code>crafted.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 254 | <code>crafted</code> | <code>crafted.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 255 | <code>crafted</code> | <code>crafted.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 256 | <code>enchant</code> | <code>enchant.stat_1030618737</code> | <code>When stealing #, instead gain a random Rare Monster Modifier for 20 seconds</code> | 缺失或保留原文 |
| 257 | <code>enchant</code> | <code>enchant.stat_1263439668</code> | <code>When stealing #, instead gain a random Shrine buff for 20 seconds</code> | 缺失或保留原文 |
| 258 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;10048</code> | <code>Allocates Greatsword</code> | 缺失或保留原文 |
| 259 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;10201</code> | <code>Allocates Short Temper</code> | 缺失或保留原文 |
| 260 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;11645</code> | <code>Allocates Glaciated</code> | 缺失或保留原文 |
| 261 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;1403</code> | <code>Allocates Mechanical Genius</code> | 缺失或保留原文 |
| 262 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;143</code> | <code>Allocates Blackfire Brew</code> | 缺失或保留原文 |
| 263 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;14559</code> | <code>Allocates Prospero's Due</code> | 缺失或保留原文 |
| 264 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;1466</code> | <code>Allocates Clawed Hammer</code> | 缺失或保留原文 |
| 265 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;14799</code> | <code>Allocates Necrolyte</code> | 缺失或保留原文 |
| 266 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;14865</code> | <code>Allocates Grandstanding</code> | 缺失或保留原文 |
| 267 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;15287</code> | <code>Allocates Might of the Ossuary</code> | 缺失或保留原文 |
| 268 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;15435</code> | <code>Allocates Perpetual Motion</code> | 缺失或保留原文 |
| 269 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;15740</code> | <code>Allocates Conjurer's Cocktail</code> | 缺失或保留原文 |
| 270 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;1594</code> | <code>Allocates Spring Forest</code> | 缺失或保留原文 |
| 271 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;16330</code> | <code>Allocates A Thirst for More</code> | 缺失或保留原文 |
| 272 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;16820</code> | <code>Allocates Heart of the Brave</code> | 缺失或保留原文 |
| 273 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;16981</code> | <code>Allocates For Justice</code> | 缺失或保留原文 |
| 274 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;19195</code> | <code>Allocates Grounded Chalice</code> | 缺失或保留原文 |
| 275 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;19206</code> | <code>Allocates Deceptive Coin</code> | 缺失或保留原文 |
| 276 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;19391</code> | <code>Allocates Sweeping Flame</code> | 缺失或保留原文 |
| 277 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;20827</code> | <code>Allocates Full Counter</code> | 缺失或保留原文 |
| 278 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;21816</code> | <code>Allocates Blade Capacitor</code> | 缺失或保留原文 |
| 279 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;21877</code> | <code>Allocates Whispers from the Dark</code> | 缺失或保留原文 |
| 280 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;23537</code> | <code>Allocates Champion of Theopolis</code> | 缺失或保留原文 |
| 281 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;23557</code> | <code>Allocates Tawhoa's Overgrowth</code> | 缺失或保留原文 |
| 282 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;23685</code> | <code>Allocates Emergency Cork</code> | 缺失或保留原文 |
| 283 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;23935</code> | <code>Allocates Hinekora's Fury</code> | 缺失或保留原文 |
| 284 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;24344</code> | <code>Allocates Viridi's Will</code> | 缺失或保留原文 |
| 285 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;24387</code> | <code>Allocates Dekhara Swiftness</code> | 缺失或保留原文 |
| 286 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;26278</code> | <code>Allocates Giants Bellow</code> | 缺失或保留原文 |
| 287 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;26363</code> | <code>Allocates Weary Traveller</code> | 缺失或保留原文 |
| 288 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;27049</code> | <code>Allocates Ancestral Boon</code> | 缺失或保留原文 |
| 289 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;28195</code> | <code>Allocates Potent Port</code> | 缺失或保留原文 |
| 290 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;28272</code> | <code>Allocates Autumn Forest</code> | 缺失或保留原文 |
| 291 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;29274</code> | <code>Allocates Strong Brew</code> | 缺失或保留原文 |
| 292 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;29530</code> | <code>Allocates Solaris' Wrath</code> | 缺失或保留原文 |
| 293 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;2967</code> | <code>Allocates Eternal Agony</code> | 缺失或保留原文 |
| 294 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;29726</code> | <code>Allocates Catalytic Trigger</code> | 缺失或保留原文 |
| 295 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;29875</code> | <code>Allocates Fortified Flask</code> | 缺失或保留原文 |
| 296 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;31356</code> | <code>Allocates Avalanche</code> | 缺失或保留原文 |
| 297 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;31755</code> | <code>Allocates Vivisection</code> | 缺失或保留原文 |
| 298 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;32094</code> | <code>Allocates Congelation</code> | 缺失或保留原文 |
| 299 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;32979</code> | <code>Allocates Blademaster</code> | 缺失或保留原文 |
| 300 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;33755</code> | <code>Allocates Instilled Venom</code> | 缺失或保留原文 |
| 301 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;35220</code> | <code>Allocates Ruination</code> | 缺失或保留原文 |
| 302 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;35356</code> | <code>Allocates Conjurer's Catalyst</code> | 缺失或保留原文 |
| 303 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;3608</code> | <code>Allocates Battle Dance</code> | 缺失或保留原文 |
| 304 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;36776</code> | <code>Allocates Veil Beyond Death</code> | 缺失或保留原文 |
| 305 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;40904</code> | <code>Allocates Vastiri Storm</code> | 缺失或保留原文 |
| 306 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;40926</code> | <code>Allocates Despoliation</code> | 缺失或保留原文 |
| 307 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;44322</code> | <code>Allocates Substitution</code> | 缺失或保留原文 |
| 308 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;44424</code> | <code>Allocates For Battle</code> | 缺失或保留原文 |
| 309 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;44914</code> | <code>Allocates Eye for Trouble</code> | 缺失或保留原文 |
| 310 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;47490</code> | <code>Allocates For Honour</code> | 缺失或保留原文 |
| 311 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;47569</code> | <code>Allocates A Debt to Darkness</code> | 缺失或保留原文 |
| 312 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;47994</code> | <code>Allocates Careful Planning</code> | 缺失或保留原文 |
| 313 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;4914</code> | <code>Allocates Deep Chalice</code> | 缺失或保留原文 |
| 314 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;49467</code> | <code>Allocates Vampiric Embrace</code> | 缺失或保留原文 |
| 315 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;49770</code> | <code>Allocates Blade Transistor</code> | 缺失或保留原文 |
| 316 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;50362</code> | <code>Allocates Spring Well</code> | 缺失或保留原文 |
| 317 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;5207</code> | <code>Allocates Dissimulation</code> | 缺失或保留原文 |
| 318 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;52308</code> | <code>Allocates Ready to Strike</code> | 缺失或保留原文 |
| 319 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;52880</code> | <code>Allocates Vampiric Transfusion</code> | 缺失或保留原文 |
| 320 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;52977</code> | <code>Allocates Excruciation</code> | 缺失或保留原文 |
| 321 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;53237</code> | <code>Allocates Bladekeeper</code> | 缺失或保留原文 |
| 322 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;53287</code> | <code>Allocates Engineering Enigma</code> | 缺失或保留原文 |
| 323 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;53600</code> | <code>Allocates Throne of Blades</code> | 缺失或保留原文 |
| 324 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;53835</code> | <code>Allocates Lunaris' Despair</code> | 缺失或保留原文 |
| 325 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;54425</code> | <code>Allocates Celestial Concoction</code> | 缺失或保留原文 |
| 326 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;54603</code> | <code>Allocates Cataclysm</code> | 缺失或保留原文 |
| 327 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;55114</code> | <code>Allocates Specialty Sapper</code> | 缺失或保留原文 |
| 328 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;55449</code> | <code>Allocates Stopping Power</code> | 缺失或保留原文 |
| 329 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;55958</code> | <code>Allocates Sanguinic Corruption</code> | 缺失或保留原文 |
| 330 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;55982</code> | <code>Allocates Necrosectomy</code> | 缺失或保留原文 |
| 331 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;56156</code> | <code>Allocates Tempered Chalice</code> | 缺失或保留原文 |
| 332 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;5660</code> | <code>Allocates Hinekora's Protection</code> | 缺失或保留原文 |
| 333 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;56959</code> | <code>Allocates Groundbreaking</code> | 缺失或保留原文 |
| 334 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;57538</code> | <code>Allocates Blighted Barbs</code> | 缺失或保留原文 |
| 335 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;5780</code> | <code>Allocates Forager</code> | 缺失或保留原文 |
| 336 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;60955</code> | <code>Allocates Kaom's Roar</code> | 缺失或保留原文 |
| 337 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;63086</code> | <code>Allocates Strike Fast</code> | 缺失或保留原文 |
| 338 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;63365</code> | <code>Allocates Lasting Anguish</code> | 缺失或保留原文 |
| 339 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;64326</code> | <code>Allocates Danger Close</code> | 缺失或保留原文 |
| 340 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;6475</code> | <code>Allocates Vial of Blood</code> | 缺失或保留原文 |
| 341 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;665</code> | <code>Allocates Rivers of Blood</code> | 缺失或保留原文 |
| 342 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;6681</code> | <code>Allocates Ancestral Blockade</code> | 缺失或保留原文 |
| 343 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;7706</code> | <code>Allocates Crypt Acolyte</code> | 缺失或保留原文 |
| 344 | <code>enchant</code> | <code>enchant.stat_3139889462</code> | <code>When stealing #, instead gain a random Abyss Modifier for 20 seconds</code> | 缺失或保留原文 |
| 345 | <code>enchant</code> | <code>enchant.stat_4029996157</code> | <code>When stealing #, instead become possessed by a random Azmerian Spirit for 20 seconds</code> | 缺失或保留原文 |
| 346 | <code>enchant</code> | <code>enchant.stat_507999380</code> | <code>When stealing #, instead gain a random Runic Modifier for 20 seconds</code> | 缺失或保留原文 |
| 347 | <code>rune</code> | <code>rune.stat_1062190843</code> | <code># to Level of all Storm Skill Gems</code> | 缺失或保留原文 |
| 348 | <code>rune</code> | <code>rune.stat_1078570138</code> | <code># to Level of all Hazard Skill Gems</code> | 缺失或保留原文 |
| 349 | <code>rune</code> | <code>rune.stat_1839315243</code> | <code># to Level of all Slam Skill Gems</code> | 缺失或保留原文 |
| 350 | <code>rune</code> | <code>rune.stat_1914815166</code> | <code>Recover #% of maximum Life over 2 Seconds when you use a Command Skill</code> | 缺失或保留原文 |
| 351 | <code>rune</code> | <code>rune.stat_227374493</code> | <code>#% increased Movement Speed Penalty while Readied</code> | 缺失或保留原文 |
| 352 | <code>rune</code> | <code>rune.stat_2621116283</code> | <code>Gain #% of damage as Fire damage per 2% Chance to Block</code> | 缺失或保留原文 |
| 353 | <code>rune</code> | <code>rune.stat_2907156609</code> | <code>Poisons you inflict deal Damage #% faster</code> | 缺失或保留原文 |
| 354 | <code>rune</code> | <code>rune.stat_3257561708</code> | <code>When you generate an Endurance Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 355 | <code>rune</code> | <code>rune.stat_3353733343</code> | <code>When you generate a Frenzy Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 356 | <code>rune</code> | <code>rune.stat_3493515042</code> | <code>Bonded: Sword Skills used from Ready Stance have #% chance to be Echoed</code> | 缺失或保留原文 |
| 357 | <code>rune</code> | <code>rune.stat_4267287107</code> | <code>Bonded: #% increased effects of Rage</code> | 缺失或保留原文 |
| 358 | <code>desecrated</code> | <code>desecrated.stat_102379172</code> | <code># to maximum number of Summoned Totems which use Melee Attacks</code> | 缺失或保留原文 |
| 359 | <code>desecrated</code> | <code>desecrated.stat_1441232665</code> | <code>Small Passive Skills in Radius also grant #% increased Damage with Daggers</code> | 缺失或保留原文 |
| 360 | <code>desecrated</code> | <code>desecrated.stat_1441405520</code> | <code>Dagger Skills have #% chance to double number of Projectiles fired</code> | 缺失或保留原文 |
| 361 | <code>desecrated</code> | <code>desecrated.stat_1471804875</code> | <code>#% more Spell Damage while wielding a Melee Weapon</code> | 缺失或保留原文 |
| 362 | <code>desecrated</code> | <code>desecrated.stat_1669696904</code> | <code>Sword Skills used from Ready Stance have #% chance to be Echoed</code> | 缺失或保留原文 |
| 363 | <code>desecrated</code> | <code>desecrated.stat_179271999</code> | <code>#% increased Mana Cost Efficiency of Channelling Skills</code> | 缺失或保留原文 |
| 364 | <code>desecrated</code> | <code>desecrated.stat_227374493</code> | <code>#% increased Movement Speed Penalty while Readied</code> | 缺失或保留原文 |
| 365 | <code>desecrated</code> | <code>desecrated.stat_2340699696</code> | <code># metres to Melee Strike Range with Daggers</code> | 缺失或保留原文 |
| 366 | <code>desecrated</code> | <code>desecrated.stat_2534271310</code> | <code># to maximum number of Summoned Totems which cast Spells</code> | 缺失或保留原文 |
| 367 | <code>desecrated</code> | <code>desecrated.stat_2880392358</code> | <code>Invocated Spells deal #% increased Damage</code> | 缺失或保留原文 |
| 368 | <code>desecrated</code> | <code>desecrated.stat_3710790978</code> | <code>Invocated Spells deal #% more Damage</code> | 缺失或保留原文 |
| 369 | <code>desecrated</code> | <code>desecrated.stat_3762412853</code> | <code>Attacks with this Weapon Penetrate #% Chaos Resistance</code> | 缺失或保留原文 |
| 370 | <code>desecrated</code> | <code>desecrated.stat_967627487</code> | <code>#% increased Damage over Time</code> | 缺失或保留原文 |
| 371 | <code>skill</code> | <code>skill.cloak_of_darkness</code> | <code>Grants Skill: Level # Cloak of Darkness</code> | 缺失或保留原文 |
| 372 | <code>skill</code> | <code>skill.enduring_legacy_reservation</code> | <code>Grants Skill: Level # Enduring Legacy</code> | 缺失或保留原文 |
| 373 | <code>skill</code> | <code>skill.engulfed_in_darkness</code> | <code>Grants Skill: Level # Grasp of Darkness</code> | 缺失或保留原文 |
| 374 | <code>skill</code> | <code>skill.graven_stakes_ammo</code> | <code>Grants Skill: Level # Load Graven Stakes</code> | 缺失或保留原文 |
| 375 | <code>skill</code> | <code>skill.grim_bargain</code> | <code>Grants Skill: Level # Grim Bargain</code> | 缺失或保留原文 |
| 376 | <code>skill</code> | <code>skill.jagged_edge</code> | <code>Grants Skill: Level # Jagged Edge</code> | 缺失或保留原文 |
| 377 | <code>skill</code> | <code>skill.parts_scavenger</code> | <code>Grants Skill: Level # Scrap Collector</code> | 缺失或保留原文 |
| 378 | <code>skill</code> | <code>skill.perfect_draw</code> | <code>Grants Skill: Level # Perfect Draw</code> | 缺失或保留原文 |
| 379 | <code>skill</code> | <code>skill.seething_metal</code> | <code>Grants Skill: Level # Seething Metal</code> | 缺失或保留原文 |
| 380 | <code>skill</code> | <code>skill.spirits_of_solerai</code> | <code>Grants Skill: Level # Spirits of Solerai</code> | 缺失或保留原文 |
| 381 | <code>skill</code> | <code>skill.suspend_in_time</code> | <code>Grants Skill: Level # Suspend in Time</code> | 缺失或保留原文 |
| 382 | <code>skill</code> | <code>skill.triggered_blood_nova_from_life_flask</code> | <code>Grants Skill: Level # Blood Nova</code> | 缺失或保留原文 |
| 383 | <code>skill</code> | <code>skill.triggered_crater_from_endurance_charge</code> | <code>Grants Skill: Level # Crater</code> | 缺失或保留原文 |
| 384 | <code>skill</code> | <code>skill.triggered_elemental_discharge_on_consume_ignite</code> | <code>Grants Skill: Level # Elemental Discharge</code> | 缺失或保留原文 |
| 385 | <code>skill</code> | <code>skill.triggered_empowered_moonbeam_from_power_charge</code> | <code>Grants Skill: Level # Moonbeam</code> | 缺失或保留原文 |
| 386 | <code>skill</code> | <code>skill.triggered_explosive_growth_spell_on_drench</code> | <code>Grants Skill: Level # Accelerated Growth</code> | 缺失或保留原文 |
| 387 | <code>skill</code> | <code>skill.triggered_flesh_chunks_on_kill</code> | <code>Grants Skill: Level # Flesh Chunks</code> | 缺失或保留原文 |
| 388 | <code>skill</code> | <code>skill.triggered_ice_fragments_attack_on_hit</code> | <code>Grants Skill: Level # Ice Fragments</code> | 缺失或保留原文 |
| 389 | <code>skill</code> | <code>skill.triggered_impaling_blade_on_stun</code> | <code>Grants Skill: Level # Impaling Blade</code> | 缺失或保留原文 |
| 390 | <code>skill</code> | <code>skill.triggered_sand_disk_blood_ground</code> | <code>Grants Skill: Level # Blood Pool</code> | 缺失或保留原文 |
| 391 | <code>skill</code> | <code>skill.triggered_thunderous_impact</code> | <code>Grants Skill: Level # Thunderous Impact</code> | 缺失或保留原文 |
| 392 | <code>skill</code> | <code>skill.triggered_toxic_pustule_on_poison</code> | <code>Grants Skill: Level # Poison Pustule</code> | 缺失或保留原文 |

---

## 🔄 本次版本实质变动明细 (Diff Changes)

### 📦 装备与暗金变动 (items.json)

**🟡 翻译与原文变更 (16 项)**

- <code>[armour] Pledge of Absolution Burnished Gauntlets</code> · 名称：<code>Pledge of Absolution</code> ➜ **<code>赦免宣言 拋光護手</code>**
- <code>[armour] The Honoured Dead Closed Helm</code> · 名称：<code>The Honoured Dead</code> ➜ **<code>光榮死者 緊閉之盔</code>**
- <code>[armour] Seven-League Step Featherweight Boots</code> · 名称：<code>（空）</code> ➜ **<code>盟誓之跡 羽翼輕鞋</code>**
- <code>[armour] The Biting Gale Full Plate</code> · 名称：<code>The Biting Gale</code> ➜ **<code>噬咬狂風 連身鎧甲</code>**
- <code>[armour] Stalwart Ode Laminate Buckler</code> · 名称：<code>Stalwart Ode</code> ➜ **<code>堅毅頌歌 層壓輕盾</code>**
- <code>[armour] Pledge of Absolution Runemastered Burnished Gauntlets</code> · 名称：<code>Pledge of Absolution</code> ➜ **<code>赦免宣言 拋光護手</code>**
- <code>[armour] The Biting Gale Runemastered Full Plate</code> · 名称：<code>The Biting Gale</code> ➜ **<code>噬咬狂風 連身鎧甲</code>**
- <code>[armour] Vow of Naoma Runemastered Wayfarer Jacket</code> · 名称：<code>Vow of Naoma</code> ➜ **<code>納歐瑪之誓 旅人外衣</code>**
- <code>[armour] Dreamer's Benediction Spiral Wraps</code> · 名称：<code>Dreamer's Benediction</code> ➜ **<code>幻夢者之賜福 盤繞裹手</code>**
- <code>[armour] Caged Mammoth Titan Mitts</code> · 名称：<code>Caged Mammoth</code> ➜ **<code>Caged Mammoth 泰坦長手套</code>**
- <code>[armour] Vow of Naoma Wayfarer Jacket</code> · 名称：<code>Vow of Naoma</code> ➜ **<code>納歐瑪之誓 旅人外衣</code>**
- <code>[weapon] Viper's Pledge Bloodletting Dagger</code> · 名称：<code>Viper's Pledge</code> ➜ **<code>毒蛇之誓 出血匕首</code>**
- <code>[weapon] Seske's Spoon Crone Knife</code> · 名称：<code>Seske's Spoon</code> ➜ **<code>瑟絲可的湯匙 巫婆小刀</code>**
- <code>[weapon] Ervig's Cane Druidic Staff</code> · 名称：<code>（空）</code> ➜ **<code>厄維格之杖 德魯伊長杖</code>**
- <code>[weapon] Grasp of Undeath Galvanic Wand</code> · 名称：<code>Grasp of Undeath</code> ➜ **<code>不死之握 電能法杖</code>**
- <code>[weapon] Ancestral Arbalest Piercing Crossbow</code> · 名称：<code>Ancestral Arbalest</code> ➜ **<code>先祖鋼弩 穿刺十字弓</code>**

**🟢 新增 (81 项)**

- <code>[accessory] Loaded Belt</code> ➜ <code>負載重腰</code>
- <code>[accessory] Belmund's Bandolier Loaded Belt</code> ➜ <code>Belmund's Bandolier 負載重腰</code>
- <code>[accessory] Scarlet Pendant</code> ➜ <code>緋紅吊墜</code>
- <code>[accessory] Reins of the Lord Scarlet Pendant</code> ➜ <code>Reins of the Lord 緋紅吊墜</code>
- <code>[accessory] Hinekora's Will Stellar Amulet</code> ➜ <code>悉妮蔻拉之志 恆星項鍊 恆星項鍊</code>
- <code>[armour] Runeforged Abyssal Cuirass</code> ➜ <code>符鍛深淵胸甲</code>
- <code>[armour] Runeforged Arcane Raiment</code> ➜ <code>符鍛奧術之衣</code>
- <code>[armour] Runeforged Archon Crown</code> ➜ <code>符鍛統治者之冠</code>
- <code>[armour] Runeforged Blacksteel Tower Shield</code> ➜ <code>符鍛黑鋼塔盾</code>
- <code>[armour] Runeforged Bladed Shoes</code> ➜ <code>符鍛片狀輕鞋</code>
- <code>[armour] Runeforged Corvus Mantle</code> ➜ <code>符鍛烏鴉披肩</code>
- <code>[armour] Runeforged Covert Hood</code> ➜ <code>符鍛隱蔽兜帽</code>
- <code>[armour] Runeforged Decorated Helm</code> ➜ <code>符鍛裝飾之盔</code>
- <code>[armour] Runeforged Defiant Tower Shield</code> ➜ <code>符鍛忤逆塔盾</code>
- <code>[armour] Runeforged Destroyer Mitts</code> ➜ <code>符鍛殘毀手套</code>
- <code>[armour] Runeforged Elaborate Sandals</code> ➜ <code>符鍛精美便鞋</code>
- <code>[armour] Runeforged Embroidered Boots</code> ➜ <code>符鍛刺繡長靴</code>
- <code>[armour] Runeforged Empyreal Crest Shield</code> ➜ <code>符鍛蒼天紋章盾</code>
- <code>[armour] Runeforged Engraved Bracers</code> ➜ <code>符鍛紋刻護腕</code>
- <code>[armour] Runeforged Enlightened Robe</code> ➜ <code>符鍛啟蒙長袍</code>
- <code>[armour] Runeforged Exquisite Vest</code> ➜ <code>符鍛精美背心</code>
- <code>[armour] Runeforged Gallant Helm</code> ➜ <code>符鍛無畏之盔</code>
- <code>[armour] Runeforged Gladiator Armour</code> ➜ <code>符鍛衛士護甲</code>
- <code>[armour] Runeforged Guardian Greathelm</code> ➜ <code>符鍛守護者巨盔</code>
- <code>[armour] Runeforged Havoc Raiment</code> ➜ <code>符鍛禍害之衣</code>
- <code>[armour] Runeforged Heroic Armour</code> ➜ <code>符鍛英雄護甲</code>
- <code>[armour] Runeforged Lamellar Mail</code> ➜ <code>符鍛分層鎖甲</code>
- <code>[armour] Runeforged Magus Focus</code> ➜ <code>符鍛瑪格思法器</code>
- <code>[armour] Runeforged Monastic Garb</code> ➜ <code>符鍛僧侶裝束</code>
- <code>[armour] Runeforged Mosaic Targe</code> ➜ <code>符鍛鑲嵌圓盾</code>
- <code>[armour] Runeforged Phalanx Tower Shield</code> ➜ <code>符鍛方陣塔盾</code>
- <code>[armour] Runeforged Reckoner Jacket</code> ➜ <code>符鍛制裁者外衣</code>
- <code>[armour] Runeforged Revered Vestments</code> ➜ <code>符鍛尊敬法衣</code>
- <code>[armour] Runeforged Shaded Mask</code> ➜ <code>符鍛陰影之面</code>
- <code>[armour] Runeforged Signet Cuffs</code> ➜ <code>符鍛徽印腕帶</code>
- <code>[armour] Runeforged Stoic Crest Shield</code> ➜ <code>符鍛堅忍紋章盾</code>
- <code>[armour] Runeforged Totemic Greaves</code> ➜ <code>符鍛圖騰脛甲</code>
- <code>[armour] Runeforged Twilight Tiara</code> ➜ <code>符鍛暮光頭冠</code>
- <code>[armour] Runeforged Umbral Garb</code> ➜ <code>符鍛虔誠裝束</code>
- <code>[armour] Runeforged Utility Wraps</code> ➜ <code>符鍛實用裹手</code>
- <code>[armour] Runeforged Velvet Cap</code> ➜ <code>符鍛天鵝絨便帽</code>
- <code>[armour] Runeforged Venerated Mantle</code> ➜ <code>符鍛崇敬披肩</code>
- <code>[currency] Ancient Rune of Mechanism</code> ➜ <code>遠古機關符文</code>
- <code>[currency] Bloodvial of Sevira</code> ➜ <code>瑟薇拉的血瓶</code>
- <code>[currency] Eternal Gold</code> ➜ <code>永恆金錠</code>
- <code>[currency] Legacy of Gatecrasher</code> ➜ <code>傳承．破門者</code>
- <code>[currency] Legacy of Redbeak</code> ➜ <code>傳承．赤紅短刃</code>
- <code>[currency] Legacy of The Fallen Formation</code> ➜ <code>傳承．殞落之形</code>
- <code>[currency] Legacy of Winter's Bite</code> ➜ <code>傳承．寒冬嚙蝕</code>
- <code>[currency] Undying Hide</code> ➜ <code>不死皮革</code>

### ⚡ 核心词缀变动 (stats.json)

**🟡 翻译与原文变更 (161 项)**

- <code>[desecrated] #% increased Immobilisation Buildup with Ambushing Skills</code>：<code>（空）</code> ➜ **<code>伏擊技能增加#%禁錮累積</code>**
- <code>[desecrated] Notable Passive Skills in Radius also grant #% Surpassing chance to Pierce a target</code>：<code>範圍內核心天賦也會賦予 #% Surpassing chance to Pierce a target</code> ➜ **<code>範圍內核心天賦也會賦予 有#%滿溢機率穿透一名敵人</code>**
- <code>[desecrated] # to Buried Blade Limit</code>：<code>（空）</code> ➜ **<code>#埋藏之刃的上限</code>**
- <code>[desecrated] #% Surpassing chance to Pierce a target</code>：<code>#% Surpassing chance to Pierce a target</code> ➜ **<code>有#%滿溢機率穿透一名敵人</code>**
- <code>[desecrated] #% more Spell Damage with Spells that cost Life</code>：<code>（空）</code> ➜ **<code>消耗生命的法術會造成#%更多法術傷害</code>**
- <code>[desecrated] #% increased Damage while at least 5 Buried Blades are in your Presence</code>：<code>（空）</code> ➜ **<code>若你的存在範圍內至少有5把埋藏之刃，增加#%傷害</code>**
- <code>[desecrated] Channelling Skills deal #% increased Damage</code>：<code>（空）</code> ➜ **<code>引導技能增加#%傷害</code>**
- <code>[desecrated] #% increased Hazard Area of Effect</code>：<code>（空）</code> ➜ **<code>危險增加#%範圍效果</code>**
- <code>[desecrated] #% increased Damage if you have used a skill from Ready Stance Recently</code>：<code>（空）</code> ➜ **<code>若你近期從準備姿態下使用過技能，增加#%傷害</code>**
- <code>[desecrated] # to Shade Limit</code>：<code>（空）</code> ➜ **<code>#幽影上限</code>**
- <code>[desecrated] #% increased Hazard Immobilisation buildup</code>：<code>（空）</code> ➜ **<code>增加#%危險的禁錮累積</code>**
- <code>[enchant] #% Surpassing chance to Pierce a target</code>：<code>#% Surpassing chance to Pierce a target</code> ➜ **<code>有#%滿溢機率穿透一名敵人</code>**
- <code>[enchant] Allocates Apostle of Decay</code>：<code>（空）</code> ➜ **<code>配置衰敗使徒</code>**
- <code>[enchant] Allocates Champion of Sarn</code>：<code>（空）</code> ➜ **<code>配置薩恩冠軍</code>**
- <code>[enchant] Allocates Sanguine Rite</code>：<code>（空）</code> ➜ **<code>配置腥紅儀式</code>**
- <code>[explicit] Forgemark (Weapons)</code>：<code>（空）</code> ➜ **<code>熔爐標記 (武器)</code>**
- <code>[explicit] Forgemark (Armour)</code>：<code>（空）</code> ➜ **<code>熔爐標記 (護甲)</code>**
- <code>[explicit] Greater Forgemark (Armour)</code>：<code>（空）</code> ➜ **<code>高階熔爐標記 (護甲)</code>**
- <code>[explicit] Forgemark (Jewellery)</code>：<code>（空）</code> ➜ **<code>熔爐標記 (飾品)</code>**
- <code>[explicit] Damaging Attacks which do not already consume Endurance Charges consume an Endurance Charges if able to Gain #% of damage as Chaos damage</code>：<code>（空）</code> ➜ **<code>原先不會消耗耐力球的傷害性攻擊若允許，則會消耗1顆耐力球以獲得等同於#%傷害的混沌傷害</code>**
- <code>[explicit] #% of Cold Damage from Hits taken as Fire Damage</code>：<code>（空）</code> ➜ **<code>承受#%的擊中冰冷傷害視為火焰傷害</code>**
- <code>[explicit] Small Passive Skills in Radius also grant #% increased Damage with Ambushing Skills</code>：<code>（空）</code> ➜ **<code>範圍內小型天賦也會賦予 增加#%伏擊技能的傷害</code>**
- <code>[explicit] #% increased Immobilisation Buildup with Ambushing Skills</code>：<code>（空）</code> ➜ **<code>伏擊技能增加#%禁錮累積</code>**
- <code>[explicit] Small Passive Skills in Radius also grant #% increased Damage with Swords</code>：<code>（空）</code> ➜ **<code>範圍內小型天賦也會賦予 增加#%劍的傷害</code>**
- <code>[explicit] Bow Attacks Sacrifice a random Reviving Minion to fire # additional Arrows</code>：<code>（空）</code> ➜ **<code>弓攻擊會獻祭一名隨機的復甦召喚物以發射#枚額外箭矢</code>**
- <code>[explicit] Gain 1 Frenzy Charge every # second while at maximum Sacrificial Flame</code>：<code>（空）</code> ➜ **<code>處於最大獻祭之火層數時，每#秒獲得1顆狂怒球</code>**
- <code>[explicit] Hits with this Weapon always Ignite targets that are on Full Life</code>：<code>（空）</code> ➜ **<code>以此武器造成的擊中總是會點燃滿血的目標</code>**
- <code>[explicit] Recover Energy Shield equal to #% of Armour over 4 seconds when you Block</code>：<code>（空）</code> ➜ **<code>當你格擋時，在4秒內恢復等同於#%護甲的能量護盾</code>**
- <code>[explicit] #% increased Freeze Buildup inflicted on Parried targets</code>：<code>（空）</code> ➜ **<code>增加#%施加於被招架目標的冰凍累積</code>**
- <code>[explicit] Notable Passive Skills in Radius also grant #% Surpassing chance to Pierce a target</code>：<code>範圍內核心天賦也會賦予 #% Surpassing chance to Pierce a target</code> ➜ **<code>範圍內核心天賦也會賦予 有#%滿溢機率穿透一名敵人</code>**
- <code>[explicit] Consume all Power Charges every 8 seconds to cause Mana Flasks to gain # Flask Charges per Power Charge Consumed</code>：<code>（空）</code> ➜ **<code>每8秒消耗所有暴擊球，以使所有魔力藥劑根據每一消耗的暴擊球獲得#藥劑充能</code>**
- <code>[explicit] Every Rage also Grants #% increased Freeze Buildup</code>：<code>（空）</code> ➜ **<code>每一盛怒同時會增加#%冰凍累積</code>**
- <code>[explicit] # to Spirit for each of your empty Charm slots</code>：<code>（空）</code> ➜ **<code>每個空的護符欄位#精魂</code>**
- <code>[explicit] Hits with this weapon Penetrate infinite Cold Resistance of Chilled monsters</code>：<code>（空）</code> ➜ **<code>以此武器所造成的擊中會穿透冰緩怪物無限的冰冷抗性</code>**
- <code>[explicit] Enemies you Hinder are Dazed</code>：<code>（空）</code> ➜ **<code>被你阻礙的敵人會目眩</code>**
- <code>[explicit] Lose #% of maximum Life per second while you have a Soul</code>：<code>（空）</code> ➜ **<code>當你擁有一個靈魂時每秒失去#%最大生命</code>**
- <code>[explicit] Skills have #% increased Skill Speed per Connected Green Support Gem</code>：<code>（空）</code> ➜ **<code>增加#%每個連接的綠色輔助寶石使技能技能速度</code>**
- <code>[explicit] Benefits granted by Mana Tempest also apply to Attacks</code>：<code>（空）</code> ➜ **<code>魔力暴風賦予的加成同時會套用至攻擊</code>**
- <code>[explicit] Bow Attacks that Sacrifice a Minion are Pinning</code>：<code>（空）</code> ➜ **<code>獻祭了一名召喚物的弓攻擊會施加釘身</code>**
- <code>[explicit] The next # Fire Spell you cast after gaining a Fire Infusion is Ancestrally Boosted</code>：<code>（空）</code> ➜ **<code>你在獲得火焰灌注後接下來的#次火焰法術會被先祖強化</code>**
- <code>[explicit] Notable Passive Skills in Radius also grant Sand Disks have #% increased Area of Effect</code>：<code>（空）</code> ➜ **<code>範圍內核心天賦也會賦予 沙盤增加#%範圍效果</code>**
- <code>[explicit] Surprise enemies in your Presence when you break Stealth</code>：<code>（空）</code> ➜ **<code>當你脫離潛行時使你存在範圍內的敵人驚嚇</code>**
- <code>[explicit] #% to all Elemental Resistances per Rune in your Equipment</code>：<code>（空）</code> ➜ **<code>裝備中每擁有一個符文，即#%全元素抗性</code>**
- <code>[explicit] You have Executioner</code>：<code>（空）</code> ➜ **<code>你擁有處刑者</code>**
- <code>[explicit] Enemies in your Presence are Slowed by #%</code>：<code>（空）</code> ➜ **<code>處於你的存在範圍中的敵人會被減緩#%</code>**
- <code>[explicit] Critical Hits Break # Armour</code>：<code>（空）</code> ➜ **<code>暴擊會破壞#護甲</code>**
- <code>[explicit] Physical Damage from Hits also Contributes to Chill Magnitude</code>：<code>（空）</code> ➜ **<code>擊中的物理傷害也會貢獻至冰緩幅度</code>**
- <code>[explicit] Apply # Critical Weakness to Enemies when Consuming a Mark on them</code>：<code>（空）</code> ➜ **<code>對敵人消耗印記時，施加#層暴擊弱點</code>**
- <code>[explicit] #% of Fire Damage prevented Recouped as Life</code>：<code>（空）</code> ➜ **<code>被避免的#%火焰傷害會補償為生命</code>**
- <code>[explicit] # to Buried Blade Limit</code>：<code>（空）</code> ➜ **<code>#埋藏之刃的上限</code>**

> 仅展示前 50 项，其余 111 项见完整差异文件。

**🟢 新增 (321 项)**

- <code>[crafted] Notable Passive Skills in Radius also grant #% increased Magnitude of Ailments you inflict</code> ➜ <code>範圍內核心天賦也會賦予 增加#%你所施加之異常狀態的幅度</code>
- <code>[crafted] Allocates Short Temper</code>
- <code>[crafted] Allocates Emergency Cork</code>
- <code>[desecrated] #% chance when you gain an Endurance Charge to gain an additional Endurance Charge</code> ➜ <code>當你獲得一顆耐力球時，有#%機率獲得一顆額外的耐力球</code>
- <code>[desecrated] Small Passive Skills in Radius also grant #% increased Damage with Daggers</code>
- <code>[desecrated] Dagger Skills have #% chance to double number of Projectiles fired</code>
- <code>[desecrated] #% more Spell Damage while wielding a Melee Weapon</code>
- <code>[desecrated] #% increased bonuses gained from Shapeshifting forms</code> ➜ <code>增加#%在型態之間變形所獲得的加成</code>
- <code>[desecrated] Sand Disks have #% increased Area of Effect</code> ➜ <code>沙盤增加#%範圍效果</code>
- <code>[desecrated] # to Maximum Darkness</code> ➜ <code>#最大黑暗</code>
- <code>[desecrated] Notable Passive Skills in Radius also grant Sand Disks have #% increased Area of Effect</code> ➜ <code>範圍內核心天賦也會賦予 沙盤增加#%範圍效果</code>
- <code>[desecrated] #% increased Sand Disk Travel Distance</code> ➜ <code>增加#%沙盤的移動距離</code>
- <code>[desecrated] #% increased Trap Damage</code> ➜ <code>增加#%陷阱傷害</code>
- <code>[desecrated] Small Passive Skills in Radius also grant Shades have #% increased maximum Life</code> ➜ <code>範圍內小型天賦也會賦予 增加#%幽影最大生命</code>
- <code>[desecrated] Fragment Skills deal #% increased Damage</code> ➜ <code>增加#%碎片技能的傷害</code>
- <code>[desecrated] Hazards have #% Surpassing Chance to Rearm</code> ➜ <code>危險有#%滿溢機率再次武裝</code>
- <code>[desecrated] #% increased Damage with Daggers</code> ➜ <code>增加#%匕首傷害</code>
- <code>[desecrated] Small Passive Skills in Radius also grant #% increased Shade duration</code> ➜ <code>範圍內小型天賦也會賦予 增加#%幽影持續時間</code>
- <code>[desecrated] Small Passive Skills in Radius also grant Fragment Skills deal #% increased Damage</code> ➜ <code>範圍內小型天賦也會賦予 增加#%碎片技能的傷害</code>
- <code>[desecrated] Small Passive Skills in Radius also grant #% increased Trap Damage</code> ➜ <code>範圍內小型天賦也會賦予 增加#%陷阱傷害</code>
- <code>[desecrated] Notable Passive Skills in Radius also grant #% increased Cooldown Recovery Rate for throwing Traps</code> ➜ <code>範圍內核心天賦也會賦予 增加#%投擲陷阱的 冷卻時間恢復率</code>
- <code>[enchant] When stealing #, instead gain a random Shrine buff for 20 seconds</code>
- <code>[enchant] Allocates Greatsword</code>
- <code>[enchant] Allocates Devastation</code> ➜ <code>配置毀滅</code>
- <code>[enchant] Allocates Mechanical Genius</code>
- <code>[enchant] Allocates Blackfire Brew</code>
- <code>[enchant] Allocates Prospero's Due</code>
- <code>[enchant] Allocates Grandstanding</code>
- <code>[enchant] Allocates Perpetual Motion</code>
- <code>[enchant] Allocates Conjurer's Cocktail</code>
- <code>[enchant] Allocates Torturer's Thrill</code> ➜ <code>配置拷問者的快感</code>
- <code>[enchant] Allocates Sweeping Flame</code>
- <code>[enchant] Allocates Blade Capacitor</code>
- <code>[enchant] Allocates Emergency Cork</code>
- <code>[enchant] Allocates Rongokurai's Grace</code> ➜ <code>配置隆格庫萊的優雅</code>
- <code>[enchant] Allocates Giants Bellow</code>
- <code>[enchant] Allocates Autumn Forest</code>
- <code>[enchant] Allocates Catalytic Trigger</code>
- <code>[enchant] Allocates Blademaster</code>
- <code>[enchant] Allocates Ruination</code>
- <code>[enchant] Allocates Conjurer's Catalyst</code>
- <code>[enchant] Allocates Battle Dance</code>
- <code>[enchant] Allocates Despoliation</code>
- <code>[enchant] Allocates Festering Wounds</code> ➜ <code>配置潰爛傷口</code>
- <code>[enchant] Allocates A Debt to Darkness</code>
- <code>[enchant] Allocates Careful Planning</code>
- <code>[enchant] Allocates Deep Chalice</code>
- <code>[enchant] Allocates Blade Transistor</code>
- <code>[enchant] Allocates Spring Well</code>
- <code>[enchant] Allocates Excruciation</code>

### 🪙 通货材料变动 (static.json)

> 🟢 无内容变动

### 🔎 市集筛选变动 (filters.json)

> 🟢 无内容变动

[完整差异数据](CHANGELOG.diff.json)
