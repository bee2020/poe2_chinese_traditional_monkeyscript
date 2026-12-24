# POE2 官方交易字典最新编译报告 (CHANGELOG)

> 🕒 报告时间（北京时间）：2026/12/24 13:24:07

---

## 📊 编译结果与覆盖率指标总览

| 业务模块 | 有效总条目 | 官方台服完整对齐 | ⚠️ 待补全/保留原文 | 🌐 其他来源补全（完整 / 部分） | 🎯 字段完整率 |
| :--- | ---: | ---: | ---: | :--- | ---: |
| **🪙 通货材料** (static.json) | **672** | 672 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **🔎 市集筛选** (filters.json) | **205** | 205 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **📦 装备与暗金** (items.json) | **4439** | 0 | 🟡 4 项 | 完整 4435 / 部分 2 | **99.91%** |
| **⚡ 核心词缀** (stats.json) | **9610** | 9502 | 🟡 49 项 | 完整 59 / 部分 0 | **99.49%** |

> 已排除占位项及无可见文本项；物品按名称和基底共同统计。完整率反映字段齐备程度，不代表全部译文已验证。

---

## 📁 产物输出与引用说明

- **基础字典输出路径**：`dict/tw/`
  - `dict/tw/static.json`（通货材料：100.00% 字段完整率）
  - `dict/tw/filters.json`（市集筛选：100.00% 字段完整率）
  - `dict/tw/items.json`（装备与暗金：99.91% 字段完整率）
  - `dict/tw/stats.json`（核心词缀：99.49% 字段完整率）

---

## 🔍 待补全的装备明细清单 (4 项)

| 序号 | 分类 | 英文物品 | 待补全字段 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>currency</code> | <code>Aldur's Legacy</code> | 基底 | 缺失或保留原文 |
| 2 | <code>gem</code> | <code>Cloak of Darkness</code> | 基底 | 缺失或保留原文 |
| 3 | <code>map</code> | <code>Anoint in Blood Irradiated Tablet</code> | 名称 | 部分翻译 |
| 4 | <code>weapon</code> | <code>Guiding Palm Shrine Sceptre (Legacy)</code> | 名称 | 部分翻译 |

---

## 🔍 待核对的核心词缀明细清单 (49 条)

