# POE2 官方交易字典最新编译报告 (CHANGELOG)

> 🕒 报告时间（北京时间）：2026/12/18 12:33:16

---

## 📊 编译结果与覆盖率指标总览

| 业务模块 | 有效总条目 | 官方台服完整对齐 | ⚠️ 待补全/保留原文 | 🌐 其他来源补全（完整 / 部分） | 🎯 字段完整率 |
| :--- | ---: | ---: | ---: | :--- | ---: |
| **🪙 通货材料** (static.json) | **662** | 662 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **🔎 市集筛选** (filters.json) | **205** | 201 | 🟡 4 项 | 🟢 无需补全 | **98.05%** |
| **📦 装备与暗金** (items.json) | **4379** | 0 | 🟡 3 项 | 完整 4376 / 部分 1 | **99.93%** |
| **⚡ 核心词缀** (stats.json) | **9456** | 9339 | 🟡 65 项 | 完整 52 / 部分 0 | **99.31%** |

> 已排除占位项及无可见文本项；物品按名称和基底共同统计。完整率反映字段齐备程度，不代表全部译文已验证。

---

## 📁 产物输出与引用说明

- **基础字典输出路径**：`dict/tw/`
  - `dict/tw/static.json`（通货材料：100.00% 字段完整率）
  - `dict/tw/filters.json`（市集筛选：98.05% 字段完整率）
  - `dict/tw/items.json`（装备与暗金：99.93% 字段完整率）
  - `dict/tw/stats.json`（核心词缀：99.31% 字段完整率）

---

## 🔍 待补全的装备明细清单 (3 项)

| 序号 | 分类 | 英文物品 | 待补全字段 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>currency</code> | <code>Aldur's Legacy</code> | 基底 | 缺失或保留原文 |
| 2 | <code>gem</code> | <code>Cloak of Darkness</code> | 基底 | 缺失或保留原文 |
| 3 | <code>weapon</code> | <code>Guiding Palm Shrine Sceptre (Legacy)</code> | 名称 | 部分翻译 |

---

## 🔍 待核对的核心词缀明细清单 (65 条)

