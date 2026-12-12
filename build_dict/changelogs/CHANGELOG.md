# POE2 官方交易字典最新编译报告 (CHANGELOG)

> 🕒 报告时间（北京时间）：2026/12/12 22:07:14

---

## 📊 编译结果与覆盖率指标总览

| 业务模块 | 有效总条目 | 官方台服完整对齐 | ⚠️ 待补全/保留原文 | 🌐 其他来源补全（完整 / 部分） | 🎯 字段完整率 |
| :--- | ---: | ---: | ---: | :--- | ---: |
| **🪙 通货材料** (static.json) | **662** | 662 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **🔎 市集筛选** (filters.json) | **202** | 202 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **📦 装备与暗金** (items.json) | **4259** | 0 | 🟡 19 项 | 完整 4240 / 部分 18 | **99.55%** |
| **⚡ 核心词缀** (stats.json) | **8927** | 8555 | 🟡 304 项 | 完整 68 / 部分 0 | **96.59%** |

> 已排除占位项及无可见文本项；物品按名称和基底共同统计。完整率反映字段齐备程度，不代表全部译文已验证。

---

## 📁 产物输出与引用说明

- **基础字典输出路径**：`dict/tw/`
  - `dict/tw/static.json`（通货材料：100.00% 字段完整率）
  - `dict/tw/filters.json`（市集筛选：100.00% 字段完整率）
  - `dict/tw/items.json`（装备与暗金：99.55% 字段完整率）
  - `dict/tw/stats.json`（核心词缀：96.59% 字段完整率）

---

## 🔍 待补全的装备明细清单 (19 项)

| 序号 | 分类 | 英文物品 | 待补全字段 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>armour</code> | <code>Pledge of Absolution Burnished Gauntlets</code> | 名称 | 部分翻译 |
| 2 | <code>armour</code> | <code>Forbidden Gaze Chain Tiara</code> | 名称 | 部分翻译 |
| 3 | <code>armour</code> | <code>The Honoured Dead Closed Helm</code> | 名称 | 部分翻译 |
| 4 | <code>armour</code> | <code>Seven-League Step Featherweight Boots</code> | 名称 | 部分翻译 |
| 5 | <code>armour</code> | <code>The Biting Gale Full Plate</code> | 名称 | 部分翻译 |
| 6 | <code>armour</code> | <code>Stalwart Ode Laminate Buckler</code> | 名称 | 部分翻译 |
| 7 | <code>armour</code> | <code>Pledge of Absolution Runemastered Burnished Gauntlets</code> | 名称 | 部分翻译 |
| 8 | <code>armour</code> | <code>The Biting Gale Runemastered Full Plate</code> | 名称 | 部分翻译 |
| 9 | <code>armour</code> | <code>Vow of Naoma Runemastered Wayfarer Jacket</code> | 名称 | 部分翻译 |
| 10 | <code>armour</code> | <code>Dreamer's Benediction Spiral Wraps</code> | 名称 | 部分翻译 |
| 11 | <code>armour</code> | <code>Caged Mammoth Titan Mitts</code> | 名称 | 部分翻译 |
| 12 | <code>armour</code> | <code>Vow of Naoma Wayfarer Jacket</code> | 名称 | 部分翻译 |
| 13 | <code>currency</code> | <code>Aldur's Legacy</code> | 基底 | 缺失或保留原文 |
| 14 | <code>weapon</code> | <code>Viper's Pledge Bloodletting Dagger</code> | 名称 | 部分翻译 |
| 15 | <code>weapon</code> | <code>Seske's Spoon Crone Knife</code> | 名称 | 部分翻译 |
| 16 | <code>weapon</code> | <code>Ervig's Cane Druidic Staff</code> | 名称 | 部分翻译 |
| 17 | <code>weapon</code> | <code>Grasp of Undeath Galvanic Wand</code> | 名称 | 部分翻译 |
| 18 | <code>weapon</code> | <code>Ancestral Arbalest Piercing Crossbow</code> | 名称 | 部分翻译 |
| 19 | <code>weapon</code> | <code>Guiding Palm Shrine Sceptre (Legacy)</code> | 名称 | 部分翻译 |

---

## 🔍 待核对的核心词缀明细清单 (304 条)