| 序号 | 词缀分类 | 机器 ID | 英文词缀原文 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>explicit</code> | <code>explicit.forgemarked&#124;19</code> | <code>Upgrading Forgemark (Jewellery)</code> | 缺失或保留原文 |
| 2 | <code>explicit</code> | <code>explicit.stat_1027907703</code> | <code>Empowered Spells are Corrupting</code> | 缺失或保留原文 |
| 3 | <code>explicit</code> | <code>explicit.stat_1138742368</code> | <code>Increases and Reductions to Light Radius also apply to Area of Effect at #% of their value</code> | 缺失或保留原文 |
| 4 | <code>explicit</code> | <code>explicit.stat_1269385073</code> | <code>Map contains Zekoa, the Headcrusher and many packs of brutish quadrapeds</code> | 缺失或保留原文 |
| 5 | <code>explicit</code> | <code>explicit.stat_1288439911</code> | <code>Attacks Gain #% of Damage as extra Chaos Damage</code> | 缺失或保留原文 |
| 6 | <code>explicit</code> | <code>explicit.stat_1592393706</code> | <code>Map contains The Black Crow and many packs of bramble beasts</code> | 缺失或保留原文 |
| 7 | <code>explicit</code> | <code>explicit.stat_1629698196</code> | <code>Gain #% of Damage as Extra Lightning Damage against Frozen targets</code> | 缺失或保留原文 |
| 8 | <code>explicit</code> | <code>explicit.stat_1869653754</code> | <code>Map contains Caedron, the Hyena Lord and many packs of lesser beasts</code> | 缺失或保留原文 |
| 9 | <code>explicit</code> | <code>explicit.stat_1953432004</code> | <code>You are Unaffected by Poison</code> | 缺失或保留原文 |
| 10 | <code>explicit</code> | <code>explicit.stat_1987995822</code> | <code>Essence Monsters in Map are Bloodbound</code> | 缺失或保留原文 |
| 11 | <code>explicit</code> | <code>explicit.stat_2389318376</code> | <code>Map contains Chetza, the Feathered Plague and many packs of mutated wildlife</code> | 缺失或保留原文 |
| 12 | <code>explicit</code> | <code>explicit.stat_2392272770</code> | <code>Strongboxes in Map summon Bloodbound Rare monsters</code> | 缺失或保留原文 |
| 13 | <code>explicit</code> | <code>explicit.stat_2771409108</code> | <code>Map contains Xilozoma, the Maw-Beast and many packs of beasts infused with the elements</code> | 缺失或保留原文 |
| 14 | <code>explicit</code> | <code>explicit.stat_2862642443</code> | <code>Map contains The Crimson Wildwood</code> | 缺失或保留原文 |
| 15 | <code>explicit</code> | <code>explicit.stat_286272493</code> | <code>Map contains Gorian, the Moving Earth and many packs of their brood of vermin</code> | 缺失或保留原文 |
| 16 | <code>explicit</code> | <code>explicit.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 17 | <code>explicit</code> | <code>explicit.stat_2954116742&#124;64037</code> | <code>Allocates Infinite Incantation</code> | 缺失或保留原文 |
| 18 | <code>explicit</code> | <code>explicit.stat_3289135505</code> | <code>Map contains Karash, The Dune Dweller and many packs of arachnoids</code> | 缺失或保留原文 |
| 19 | <code>explicit</code> | <code>explicit.stat_3289741000</code> | <code>Map contains an additional Bloodbound Rogue Exile</code> | 缺失或保留原文 |
| 20 | <code>explicit</code> | <code>explicit.stat_3444701933</code> | <code>Hulking Form</code> | 缺失或保留原文 |
| 21 | <code>explicit</code> | <code>explicit.stat_3509044263</code> | <code>Unaffected by Bleeding</code> | 缺失或保留原文 |
| 22 | <code>explicit</code> | <code>explicit.stat_3614871769</code> | <code>DNT-UNUSED Life Recovery from Flasks applies to Runic Ward instead during Effect</code> | 缺失或保留原文 |
| 23 | <code>explicit</code> | <code>explicit.stat_3674114622</code> | <code>Cannot be applied to Hunting Grounds</code> | 缺失或保留原文 |
| 24 | <code>explicit</code> | <code>explicit.stat_3731939127</code> | <code>Critical Hits with this weapon are Corrupting</code> | 缺失或保留原文 |
| 25 | <code>explicit</code> | <code>explicit.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 26 | <code>explicit</code> | <code>explicit.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 27 | <code>explicit</code> | <code>explicit.stat_679019978</code> | <code>#% of Damage is taken from Mana before Life while not on Low Mana</code> | 缺失或保留原文 |
| 28 | <code>explicit</code> | <code>explicit.stat_7517087</code> | <code>Skills detonated by Detonators deal #% more Damage</code> | 缺失或保留原文 |
| 29 | <code>explicit</code> | <code>explicit.stat_856054164</code> | <code>Map contains a Bloodbound Feeder</code> | 缺失或保留原文 |
| 30 | <code>explicit</code> | <code>explicit.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 31 | <code>explicit</code> | <code>explicit.stat_900830418</code> | <code>Contains an additional Shrine to Romira</code> | 缺失或保留原文 |
| 32 | <code>implicit</code> | <code>implicit.stat_3691641145</code> | <code>#% increased Damage taken</code> | 缺失或保留原文 |
| 33 | <code>implicit</code> | <code>implicit.stat_955611304</code> | <code>Maintain Ready Stance when you Parry</code> | 缺失或保留原文 |
| 34 | <code>crafted</code> | <code>crafted.stat_1027907703</code> | <code>Empowered Spells are Corrupting</code> | 缺失或保留原文 |
| 35 | <code>crafted</code> | <code>crafted.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 36 | <code>crafted</code> | <code>crafted.stat_2954116742&#124;64037</code> | <code>Allocates Infinite Incantation</code> | 缺失或保留原文 |
| 37 | <code>crafted</code> | <code>crafted.stat_3731939127</code> | <code>Critical Hits with this weapon are Corrupting</code> | 缺失或保留原文 |
| 38 | <code>crafted</code> | <code>crafted.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 39 | <code>crafted</code> | <code>crafted.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 40 | <code>crafted</code> | <code>crafted.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 41 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;16395</code> | <code>Allocates Harmony of Elements</code> | 缺失或保留原文 |
| 42 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;64037</code> | <code>Allocates Infinite Incantation</code> | 缺失或保留原文 |
| 43 | <code>enchant</code> | <code>enchant.stat_2954116742&#124;9609</code> | <code>Allocates Prospero's Pact</code> | 缺失或保留原文 |
| 44 | <code>rune</code> | <code>rune.stat_1914815166</code> | <code>Recover #% of maximum Life over 2 Seconds when you use a Command Skill</code> | 缺失或保留原文 |
| 45 | <code>rune</code> | <code>rune.stat_1931730620</code> | <code>Drop Blood Ground while moving, dealing 25% of your maximum Life per second as Physical Damage</code> | 缺失或保留原文 |
| 46 | <code>rune</code> | <code>rune.stat_3257561708</code> | <code>When you generate an Endurance Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 47 | <code>rune</code> | <code>rune.stat_3353733343</code> | <code>When you generate a Frenzy Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 48 | <code>rune</code> | <code>rune.stat_4253454700</code> | <code>#% Chance to Block</code> | 缺失或保留原文 |
| 49 | <code>rune</code> | <code>rune.stat_839196018</code> | <code>Bonded: Regenerate #% of maximum Life per second while Sprinting</code> | 缺失或保留原文 |