| 序号 | 词缀分类 | 机器 ID | 英文词缀原文 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>explicit</code> | <code>explicit.forgemarked&#124;10</code> | <code>Forgemark (Jewel)</code> | 缺失或保留原文 |
| 2 | <code>explicit</code> | <code>explicit.forgemarked&#124;14</code> | <code>Bloodmarked by Sevira (Jewellery)</code> | 缺失或保留原文 |
| 3 | <code>explicit</code> | <code>explicit.forgemarked&#124;19</code> | <code>Upgrading Forgemark (Jewellery)</code> | 缺失或保留原文 |
| 4 | <code>explicit</code> | <code>explicit.stat_1138742368</code> | <code>Increases and Reductions to Light Radius also apply to Area of Effect at #% of their value</code> | 缺失或保留原文 |
| 5 | <code>explicit</code> | <code>explicit.stat_1400313697</code> | <code>Increases and Reductions to  Cold and Lightning Damage in Radius are transformed to apply to Fire Damage</code> | 缺失或保留原文 |
| 6 | <code>explicit</code> | <code>explicit.stat_1516616862</code> | <code>Walking Calamity remains active in Werewolf and Wyvern Forms</code> | 缺失或保留原文 |
| 7 | <code>explicit</code> | <code>explicit.stat_1687542781</code> | <code>Notable Passive Skills in Radius also grant #% to Lightning Resistance</code> | 缺失或保留原文 |
| 8 | <code>explicit</code> | <code>explicit.stat_1855381243</code> | <code>#% increased Damage over Time per 100 maximum Life</code> | 缺失或保留原文 |
| 9 | <code>explicit</code> | <code>explicit.stat_1969228249</code> | <code>#% increased Decay inflicted per 100 maximum Life</code> | 缺失或保留原文 |
| 10 | <code>explicit</code> | <code>explicit.stat_2103621252</code> | <code>Eat a Soul when you Hit a Unique Enemy, no more than once every second</code> | 缺失或保留原文 |
| 11 | <code>explicit</code> | <code>explicit.stat_2262081212</code> | <code>Every 4 seconds, Recover 4 Life for every 0.5 Life Recovery per second from Regeneration</code> | 缺失或保留原文 |
| 12 | <code>explicit</code> | <code>explicit.stat_2540310085</code> | <code>Ambushing Hits inflict Poison</code> | 缺失或保留原文 |
| 13 | <code>explicit</code> | <code>explicit.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 14 | <code>explicit</code> | <code>explicit.stat_2954116742&#124;44322</code> | <code>Allocates Substitution</code> | 缺失或保留原文 |
| 15 | <code>explicit</code> | <code>explicit.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 16 | <code>explicit</code> | <code>explicit.stat_3614871769</code> | <code>DNT-UNUSED Life Recovery from Flasks applies to Runic Ward instead during Effect</code> | 缺失或保留原文 |
| 17 | <code>explicit</code> | <code>explicit.stat_3762412853</code> | <code>Attacks with this Weapon Penetrate #% Chaos Resistance</code> | 缺失或保留原文 |
| 18 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;35</code> | <code>Arcane Archery</code> | 缺失或保留原文 |
| 19 | <code>explicit</code> | <code>explicit.stat_3831171903&#124;37</code> | <code>Trarthan Rebellion Technique</code> | 缺失或保留原文 |
| 20 | <code>explicit</code> | <code>explicit.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 21 | <code>explicit</code> | <code>explicit.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 22 | <code>explicit</code> | <code>explicit.stat_4055634389</code> | <code>Minions deal #% increased Damage per 100 of your maximum Life</code> | 缺失或保留原文 |
| 23 | <code>explicit</code> | <code>explicit.stat_4239475342</code> | <code>Minions have #% increased Critical Hit Chance per 100 of your maximum Life</code> | 缺失或保留原文 |
| 24 | <code>explicit</code> | <code>explicit.stat_4272554393</code> | <code>Inflicts Corrupted Blood equal to #% of Physical Hit Damage</code> | 缺失或保留原文 |
| 25 | <code>explicit</code> | <code>explicit.stat_448592698&#124;258</code> | <code>+# to Level of all Echoing Strikes Skills</code> | 缺失或保留原文 |
| 26 | <code>explicit</code> | <code>explicit.stat_448592698&#124;291</code> | <code>+# to Level of all Jagged Edge Skills</code> | 缺失或保留原文 |
| 27 | <code>explicit</code> | <code>explicit.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 28 | <code>explicit</code> | <code>explicit.stat_679019978</code> | <code>#% of Damage is taken from Mana before Life while not on Low Mana</code> | 缺失或保留原文 |
| 29 | <code>explicit</code> | <code>explicit.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 30 | <code>implicit</code> | <code>implicit.stat_3691641145</code> | <code>#% increased Damage taken</code> | 缺失或保留原文 |
| 31 | <code>implicit</code> | <code>implicit.stat_955611304</code> | <code>Maintain Ready Stance when you Parry</code> | 缺失或保留原文 |
| 32 | <code>fractured</code> | <code>fractured.forgemarked&#124;10</code> | <code>Forgemark (Jewel)</code> | 缺失或保留原文 |
| 33 | <code>fractured</code> | <code>fractured.forgemarked&#124;14</code> | <code>Bloodmarked by Sevira (Jewellery)</code> | 缺失或保留原文 |
| 34 | <code>fractured</code> | <code>fractured.stat_1516616862</code> | <code>Walking Calamity remains active in Werewolf and Wyvern Forms</code> | 缺失或保留原文 |
| 35 | <code>fractured</code> | <code>fractured.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 36 | <code>fractured</code> | <code>fractured.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 37 | <code>fractured</code> | <code>fractured.stat_4272554393</code> | <code>Inflicts Corrupted Blood equal to #% of Physical Hit Damage</code> | 缺失或保留原文 |
| 38 | <code>crafted</code> | <code>crafted.stat_1400313697</code> | <code>Increases and Reductions to  Cold and Lightning Damage in Radius are transformed to apply to Fire Damage</code> | 缺失或保留原文 |
| 39 | <code>crafted</code> | <code>crafted.stat_1687542781</code> | <code>Notable Passive Skills in Radius also grant #% to Lightning Resistance</code> | 缺失或保留原文 |
| 40 | <code>crafted</code> | <code>crafted.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 41 | <code>crafted</code> | <code>crafted.stat_2954116742&#124;44322</code> | <code>Allocates Substitution</code> | 缺失或保留原文 |
| 42 | <code>crafted</code> | <code>crafted.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 43 | <code>crafted</code> | <code>crafted.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 44 | <code>crafted</code> | <code>crafted.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 45 | <code>crafted</code> | <code>crafted.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 46 | <code>crafted</code> | <code>crafted.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 47 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;15740</code> | <code>Allocates Conjurer's Cocktail</code> | 缺失或保留原文 |
| 48 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;44322</code> | <code>Allocates Substitution</code> | 缺失或保留原文 |
| 49 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;44914</code> | <code>Allocates Eye for Trouble</code> | 缺失或保留原文 |
| 50 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;4914</code> | <code>Allocates Deep Chalice</code> | 缺失或保留原文 |
| 51 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;49770</code> | <code>Allocates Blade Transistor</code> | 缺失或保留原文 |
| 52 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;55982</code> | <code>Allocates Necrosectomy</code> | 缺失或保留原文 |
| 53 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;6475</code> | <code>Allocates Vial of Blood</code> | 缺失或保留原文 |
| 54 | <code>enchant</code> | <code>enchant.stat_4029996157</code> | <code>When stealing #, instead become possessed by a random Azmerian Spirit for 20 seconds</code> | 缺失或保留原文 |
| 55 | <code>enchant</code> | <code>enchant.stat_507999380</code> | <code>When stealing #, instead gain a random Runic Modifier for 20 seconds</code> | 缺失或保留原文 |
| 56 | <code>rune</code> | <code>rune.stat_1078570138</code> | <code># to Level of all Hazard Skill Gems</code> | 缺失或保留原文 |
| 57 | <code>rune</code> | <code>rune.stat_1914815166</code> | <code>Recover #% of maximum Life over 2 Seconds when you use a Command Skill</code> | 缺失或保留原文 |
| 58 | <code>rune</code> | <code>rune.stat_2621116283</code> | <code>Gain #% of damage as Fire damage per 2% Chance to Block</code> | 缺失或保留原文 |
| 59 | <code>rune</code> | <code>rune.stat_3257561708</code> | <code>When you generate an Endurance Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 60 | <code>rune</code> | <code>rune.stat_3353733343</code> | <code>When you generate a Frenzy Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 61 | <code>rune</code> | <code>rune.stat_4253454700</code> | <code>#% Chance to Block</code> | 缺失或保留原文 |
| 62 | <code>rune</code> | <code>rune.stat_4267287107</code> | <code>Bonded: #% increased effects of Rage</code> | 缺失或保留原文 |
| 63 | <code>desecrated</code> | <code>desecrated.stat_3762412853</code> | <code>Attacks with this Weapon Penetrate #% Chaos Resistance</code> | 缺失或保留原文 |
| 64 | <code>skill</code> | <code>skill.cloak_of_darkness</code> | <code>Grants Skill: Level # Cloak of Darkness</code> | 缺失或保留原文 |
| 65 | <code>skill</code> | <code>skill.spirits_of_solerai</code> | <code>Grants Skill: Level # Spirits of Solerai</code> | 缺失或保留原文 |