| 序号 | 词缀分类 | 机器 ID | 英文词缀原文 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>explicit</code> | <code>explicit.forgemarked&#124;1</code> | <code>Forgemark (Weapons)</code> | 缺失或保留原文 |
| 2 | <code>explicit</code> | <code>explicit.forgemarked&#124;19</code> | <code>Upgrading Forgemark (Jewellery)</code> | 缺失或保留原文 |
| 3 | <code>explicit</code> | <code>explicit.forgemarked&#124;2</code> | <code>Greater Forgemark (Weapons)</code> | 缺失或保留原文 |
| 4 | <code>explicit</code> | <code>explicit.forgemarked&#124;4</code> | <code>Forgemark (Armour)</code> | 缺失或保留原文 |
| 5 | <code>explicit</code> | <code>explicit.forgemarked&#124;5</code> | <code>Greater Forgemark (Armour)</code> | 缺失或保留原文 |
| 6 | <code>explicit</code> | <code>explicit.forgemarked&#124;7</code> | <code>Forgemark (Jewellery)</code> | 缺失或保留原文 |
| 7 | <code>explicit</code> | <code>explicit.forgemarked&#124;8</code> | <code>Greater Forgemark (Jewellery)</code> | 缺失或保留原文 |
| 8 | <code>explicit</code> | <code>explicit.stat_1004313259</code> | <code>Allies in your Presence gain #% of the total Armour on your equipped Armour Items Allies in your Presence gain #% of the total Evasion on your equipped Armour Items</code> | 缺失或保留原文 |
| 9 | <code>explicit</code> | <code>explicit.stat_1015911408</code> | <code>Damaging Attacks which do not already consume Endurance Charges consume an Endurance Charges if able to Gain #% of damage as Chaos damage</code> | 缺失或保留原文 |
| 10 | <code>explicit</code> | <code>explicit.stat_102379172</code> | <code># to maximum number of Summoned Totems which use Melee Attacks</code> | 缺失或保留原文 |
| 11 | <code>explicit</code> | <code>explicit.stat_1138742368</code> | <code>Increases and Reductions to Light Radius also apply to Area of Effect at #% of their value</code> | 缺失或保留原文 |
| 12 | <code>explicit</code> | <code>explicit.stat_1189760108</code> | <code>#% of Cold Damage from Hits taken as Fire Damage</code> | 缺失或保留原文 |
| 13 | <code>explicit</code> | <code>explicit.stat_1202697865</code> | <code>Small Passive Skills in Radius also grant #% increased Damage with Ambushing Skills</code> | 缺失或保留原文 |
| 14 | <code>explicit</code> | <code>explicit.stat_1365966703</code> | <code>#% increased Immobilisation Buildup with Ambushing Skills</code> | 缺失或保留原文 |
| 15 | <code>explicit</code> | <code>explicit.stat_1400313697</code> | <code>Increases and Reductions to  Cold and Lightning Damage in Radius are transformed to apply to Fire Damage</code> | 缺失或保留原文 |
| 16 | <code>explicit</code> | <code>explicit.stat_1417549986</code> | <code>Small Passive Skills in Radius also grant #% increased Damage with Swords</code> | 缺失或保留原文 |
| 17 | <code>explicit</code> | <code>explicit.stat_1441232665</code> | <code>Small Passive Skills in Radius also grant #% increased Damage with Daggers</code> | 缺失或保留原文 |
| 18 | <code>explicit</code> | <code>explicit.stat_1465017524</code> | <code>#% increased Experience gained per 5 Player levels</code> | 缺失或保留原文 |
| 19 | <code>explicit</code> | <code>explicit.stat_146924886</code> | <code># to Level of all Skills with a Dexterity requirement</code> | 缺失或保留原文 |
| 20 | <code>explicit</code> | <code>explicit.stat_151300265</code> | <code>Bow Attacks Sacrifice a random Reviving Minion to fire # additional Arrows</code> | 缺失或保留原文 |
| 21 | <code>explicit</code> | <code>explicit.stat_1572579203</code> | <code>Gain 1 Frenzy Charge every # second while at maximum Sacrificial Flame</code> | 缺失或保留原文 |
| 22 | <code>explicit</code> | <code>explicit.stat_157422034</code> | <code>Hits with this Weapon always Ignite targets that are on Full Life</code> | 缺失或保留原文 |
| 23 | <code>explicit</code> | <code>explicit.stat_1574714713</code> | <code>Recover Energy Shield equal to #% of Armour over 4 seconds when you Block</code> | 缺失或保留原文 |
| 24 | <code>explicit</code> | <code>explicit.stat_1593330890</code> | <code>Hits with this weapon have # to # Added Physical Damage per 10 Spirit</code> | 缺失或保留原文 |
| 25 | <code>explicit</code> | <code>explicit.stat_1614925008</code> | <code>#% increased Freeze Buildup inflicted on Parried targets</code> | 缺失或保留原文 |
| 26 | <code>explicit</code> | <code>explicit.stat_1669696904</code> | <code>Sword Skills used from Ready Stance have #% chance to be Echoed</code> | 缺失或保留原文 |
| 27 | <code>explicit</code> | <code>explicit.stat_1687542781</code> | <code>Notable Passive Skills in Radius also grant #% to Lightning Resistance</code> | 缺失或保留原文 |
| 28 | <code>explicit</code> | <code>explicit.stat_179271999</code> | <code>#% increased Mana Cost Efficiency of Channelling Skills</code> | 缺失或保留原文 |
| 29 | <code>explicit</code> | <code>explicit.stat_1853099731</code> | <code>Maximum base Critical Hit Chance for Spells is 15%</code> | 缺失或保留原文 |
| 30 | <code>explicit</code> | <code>explicit.stat_1857497347</code> | <code>Consume all Power Charges every 8 seconds to cause Mana Flasks to gain # Flask Charges per Power Charge Consumed</code> | 缺失或保留原文 |
| 31 | <code>explicit</code> | <code>explicit.stat_1861029758</code> | <code>Every Rage also Grants #% increased Freeze Buildup</code> | 缺失或保留原文 |
| 32 | <code>explicit</code> | <code>explicit.stat_1867725690</code> | <code>Hits with this Weapon have #% chance to Trigger Molten Shower per 25 Strength</code> | 缺失或保留原文 |
| 33 | <code>explicit</code> | <code>explicit.stat_187400278</code> | <code># to Spirit for each of your empty Charm slots</code> | 缺失或保留原文 |
| 34 | <code>explicit</code> | <code>explicit.stat_189682386</code> | <code>Hits with this weapon Penetrate infinite Cold Resistance of Chilled monsters</code> | 缺失或保留原文 |
| 35 | <code>explicit</code> | <code>explicit.stat_1903717236</code> | <code>Enemies you Hinder are Dazed</code> | 缺失或保留原文 |
| 36 | <code>explicit</code> | <code>explicit.stat_1921812304</code> | <code>Lose #% of maximum Life per second while you have a Soul</code> | 缺失或保留原文 |
| 37 | <code>explicit</code> | <code>explicit.stat_1943936136</code> | <code>Skills have #% increased Skill Speed per Connected Green Support Gem</code> | 缺失或保留原文 |
| 38 | <code>explicit</code> | <code>explicit.stat_2069349537</code> | <code>Benefits granted by Mana Tempest also apply to Attacks</code> | 缺失或保留原文 |
| 39 | <code>explicit</code> | <code>explicit.stat_2070767599</code> | <code>Bow Attacks that Sacrifice a Minion are Pinning</code> | 缺失或保留原文 |
| 40 | <code>explicit</code> | <code>explicit.stat_2079437353</code> | <code>The next # Fire Spell you cast after gaining a Fire Infusion is Ancestrally Boosted</code> | 缺失或保留原文 |
| 41 | <code>explicit</code> | <code>explicit.stat_2087242495</code> | <code>Notable Passive Skills in Radius also grant Sand Disks have #% increased Area of Effect</code> | 缺失或保留原文 |
| 42 | <code>explicit</code> | <code>explicit.stat_2091914619</code> | <code>Surprise enemies in your Presence when you break Stealth</code> | 缺失或保留原文 |
| 43 | <code>explicit</code> | <code>explicit.stat_2103621252</code> | <code>Eat a Soul when you Hit a Unique Enemy, no more than once every second</code> | 缺失或保留原文 |
| 44 | <code>explicit</code> | <code>explicit.stat_2136270435</code> | <code>#% to all Elemental Resistances per Rune in your Equipment</code> | 缺失或保留原文 |
| 45 | <code>explicit</code> | <code>explicit.stat_2166516938</code> | <code>You have Executioner</code> | 缺失或保留原文 |
| 46 | <code>explicit</code> | <code>explicit.stat_219621047</code> | <code>Enemies in your Presence are Slowed by #%</code> | 缺失或保留原文 |
| 47 | <code>explicit</code> | <code>explicit.stat_22175330</code> | <code>Critical Hits Break # Armour</code> | 缺失或保留原文 |
| 48 | <code>explicit</code> | <code>explicit.stat_2227042420</code> | <code>Physical Damage from Hits also Contributes to Chill Magnitude</code> | 缺失或保留原文 |
| 49 | <code>explicit</code> | <code>explicit.stat_227374493</code> | <code>#% increased Movement Speed Penalty while Readied</code> | 缺失或保留原文 |
| 50 | <code>explicit</code> | <code>explicit.stat_2280697754</code> | <code>Apply # Critical Weakness to Enemies when Consuming a Mark on them</code> | 缺失或保留原文 |
| 51 | <code>explicit</code> | <code>explicit.stat_228082522</code> | <code>#% of Fire Damage prevented Recouped as Life</code> | 缺失或保留原文 |
| 52 | <code>explicit</code> | <code>explicit.stat_2293903600</code> | <code># to Buried Blade Limit</code> | 缺失或保留原文 |
| 53 | <code>explicit</code> | <code>explicit.stat_2321178454</code> | <code>#% Surpassing chance to Pierce a target</code> | 缺失或保留原文 |
| 54 | <code>explicit</code> | <code>explicit.stat_2337511657</code> | <code>Trigger Curtain Call when your Marks Activate</code> | 缺失或保留原文 |
| 55 | <code>explicit</code> | <code>explicit.stat_2339012908</code> | <code># to Level of all Skills with a Strength requirement</code> | 缺失或保留原文 |
| 56 | <code>explicit</code> | <code>explicit.stat_2340699696</code> | <code># metres to Melee Strike Range with Daggers</code> | 缺失或保留原文 |
| 57 | <code>explicit</code> | <code>explicit.stat_2422708892&#124;59451</code> | <code>Passives in Radius of Withering Disintegration can be Allocated without being connected to your tree</code> | 缺失或保留原文 |
| 58 | <code>explicit</code> | <code>explicit.stat_2446730294</code> | <code>Ancestral Boost has #% increased effect on your skills per summoned Spirit of Ngamahu</code> | 缺失或保留原文 |
| 59 | <code>explicit</code> | <code>explicit.stat_2472650718</code> | <code>Companions deal #% increased damage per Idol in your Equipment</code> | 缺失或保留原文 |
| 60 | <code>explicit</code> | <code>explicit.stat_2473123772</code> | <code>Modifiers which make Ignite deal damage faster also affect how quickly it Spreads</code> | 缺失或保留原文 |
| 61 | <code>explicit</code> | <code>explicit.stat_2473828449</code> | <code>#% more Spell Damage with Spells that cost Life</code> | 缺失或保留原文 |
| 62 | <code>explicit</code> | <code>explicit.stat_2504304878</code> | <code>#% increased Damage while at least 5 Buried Blades are in your Presence</code> | 缺失或保留原文 |
| 63 | <code>explicit</code> | <code>explicit.stat_251272389</code> | <code>#% chance when collecting an Elemental Infusion to gain another different Elemental Infusion</code> | 缺失或保留原文 |
| 64 | <code>explicit</code> | <code>explicit.stat_2528874562</code> | <code>Minions cause #% increased Stun Buildup</code> | 缺失或保留原文 |
| 65 | <code>explicit</code> | <code>explicit.stat_2534271310</code> | <code># to maximum number of Summoned Totems which cast Spells</code> | 缺失或保留原文 |
| 66 | <code>explicit</code> | <code>explicit.stat_2568794419</code> | <code>Gain a Power Charge every # seconds while Sprinting</code> | 缺失或保留原文 |
| 67 | <code>explicit</code> | <code>explicit.stat_2587176568</code> | <code>#% increased Reservation Efficiency of Skills</code> | 缺失或保留原文 |
| 68 | <code>explicit</code> | <code>explicit.stat_2604813697</code> | <code>Every Rage also grants # Life gained per enemy killed</code> | 缺失或保留原文 |
| 69 | <code>explicit</code> | <code>explicit.stat_2606784727</code> | <code>On Freezing Enemies create Chilled Ground</code> | 缺失或保留原文 |
| 70 | <code>explicit</code> | <code>explicit.stat_2619717864</code> | <code>Ignites inflicted with this Weapon Spread to other Enemies that stay within 2 metres for 0.5 seconds</code> | 缺失或保留原文 |
| 71 | <code>explicit</code> | <code>explicit.stat_2658030522</code> | <code>Life Regeneration can Overflow Maximum Life</code> | 缺失或保留原文 |
| 72 | <code>explicit</code> | <code>explicit.stat_266106022</code> | <code>Cannot cause Immobilisation buildup</code> | 缺失或保留原文 |
| 73 | <code>explicit</code> | <code>explicit.stat_2679696726</code> | <code>Gain #% of Damage as Extra Cold Damage against Frozen targets</code> | 缺失或保留原文 |
| 74 | <code>explicit</code> | <code>explicit.stat_2694936384</code> | <code>#% of Life Loss from Hits is prevented, then that much Life is lost over 4 seconds instead</code> | 缺失或保留原文 |
| 75 | <code>explicit</code> | <code>explicit.stat_2733285506</code> | <code>Channelling Skills deal #% increased Damage</code> | 缺失或保留原文 |
| 76 | <code>explicit</code> | <code>explicit.stat_2733471571</code> | <code>#% of Evasion Rating also grants Elemental Damage reduction</code> | 缺失或保留原文 |
| 77 | <code>explicit</code> | <code>explicit.stat_2746605664</code> | <code>Place up to your Totem Limit when placing a Ballista Totem</code> | 缺失或保留原文 |
| 78 | <code>explicit</code> | <code>explicit.stat_2760493352</code> | <code>Every Rage also grants # to # Added Physical Damage to Melee Attacks</code> | 缺失或保留原文 |
| 79 | <code>explicit</code> | <code>explicit.stat_2762445213</code> | <code>#% of Damage from Hits is taken from your nearest Totem's Life before you</code> | 缺失或保留原文 |
| 80 | <code>explicit</code> | <code>explicit.stat_276836516</code> | <code>Gain #% increased Critical Hit Chance each second, up to #%. This Critical Hit Chance is lost whenever you Critically Hit</code> | 缺失或保留原文 |
| 81 | <code>explicit</code> | <code>explicit.stat_2796170852</code> | <code>Wayfarer</code> | 缺失或保留原文 |
| 82 | <code>explicit</code> | <code>explicit.stat_2799651041</code> | <code>Ignites you inflict on Blinded targets deal Damage #% faster</code> | 缺失或保留原文 |
| 83 | <code>explicit</code> | <code>explicit.stat_283649372</code> | <code>Cannot be Chilled</code> | 缺失或保留原文 |
| 84 | <code>explicit</code> | <code>explicit.stat_2850904452</code> | <code>Inflict # Critical Weakness on Enemies within 3 metres of Shades you create</code> | 缺失或保留原文 |
| 85 | <code>explicit</code> | <code>explicit.stat_2869634113</code> | <code>#% of Non-Fire Damage is taken as Fire damage</code> | 缺失或保留原文 |
| 86 | <code>explicit</code> | <code>explicit.stat_2880337602</code> | <code>#% increased Hazard Area of Effect</code> | 缺失或保留原文 |
| 87 | <code>explicit</code> | <code>explicit.stat_2880392358</code> | <code>Invocated Spells deal #% increased Damage</code> | 缺失或保留原文 |
| 88 | <code>explicit</code> | <code>explicit.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 89 | <code>explicit</code> | <code>explicit.stat_2952321065</code> | <code>Small Passive Skills in Radius also grant Shades have #% increased maximum Life</code> | 缺失或保留原文 |
| 90 | <code>explicit</code> | <code>explicit.stat_2957328852</code> | <code>Your Strikes are Vampirically Boosted once every 6 seconds</code> | 缺失或保留原文 |
| 91 | <code>explicit</code> | <code>explicit.stat_2976823491</code> | <code>Inflict Haunted for # second on Blinding an enemy</code> | 缺失或保留原文 |
| 92 | <code>explicit</code> | <code>explicit.stat_2996445420</code> | <code>Critical Strikes have Culling Strike</code> | 缺失或保留原文 |
| 93 | <code>explicit</code> | <code>explicit.stat_3013347982</code> | <code>Hits with this weapon Penetrate infinite Lightning Resistance of Shocked monsters</code> | 缺失或保留原文 |
| 94 | <code>explicit</code> | <code>explicit.stat_3121643068</code> | <code>Notable Passive Skills in Radius also grant #% Surpassing chance to extract an additional Impale</code> | 缺失或保留原文 |
| 95 | <code>explicit</code> | <code>explicit.stat_3129377932</code> | <code>#% increased bonuses gained from Equipped Rings and Amulets</code> | 缺失或保留原文 |
| 96 | <code>explicit</code> | <code>explicit.stat_3193713651</code> | <code>#% increased Life Recovery rate per 5% missing Unreserved Life</code> | 缺失或保留原文 |
| 97 | <code>explicit</code> | <code>explicit.stat_3197803470</code> | <code>Gain #% of Damage as Extra Fire Damage per Sacrificial Flame</code> | 缺失或保留原文 |
| 98 | <code>explicit</code> | <code>explicit.stat_3201613524</code> | <code>Grants Skill: Withering Presence</code> | 缺失或保留原文 |
| 99 | <code>explicit</code> | <code>explicit.stat_3248534916</code> | <code>Ancestrally Boosted Attacks deal #% increased Damage</code> | 缺失或保留原文 |
| 100 | <code>explicit</code> | <code>explicit.stat_3304468325</code> | <code>#% increased Reservation Efficiency of Totem Skills</code> | 缺失或保留原文 |
| 101 | <code>explicit</code> | <code>explicit.stat_3305101652</code> | <code>Hits that Freeze targets always inflict Bleeding</code> | 缺失或保留原文 |
| 102 | <code>explicit</code> | <code>explicit.stat_331546874</code> | <code>Gain Fortified when you Block a Hit while your Shield is Raised</code> | 缺失或保留原文 |
| 103 | <code>explicit</code> | <code>explicit.stat_3322550838</code> | <code>Your current Energy Shield is added to your Armour for determining your Physical Damage Reduction from Armour</code> | 缺失或保留原文 |
| 104 | <code>explicit</code> | <code>explicit.stat_3326644072</code> | <code>Notable Passive Skills in Radius also grant Hazards have #% Surpassing Chance to Rearm</code> | 缺失或保留原文 |
| 105 | <code>explicit</code> | <code>explicit.stat_3332968253</code> | <code>Grants Wildwood Empowerment Bonuses based on your Charms</code> | 缺失或保留原文 |
| 106 | <code>explicit</code> | <code>explicit.stat_3353271318</code> | <code>#% more Spell Physical Damage</code> | 缺失或保留原文 |
| 107 | <code>explicit</code> | <code>explicit.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 108 | <code>explicit</code> | <code>explicit.stat_3403461239</code> | <code>Extra gore</code> | 缺失或保留原文 |
| 109 | <code>explicit</code> | <code>explicit.stat_3491867636</code> | <code>#% increased Damage if you have used a skill from Ready Stance Recently</code> | 缺失或保留原文 |
| 110 | <code>explicit</code> | <code>explicit.stat_3510243006</code> | <code>Immune to Chill</code> | 缺失或保留原文 |
| 111 | <code>explicit</code> | <code>explicit.stat_3544019921</code> | <code>Chance to Deflect Hits is Lucky if Stealth has broken Recently</code> | 缺失或保留原文 |
| 112 | <code>explicit</code> | <code>explicit.stat_3578019404</code> | <code>#% chance on Shocking Enemies to created Shocked Ground</code> | 缺失或保留原文 |
| 113 | <code>explicit</code> | <code>explicit.stat_3597004637</code> | <code>Benefits granted by Archmage also apply to Attacks</code> | 缺失或保留原文 |
| 114 | <code>explicit</code> | <code>explicit.stat_3614871769</code> | <code>DNT-UNUSED Life Recovery from Flasks applies to Runic Ward instead during Effect</code> | 缺失或保留原文 |
| 115 | <code>explicit</code> | <code>explicit.stat_3626423489</code> | <code>#% more Life Regeneration Rate</code> | 缺失或保留原文 |
| 116 | <code>explicit</code> | <code>explicit.stat_3634268666</code> | <code>Minions Revive #% faster if all your Minions are Companions</code> | 缺失或保留原文 |
| 117 | <code>explicit</code> | <code>explicit.stat_3710790978</code> | <code>Invocated Spells deal #% more Damage</code> | 缺失或保留原文 |
| 118 | <code>explicit</code> | <code>explicit.stat_3762412853</code> | <code>Attacks with this Weapon Penetrate #% Chaos Resistance</code> | 缺失或保留原文 |
| 119 | <code>explicit</code> | <code>explicit.stat_3799657280</code> | <code>Skills which leap into the air Trigger Thunderous Impact when you land</code> | 缺失或保留原文 |
| 120 | <code>explicit</code> | <code>explicit.stat_3809218322</code> | <code>Mana Leech recovers based on Lightning Damage as well as Physical Damage</code> | 缺失或保留原文 |
| 121 | <code>explicit</code> | <code>explicit.stat_3810671395</code> | <code>+1% to Maximum Fire Resistance per Red Support Gem Socketed</code> | 缺失或保留原文 |
| 122 | <code>explicit</code> | <code>explicit.stat_3868419741</code> | <code>Allies in your Presence gain added Attack Damage equal to #% of your main hand Weapon's damage</code> | 缺失或保留原文 |
| 123 | <code>explicit</code> | <code>explicit.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 124 | <code>explicit</code> | <code>explicit.stat_3947148752</code> | <code>Skills deal #% increased Damage per Connected Red Support Gem</code> | 缺失或保留原文 |
| 125 | <code>explicit</code> | <code>explicit.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 126 | <code>explicit</code> | <code>explicit.stat_4025030804</code> | <code>#% increased Magnitude of Poison you inflict per Shade you have</code> | 缺失或保留原文 |
| 127 | <code>explicit</code> | <code>explicit.stat_4025171873</code> | <code>Shades cannot be damaged by enemies while you have no Equipped Helmet</code> | 缺失或保留原文 |
| 128 | <code>explicit</code> | <code>explicit.stat_4085211790</code> | <code># to Shade Limit</code> | 缺失或保留原文 |
| 129 | <code>explicit</code> | <code>explicit.stat_4088220207</code> | <code>Gain 1 Crushing Pressure every # seconds while stationary, up to a maximum of 15</code> | 缺失或保留原文 |
| 130 | <code>explicit</code> | <code>explicit.stat_4122481434</code> | <code>Small Passive Skills in Radius also grant #% increased Impale Magnitude</code> | 缺失或保留原文 |
| 131 | <code>explicit</code> | <code>explicit.stat_4122972282</code> | <code>#% increased Hazard Immobilisation buildup</code> | 缺失或保留原文 |
| 132 | <code>explicit</code> | <code>explicit.stat_4128314868</code> | <code>Gain 1 Leviathan Scale every # seconds</code> | 缺失或保留原文 |
| 133 | <code>explicit</code> | <code>explicit.stat_4145229342</code> | <code>Notable Passive Skills in Radius also grant #% Surpassing Chance to create an additional Fissure</code> | 缺失或保留原文 |
| 134 | <code>explicit</code> | <code>explicit.stat_4149302743</code> | <code>Banners gain # Glory per second</code> | 缺失或保留原文 |
| 135 | <code>explicit</code> | <code>explicit.stat_4166288804</code> | <code>Minions explode on death, dealing #% of their maximum life as Physical Damage to enemies within 2 metres</code> | 缺失或保留原文 |
| 136 | <code>explicit</code> | <code>explicit.stat_4191110791</code> | <code>Companions gain added Attack damage equal to #% of your main hand Weapon's damage</code> | 缺失或保留原文 |
| 137 | <code>explicit</code> | <code>explicit.stat_420762674</code> | <code>Allies in your Presence Regenerate Mana equal to #% of your maximum Mana per second</code> | 缺失或保留原文 |
| 138 | <code>explicit</code> | <code>explicit.stat_4212255859</code> | <code>Cannot be Knocked Back</code> | 缺失或保留原文 |
| 139 | <code>explicit</code> | <code>explicit.stat_4223521575</code> | <code>Charms cannot be Used</code> | 缺失或保留原文 |
| 140 | <code>explicit</code> | <code>explicit.stat_4228756144</code> | <code>#% of Physical Damage taken as Chaos Damage</code> | 缺失或保留原文 |
| 141 | <code>explicit</code> | <code>explicit.stat_4231559485</code> | <code>-# second to base Energy Shield Recharge delay</code> | 缺失或保留原文 |
| 142 | <code>explicit</code> | <code>explicit.stat_4260011184</code> | <code>Notable Passive Skills in Radius also grant #% increased Sand Disk Travel Distance</code> | 缺失或保留原文 |
| 143 | <code>explicit</code> | <code>explicit.stat_445314012</code> | <code>Targets Blinded by you cannot inflict Damaging Ailments</code> | 缺失或保留原文 |
| 144 | <code>explicit</code> | <code>explicit.stat_451088309</code> | <code>Pinned enemies cannot perform actions</code> | 缺失或保留原文 |
| 145 | <code>explicit</code> | <code>explicit.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 146 | <code>explicit</code> | <code>explicit.stat_468239242</code> | <code>Enemies in your Presence Gain #% of their Physical Damage as Extra Fire Damage</code> | 缺失或保留原文 |
| 147 | <code>explicit</code> | <code>explicit.stat_469662523</code> | <code>Regenerate Mana equal to #% of maximum Life per second</code> | 缺失或保留原文 |
| 148 | <code>explicit</code> | <code>explicit.stat_493812998</code> | <code># to Level of all Skills with an Intelligence requirement</code> | 缺失或保留原文 |
| 149 | <code>explicit</code> | <code>explicit.stat_517280174</code> | <code>On Killing a Rare monster, a random Linked Minion gains its Modifiers for # seconds</code> | 缺失或保留原文 |
| 150 | <code>explicit</code> | <code>explicit.stat_519646095</code> | <code>#% increased Mana Cost Efficiency of Skills used by Totems</code> | 缺失或保留原文 |
| 151 | <code>explicit</code> | <code>explicit.stat_544018851</code> | <code>Consume 1 Crushing Pressure to Trigger Mountain's Wake every # seconds while moving</code> | 缺失或保留原文 |
| 152 | <code>explicit</code> | <code>explicit.stat_555644318</code> | <code>Lose #% of current Runic Ward when Effect ends to gain #% of that amount as Guard for # seconds</code> | 缺失或保留原文 |
| 153 | <code>explicit</code> | <code>explicit.stat_59125586</code> | <code>Gain # Leviathan Scales for each Endurance Charge you consume</code> | 缺失或保留原文 |
| 154 | <code>explicit</code> | <code>explicit.stat_605045744</code> | <code># to Limit for Fire Skills</code> | 缺失或保留原文 |
| 155 | <code>explicit</code> | <code>explicit.stat_610095670</code> | <code>Skills have #% increased Critical Hit Chance per Connected Blue Support Gem</code> | 缺失或保留原文 |
| 156 | <code>explicit</code> | <code>explicit.stat_619764700</code> | <code>When you cast a Spell, set a Mana Flask with greater than 50% of maximum Charges remaining to 50% That Spell deals #% more Chaos Damage over Time per Flask Charge removed this way</code> | 缺失或保留原文 |
| 157 | <code>explicit</code> | <code>explicit.stat_62819277</code> | <code>Targets you Fully Armour Break count as on Full Life</code> | 缺失或保留原文 |
| 158 | <code>explicit</code> | <code>explicit.stat_630587372</code> | <code>Gain # Rage per second while Sprinting</code> | 缺失或保留原文 |
| 159 | <code>explicit</code> | <code>explicit.stat_631174205</code> | <code>Shade duration is infinite</code> | 缺失或保留原文 |
| 160 | <code>explicit</code> | <code>explicit.stat_650991853</code> | <code>Skills can build and retain Combo regardless of Weapon Set</code> | 缺失或保留原文 |
| 161 | <code>explicit</code> | <code>explicit.stat_679019978</code> | <code>#% of Damage is taken from Mana before Life while not on Low Mana</code> | 缺失或保留原文 |
| 162 | <code>explicit</code> | <code>explicit.stat_696675164</code> | <code>Bow Attacks that Sacrifice a Minion Gain #% of Damage as Extra Physical Damage</code> | 缺失或保留原文 |
| 163 | <code>explicit</code> | <code>explicit.stat_70236565</code> | <code>Every Rage also grants #% increased physical Damage Taken</code> | 缺失或保留原文 |
| 164 | <code>explicit</code> | <code>explicit.stat_774600046</code> | <code>#% increased Life Regeneration rate per Soul</code> | 缺失或保留原文 |
| 165 | <code>explicit</code> | <code>explicit.stat_784771706</code> | <code>Trigger Toxic Pustule when you Poison an enemy</code> | 缺失或保留原文 |
| 166 | <code>explicit</code> | <code>explicit.stat_787297801</code> | <code>Small Passive Skills in Radius also grant Fragment Skills deal #% increased Damage</code> | 缺失或保留原文 |
| 167 | <code>explicit</code> | <code>explicit.stat_791835907</code> | <code>#% to Spell Critical Hit Chance</code> | 缺失或保留原文 |
| 168 | <code>explicit</code> | <code>explicit.stat_817816863</code> | <code>Your Armour cannot be Broken</code> | 缺失或保留原文 |
| 169 | <code>explicit</code> | <code>explicit.stat_821104260</code> | <code>You have no Lightning Resistance</code> | 缺失或保留原文 |
| 170 | <code>explicit</code> | <code>explicit.stat_839061788</code> | <code>Allies in your Presence Regenerate Life equal to #% of your maximum Life per second</code> | 缺失或保留原文 |
| 171 | <code>explicit</code> | <code>explicit.stat_888649875</code> | <code>Attacks using your Weapons have Added Physical Damage equal to #% of the Accuracy Rating on the Weapon</code> | 缺失或保留原文 |
| 172 | <code>explicit</code> | <code>explicit.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 173 | <code>explicit</code> | <code>explicit.stat_904670092</code> | <code>+# to maximum Fire Infusions</code> | 缺失或保留原文 |
| 174 | <code>explicit</code> | <code>explicit.stat_919602716</code> | <code># to Limit for Cold Skills</code> | 缺失或保留原文 |
| 175 | <code>explicit</code> | <code>explicit.stat_934192761</code> | <code>Gain Guard for 4 seconds equal to #% of Damage Blocked</code> | 缺失或保留原文 |
| 176 | <code>explicit</code> | <code>explicit.stat_960127487</code> | <code>Lightning damage from Hits does not Contribute to Shock Chance</code> | 缺失或保留原文 |
| 177 | <code>explicit</code> | <code>explicit.stat_964903593</code> | <code>#% more Armour from Equipped Body Armour</code> | 缺失或保留原文 |
| 178 | <code>explicit</code> | <code>explicit.stat_967627487</code> | <code>#% increased Damage over Time</code> | 缺失或保留原文 |
| 179 | <code>explicit</code> | <code>explicit.stat_993866933</code> | <code>You cannot increase the Rarity of Items found</code> | 缺失或保留原文 |
| 180 | <code>implicit</code> | <code>implicit.stat_2321178454</code> | <code>#% Surpassing chance to Pierce a target</code> | 缺失或保留原文 |
| 181 | <code>implicit</code> | <code>implicit.stat_2523260499</code> | <code>#% chance to double Projectiles of Merging Skills</code> | 缺失或保留原文 |
| 182 | <code>implicit</code> | <code>implicit.stat_3691641145</code> | <code>#% increased Damage taken</code> | 缺失或保留原文 |
| 183 | <code>fractured</code> | <code>fractured.stat_2321178454</code> | <code>#% Surpassing chance to Pierce a target</code> | 缺失或保留原文 |
| 184 | <code>fractured</code> | <code>fractured.stat_2976823491</code> | <code>Inflict Haunted for # second on Blinding an enemy</code> | 缺失或保留原文 |
| 185 | <code>fractured</code> | <code>fractured.stat_2996445420</code> | <code>Critical Strikes have Culling Strike</code> | 缺失或保留原文 |
| 186 | <code>fractured</code> | <code>fractured.stat_3201613524</code> | <code>Grants Skill: Withering Presence</code> | 缺失或保留原文 |
| 187 | <code>fractured</code> | <code>fractured.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 188 | <code>fractured</code> | <code>fractured.stat_3510243006</code> | <code>Immune to Chill</code> | 缺失或保留原文 |
| 189 | <code>fractured</code> | <code>fractured.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 190 | <code>fractured</code> | <code>fractured.stat_4085211790</code> | <code># to Shade Limit</code> | 缺失或保留原文 |
| 191 | <code>fractured</code> | <code>fractured.stat_784771706</code> | <code>Trigger Toxic Pustule when you Poison an enemy</code> | 缺失或保留原文 |
| 192 | <code>crafted</code> | <code>crafted.stat_1400313697</code> | <code>Increases and Reductions to  Cold and Lightning Damage in Radius are transformed to apply to Fire Damage</code> | 缺失或保留原文 |
| 193 | <code>crafted</code> | <code>crafted.stat_1687542781</code> | <code>Notable Passive Skills in Radius also grant #% to Lightning Resistance</code> | 缺失或保留原文 |
| 194 | <code>crafted</code> | <code>crafted.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 195 | <code>crafted</code> | <code>crafted.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 196 | <code>crafted</code> | <code>crafted.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 197 | <code>crafted</code> | <code>crafted.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 198 | <code>crafted</code> | <code>crafted.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 199 | <code>crafted</code> | <code>crafted.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 200 | <code>enchant</code> | <code>enchant.stat_1030618737</code> | <code>When stealing #, instead gain a random Rare Monster Modifier for 20 seconds</code> | 缺失或保留原文 |
| 201 | <code>enchant</code> | <code>enchant.stat_2321178454</code> | <code>#% Surpassing chance to Pierce a target</code> | 缺失或保留原文 |
| 202 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;10201</code> | <code>Allocates Short Temper</code> | 缺失或保留原文 |
| 203 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;11645</code> | <code>Allocates Glaciated</code> | 缺失或保留原文 |
| 204 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;1466</code> | <code>Allocates Clawed Hammer</code> | 缺失或保留原文 |
| 205 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;14799</code> | <code>Allocates Necrolyte</code> | 缺失或保留原文 |
| 206 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;15287</code> | <code>Allocates Might of the Ossuary</code> | 缺失或保留原文 |
| 207 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;1594</code> | <code>Allocates Spring Forest</code> | 缺失或保留原文 |
| 208 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;16330</code> | <code>Allocates A Thirst for More</code> | 缺失或保留原文 |
| 209 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;16820</code> | <code>Allocates Heart of the Brave</code> | 缺失或保留原文 |
| 210 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;16981</code> | <code>Allocates For Justice</code> | 缺失或保留原文 |
| 211 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;19195</code> | <code>Allocates Grounded Chalice</code> | 缺失或保留原文 |
| 212 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;19206</code> | <code>Allocates Deceptive Coin</code> | 缺失或保留原文 |
| 213 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;20827</code> | <code>Allocates Full Counter</code> | 缺失或保留原文 |
| 214 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;21877</code> | <code>Allocates Whispers from the Dark</code> | 缺失或保留原文 |
| 215 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;2226</code> | <code>Allocates Apostle of Decay</code> | 缺失或保留原文 |
| 216 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;23537</code> | <code>Allocates Champion of Theopolis</code> | 缺失或保留原文 |
| 217 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;23557</code> | <code>Allocates Tawhoa's Overgrowth</code> | 缺失或保留原文 |
| 218 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;23935</code> | <code>Allocates Hinekora's Fury</code> | 缺失或保留原文 |
| 219 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;24344</code> | <code>Allocates Viridi's Will</code> | 缺失或保留原文 |
| 220 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;24387</code> | <code>Allocates Dekhara Swiftness</code> | 缺失或保留原文 |
| 221 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;26363</code> | <code>Allocates Weary Traveller</code> | 缺失或保留原文 |
| 222 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;27049</code> | <code>Allocates Ancestral Boon</code> | 缺失或保留原文 |
| 223 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;28195</code> | <code>Allocates Potent Port</code> | 缺失或保留原文 |
| 224 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;29274</code> | <code>Allocates Strong Brew</code> | 缺失或保留原文 |
| 225 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;29530</code> | <code>Allocates Solaris' Wrath</code> | 缺失或保留原文 |
| 226 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;2967</code> | <code>Allocates Eternal Agony</code> | 缺失或保留原文 |
| 227 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;29875</code> | <code>Allocates Fortified Flask</code> | 缺失或保留原文 |
| 228 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;31356</code> | <code>Allocates Avalanche</code> | 缺失或保留原文 |
| 229 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;31755</code> | <code>Allocates Vivisection</code> | 缺失或保留原文 |
| 230 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;32094</code> | <code>Allocates Congelation</code> | 缺失或保留原文 |
| 231 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;33755</code> | <code>Allocates Instilled Venom</code> | 缺失或保留原文 |
| 232 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;36776</code> | <code>Allocates Veil Beyond Death</code> | 缺失或保留原文 |
| 233 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;40904</code> | <code>Allocates Vastiri Storm</code> | 缺失或保留原文 |
| 234 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;43370</code> | <code>Allocates Champion of Sarn</code> | 缺失或保留原文 |
| 235 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;44322</code> | <code>Allocates Substitution</code> | 缺失或保留原文 |
| 236 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;44424</code> | <code>Allocates For Battle</code> | 缺失或保留原文 |
| 237 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;44914</code> | <code>Allocates Eye for Trouble</code> | 缺失或保留原文 |
| 238 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;47490</code> | <code>Allocates For Honour</code> | 缺失或保留原文 |
| 239 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;49467</code> | <code>Allocates Vampiric Embrace</code> | 缺失或保留原文 |
| 240 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;5207</code> | <code>Allocates Dissimulation</code> | 缺失或保留原文 |
| 241 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;52308</code> | <code>Allocates Ready to Strike</code> | 缺失或保留原文 |
| 242 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;52880</code> | <code>Allocates Vampiric Transfusion</code> | 缺失或保留原文 |
| 243 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;53237</code> | <code>Allocates Bladekeeper</code> | 缺失或保留原文 |
| 244 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;53835</code> | <code>Allocates Lunaris' Despair</code> | 缺失或保留原文 |
| 245 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;54425</code> | <code>Allocates Celestial Concoction</code> | 缺失或保留原文 |
| 246 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;54603</code> | <code>Allocates Cataclysm</code> | 缺失或保留原文 |
| 247 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;55958</code> | <code>Allocates Sanguinic Corruption</code> | 缺失或保留原文 |
| 248 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;55982</code> | <code>Allocates Necrosectomy</code> | 缺失或保留原文 |
| 249 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;56156</code> | <code>Allocates Tempered Chalice</code> | 缺失或保留原文 |
| 250 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;5660</code> | <code>Allocates Hinekora's Protection</code> | 缺失或保留原文 |
| 251 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;57538</code> | <code>Allocates Blighted Barbs</code> | 缺失或保留原文 |
| 252 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;5780</code> | <code>Allocates Forager</code> | 缺失或保留原文 |
| 253 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;61197</code> | <code>Allocates Sanguine Rite</code> | 缺失或保留原文 |
| 254 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;6475</code> | <code>Allocates Vial of Blood</code> | 缺失或保留原文 |
| 255 | <code>enchant</code> | <code>enchant.stat_4029996157</code> | <code>When stealing #, instead become possessed by a random Azmerian Spirit for 20 seconds</code> | 缺失或保留原文 |
| 256 | <code>enchant</code> | <code>enchant.stat_507999380</code> | <code>When stealing #, instead gain a random Runic Modifier for 20 seconds</code> | 缺失或保留原文 |
| 257 | <code>rune</code> | <code>rune.stat_1062190843</code> | <code># to Level of all Storm Skill Gems</code> | 缺失或保留原文 |
| 258 | <code>rune</code> | <code>rune.stat_1078570138</code> | <code># to Level of all Hazard Skill Gems</code> | 缺失或保留原文 |
| 259 | <code>rune</code> | <code>rune.stat_1839315243</code> | <code># to Level of all Slam Skill Gems</code> | 缺失或保留原文 |
| 260 | <code>rune</code> | <code>rune.stat_1914815166</code> | <code>Recover #% of maximum Life over 2 Seconds when you use a Command Skill</code> | 缺失或保留原文 |
| 261 | <code>rune</code> | <code>rune.stat_2621116283</code> | <code>Gain #% of damage as Fire damage per 2% Chance to Block</code> | 缺失或保留原文 |
| 262 | <code>rune</code> | <code>rune.stat_2907156609</code> | <code>Poisons you inflict deal Damage #% faster</code> | 缺失或保留原文 |
| 263 | <code>rune</code> | <code>rune.stat_3257561708</code> | <code>When you generate an Endurance Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 264 | <code>rune</code> | <code>rune.stat_3353733343</code> | <code>When you generate a Frenzy Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 265 | <code>rune</code> | <code>rune.stat_4267287107</code> | <code>Bonded: #% increased effects of Rage</code> | 缺失或保留原文 |
| 266 | <code>desecrated</code> | <code>desecrated.stat_102379172</code> | <code># to maximum number of Summoned Totems which use Melee Attacks</code> | 缺失或保留原文 |
| 267 | <code>desecrated</code> | <code>desecrated.stat_1365966703</code> | <code>#% increased Immobilisation Buildup with Ambushing Skills</code> | 缺失或保留原文 |
| 268 | <code>desecrated</code> | <code>desecrated.stat_1669696904</code> | <code>Sword Skills used from Ready Stance have #% chance to be Echoed</code> | 缺失或保留原文 |
| 269 | <code>desecrated</code> | <code>desecrated.stat_179271999</code> | <code>#% increased Mana Cost Efficiency of Channelling Skills</code> | 缺失或保留原文 |
| 270 | <code>desecrated</code> | <code>desecrated.stat_227374493</code> | <code>#% increased Movement Speed Penalty while Readied</code> | 缺失或保留原文 |
| 271 | <code>desecrated</code> | <code>desecrated.stat_2293903600</code> | <code># to Buried Blade Limit</code> | 缺失或保留原文 |
| 272 | <code>desecrated</code> | <code>desecrated.stat_2321178454</code> | <code>#% Surpassing chance to Pierce a target</code> | 缺失或保留原文 |
| 273 | <code>desecrated</code> | <code>desecrated.stat_2340699696</code> | <code># metres to Melee Strike Range with Daggers</code> | 缺失或保留原文 |
| 274 | <code>desecrated</code> | <code>desecrated.stat_2473828449</code> | <code>#% more Spell Damage with Spells that cost Life</code> | 缺失或保留原文 |
| 275 | <code>desecrated</code> | <code>desecrated.stat_2504304878</code> | <code>#% increased Damage while at least 5 Buried Blades are in your Presence</code> | 缺失或保留原文 |
| 276 | <code>desecrated</code> | <code>desecrated.stat_2534271310</code> | <code># to maximum number of Summoned Totems which cast Spells</code> | 缺失或保留原文 |
| 277 | <code>desecrated</code> | <code>desecrated.stat_2733285506</code> | <code>Channelling Skills deal #% increased Damage</code> | 缺失或保留原文 |
| 278 | <code>desecrated</code> | <code>desecrated.stat_2880337602</code> | <code>#% increased Hazard Area of Effect</code> | 缺失或保留原文 |
| 279 | <code>desecrated</code> | <code>desecrated.stat_2880392358</code> | <code>Invocated Spells deal #% increased Damage</code> | 缺失或保留原文 |
| 280 | <code>desecrated</code> | <code>desecrated.stat_3491867636</code> | <code>#% increased Damage if you have used a skill from Ready Stance Recently</code> | 缺失或保留原文 |
| 281 | <code>desecrated</code> | <code>desecrated.stat_3710790978</code> | <code>Invocated Spells deal #% more Damage</code> | 缺失或保留原文 |
| 282 | <code>desecrated</code> | <code>desecrated.stat_3762412853</code> | <code>Attacks with this Weapon Penetrate #% Chaos Resistance</code> | 缺失或保留原文 |
| 283 | <code>desecrated</code> | <code>desecrated.stat_4085211790</code> | <code># to Shade Limit</code> | 缺失或保留原文 |
| 284 | <code>desecrated</code> | <code>desecrated.stat_4122972282</code> | <code>#% increased Hazard Immobilisation buildup</code> | 缺失或保留原文 |
| 285 | <code>desecrated</code> | <code>desecrated.stat_967627487</code> | <code>#% increased Damage over Time</code> | 缺失或保留原文 |
| 286 | <code>skill</code> | <code>skill.abyssal_pact</code> | <code>Grants Skill: Level # Abyssal Pact</code> | 缺失或保留原文 |
| 287 | <code>skill</code> | <code>skill.blazing_glare</code> | <code>Grants Skill: Level # Blazing Glare</code> | 缺失或保留原文 |
| 288 | <code>skill</code> | <code>skill.blazing_vortex</code> | <code>Grants Skill: Level # Blazing Vortex</code> | 缺失或保留原文 |
| 289 | <code>skill</code> | <code>skill.curtain_call</code> | <code>Grants Skill: Level # Curtain Call</code> | 缺失或保留原文 |
| 290 | <code>skill</code> | <code>skill.enduring_legacy_reservation</code> | <code>Grants Skill: Level # Enduring Legacy</code> | 缺失或保留原文 |
| 291 | <code>skill</code> | <code>skill.fungal_terrain</code> | <code>Grants Skill: Level # Fungal Terrain</code> | 缺失或保留原文 |
| 292 | <code>skill</code> | <code>skill.holyflame_link</code> | <code>Grants Skill: Level # Holyflame Link</code> | 缺失或保留原文 |
| 293 | <code>skill</code> | <code>skill.infernal_step</code> | <code>Grants Skill: Level # Infernal Step</code> | 缺失或保留原文 |
| 294 | <code>skill</code> | <code>skill.lightless_stalker</code> | <code>Grants Skill: Level # Lightless Stalker</code> | 缺失或保留原文 |
| 295 | <code>skill</code> | <code>skill.mana_tempest</code> | <code>Grants Skill: Level # Mana Tempest</code> | 缺失或保留原文 |
| 296 | <code>skill</code> | <code>skill.perfect_squall</code> | <code>Grants Skill: Level # Perfect Squall</code> | 缺失或保留原文 |
| 297 | <code>skill</code> | <code>skill.rend</code> | <code>Grants Skill: Level # Rend</code> | 缺失或保留原文 |
| 298 | <code>skill</code> | <code>skill.serpent_bearer</code> | <code>Grants Skill: Level # Serpent Bearer</code> | 缺失或保留原文 |
| 299 | <code>skill</code> | <code>skill.shred</code> | <code>Grants Skill: Level # Shred</code> | 缺失或保留原文 |
| 300 | <code>skill</code> | <code>skill.summon_spirit_of_ngamahu</code> | <code>Grants Skill: Level # Spirits of Ngamahu</code> | 缺失或保留原文 |
| 301 | <code>skill</code> | <code>skill.tasalios_charge</code> | <code>Grants Skill: Level # Tasalio's Charge</code> | 缺失或保留原文 |
| 302 | <code>skill</code> | <code>skill.triggered_mountains_wake</code> | <code>Grants Skill: Level # Mountain's Wake</code> | 缺失或保留原文 |
| 303 | <code>skill</code> | <code>skill.triggered_thunderous_impact</code> | <code>Grants Skill: Level # Thunderous Impact</code> | 缺失或保留原文 |
| 304 | <code>skill</code> | <code>skill.triggered_toxic_pustule_on_poison</code> | <code>Grants Skill: Level # Poison Pustule</code> | 缺失或保留原文 |