---

## 🔄 本次版本实质变动明细 (Diff Changes)

### 📦 装备与暗金变动 (items.json)

**🟡 翻译与原文变更 (1 项)**

- <code>[armour] Pragmatism Runemastered Explorer Armour (Legacy)</code> · 英文原文：<code>Pragmatism Runemastered Explorer Armour</code> ➜ **<code>Pragmatism Runemastered Explorer Armour (Legacy)</code>**

**🟢 新增 (62 项)**

- <code>[accessory] Enriched Bloodstone Amulet</code> ➜ <code>濃郁血石護身符</code>
- <code>[accessory] Enriched Crimson Amulet</code> ➜ <code>濃郁赤紅護身符</code>
- <code>[armour] Runemastered Ascetic Garb</code> ➜ <code>符煉苦行者裝束</code>
- <code>[armour] Sorrowshroud Runemastered Ascetic Garb</code> ➜ <code>哀傷幽影 符煉苦行者裝束</code>
- <code>[armour] Runemastered Bold Sabatons</code> ➜ <code>符煉醒目鎧靴</code>
- <code>[armour] Duskblight Runemastered Bold Sabatons</code> ➜ <code>日落破滅 符煉醒目鎧靴</code>
- <code>[armour] Runemastered Chieftain Cuirass</code> ➜ <code>符煉酋長胸甲</code>
- <code>[armour] The Leviathan Runemastered Chieftain Cuirass</code> ➜ <code>利維坦 符煉酋長胸甲</code>
- <code>[armour] Runemastered Closed Helm</code> ➜ <code>符煉緊閉之盔</code>
- <code>[armour] The Honoured Dead Runemastered Closed Helm</code> ➜ <code>光榮死者 符煉緊閉之盔</code>
- <code>[armour] Runemastered Deified Crest Shield</code> ➜ <code>符煉神化紋章盾</code>
- <code>[armour] Aegis Aurora Runemastered Deified Crest Shield</code> ➜ <code>幻芒聖盾 符煉神化紋章盾</code>
- <code>[armour] Runemastered Destroyer Mitts</code> ➜ <code>符煉殘毀手套</code>
- <code>[armour] The Celestial Brace Runemastered Destroyer Mitts</code> ➜ <code>眾星援護 符煉殘毀手套</code>
- <code>[armour] Runemastered Featherweight Boots</code> ➜ <code>符煉羽翼輕鞋</code>
- <code>[armour] Seven-League Step Runemastered Featherweight Boots</code> ➜ <code>盟誓之跡 符煉羽翼輕鞋</code>
- <code>[armour] Runemastered Frayed Shoes</code> ➜ <code>符煉磨損輕鞋</code>
- <code>[armour] Nightwalker Runemastered Frayed Shoes</code> ➜ <code>夜行者 符煉磨損輕鞋</code>
- <code>[armour] Runemastered Gladiator Armour</code> ➜ <code>符煉衛士護甲</code>
- <code>[armour] Daresso's Defiance Runemastered Gladiator Armour</code> ➜ <code>德瑞索的衛衣 符煉衛士護甲</code>
- <code>[armour] Runemastered Goliath Greathelm</code> ➜ <code>符煉巨靈巨盔</code>
- <code>[armour] Abyssus Runemastered Goliath Greathelm</code> ➜ <code>深淵之喚 符煉巨靈巨盔</code>
- <code>[armour] Runemastered Lamellar Mail</code> ➜ <code>符煉分層鎖甲</code>
- <code>[armour] The Fallen Formation Runemastered Lamellar Mail</code> ➜ <code>殞落之形 符煉分層鎖甲</code>
- <code>[armour] Runemastered Lavish Crown</code> ➜ <code>符煉奢華之冠</code>
- <code>[armour] The Hallowed Monarch Runemastered Lavish Crown</code> ➜ <code>受祈聖君 符煉奢華之冠</code>
- <code>[armour] The Wanderer Runemastered Leather Vest</code> ➜ <code>漂泊旅者 符煉皮革背心</code>
- <code>[armour] Runemastered Maji Platemail</code> ➜ <code>符煉聖賢重鎧</code>
- <code>[armour] Pragmatism Runemastered Maji Platemail</code> ➜ <code>務實主義 符煉聖賢重鎧</code>
- <code>[armour] Runemastered Monument Greaves</code> ➜ <code>符煉豐碑脛甲</code>
- <code>[armour] Kaom's Roots Runemastered Monument Greaves</code> ➜ <code>岡姆的穩重之靴 符煉豐碑脛甲</code>
- <code>[armour] Runemastered Reckoner Jacket</code> ➜ <code>符煉制裁者外衣</code>
- <code>[armour] Zerphi's Serape Runemastered Reckoner Jacket</code> ➜ <code>澤佛伊披肩 符煉制裁者外衣</code>
- <code>[armour] Runemastered Reefsteel Greaves</code> ➜ <code>符煉礁鋼脛甲</code>
- <code>[armour] Torchoak Step Runemastered Reefsteel Greaves</code> ➜ <code>火柳之步 符煉礁鋼脛甲</code>
- <code>[armour] Dreamer's Benediction Runemastered Spiral Wraps</code> ➜ <code>幻夢者之賜福 符煉盤繞裹手</code>
- <code>[armour] Caged Mammoth Runemastered Titan Mitts</code> ➜ <code>囚籠猛獸 符煉泰坦長手套</code>
- <code>[currency] Bat Idol</code> ➜ <code>蝙蝠魔偶</code>
- <code>[currency] Bloodbound Essence</code> ➜ <code>血縛精髓</code>
- <code>[currency] Essence of the Sanguar</code> ➜ <code>桑古爾精髓</code>
- <code>[gem] Scattered Fragments</code> ➜ <code>零星碎片</code>
- <code>[gem] Toxic Residue</code> ➜ <code>毒性殘留</code>
- <code>[map] Anoint in Blood Irradiated Tablet</code> ➜ <code>Anoint in Blood 輻照碑牌</code>
- <code>[weapon] Zalatl's Ire Condemned Talisman</code> ➜ <code>札爾特之怒 譴責魔符</code>
- <code>[weapon] Goldshaper Construct Hammer</code> ➜ <code>塑金者 建造錘 建造錘</code>
- <code>[weapon] Edge of Confluence Runeforged Arced Blade</code> ➜ <code>匯流之刃 符鍛弧形彎刀</code>
- <code>[weapon] Runeforged Bloodletting Dagger</code> ➜ <code>符鍛出血匕首</code>
- <code>[weapon] Viper's Pledge Runeforged Bloodletting Dagger</code> ➜ <code>毒蛇之誓 符鍛出血匕首</code>
- <code>[weapon] Runeforged Crone Knife</code> ➜ <code>符鍛巫婆小刀</code>
- <code>[weapon] Seske's Spoon Runeforged Crone Knife</code> ➜ <code>瑟絲可的湯匙 符鍛巫婆小刀</code>