---

## 🔄 本次版本实质变动明细 (Diff Changes)

### 📦 装备与暗金变动 (items.json)

**🟡 翻译与原文变更 (7 项)**

- <code>[armour] Forbidden Gaze Chain Tiara</code> · 名称：<code>Forbidden Gaze</code> ➜ **<code>禁忌凝視 鎖鍊頭冠</code>**
- <code>[armour] Runeforged Aureate Targe</code> · 基底：<code>（空）</code> ➜ **<code>符鍛鍍金圓盾</code>**
- <code>[armour] Runemastered Studded Boots</code> · 基底：<code>（空）</code> ➜ **<code>符煉鉚釘長靴</code>**
- <code>[armour] Thunderstep Runemastered Studded Boots</code> · 基底：<code>Runemastered Studded Boots</code> ➜ **<code>符煉鉚釘長靴</code>**
- <code>[currency] Sanguar Oil</code> · 基底：<code>（空）</code> ➜ **<code>腥紅銀錠</code>**
- <code>[currency] Sanguar Resin</code> · 基底：<code>（空）</code> ➜ **<code>腥紅銅錠</code>**
- <code>[currency] Sanguar Thread</code> · 基底：<code>（空）</code> ➜ **<code>腥紅皮革</code>**

**🟢 新增 (1 项)**