---

## 🔄 本次版本实质变动明细 (Diff Changes)

### 📦 装备与暗金变动 (items.json)

**🟢 新增 (363 项)**

- <code>[accessory] Dreadroar Bloodstone Amulet</code> ➜ <code>懼吼 血石項鍊</code>
- <code>[accessory] Bonemeld Gold Amulet</code> ➜ <code>骨融 帝金護身符</code>
- <code>[accessory] Vile Communion Lapis Amulet</code> ➜ <code>穢惡聖餐 海玉護身符</code>
- <code>[accessory] Midnight Braid Linen Belt</code> ➜ <code>午夜護鏈 麻布腰帶</code>
- <code>[accessory] Nighthowl Lunar Amulet</code> ➜ <code>夜嚎 月神項鍊 月神項鍊</code>
- <code>[accessory] Siegebreaker Ornate Belt</code> ➜ <code>突圍 華麗腰帶</code>
- <code>[accessory] Solerai's Radiance Plate Belt</code> ➜ <code>索拉萊的輝耀 板甲腰帶</code>
- <code>[accessory] Prospero's Coin</code> ➜ <code>普洛斯彼羅之幣</code>
- <code>[accessory] Umbilicus Immortalis Rawhide Belt</code> ➜ <code>不朽繫命 生皮腰帶</code>
- <code>[accessory] Fellflight Stellar Amulet</code> ➜ <code>邪掠 恆星項鍊</code>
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
- <code>[armour] The Leviathan Chieftain Cuirass</code> ➜ <code>利維坦 酋長胸甲 酋長胸甲</code>
- <code>[armour] Clandestine Jacket</code> ➜ <code>隱蔽外衣</code>
- <code>[armour] The Honoured Dead Closed Helm</code> ➜ <code>The Honoured Dead 緊閉之盔</code>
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
- <code>[armour] Seven-League Step Featherweight Boots</code> ➜ <code>Seven-League Step 羽翼輕鞋</code>
- <code>[armour] Flexile Sabatons</code> ➜ <code>易曲鎧靴</code>
- <code>[armour] Nightwalker Frayed Shoes</code> ➜ <code>夜行者 磨損輕鞋 磨損輕鞋</code>
- <code>[armour] Gallant Helm</code> ➜ <code>無畏之盔</code>
- <code>[armour] Gilt Leggings</code> ➜ <code>鍍金護腿</code>
- <code>[armour] Gladiator Armour</code> ➜ <code>衛士護甲</code>
- <code>[armour] Daresso's Defiance Gladiator Armour</code> ➜ <code>德瑞索的衛衣 衛士護甲</code>
- <code>[armour] Glorious Plate</code> ➜ <code>榮耀戰鎧</code>
- <code>[armour] Goliath Greathelm</code> ➜ <code>巨靈巨盔</code>
- <code>[armour] Abyssus Goliath Greathelm</code> ➜ <code>深淵之喚 巨靈巨盔</code>
- <code>[armour] Grand Targe</code> ➜ <code>宏偉圓盾</code>
- <code>[armour] Guardian Greathelm</code> ➜ <code>守護者巨盔</code>
- <code>[armour] Hardened Bracers</code> ➜ <code>硬化護腕</code>
- <code>[armour] Hardleather Coat</code> ➜ <code>硬皮外套</code>