**🔴 删除： (2 项)**

- <code>[armour] Runemastered Torment Jacket</code> ➜ <code>符煉苦難外衣</code>
- <code>[armour] Zerphi's Serape Runemastered Torment Jacket</code> ➜ <code>澤佛伊披肩 符煉苦難外衣</code>

### ⚡ 核心词缀变动 (stats.json)

**🟡 翻译与原文变更 (132 项)**

- <code>[crafted] Allocates Explosives Expert</code> · 文本：<code>配置普洛斯彼羅的協議</code> ➜ **<code>配置爆破專家</code>**
- <code>[crafted] Allocates Explosives Expert</code> · 英文原文：<code>Allocates Prospero's Pact</code> ➜ **<code>Allocates Explosives Expert</code>**
- <code>[desecrated] Break Armour equal to #% of Physical Damage dealt</code>：<code>破壞的護甲值等同於造成的#%物理傷害</code> ➜ **<code>破壞等同於#%造成物理傷害的護甲值</code>**
- <code>[desecrated] Monsters Break Armour equal to #% of Physical Damage dealt</code>：<code>怪物破壞的護甲值等同於造成的#%物理傷害</code> ➜ **<code>怪物破壞等同於#%造成物理傷害的護甲值</code>**
- <code>[desecrated] Monsters gain #% of maximum Life as Extra maximum Energy Shield</code>：<code>怪物獲得等同於最大生命#%的額外最大能量護盾</code> ➜ **<code>怪物獲得等同於#%最大生命的額外最大能量護盾</code>**
- <code>[desecrated] Skills which Throw Traps have +# Cooldown use</code> · 英文原文：<code>Skills which Throw Traps have +# Cooldown Use</code> ➜ **<code>Skills which Throw Traps have +# Cooldown use</code>**
- <code>[desecrated] # to Level of all Skills</code>：<code>全部技能寶石等級#</code> ➜ **<code>全部技能等級#</code>**
- <code>[enchant] Allocates Explosives Expert</code> · 文本：<code>配置普洛斯彼羅的協議</code> ➜ **<code>配置爆破專家</code>**
- <code>[enchant] Allocates Explosives Expert</code> · 英文原文：<code>Allocates Prospero's Pact</code> ➜ **<code>Allocates Explosives Expert</code>**
- <code>[enchant] Allocates Vial of Blood</code>：<code>（空）</code> ➜ **<code>配置鮮血之瓶</code>**
- <code>[enchant] # to Level of all Skills</code>：<code>全部技能寶石等級#</code> ➜ **<code>全部技能等級#</code>**
- <code>[explicit] Break Armour equal to #% of Physical Damage dealt</code>：<code>破壞的護甲值等同於造成的#%物理傷害</code> ➜ **<code>破壞等同於#%造成物理傷害的護甲值</code>**
- <code>[explicit] #% increased Movement Speed per Frenzy Charge</code>：<code>增加#%每有一顆狂怒球，移動速度</code> ➜ **<code>每有一顆狂怒球，增加#%移動速度</code>**
- <code>[explicit] Grants Lesser Molten Affinity</code>：<code>賦予Lesser Molten Affinity</code> ➜ **<code>賦予低階熔火親和</code>**
- <code>[explicit] Grants Lesser Elusion Affinity</code>：<code>賦予Lesser Elusion Affinity</code> ➜ **<code>賦予低階閃避親和</code>**
- <code>[explicit] Grants Lesser Aegis Affinity</code>：<code>賦予Lesser Aegis Affinity</code> ➜ **<code>賦予低階神盾親和</code>**
- <code>[explicit] Grants Lesser Menace Affinity</code>：<code>賦予Lesser Menace Affinity</code> ➜ **<code>賦予低階威脅親和</code>**
- <code>[explicit] Grants Lesser Agility Affinity</code>：<code>賦予Lesser Agility Affinity</code> ➜ **<code>賦予低階敏捷親和</code>**
- <code>[explicit] Grants Lesser Influence Affinity</code>：<code>賦予Lesser Influence Affinity</code> ➜ **<code>賦予低階影響親和</code>**
- <code>[explicit] Grants Lesser Assault Affinity</code>：<code>賦予Lesser Assault Affinity</code> ➜ **<code>賦予低階突襲親和</code>**
- <code>[explicit] Grants Lesser Arcana Affinity</code>：<code>賦予Lesser Arcana Affinity</code> ➜ **<code>賦予低階奧術親和</code>**
- <code>[explicit] Grants Lesser Defiance Affinity</code>：<code>賦予Lesser Defiance Affinity</code> ➜ **<code>賦予低階不屈親和</code>**
- <code>[explicit] Grants Lesser Wasting Affinity</code>：<code>賦予Lesser Wasting Affinity</code> ➜ **<code>賦予低階凋零親和</code>**
- <code>[explicit] Grants Lesser Bewitchment Affinity</code>：<code>賦予Lesser Bewitchment Affinity</code> ➜ **<code>賦予低階巫幻親和</code>**
- <code>[explicit] Grants Lesser Glacial Affinity</code>：<code>賦予Lesser Glacial Affinity</code> ➜ **<code>賦予低階冰川親和</code>**
- <code>[explicit] Grants Lesser Fulmination Affinity</code>：<code>賦予Lesser Fulmination Affinity</code> ➜ **<code>賦予低階雷鳴親和</code>**
- <code>[explicit] Grants Lesser Entropy Affinity</code>：<code>賦予Lesser Entropy Affinity</code> ➜ **<code>賦予低階熵滅親和</code>**
- <code>[explicit] Grants Lesser Impact Affinity</code>：<code>賦予Lesser Impact Affinity</code> ➜ **<code>賦予低階衝擊親和</code>**
- <code>[explicit] Grants Lesser Leadership Affinity</code>：<code>賦予Lesser Leadership Affinity</code> ➜ **<code>賦予低階領導親和</code>**
- <code>[explicit] Grants Lesser Vitae Affinity</code>：<code>賦予Lesser Vitae Affinity</code> ➜ **<code>賦予低階生命親和</code>**
- <code>[explicit] Grants Lesser Anima Affinity</code>：<code>賦予Lesser Anima Affinity</code> ➜ **<code>賦予低階靈魂親和</code>**
- <code>[explicit] Grants Lesser Resilience Affinity</code>：<code>賦予Lesser Resilience Affinity</code> ➜ **<code>賦予低階韌性親和</code>**
- <code>[explicit] Monsters Break Armour equal to #% of Physical Damage dealt</code>：<code>怪物破壞的護甲值等同於造成的#%物理傷害</code> ➜ **<code>怪物破壞等同於#%造成物理傷害的護甲值</code>**
- <code>[explicit] Skills have #% increased Skill Speed per Connected Green Support Gem</code>：<code>增加#%每個連接的綠色輔助寶石使技能技能速度</code> ➜ **<code>每個連接的綠色輔助寶石都會增加#%技能速度</code>**
- <code>[explicit] Eat a Soul when you Hit a Unique Enemy, no more than once every second</code>：<code>（空）</code> ➜ **<code>當你擊中傳奇敵人吞噬1個靈魂，每秒不超過1次</code>**
- <code>[explicit] Every 4 seconds, Recover 4 Life for every 0.5 Life Recovery per second from Regeneration</code>：<code>Every 4 seconds, Recover 4 Life for every 0.5 Life Recovery per second from Regeneration</code> ➜ **<code>每4秒，每秒每從生命回復恢復0.5生命，即恢復4生命</code>**
- <code>[explicit] Requires no charge to use Cannot be used more than once per second</code> · 英文原文：<code>Requires no charge to use</code> ➜ **<code>Requires no charge to use Cannot be used more than once per second</code>**
- <code>[explicit] #% increased Attributes per Socket filled</code>：<code>增加#%每個鑲嵌的插槽使能力值</code> ➜ **<code>每個鑲嵌的插槽都會增加#%能力值</code>**
- <code>[explicit] Ambushing Hits inflict Poison</code>：<code>Ambushing Hits inflict Poison</code> ➜ **<code>伏擊擊中會施加中毒</code>**
- <code>[explicit] Grants Greater Molten Affinity</code>：<code>賦予Greater Molten Affinity</code> ➜ **<code>賦予高階熔火親和</code>**
- <code>[explicit] Grants Greater Elusion Affinity</code>：<code>賦予Greater Elusion Affinity</code> ➜ **<code>賦予高階閃避親和</code>**
- <code>[explicit] Grants Greater Aegis Affinity</code>：<code>賦予Greater Aegis Affinity</code> ➜ **<code>賦予高階神盾親和</code>**
- <code>[explicit] Grants Greater Menace Affinity</code>：<code>賦予Greater Menace Affinity</code> ➜ **<code>賦予高階威脅親和</code>**
- <code>[explicit] Grants Greater Agility Affinity</code>：<code>賦予Greater Agility Affinity</code> ➜ **<code>賦予高階敏捷親和</code>**
- <code>[explicit] Grants Greater Influence Affinity</code>：<code>賦予Greater Influence Affinity</code> ➜ **<code>賦予高階影響親和</code>**
- <code>[explicit] Grants Greater Assault Affinity</code>：<code>賦予Greater Assault Affinity</code> ➜ **<code>賦予高階突襲親和</code>**
- <code>[explicit] Grants Greater Arcana Affinity</code>：<code>賦予Greater Arcana Affinity</code> ➜ **<code>賦予高階奧術親和</code>**
- <code>[explicit] Grants Greater Defiance Affinity</code>：<code>賦予Greater Defiance Affinity</code> ➜ **<code>賦予高階不屈親和</code>**
- <code>[explicit] Grants Greater Wasting Affinity</code>：<code>賦予Greater Wasting Affinity</code> ➜ **<code>賦予高階凋零親和</code>**
- <code>[explicit] Grants Greater Bewitchment Affinity</code>：<code>賦予Greater Bewitchment Affinity</code> ➜ **<code>賦予高階巫幻親和</code>**
- <code>[explicit] Grants Greater Glacial Affinity</code>：<code>賦予Greater Glacial Affinity</code> ➜ **<code>賦予高階冰川親和</code>**
- <code>[explicit] Grants Greater Fulmination Affinity</code>：<code>賦予Greater Fulmination Affinity</code> ➜ **<code>賦予高階雷鳴親和</code>**