- <code>[armour] Runeforged Array Buckler</code> ➜ <code>符鍛排列輕盾</code>

### ⚡ 核心词缀变动 (stats.json)

**🟡 翻译与原文变更 (42 项)**

- <code>[crafted] Allocates Tawhoa's Overgrowth</code>：<code>（空）</code> ➜ **<code>配置塔赫亞的蔓生</code>**
- <code>[crafted] Allocates Viridi's Will</code>：<code>（空）</code> ➜ **<code>配置維里迪之志</code>**
- <code>[enchant] When stealing #, instead gain a random Rare Monster Modifier for 20 seconds</code>：<code>（空）</code> ➜ **<code>偷取#時，改為獲得一條隨機的稀有怪物詞綴，持續20秒</code>**
- <code>[enchant] When stealing #, instead gain a random Shrine buff for 20 seconds</code>：<code>（空）</code> ➜ **<code>偷取#時，改為獲得一個隨機神殿增益，持續20秒</code>**
- <code>[enchant] Allocates Grandstanding</code>：<code>（空）</code> ➜ **<code>配置譁眾取寵</code>**
- <code>[enchant] Allocates Tawhoa's Overgrowth</code>：<code>（空）</code> ➜ **<code>配置塔赫亞的蔓生</code>**
- <code>[enchant] Allocates Hinekora's Fury</code>：<code>（空）</code> ➜ **<code>配置悉妮蔻拉之怒</code>**
- <code>[enchant] Allocates Viridi's Will</code>：<code>（空）</code> ➜ **<code>配置維里迪之志</code>**
- <code>[enchant] Allocates Solaris' Wrath</code>：<code>（空）</code> ➜ **<code>配置日耀之怒</code>**
- <code>[enchant] Allocates Congelation</code>：<code>（空）</code> ➜ **<code>配置冰凝</code>**
- <code>[enchant] Allocates Blademaster</code>：<code>（空）</code> ➜ **<code>配置刀刃宗師</code>**
- <code>[enchant] Allocates Instilled Venom</code>：<code>（空）</code> ➜ **<code>配置灌注劇毒</code>**
- <code>[enchant] Allocates Despoliation</code>：<code>（空）</code> ➜ **<code>配置掠奪</code>**
- <code>[enchant] Allocates For Honour</code>：<code>（空）</code> ➜ **<code>配置為了榮譽</code>**
- <code>[enchant] Allocates Vampiric Transfusion</code>：<code>（空）</code> ➜ **<code>配置吸血傳輸</code>**
- <code>[enchant] Allocates Lunaris' Despair</code>：<code>（空）</code> ➜ **<code>配置月影之哀</code>**
- <code>[enchant] Allocates Groundbreaking</code>：<code>（空）</code> ➜ **<code>配置撼地</code>**
- <code>[enchant] When stealing #, instead gain a random Abyss Modifier for 20 seconds</code>：<code>（空）</code> ➜ **<code>偷取#時，改為獲得一條隨機的深淵詞綴，持續20秒</code>**
- <code>[explicit] Perfect Forgemark (Weapons)</code>：<code>（空）</code> ➜ **<code>完美熔爐標記 (武器)</code>**
- <code>[explicit] Trigger Accelerated Growth when you Drench an enemy</code>：<code>（空）</code> ➜ **<code>當你使一名敵人濕透時，觸發飛速生長</code>**
- <code>[explicit] #% of Thorns Damage Leeched as Life</code>：<code>荊棘傷害的#%轉化為生命偷取</code> ➜ **<code>#%的荊棘傷害偷取為生命</code>**
- <code>[explicit] Grants Skill: Sigil of Power</code>：<code>賦予技能: 咒符之力</code> ➜ **<code>賦予技能：</code>**
- <code>[explicit] Trigger Elemental Discharge when you Consume Ignite</code>：<code>（空）</code> ➜ **<code>消耗點燃時，觸發元素解放</code>**
- <code>[explicit] Grants Greater Assault Affinity</code>：<code>（空）</code> ➜ **<code>賦予Greater Assault Affinity</code>**
- <code>[explicit] Grants Greater Fulmination Affinity</code>：<code>（空）</code> ➜ **<code>賦予Greater Fulmination Affinity</code>**
- <code>[explicit] Allocates Tawhoa's Overgrowth</code>：<code>（空）</code> ➜ **<code>配置塔赫亞的蔓生</code>**
- <code>[explicit] Allocates Viridi's Will</code>：<code>（空）</code> ➜ **<code>配置維里迪之志</code>**
- <code>[explicit] Grants Skill: Heart of Ice</code>：<code>賦予技能: 冰雪之心</code> ➜ **<code>賦予技能：冰雪之心</code>**
- <code>[explicit] Embrace the Night</code>：<code>（空）</code> ➜ **<code>擁抱黑夜</code>**
- <code>[explicit] +# to Level of all Blade Plunge Skills</code>：<code>（空）</code> ➜ **<code>全部裂地刃落技能+#等級</code>**
- <code>[explicit] +# to Level of all Eclipse Skills</code>：<code>（空）</code> ➜ **<code>全部日蝕技能+#等級</code>**
- <code>[explicit] +# to Level of all Duplicity Skills</code>：<code>（空）</code> ➜ **<code>全部複影瞬身技能+#等級</code>**
- <code>[fractured] Perfect Forgemark (Weapons)</code>：<code>（空）</code> ➜ **<code>完美熔爐標記 (武器)</code>**
- <code>[fractured] Trigger Accelerated Growth when you Drench an enemy</code>：<code>（空）</code> ➜ **<code>當你使一名敵人濕透時，觸發飛速生長</code>**
- <code>[fractured] Grants Skill: Sigil of Power</code>：<code>賦予技能: 咒符之力</code> ➜ **<code>賦予技能：</code>**
- <code>[fractured] Trigger Elemental Discharge when you Consume Ignite</code>：<code>（空）</code> ➜ **<code>消耗點燃時，觸發元素解放</code>**
- <code>[fractured] Grants Skill: Heart of Ice</code>：<code>賦予技能: 冰雪之心</code> ➜ **<code>賦予技能：冰雪之心</code>**
- <code>[implicit] Fangs of Agnar inflicts Bleeding</code>：<code>（空）</code> ➜ **<code>艾格納之牙會施加流血</code>**
- <code>[rune] # to Level of all Storm Skill Gems</code>：<code>（空）</code> ➜ **<code>#全部風暴技能寶石等級</code>**
- <code>[rune] Bonded: #% reduced Damage taken from Projectile Hits</code>：<code>減少#%承受來自投射物擊中的傷害</code> ➜ **<code>命定: 減少#%承受來自投射物擊中的傷害</code>**
- <code>[skill] Grants Skill: Level # Elemental Discharge</code>：<code>（空）</code> ➜ **<code>賦予技能: 等級 # 元素解放</code>**
- <code>[skill] Grants Skill: Level # Accelerated Growth</code>：<code>（空）</code> ➜ **<code>賦予技能: 等級 # 飛速生長</code>**

**🟢 新增 (9 项)**

- <code>[crafted] Allocates Clawed Hammer</code> ➜ <code>配置羊角錘</code>
- <code>[crafted] Allocates Hinekora's Fury</code> ➜ <code>配置悉妮蔻拉之怒</code>
- <code>[crafted] Allocates Avalanche</code> ➜ <code>配置雪崩</code>
- <code>[crafted] Allocates Clever Construction</code> ➜ <code>配置巧妙構築</code>
- <code>[explicit] Allocates Clawed Hammer</code> ➜ <code>配置羊角錘</code>
- <code>[explicit] Allocates Hinekora's Fury</code> ➜ <code>配置悉妮蔻拉之怒</code>
- <code>[explicit] Allocates Avalanche</code> ➜ <code>配置雪崩</code>
- <code>[fractured] Upgrading Forgemark (Armour)</code> ➜ <code>升階熔爐標記 (護甲)</code>
- <code>[rune] Intimidate Enemies on Block for # second</code> ➜ <code>格擋時威嚇敵人，持續#秒</code>

### 🪙 通货材料变动 (static.json)

> 🟢 无内容变动

### 🔎 市集筛选变动 (filters.json)

> 🟢 无内容变动

[完整差异数据](CHANGELOG.diff.json)