### ⚡ 核心词缀变动 (stats.json)

**🟡 翻译与原文变更 (30 项)**

- <code>[desecrated] #% increased Culling Strike Threshold</code>：<code>（空）</code> ➜ **<code>增加#%撲殺門檻</code>**
- <code>[desecrated] Add #% of maximum Energy Shield to your Stun Threshold</code>：<code>（空）</code> ➜ **<code>增加等同於你#%最大能量護盾的暈眩門檻</code>**
- <code>[desecrated] Small Passive Skills in Radius also grant Add #% of maximum Energy Shield to your Ailment Threshold</code>：<code>（空）</code> ➜ **<code>範圍內小型天賦也會賦予 增加等同於你#%最大能量護盾的異常狀態門檻</code>**
- <code>[desecrated] Small Passive Skills in Radius also grant Add #% of maximum Energy Shield to your Stun Threshold</code>：<code>（空）</code> ➜ **<code>範圍內小型天賦也會賦予 增加等同於你#%最大能量護盾的暈眩門檻</code>**
- <code>[desecrated] Add #% of maximum Energy Shield to your Ailment Threshold</code>：<code>（空）</code> ➜ **<code>增加等同於你#%最大能量護盾的異常狀態門檻</code>**
- <code>[explicit] Wind Skills which can be boosted by Elemental Ground Surfaces have #% chance to count as being boosted by Ignited Ground</code>：<code>（空）</code> ➜ **<code>可以被元素地面強化的疾風技能有#%機率 視為受到點燃地面強化</code>**
- <code>[explicit] Every 4 seconds, Recover 4 Life for every # Life Recovery per second from Regeneration</code>：<code>（空）</code> ➜ **<code>每4秒，根據每#每秒回復的生命恢復4生命</code>**
- <code>[explicit] Heavy Stuns targets with Opening Blows</code>：<code>（空）</code> ➜ **<code>起手打擊會沉重暈眩目標</code>**
- <code>[explicit] #% increased Culling Strike Threshold</code>：<code>（空）</code> ➜ **<code>增加#%撲殺門檻</code>**
- <code>[explicit] Slam Skills you use yourself cause an additional Aftershock</code>：<code>（空）</code> ➜ **<code>你自身使用的重擊技能會造成額外一次餘震</code>**
- <code>[explicit] Add #% of maximum Energy Shield to your Stun Threshold</code>：<code>（空）</code> ➜ **<code>增加等同於你#%最大能量護盾的暈眩門檻</code>**
- <code>[explicit] Small Passive Skills in Radius also grant Add #% of maximum Energy Shield to your Ailment Threshold</code>：<code>（空）</code> ➜ **<code>範圍內小型天賦也會賦予 增加等同於你#%最大能量護盾的異常狀態門檻</code>**
- <code>[explicit] Withered you inflict also increases Fire Hit Damage Taken</code>：<code>（空）</code> ➜ **<code>你所施加的凋零同時會增加承受的火焰擊中傷害</code>**
- <code>[explicit] Small Passive Skills in Radius also grant Add #% of maximum Energy Shield to your Stun Threshold</code>：<code>（空）</code> ➜ **<code>範圍內小型天賦也會賦予 增加等同於你#%最大能量護盾的暈眩門檻</code>**
- <code>[explicit] Add #% of maximum Energy Shield to your Ailment Threshold</code>：<code>（空）</code> ➜ **<code>增加等同於你#%最大能量護盾的異常狀態門檻</code>**
- <code>[explicit] Critical Hits Impale</code>：<code>（空）</code> ➜ **<code>暴擊時穿刺</code>**
- <code>[explicit] Freezes targets with Opening Blows</code>：<code>（空）</code> ➜ **<code>起手打擊目標時造成冰凍</code>**
- <code>[explicit] Gain #% of Physical Damage as Extra Damage of a random Element</code>：<code>（空）</code> ➜ **<code>獲得等同於#%物理傷害的隨機元素額外傷害</code>**
- <code>[explicit] Inflict Corrupted Blood equal to #% of your maximum Life when you Block</code>：<code>（空）</code> ➜ **<code>格擋時施加等同於你#%最大生命的腐化之血</code>**
- <code>[fractured] Add #% of maximum Energy Shield to your Stun Threshold</code>：<code>（空）</code> ➜ **<code>增加等同於你#%最大能量護盾的暈眩門檻</code>**
- <code>[fractured] Small Passive Skills in Radius also grant Add #% of maximum Energy Shield to your Ailment Threshold</code>：<code>（空）</code> ➜ **<code>範圍內小型天賦也會賦予 增加等同於你#%最大能量護盾的異常狀態門檻</code>**
- <code>[fractured] Small Passive Skills in Radius also grant Add #% of maximum Energy Shield to your Stun Threshold</code>：<code>（空）</code> ➜ **<code>範圍內小型天賦也會賦予 增加等同於你#%最大能量護盾的暈眩門檻</code>**
- <code>[fractured] Add #% of maximum Energy Shield to your Ailment Threshold</code>：<code>（空）</code> ➜ **<code>增加等同於你#%最大能量護盾的異常狀態門檻</code>**
- <code>[implicit] Ambushing Hits with this weapon Break # Armour</code>：<code>（空）</code> ➜ **<code>以此武器造成的伏擊擊中會破壞#護甲</code>**
- <code>[rune] # to Stun and Ailment Threshold</code>：<code>（空）</code> ➜ **<code>#暈眩和異常狀態門檻</code>**
- <code>[rune] Bonded: Add #% of maximum Energy Shield to your Ailment Threshold</code>：<code>（空）</code> ➜ **<code>增加等同於你#%最大能量護盾的異常狀態門檻</code>**
- <code>[rune] Add #% of maximum Energy Shield to your Stun Threshold</code>：<code>（空）</code> ➜ **<code>增加等同於你#%最大能量護盾的暈眩門檻</code>**
- <code>[rune] Other Idols socketed in this item gain the benefits of their Bonded modifiers</code>：<code>（空）</code> ➜ **<code>鑲嵌在此物品中的其他魔偶會獲得其命定詞綴的加成</code>**
- <code>[rune] Bonded: Add #% of maximum Energy Shield to your Stun Threshold</code>：<code>（空）</code> ➜ **<code>增加等同於你#%最大能量護盾的暈眩門檻</code>**
- <code>[skill] Grants Skill: Level # Sand Blink</code>：<code>（空）</code> ➜ **<code>賦予技能: 等級 # 沙影之瞬</code>**