> 仅展示前 50 项，其余 82 项见完整差异文件。

**🟢 新增 (60 项)**

- <code>[crafted] Empowered Spells are Corrupting</code>
- <code>[crafted] Allocates Greatsword</code> ➜ <code>配置宏偉巨劍</code>
- <code>[crafted] Allocates Heart of the Brave</code> ➜ <code>配置勇敢之心</code>
- <code>[crafted] Allocates Torturer's Thrill</code> ➜ <code>配置拷問者的快感</code>
- <code>[crafted] Allocates Strike True</code> ➜ <code>配置打的好</code>
- <code>[crafted] Allocates Sanguine Rite</code> ➜ <code>配置腥紅儀式</code>
- <code>[crafted] Allocates Infinite Incantation</code>
- <code>[crafted] Critical Hits with this weapon are Corrupting</code>
- <code>[enchant] Allocates Harmony of Elements</code>
- <code>[enchant] Allocates Infinite Incantation</code>
- <code>[enchant] Allocates Prospero's Pact</code>
- <code>[explicit] Empowered Spells are Corrupting</code>
- <code>[explicit] Inflicts Molten Gold on Hit if you have Heavy Stunned a target in the past 10 seconds</code> ➜ <code>若你在過去10秒內對一名目標造成沉重暈眩，擊中時施加熔金</code>
- <code>[explicit] Map contains Zekoa, the Headcrusher and many packs of brutish quadrapeds</code>
- <code>[explicit] Attacks Gain #% of Damage as extra Chaos Damage</code>
- <code>[explicit] Map contains The Black Crow and many packs of bramble beasts</code>
- <code>[explicit] Gain #% of Damage as Extra Lightning Damage against Frozen targets</code>
- <code>[explicit] Map contains Caedron, the Hyena Lord and many packs of lesser beasts</code>
- <code>[explicit] You are Unaffected by Poison</code>
- <code>[explicit] Your Skills treat Electrocuted targets as though also Frozen Can Consume Electrocution from targets as though it was Freeze</code> ➜ <code>你的技能會使你的技能會將感電目標視同時處於冰凍狀態 可將目標身上的感電視為冰凍消耗</code>
- <code>[explicit] Essence Monsters in Map are Bloodbound</code>
- <code>[explicit] Non-Channelling Spells Gain #% of Damage as extra Fire damage for each 100 current Mana you have</code> ➜ <code>你當下每有100魔力，非引導法術會獲得等同於#%傷害的額外火焰傷害</code>
- <code>[explicit] Map contains Chetza, the Feathered Plague and many packs of mutated wildlife</code>
- <code>[explicit] Strongboxes in Map summon Bloodbound Rare monsters</code>
- <code>[explicit] #% of Damage from Hits is taken from your nearest Shade's Life before you</code> ➜ <code>承受擊中傷害的#%會先由離你最近的幽影生命扣除</code>
- <code>[explicit] You are Unaffected by Ignite</code> ➜ <code>你不受點燃影響</code>
- <code>[explicit] #% increased Effect of Puppet Master</code> ➜ <code>增加#%傀儡大師的效果</code>
- <code>[explicit] Attacks Gain #% of Damage as Extra Physical Damage</code> ➜ <code>攻擊獲得等同於#%傷害的額外物理傷害</code>
- <code>[explicit] Map contains Xilozoma, the Maw-Beast and many packs of beasts infused with the elements</code>
- <code>[explicit] Map contains The Crimson Wildwood</code>
- <code>[explicit] Map contains Gorian, the Moving Earth and many packs of their brood of vermin</code>
- <code>[explicit] Allocates Greatsword</code> ➜ <code>配置宏偉巨劍</code>
- <code>[explicit] Allocates Heart of the Brave</code> ➜ <code>配置勇敢之心</code>
- <code>[explicit] Allocates Torturer's Thrill</code> ➜ <code>配置拷問者的快感</code>
- <code>[explicit] Allocates Strike True</code> ➜ <code>配置打的好</code>
- <code>[explicit] Allocates Sanguine Rite</code> ➜ <code>配置腥紅儀式</code>
- <code>[explicit] Allocates Infinite Incantation</code>
- <code>[explicit] Map contains Karash, The Dune Dweller and many packs of arachnoids</code>
- <code>[explicit] Map contains an additional Bloodbound Rogue Exile</code>
- <code>[explicit] Hulking Form</code> ➜ <code>Hulking Form</code>
- <code>[explicit] Cannot be applied to Hunting Grounds</code>
- <code>[explicit] Critical Hits with this weapon are Corrupting</code>
- <code>[explicit] #% of Damage with Werewolf and Ice Fragment Skills Converted to Lightning Damage</code> ➜ <code>狼人和冰霜碎片技能所造成傷害的#%會轉換為閃電傷害</code>
- <code>[explicit] #% chance to inflict Exposure on Hit</code> ➜ <code>擊中時有#%機率造成閃電曝曬</code>
- <code>[explicit] Allies in your Presence Regenerate # Rage per second if you have gained Rage Recently</code> ➜ <code>如果你近期獲得盛怒，你存在中的友方每秒獲得#盛怒</code>
- <code>[explicit] Skills detonated by Detonators deal #% more Damage</code>
- <code>[explicit] Non-Channelling Spells cost an additional #% of your maximum Mana</code> ➜ <code>非引導法術額外消耗你最大魔力的#%</code>
- <code>[explicit] Map contains a Bloodbound Feeder</code>
- <code>[explicit] Contains an additional Shrine to Romira</code>
- <code>[fractured] #% increased Effect of Puppet Master</code> ➜ <code>增加#%傀儡大師的效果</code>

### 🪙 通货材料变动 (static.json)

**🟢 新增 (13 项)**

- <code>[Currency] Mark of Silas</code> ➜ <code>賽拉斯之印</code>
- <code>[Essences] Bloodbound Essence</code> ➜ <code>血縛精髓</code>
- <code>[Essences] Essence of the Sanguar</code> ➜ <code>桑古爾精髓 </code>
- <code>[Forgemarks] Sanguar Oil</code> ➜ <code>腥紅潤油</code>
- <code>[Forgemarks] Sanguar Resin</code> ➜ <code>腥紅樹脂</code>
- <code>[Forgemarks] Sanguar Thread</code> ➜ <code>腥紅絲綢</code>
- <code>[Fragments] Raven's Reflection</code> ➜ <code>渡鴉之映</code>
- <code>[Fragments] Shattered Triskelion</code> ➜ <code>破碎三曲</code>
- <code>[Fragments] The Triskelion Reforged</code> ➜ <code>再鑄三曲</code>
- <code>[Ritual] Bat Idol</code> ➜ <code>蝙蝠魔偶</code>
- <code>[Ritual] Hawk Idol</code> ➜ <code>翔鷹魔偶</code>
- <code>[Ritual] Panther Idol</code> ➜ <code>花豹魔偶</code>
- <code>[Ritual] Stoat Idol</code> ➜ <code>白鼬魔偶</code>

**🔴 删除： (3 项)**

- <code>[Forgemarks] Sanguar Resin</code> ➜ <code>腥紅銅錠</code>
- <code>[Forgemarks] Sanguar Thread</code> ➜ <code>腥紅皮革</code>
- <code>[Forgemarks] Sanguar Oil</code> ➜ <code>腥紅銀錠</code>

### 🔎 市集筛选变动 (filters.json)

**🟡 翻译与原文变更 (4 项)**

- <code>[type_filters] Item Category / armour.crestshield</code>：<code>Crest Shield</code> ➜ **<code>紋章盾</code>**
- <code>[type_filters] Item Category / armour.shield</code>：<code>Any Shield</code> ➜ **<code>任何盾牌</code>**
- <code>[type_filters] Item Category / armour.targe</code>：<code>Targe</code> ➜ **<code>圓盾</code>**
- <code>[type_filters] Item Category / armour.towershield</code>：<code>Tower Shield</code> ➜ **<code>塔盾</code>**

[完整差异数据](CHANGELOG.diff.json)