**🟢 新增 (662 项)**

- <code>[crafted] #% increased Effect of Small Passive Skills in Radius</code> ➜ <code>增加#%範圍內小型天賦的效果</code>
- <code>[crafted] Notable Passive Skills in Radius also grant #% increased Critical Damage Bonus</code> ➜ <code>範圍內核心天賦也會賦予 增加#%暴擊傷害加成</code>
- <code>[crafted] #% increased Critical Hit Chance</code> ➜ <code>增加#%暴擊率</code>
- <code>[crafted] #% more Spell Damage</code> ➜ <code>#%更多法術傷害</code>
- <code>[crafted] #% more Spell Damage</code> ➜ <code>#%更多法術傷害</code>
- <code>[crafted] Upgrades Radius to Large</code> ➜ <code>升級範圍至大</code>
- <code>[crafted] #% more Spell Damage</code> ➜ <code>#%更多法術傷害</code>
- <code>[desecrated] # to Trap Limit</code> ➜ <code>#陷阱上限</code>
- <code>[desecrated] #% increased Immobilisation Buildup with Ambushing Skills</code>
- <code>[desecrated] Traps have #% Surpassing Chance to Rearm</code> ➜ <code>陷阱有#%滿溢機率會於觸發後再次武裝</code>
- <code>[desecrated] Sword Skills used from Ready Stance have #% chance to be Echoed</code>
- <code>[desecrated] Generate # Glory when you kill an enemy</code> ➜ <code>當你擊殺一名敵人時生成#榮耀</code>
- <code>[desecrated] #% increased Mana Cost Efficiency of Channelling Skills</code>
- <code>[desecrated] #% Surpassing chance for Slam Skills you use yourself to cause an Aftershock</code> ➜ <code>由你自身使用的重擊技能有#%滿溢機率造成餘震</code>
- <code>[desecrated] #% increased Critical Hit chance with Ambushing Skills</code> ➜ <code>伏擊技能增加#%暴擊率</code>
- <code>[desecrated] #% Surpassing chance to extract an additional Impale</code> ➜ <code>#%滿溢機率穿刺可以被額外抽取一次</code>
- <code>[desecrated] #% increased damage with Shades</code> ➜ <code>增加#%幽影所造成的傷害</code>
- <code>[desecrated] #% increased Movement Speed Penalty while Readied</code>
- <code>[desecrated] # to Buried Blade Limit</code>
- <code>[desecrated] #% chance to create an additional Remnant</code> ➜ <code>有#%機率額外創造一道痕跡</code>
- <code>[desecrated] # metres to Melee Strike Range with Daggers</code>
- <code>[desecrated] #% increased Critical Hit Chance</code> ➜ <code>增加#%暴擊率</code>
- <code>[desecrated] # to Level of all Trap Skills</code> ➜ <code>全部陷阱技能寶石的等級#</code>
- <code>[desecrated] #% increased Shade duration</code> ➜ <code>增加#%幽影持續時間</code>
- <code>[desecrated] #% more Spell Damage with Spells that cost Life</code>
- <code>[desecrated] #% increased Damage while at least 5 Buried Blades are in your Presence</code>
- <code>[desecrated] Channelling Skills deal #% increased Damage</code>
- <code>[desecrated] #% increased Attack Damage while Surrounded</code> ➜ <code>被包圍時，增加#%攻擊傷害</code>
- <code>[desecrated] #% increased Hazard Area of Effect</code>
- <code>[desecrated] #% more Spell Damage</code> ➜ <code>#%更多法術傷害</code>
- <code>[desecrated] #% chance when you gain a Frenzy Charge to gain an additional Frenzy Charge</code> ➜ <code>當你獲得一顆狂怒球時，有#%機率獲得一顆額外的狂怒球</code>
- <code>[desecrated] #% more Spell Damage</code> ➜ <code>#%更多法術傷害</code>
- <code>[desecrated] You can apply # Maximum Impales on targets</code> ➜ <code>#你可以在目標身上施加的最大穿刺數量</code>
- <code>[desecrated] #% increased Cooldown Recovery Rate for throwing Traps</code> ➜ <code>增加#%投擲陷阱的 冷卻時間恢復率</code>
- <code>[desecrated] #% increased Damage if you have used a skill from Ready Stance Recently</code>
- <code>[desecrated] #% chance when you gain a Power Charge to gain an additional Power Charge</code> ➜ <code>當你獲得一顆暴擊球時，有#%機率獲得一顆額外的暴擊球</code>
- <code>[desecrated] #% increased Decay inflicted</code> ➜ <code>增加#%施加的腐蝕</code>
- <code>[desecrated] Invocated Spells deal #% more Damage</code>
- <code>[desecrated] Shades have #% increased maximum Life</code> ➜ <code>增加#%幽影最大生命</code>
- <code>[desecrated] Skills which Throw Traps have +# Cooldown Use</code> ➜ <code>投擲陷阱的技能+#冷卻使用次數</code>
- <code>[desecrated] # to Shade Limit</code>
- <code>[desecrated] #% increased Hazard Immobilisation buildup</code>
- <code>[desecrated] #% increased Damage with Ambushing Skills</code> ➜ <code>增加#%伏擊技能的傷害</code>
- <code>[desecrated] Skills used while Readied have #% increased Area of Effect</code> ➜ <code>增加#%你在準備時所使用技能的範圍效果</code>
- <code>[desecrated] #% more Spell Damage</code> ➜ <code>#%更多法術傷害</code>
- <code>[desecrated] Flasks gain # charges per Second</code> ➜ <code>藥劑每秒獲得#充能</code>
- <code>[desecrated] #% increased Impale Magnitude</code> ➜ <code>增加#%穿刺幅度</code>
- <code>[desecrated] #% increased Surrounded Area of Effect</code> ➜ <code>增加#%被包圍的範圍效果</code>
- <code>[enchant] When stealing #, instead gain a random Rare Monster Modifier for 20 seconds</code>
- <code>[enchant] Allocates Short Temper</code>

### 🪙 通货材料变动 (static.json)

> 🟢 无内容变动

### 🔎 市集筛选变动 (filters.json)

> 🟢 无内容变动

[完整差异数据](CHANGELOG.diff.json)
