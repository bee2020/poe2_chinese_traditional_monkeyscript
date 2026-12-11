# POE2 官方交易字典最新编译报告 (CHANGELOG)

> 🕒 报告时间（北京时间）：2026/12/12 03:03:06

---

## 📊 编译结果与覆盖率指标总览

| 业务模块 | 有效总条目 | 官方台服完整对齐 | ⚠️ 待补全/保留原文 | 🌐 其他来源补全（完整 / 部分） | 🎯 字段完整率 |
| :--- | ---: | ---: | ---: | :--- | ---: |
| **🪙 通货材料** (static.json) | **662** | 662 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **🔎 市集筛选** (filters.json) | **202** | 202 | 🟢 0 项 | 🟢 无需补全 | **100.00%** |
| **📦 装备与暗金** (items.json) | **3896** | 0 | 🟡 9 项 | 完整 3887 / 部分 8 | **99.77%** |
| **⚡ 核心词缀** (stats.json) | **8265** | 8132 | 🟡 77 项 | 完整 56 / 部分 0 | **99.07%** |

> 已排除占位项及无可见文本项；物品按名称和基底共同统计。完整率反映字段齐备程度，不代表全部译文已验证。

---

## 📁 产物输出与引用说明

- **基础字典输出路径**：`dict/tw/`
  - `dict/tw/static.json`（通货材料：100.00% 字段完整率）
  - `dict/tw/filters.json`（市集筛选：100.00% 字段完整率）
  - `dict/tw/items.json`（装备与暗金：99.77% 字段完整率）
  - `dict/tw/stats.json`（核心词缀：99.07% 字段完整率）

---

## 🔍 待补全的装备明细清单 (9 项)

| 序号 | 分类 | 英文物品 | 待补全字段 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>armour</code> | <code>Pledge of Absolution Burnished Gauntlets</code> | 名称 | 部分翻译 |
| 2 | <code>armour</code> | <code>Forbidden Gaze Chain Tiara</code> | 名称 | 部分翻译 |
| 3 | <code>armour</code> | <code>The Biting Gale Full Plate</code> | 名称 | 部分翻译 |
| 4 | <code>armour</code> | <code>Pledge of Absolution Runemastered Burnished Gauntlets</code> | 名称 | 部分翻译 |
| 5 | <code>armour</code> | <code>The Biting Gale Runemastered Full Plate</code> | 名称 | 部分翻译 |
| 6 | <code>armour</code> | <code>Vow of Naoma Runemastered Wayfarer Jacket</code> | 名称 | 部分翻译 |
| 7 | <code>armour</code> | <code>Vow of Naoma Wayfarer Jacket</code> | 名称 | 部分翻译 |
| 8 | <code>currency</code> | <code>Aldur's Legacy</code> | 基底 | 缺失或保留原文 |
| 9 | <code>weapon</code> | <code>Guiding Palm Shrine Sceptre (Legacy)</code> | 名称 | 部分翻译 |

---

## 🔍 待核对的核心词缀明细清单 (77 条)

| 序号 | 词缀分类 | 机器 ID | 英文词缀原文 | 状态 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | <code>explicit</code> | <code>explicit.stat_102379172</code> | <code># to maximum number of Summoned Totems which use Melee Attacks</code> | 缺失或保留原文 |
| 2 | <code>explicit</code> | <code>explicit.stat_1138742368</code> | <code>Increases and Reductions to Light Radius also apply to Area of Effect at #% of their value</code> | 缺失或保留原文 |
| 3 | <code>explicit</code> | <code>explicit.stat_1400313697</code> | <code>Increases and Reductions to  Cold and Lightning Damage in Radius are transformed to apply to Fire Damage</code> | 缺失或保留原文 |
| 4 | <code>explicit</code> | <code>explicit.stat_1555892157</code> | <code>Wind Skills which can be boosted by Elemental Ground Surfaces have #% chance to count as being boosted by Ignited Ground</code> | 缺失或保留原文 |
| 5 | <code>explicit</code> | <code>explicit.stat_1687542781</code> | <code>Notable Passive Skills in Radius also grant #% to Lightning Resistance</code> | 缺失或保留原文 |
| 6 | <code>explicit</code> | <code>explicit.stat_175767143</code> | <code>Every 4 seconds, Recover 4 Life for every # Life Recovery per second from Regeneration</code> | 缺失或保留原文 |
| 7 | <code>explicit</code> | <code>explicit.stat_1867725690</code> | <code>Hits with this Weapon have #% chance to Trigger Molten Shower per 25 Strength</code> | 缺失或保留原文 |
| 8 | <code>explicit</code> | <code>explicit.stat_2103621252</code> | <code>Eat a Soul when you Hit a Unique Enemy, no more than once every second</code> | 缺失或保留原文 |
| 9 | <code>explicit</code> | <code>explicit.stat_2239359438</code> | <code>Heavy Stuns targets with Opening Blows</code> | 缺失或保留原文 |
| 10 | <code>explicit</code> | <code>explicit.stat_2321178454</code> | <code>#% Surpassing chance to Pierce a target</code> | 缺失或保留原文 |
| 11 | <code>explicit</code> | <code>explicit.stat_2534271310</code> | <code># to maximum number of Summoned Totems which cast Spells</code> | 缺失或保留原文 |
| 12 | <code>explicit</code> | <code>explicit.stat_2830644599</code> | <code>#% increased Culling Strike Threshold</code> | 缺失或保留原文 |
| 13 | <code>explicit</code> | <code>explicit.stat_2880392358</code> | <code>Invocated Spells deal #% increased Damage</code> | 缺失或保留原文 |
| 14 | <code>explicit</code> | <code>explicit.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 15 | <code>explicit</code> | <code>explicit.stat_2940260479</code> | <code>Slam Skills you use yourself cause an additional Aftershock</code> | 缺失或保留原文 |
| 16 | <code>explicit</code> | <code>explicit.stat_3102607795</code> | <code>Add #% of maximum Energy Shield to your Stun Threshold</code> | 缺失或保留原文 |
| 17 | <code>explicit</code> | <code>explicit.stat_316295639</code> | <code>Small Passive Skills in Radius also grant Add #% of maximum Energy Shield to your Ailment Threshold</code> | 缺失或保留原文 |
| 18 | <code>explicit</code> | <code>explicit.stat_3194290915</code> | <code>Withered you inflict also increases Fire Hit Damage Taken</code> | 缺失或保留原文 |
| 19 | <code>explicit</code> | <code>explicit.stat_3231324164</code> | <code>Small Passive Skills in Radius also grant Add #% of maximum Energy Shield to your Stun Threshold</code> | 缺失或保留原文 |
| 20 | <code>explicit</code> | <code>explicit.stat_3248607513</code> | <code>Add #% of maximum Energy Shield to your Ailment Threshold</code> | 缺失或保留原文 |
| 21 | <code>explicit</code> | <code>explicit.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 22 | <code>explicit</code> | <code>explicit.stat_3571024603</code> | <code>Critical Hits Impale</code> | 缺失或保留原文 |
| 23 | <code>explicit</code> | <code>explicit.stat_3762412853</code> | <code>Attacks with this Weapon Penetrate #% Chaos Resistance</code> | 缺失或保留原文 |
| 24 | <code>explicit</code> | <code>explicit.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 25 | <code>explicit</code> | <code>explicit.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 26 | <code>explicit</code> | <code>explicit.stat_4029077262</code> | <code>Freezes targets with Opening Blows</code> | 缺失或保留原文 |
| 27 | <code>explicit</code> | <code>explicit.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 28 | <code>explicit</code> | <code>explicit.stat_679019978</code> | <code>#% of Damage is taken from Mana before Life while not on Low Mana</code> | 缺失或保留原文 |
| 29 | <code>explicit</code> | <code>explicit.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 30 | <code>explicit</code> | <code>explicit.stat_915546383</code> | <code>Gain #% of Physical Damage as Extra Damage of a random Element</code> | 缺失或保留原文 |
| 31 | <code>explicit</code> | <code>explicit.stat_964605491</code> | <code>Inflict Corrupted Blood equal to #% of your maximum Life when you Block</code> | 缺失或保留原文 |
| 32 | <code>explicit</code> | <code>explicit.stat_967627487</code> | <code>#% increased Damage over Time</code> | 缺失或保留原文 |
| 33 | <code>implicit</code> | <code>implicit.stat_1964837119</code> | <code>Ambushing Hits with this weapon Break # Armour</code> | 缺失或保留原文 |
| 34 | <code>implicit</code> | <code>implicit.stat_2321178454</code> | <code>#% Surpassing chance to Pierce a target</code> | 缺失或保留原文 |
| 35 | <code>implicit</code> | <code>implicit.stat_3691641145</code> | <code>#% increased Damage taken</code> | 缺失或保留原文 |
| 36 | <code>fractured</code> | <code>fractured.stat_2321178454</code> | <code>#% Surpassing chance to Pierce a target</code> | 缺失或保留原文 |
| 37 | <code>fractured</code> | <code>fractured.stat_3102607795</code> | <code>Add #% of maximum Energy Shield to your Stun Threshold</code> | 缺失或保留原文 |
| 38 | <code>fractured</code> | <code>fractured.stat_316295639</code> | <code>Small Passive Skills in Radius also grant Add #% of maximum Energy Shield to your Ailment Threshold</code> | 缺失或保留原文 |
| 39 | <code>fractured</code> | <code>fractured.stat_3231324164</code> | <code>Small Passive Skills in Radius also grant Add #% of maximum Energy Shield to your Stun Threshold</code> | 缺失或保留原文 |
| 40 | <code>fractured</code> | <code>fractured.stat_3248607513</code> | <code>Add #% of maximum Energy Shield to your Ailment Threshold</code> | 缺失或保留原文 |
| 41 | <code>fractured</code> | <code>fractured.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 42 | <code>fractured</code> | <code>fractured.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 43 | <code>crafted</code> | <code>crafted.stat_1400313697</code> | <code>Increases and Reductions to  Cold and Lightning Damage in Radius are transformed to apply to Fire Damage</code> | 缺失或保留原文 |
| 44 | <code>crafted</code> | <code>crafted.stat_1687542781</code> | <code>Notable Passive Skills in Radius also grant #% to Lightning Resistance</code> | 缺失或保留原文 |
| 45 | <code>crafted</code> | <code>crafted.stat_2888350852</code> | <code>Gain #% of Damage as Extra Cold Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 46 | <code>crafted</code> | <code>crafted.stat_3368921525</code> | <code>Increases and Reductions to  Fire and Lightning Damage in Radius are transformed to apply to Cold Damage</code> | 缺失或保留原文 |
| 47 | <code>crafted</code> | <code>crafted.stat_3946450303</code> | <code>Notable Passive Skills in Radius also grant #% to Cold Resistance</code> | 缺失或保留原文 |
| 48 | <code>crafted</code> | <code>crafted.stat_4011431182</code> | <code>Gain #% of Damage as Extra Chaos Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 49 | <code>crafted</code> | <code>crafted.stat_457920946</code> | <code>Gain #% of Damage as Extra Lightning Damage while you are missing Runic Ward</code> | 缺失或保留原文 |
| 50 | <code>crafted</code> | <code>crafted.stat_895564377</code> | <code>Increases and Reductions to  Cold and Fire Damage in Radius are transformed to apply to Lightning Damage</code> | 缺失或保留原文 |
| 51 | <code>enchant</code> | <code>enchant.stat_2321178454</code> | <code>#% Surpassing chance to Pierce a target</code> | 缺失或保留原文 |
| 52 | <code>rune</code> | <code>rune.stat_1062190843</code> | <code># to Level of all Storm Skill Gems</code> | 缺失或保留原文 |
| 53 | <code>rune</code> | <code>rune.stat_1078570138</code> | <code># to Level of all Hazard Skill Gems</code> | 缺失或保留原文 |
| 54 | <code>rune</code> | <code>rune.stat_183811881</code> | <code># to Stun and Ailment Threshold</code> | 缺失或保留原文 |
| 55 | <code>rune</code> | <code>rune.stat_1839315243</code> | <code># to Level of all Slam Skill Gems</code> | 缺失或保留原文 |
| 56 | <code>rune</code> | <code>rune.stat_1914815166</code> | <code>Recover #% of maximum Life over 2 Seconds when you use a Command Skill</code> | 缺失或保留原文 |
| 57 | <code>rune</code> | <code>rune.stat_2621116283</code> | <code>Gain #% of damage as Fire damage per 2% Chance to Block</code> | 缺失或保留原文 |
| 58 | <code>rune</code> | <code>rune.stat_2887309</code> | <code>Bonded: Add #% of maximum Energy Shield to your Ailment Threshold</code> | 缺失或保留原文 |
| 59 | <code>rune</code> | <code>rune.stat_2907156609</code> | <code>Poisons you inflict deal Damage #% faster</code> | 缺失或保留原文 |
| 60 | <code>rune</code> | <code>rune.stat_3102607795</code> | <code>Add #% of maximum Energy Shield to your Stun Threshold</code> | 缺失或保留原文 |
| 61 | <code>rune</code> | <code>rune.stat_3177172878</code> | <code>Other Idols socketed in this item gain the benefits of their Bonded modifiers</code> | 缺失或保留原文 |
| 62 | <code>rune</code> | <code>rune.stat_3257561708</code> | <code>When you generate an Endurance Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 63 | <code>rune</code> | <code>rune.stat_3353733343</code> | <code>When you generate a Frenzy Charge, Allies in your Presence generate that Charge instead</code> | 缺失或保留原文 |
| 64 | <code>rune</code> | <code>rune.stat_4267287107</code> | <code>Bonded: #% increased effects of Rage</code> | 缺失或保留原文 |
| 65 | <code>rune</code> | <code>rune.stat_503289274</code> | <code>Bonded: Add #% of maximum Energy Shield to your Stun Threshold</code> | 缺失或保留原文 |
| 66 | <code>desecrated</code> | <code>desecrated.stat_102379172</code> | <code># to maximum number of Summoned Totems which use Melee Attacks</code> | 缺失或保留原文 |
| 67 | <code>desecrated</code> | <code>desecrated.stat_2321178454</code> | <code>#% Surpassing chance to Pierce a target</code> | 缺失或保留原文 |
| 68 | <code>desecrated</code> | <code>desecrated.stat_2534271310</code> | <code># to maximum number of Summoned Totems which cast Spells</code> | 缺失或保留原文 |
| 69 | <code>desecrated</code> | <code>desecrated.stat_2830644599</code> | <code>#% increased Culling Strike Threshold</code> | 缺失或保留原文 |
| 70 | <code>desecrated</code> | <code>desecrated.stat_2880392358</code> | <code>Invocated Spells deal #% increased Damage</code> | 缺失或保留原文 |
| 71 | <code>desecrated</code> | <code>desecrated.stat_3102607795</code> | <code>Add #% of maximum Energy Shield to your Stun Threshold</code> | 缺失或保留原文 |
| 72 | <code>desecrated</code> | <code>desecrated.stat_316295639</code> | <code>Small Passive Skills in Radius also grant Add #% of maximum Energy Shield to your Ailment Threshold</code> | 缺失或保留原文 |
| 73 | <code>desecrated</code> | <code>desecrated.stat_3231324164</code> | <code>Small Passive Skills in Radius also grant Add #% of maximum Energy Shield to your Stun Threshold</code> | 缺失或保留原文 |
| 74 | <code>desecrated</code> | <code>desecrated.stat_3248607513</code> | <code>Add #% of maximum Energy Shield to your Ailment Threshold</code> | 缺失或保留原文 |
| 75 | <code>desecrated</code> | <code>desecrated.stat_3762412853</code> | <code>Attacks with this Weapon Penetrate #% Chaos Resistance</code> | 缺失或保留原文 |
| 76 | <code>desecrated</code> | <code>desecrated.stat_967627487</code> | <code>#% increased Damage over Time</code> | 缺失或保留原文 |
| 77 | <code>skill</code> | <code>skill.sand_blink</code> | <code>Grants Skill: Level # Sand Blink</code> | 缺失或保留原文 |

---

## 🔄 本次版本实质变动明细 (Diff Changes)

### 📦 装备与暗金变动 (items.json)

**🟡 翻译与原文变更 (12 项)**

- <code>[accessory] Umbilicus Immortalis Linen Belt (Legacy)</code> · 英文原文：<code>Umbilicus Immortalis Linen Belt</code> ➜ **<code>Umbilicus Immortalis Linen Belt (Legacy)</code>**
- <code>[accessory] Midnight Braid Rawhide Belt (Legacy)</code> · 英文原文：<code>Midnight Braid Rawhide Belt</code> ➜ **<code>Midnight Braid Rawhide Belt (Legacy)</code>**
- <code>[armour] Pragmatism Explorer Armour (Legacy)</code> · 英文原文：<code>Pragmatism Explorer Armour</code> ➜ **<code>Pragmatism Explorer Armour (Legacy)</code>**
- <code>[armour] Killjoy Linen Wraps (Legacy)</code> · 英文原文：<code>Killjoy Linen Wraps</code> ➜ **<code>Killjoy Linen Wraps (Legacy)</code>**
- <code>[armour] Killjoy Runemastered Linen Wraps (Legacy)</code> · 英文原文：<code>Killjoy Runemastered Linen Wraps</code> ➜ **<code>Killjoy Runemastered Linen Wraps (Legacy)</code>**
- <code>[armour] Zerphi's Serape Runemastered Scalper's Jacket (Legacy)</code> · 英文原文：<code>Zerphi's Serape Runemastered Scalper's Jacket</code> ➜ **<code>Zerphi's Serape Runemastered Scalper's Jacket (Legacy)</code>**
- <code>[armour] Irongrasp Runemastered Vagabond Armour (Legacy)</code> · 英文原文：<code>Irongrasp Runemastered Vagabond Armour</code> ➜ **<code>Irongrasp Runemastered Vagabond Armour (Legacy)</code>**
- <code>[armour] Beetlebite Runemastered Velour Shoes (Legacy)</code> · 英文原文：<code>Beetlebite Runemastered Velour Shoes</code> ➜ **<code>Beetlebite Runemastered Velour Shoes (Legacy)</code>**
- <code>[armour] Zerphi's Serape Scalper's Jacket (Legacy)</code> · 英文原文：<code>Zerphi's Serape Scalper's Jacket</code> ➜ **<code>Zerphi's Serape Scalper's Jacket (Legacy)</code>**
- <code>[armour] Irongrasp Vagabond Armour (Legacy)</code> · 英文原文：<code>Irongrasp Vagabond Armour</code> ➜ **<code>Irongrasp Vagabond Armour (Legacy)</code>**
- <code>[armour] Beetlebite Velour Shoes (Legacy)</code> · 英文原文：<code>Beetlebite Velour Shoes</code> ➜ **<code>Beetlebite Velour Shoes (Legacy)</code>**
- <code>[weapon] INCOMPLETE Crone Knife (Legacy)</code> · 英文原文：<code>INCOMPLETE Crone Knife</code> ➜ **<code>INCOMPLETE Crone Knife (Legacy)</code>**

**🟢 新增 (113 项)**

- <code>[accessory] Molten Tenet Plate Belt</code> ➜ <code>熔火信條 板甲腰帶 板甲腰帶</code>
- <code>[armour] Adorned Coat</code> ➜ <code>飾裝大衣</code>
- <code>[armour] Hyrri's Ire Adorned Coat</code> ➜ <code>西里的戰衣 飾裝大衣</code>
- <code>[armour] Arcane Raiment</code> ➜ <code>奧術之衣</code>
- <code>[armour] Silks of Veneration Arcane Raiment</code> ➜ <code>敬重絲綢 奧術之衣</code>
- <code>[armour] Pledge of Absolution Burnished Gauntlets</code> ➜ <code>Pledge of Absolution 拋光護手</code>
- <code>[armour] The Biting Gale Full Plate</code> ➜ <code>The Biting Gale 連身鎧甲</code>
- <code>[armour] Plumed Cap</code> ➜ <code>羽毛便帽</code>
- <code>[armour] Alpha's Howl Plumed Cap</code> ➜ <code>極地之嗥 羽毛便帽</code>
- <code>[armour] Runemastered Adorned Coat</code> ➜ <code>符煉飾裝大衣</code>
- <code>[armour] Hyrri's Ire Runemastered Adorned Coat</code> ➜ <code>西里的戰衣 符煉飾裝大衣</code>
- <code>[armour] Runemastered Arcane Raiment</code> ➜ <code>符煉奧術之衣</code>
- <code>[armour] Silks of Veneration Runemastered Arcane Raiment</code> ➜ <code>敬重絲綢 符煉奧術之衣</code>
- <code>[armour] Pledge of Absolution Runemastered Burnished Gauntlets</code> ➜ <code>Pledge of Absolution 符煉拋光護手</code>
- <code>[armour] The Biting Gale Runemastered Full Plate</code> ➜ <code>The Biting Gale 符煉連身鎧甲</code>
- <code>[armour] Runemastered Lace Hood</code> ➜ <code>符煉綁帶兜帽</code>
- <code>[armour] Radiant Grief Runemastered Lace Hood</code> ➜ <code>聖光哀痛 符煉綁帶兜帽</code>
- <code>[armour] Runemastered Plumed Cap</code> ➜ <code>符煉羽毛便帽</code>
- <code>[armour] Alpha's Howl Runemastered Plumed Cap</code> ➜ <code>極地之嗥 符煉羽毛便帽</code>
- <code>[armour] Horns of Brynden Runemastered Rusted Greathelm</code> ➜ <code>賓登之角 符煉鏽蝕巨盔</code>
- <code>[armour] Runemastered Scholar's Raiment</code> ➜ <code>符煉學士法衣</code>
- <code>[armour] Vis Mortis Runemastered Scholar's Raiment</code> ➜ <code>兀鳴 符煉學士法衣</code>
- <code>[armour] Vow of Naoma Runemastered Wayfarer Jacket</code> ➜ <code>Vow of Naoma 符煉旅人外衣</code>
- <code>[armour] Horns of Brynden Rusted Greathelm</code> ➜ <code>賓登之角 鏽蝕巨盔</code>
- <code>[armour] Scholar's Raiment</code> ➜ <code>學士法衣</code>
- <code>[armour] Vis Mortis Scholar's Raiment</code> ➜ <code>兀鳴 學士法衣</code>
- <code>[armour] Thunderstep Studded Boots</code> ➜ <code>雷霆步伐 鉚釘長靴 鑲釘長靴</code>
- <code>[armour] Vow of Naoma Wayfarer Jacket</code> ➜ <code>Vow of Naoma 旅人外衣</code>
- <code>[currency] Legacy of Eyes of the Runefather</code> ➜ <code>傳承．符文之父的視界</code>
- <code>[currency] Legacy of Horns of Brynden</code> ➜ <code>傳承．賓登之角</code>
- <code>[currency] Rune of Liberation</code> ➜ <code>崇敬解放符文</code>
- <code>[gem] Acute Affliction</code> ➜ <code>迅疾苦痛</code>
- <code>[gem] Ambrosia I</code> ➜ <code>仙饌蜜酒 I</code>
- <code>[gem] Ancestral Crescendo</code> ➜ <code>先祖漸強</code>
- <code>[gem] Armour Break</code> ➜ <code>護甲破壞</code>
- <code>[gem] Avowed Inexorable Critical</code> ➜ <code>宣誓無情暴擊</code>
- <code>[gem] Ballistics</code> ➜ <code>彈道學</code>
- <code>[gem] Blinding Potency</code> ➜ <code>致盲強度</code>
- <code>[gem] Bounty</code> ➜ <code>懸賞</code>
- <code>[gem] Burst Nova</code> ➜ <code>新星迸裂</code>
- <code>[gem] Charge Inhibitor</code> ➜ <code>能量抑制</code>
- <code>[gem] Charged Sparks</code> ➜ <code>蓄能電球</code>
- <code>[gem] Compound Fracture</code> ➜ <code>殘破</code>
- <code>[gem] Durability I</code> ➜ <code>耐久 I</code>
- <code>[gem] Elemental Confluence</code> ➜ <code>元素匯流</code>
- <code>[gem] Elemental Penetration</code> ➜ <code>元素穿透</code>
- <code>[gem] Fan The Flames I</code> ➜ <code>灼炎扇舞 I</code>
- <code>[gem] Find Weakness</code> ➜ <code>弱點感知</code>
- <code>[gem] Frantic Rapid Attacks</code> ➜ <code>驟雨狂襲</code>
- <code>[gem] Fresh Clip</code> ➜ <code>全新彈匣</code>

**🔴 删除： (116 项)**

- <code>[accessory] Infernoclasp Plate Belt</code> ➜ <code>地獄之握 板甲腰帶 板甲腰帶</code>
- <code>[armour] Armoured Cap</code> ➜ <code>裝甲便帽</code>
- <code>[armour] Alpha's Howl Armoured Cap</code> ➜ <code>極地之嗥 裝甲便帽</code>
- <code>[armour] Armoured Vest</code> ➜ <code>裝甲背心</code>
- <code>[armour] Hyrri's Ire Armoured Vest</code> ➜ <code>西里的戰衣 裝甲背心</code>
- <code>[armour] Aerisvane's Wings Burnished Gauntlets</code> ➜ <code>艾瑞斯凡恩之翼 拋光護手</code>
- <code>[armour] Enlightened Robe</code> ➜ <code>啟蒙長袍</code>
- <code>[armour] Silks of Veneration Enlightened Robe</code> ➜ <code>敬重絲綢 啟蒙長袍</code>
- <code>[armour] Kingsguard Full Plate</code> ➜ <code>皇家衛甲 連身鎧甲</code>
- <code>[armour] Plated Raiment</code> ➜ <code>鎧甲之衣</code>
- <code>[armour] Vis Mortis Plated Raiment</code> ➜ <code>兀鳴 鎧甲之衣</code>
- <code>[armour] Radiant Grief Runeforged Lace Hood</code> ➜ <code>聖光哀痛 符鍛綁帶兜帽</code>
- <code>[armour] Runeforged Steeltoe Boots</code> ➜ <code>符鍛鐵趾長靴</code>
- <code>[armour] Runemastered Armoured Cap</code> ➜ <code>符煉裝甲便帽</code>
- <code>[armour] Alpha's Howl Runemastered Armoured Cap</code> ➜ <code>極地之嗥 符煉裝甲便帽</code>
- <code>[armour] Runemastered Armoured Vest</code> ➜ <code>符煉裝甲背心</code>
- <code>[armour] Hyrri's Ire Runemastered Armoured Vest</code> ➜ <code>西里的戰衣 符煉裝甲背心</code>
- <code>[armour] Aerisvane's Wings Runemastered Burnished Gauntlets</code> ➜ <code>艾瑞斯凡恩之翼 符煉拋光護手</code>
- <code>[armour] Runemastered Enlightened Robe</code> ➜ <code>符煉啟蒙長袍</code>
- <code>[armour] Silks of Veneration Runemastered Enlightened Robe</code> ➜ <code>敬重絲綢 符煉啟蒙長袍</code>
- <code>[armour] Kingsguard Runemastered Full Plate</code> ➜ <code>皇家衛甲 符煉連身鎧甲</code>
- <code>[armour] Runemastered Plated Raiment</code> ➜ <code>符煉鎧甲之衣</code>
- <code>[armour] Vis Mortis Runemastered Plated Raiment</code> ➜ <code>兀鳴 符煉鎧甲之衣</code>
- <code>[armour] Horns of Bynden Runemastered Rusted Greathelm</code> ➜ <code>賓登之角 符煉鏽蝕巨盔</code>
- <code>[armour] The Dancing Mirage Runemastered Wayfarer Jacket</code> ➜ <code>舞動幻影 符煉旅人外衣</code>
- <code>[armour] Horns of Bynden Rusted Greathelm</code> ➜ <code>賓登之角 鏽蝕巨盔</code>
- <code>[armour] Steeltoe Boots</code> ➜ <code>鐵趾長靴</code>
- <code>[armour] Thunderstep Steeltoe Boots</code> ➜ <code>雷霆步伐 鐵趾長靴 鐵趾長靴</code>
- <code>[armour] The Dancing Mirage Wayfarer Jacket</code> ➜ <code>舞動幻影 旅人外衣</code>
- <code>[currency] Legacy of A Worthy Foe</code> ➜ <code>傳承．崇敬之敵</code>
- <code>[currency] Legacy of Horns of Bynden</code> ➜ <code>傳承．賓登之角</code>
- <code>[currency] Rune of Acrobatics</code> ➜ <code>崇敬巧技符文</code>
- <code>[gem] Accelerated Growth II</code> ➜ <code>飛速生長II</code>
- <code>[gem] Ambrosia</code> ➜ <code>仙饌蜜酒</code>
- <code>[gem] Ambush</code> ➜ <code>伏擊</code>
- <code>[gem] Ammo Conservation III</code> ➜ <code>彈藥保存 III</code>
- <code>[gem] Armour Break I</code> ➜ <code>護甲破壞 I</code>
- <code>[gem] Bidding III</code> ➜ <code>出價 III</code>
- <code>[gem] Blind I</code> ➜ <code>致盲 I</code>
- <code>[gem] Blind II</code> ➜ <code>致盲 II</code>
- <code>[gem] Bounty I</code> ➜ <code>寶物 I</code>
- <code>[gem] Brutality III</code> ➜ <code>野性殘暴 III</code>
- <code>[gem] Cold Penetration</code> ➜ <code>冰冷穿透</code>
- <code>[gem] Crescendo III</code> ➜ <code>逐漸增強 III</code>
- <code>[gem] Durability</code> ➜ <code>耐久</code>
- <code>[gem] Elemental Armament III</code> ➜ <code>元素武裝 III</code>
- <code>[gem] Empowered Sparks I</code> ➜ <code>強化電球I</code>
- <code>[gem] Empowered Sparks II</code> ➜ <code>強化電球II</code>
- <code>[gem] Eternal Flame III</code> ➜ <code>永恆烈焰 III</code>
- <code>[gem] Fan The Flames</code> ➜ <code>灼炎扇舞I</code>

### ⚡ 核心词缀变动 (stats.json)

**🟡 翻译与原文变更 (337 项)**

- <code>[crafted] #% increased Cold Damage if you've collected a Cold Infusion in the past 8 seconds</code> · 文本：<code>若你在過去8秒內拾起了冰冷灌注，增加#%冰冷傷害</code> ➜ **<code>若你在過去8秒內拾起過一個冰冷灌注，增加#%冰冷傷害</code>**
- <code>[crafted] #% increased Cold Damage if you've collected a Cold Infusion in the past 8 seconds</code> · 英文原文：<code>#% increased Cold Damage if you've collected a Cold Infusion in the last 8 seconds</code> ➜ **<code>#% increased Cold Damage if you've collected a Cold Infusion in the past 8 seconds</code>**
- <code>[crafted] Projectile Attacks have #% chance to Chain</code> · 文本：<code>有#%機率額外連鎖一次</code> ➜ **<code>投射物攻擊有#%機率會連鎖</code>**
- <code>[crafted] Projectile Attacks have #% chance to Chain</code> · 英文原文：<code>#% chance to Chain an additional time</code> ➜ **<code>Projectile Attacks have #% chance to Chain</code>**
- <code>[crafted] # to Ballista Totem Limit</code> · 文本：<code>召喚砲塔圖騰最大數量#</code> ➜ **<code>#個砲塔圖騰上限</code>**
- <code>[crafted] # to Ballista Totem Limit</code> · 英文原文：<code># to maximum number of Summoned Ballista Totems</code> ➜ **<code># to Ballista Totem Limit</code>**
- <code>[crafted] Allocates Mighty Tower</code> · 文本：<code>配置目眩格擋</code> ➜ **<code>配置巨力之塔</code>**
- <code>[crafted] Allocates Mighty Tower</code> · 英文原文：<code>Allocates Dazing Blocks</code> ➜ **<code>Allocates Mighty Tower</code>**
- <code>[crafted] Allocates Silent Steps</code> · 文本：<code>配置致命武力</code> ➜ **<code>配置無聲信步</code>**
- <code>[crafted] Allocates Silent Steps</code> · 英文原文：<code>Allocates Deadly Force</code> ➜ **<code>Allocates Silent Steps</code>**
- <code>[crafted] Allocates Hidden Hand</code> · 文本：<code>配置魁儡大師機率</code> ➜ **<code>配置隱蔽之手</code>**
- <code>[crafted] Allocates Hidden Hand</code> · 英文原文：<code>Allocates Puppet Master chance</code> ➜ **<code>Allocates Hidden Hand</code>**
- <code>[crafted] Allocates Fuel the Fight</code> · 文本：<code>配置瀰漫的</code> ➜ **<code>配置刺激戰鬥</code>**
- <code>[crafted] Allocates Fuel the Fight</code> · 英文原文：<code>Allocates Suffusion</code> ➜ **<code>Allocates Fuel the Fight</code>**
- <code>[crafted] Allocates Brother in Arms</code> · 文本：<code>配置飢渴的盟友</code> ➜ **<code>配置戰友</code>**
- <code>[crafted] Allocates Brother in Arms</code> · 英文原文：<code>Allocates Thirsting Ally</code> ➜ **<code>Allocates Brother in Arms</code>**
- <code>[crafted] Allocates Gelid Fangs</code> · 文本：<code>配置契合精準</code> ➜ **<code>配置極寒之牙</code>**
- <code>[crafted] Allocates Gelid Fangs</code> · 英文原文：<code>Allocates Bonded Precision</code> ➜ **<code>Allocates Gelid Fangs</code>**
- <code>[crafted] Allocates Tawhoa's Cultivation</code> · 文本：<code>配置先祖治癒</code> ➜ **<code>配置塔赫亞的培育</code>**
- <code>[crafted] Allocates Tawhoa's Cultivation</code> · 英文原文：<code>Allocates Ancestral Mending</code> ➜ **<code>Allocates Tawhoa's Cultivation</code>**
- <code>[crafted] Allocates Valako's Tempest</code> · 文本：<code>配置祖靈之援</code> ➜ **<code>配置瓦拉庫的暴風雨</code>**
- <code>[crafted] Allocates Valako's Tempest</code> · 英文原文：<code>Allocates Supportive Ancestors</code> ➜ **<code>Allocates Valako's Tempest</code>**
- <code>[crafted] Allocates Oath of the Brotherhood</code> · 文本：<code>配置直擊要害</code> ➜ **<code>配置兄弟會的誓言</code>**
- <code>[crafted] Allocates Oath of the Brotherhood</code> · 英文原文：<code>Allocates For the Jugular</code> ➜ **<code>Allocates Oath of the Brotherhood</code>**
- <code>[crafted] Allocates Barbed Head</code> · 文本：<code>配置無免殘破</code> ➜ **<code>配置刺頭</code>**
- <code>[crafted] Allocates Barbed Head</code> · 英文原文：<code>Allocates Inevitable Rupture</code> ➜ **<code>Allocates Barbed Head</code>**
- <code>[crafted] Allocates Ngamahu's Scorching</code> · 文本：<code>配置硬化樹木</code> ➜ **<code>配置拿馬乎的灼燒</code>**
- <code>[crafted] Allocates Ngamahu's Scorching</code> · 英文原文：<code>Allocates Hardened Wood</code> ➜ **<code>Allocates Ngamahu's Scorching</code>**
- <code>[crafted] Allocates Combat Prowess</code> · 英文原文：<code>Allocates Determined Precision</code> ➜ **<code>Allocates Combat Prowess</code>**
- <code>[crafted] Allocates Bone Spike</code> · 文本：<code>配置骸骨連鎖</code> ➜ **<code>配置骨之尖刺</code>**
- <code>[crafted] Allocates Bone Spike</code> · 英文原文：<code>Allocates Bone Chains</code> ➜ **<code>Allocates Bone Spike</code>**
- <code>[crafted] Allocates Hoarfrost</code> · 文本：<code>配置壓力點</code> ➜ **<code>配置白霜</code>**
- <code>[crafted] Allocates Hoarfrost</code> · 英文原文：<code>Allocates Pressure Points</code> ➜ **<code>Allocates Hoarfrost</code>**
- <code>[crafted] Allocates Shattering Claws</code> · 文本：<code>配置野獸嚎叫</code> ➜ **<code>配置粉碎之爪</code>**
- <code>[crafted] Allocates Shattering Claws</code> · 英文原文：<code>Allocates Howling Beast</code> ➜ **<code>Allocates Shattering Claws</code>**
- <code>[crafted] Allocates Slicing Stance</code> · 文本：<code>配置深層創傷</code> ➜ **<code>配置切割姿態</code>**
- <code>[crafted] Allocates Slicing Stance</code> · 英文原文：<code>Allocates Deep Wounds</code> ➜ **<code>Allocates Slicing Stance</code>**
- <code>[crafted] Allocates Bone Armour</code> · 文本：<code>配置流血切口</code> ➜ **<code>配置骸骨護甲</code>**
- <code>[crafted] Allocates Bone Armour</code> · 英文原文：<code>Allocates Haemorrhaging Cuts</code> ➜ **<code>Allocates Bone Armour</code>**
- <code>[crafted] Allocates Infused Edge</code> · 文本：<code>配置鋸齒刀鋒</code> ➜ **<code>配置灌注之刃</code>**
- <code>[crafted] Allocates Infused Edge</code> · 英文原文：<code>Allocates Serrated Edges</code> ➜ **<code>Allocates Infused Edge</code>**
- <code>[crafted] Allocates Non Lethal</code> · 文本：<code>配置切割</code> ➜ **<code>配置非致命</code>**
- <code>[crafted] Allocates Non Lethal</code> · 英文原文：<code>Allocates Incision</code> ➜ **<code>Allocates Non Lethal</code>**
- <code>[crafted] Allocates Shuriken </code> · 文本：<code>配置千方百計</code> ➜ **<code>配置手裏劍</code>**
- <code>[crafted] Allocates Shuriken </code> · 英文原文：<code>Allocates Manifold Method</code> ➜ **<code>Allocates Shuriken </code>**
- <code>[crafted] Allocates Quick Sand</code> · 文本：<code>配置致盲閃光</code> ➜ **<code>配置流沙</code>**
- <code>[crafted] Allocates Quick Sand</code> · 英文原文：<code>Allocates Blinding Flash</code> ➜ **<code>Allocates Quick Sand</code>**
- <code>[crafted] Allocates Practised Hunter</code> · 文本：<code>配置千刀萬剮</code> ➜ **<code>配置百戰獵戶</code>**
- <code>[crafted] Allocates Practised Hunter</code> · 英文原文：<code>Allocates Thousand Cuts</code> ➜ **<code>Allocates Practised Hunter</code>**
- <code>[crafted] Allocates Tasalio's Torrent</code> · 文本：<code>配置先祖所向</code> ➜ **<code>配置塔薩里奧的洪流</code>**
- <code>[crafted] Allocates Tasalio's Torrent</code> · 英文原文：<code>Allocates Ancestral Reach</code> ➜ **<code>Allocates Tasalio's Torrent</code>**
- <code>[crafted] Allocates Momentum</code> · 文本：<code>配置擾亂光環</code> ➜ **<code>配置氣勢</code>**
- <code>[crafted] Allocates Momentum</code> · 英文原文：<code>Allocates Distracting Presence</code> ➜ **<code>Allocates Momentum</code>**
- <code>[crafted] Allocates Press the Advantage</code> · 文本：<code>配置終結之擊</code> ➜ **<code>配置乘勝追擊</code>**
- <code>[crafted] Allocates Press the Advantage</code> · 英文原文：<code>Allocates Finishing Blows</code> ➜ **<code>Allocates Press the Advantage</code>**
- <code>[crafted] Allocates Distilled Power</code> · 文本：<code>配置遠古蝮蛇</code> ➜ **<code>配置精煉的力量</code>**
- <code>[crafted] Allocates Distilled Power</code> · 英文原文：<code>Allocates The Ancient Serpent</code> ➜ **<code>Allocates Distilled Power</code>**
- <code>[crafted] Allocates Colossal Shield</code> · 文本：<code>配置可怖重盾</code> ➜ **<code>配置巨大護盾</code>**
- <code>[crafted] Allocates Colossal Shield</code> · 英文原文：<code>Allocates Frightening Shield</code> ➜ **<code>Allocates Colossal Shield</code>**
- <code>[crafted] Allocates Straight Shot</code> · 文本：<code>配置隱蔽尖刺</code> ➜ **<code>配置直線射擊</code>**
- <code>[crafted] Allocates Straight Shot</code> · 英文原文：<code>Allocates Hidden Barb</code> ➜ **<code>Allocates Straight Shot</code>**
- <code>[crafted] Allocates Crypt Keeper</code> · 文本：<code>配置腥紅堅毅</code> ➜ **<code>配置墓穴守護者</code>**
- <code>[crafted] Allocates Crypt Keeper</code> · 英文原文：<code>Allocates Sanguine Tolerance</code> ➜ **<code>Allocates Crypt Keeper</code>**
- <code>[crafted] Allocates Armed Force</code> · 文本：<code>配置分裂力量</code> ➜ **<code>配置武裝力量</code>**
- <code>[crafted] Allocates Armed Force</code> · 英文原文：<code>Allocates Splintering Force</code> ➜ **<code>Allocates Armed Force</code>**
- <code>[crafted] Allocates Ikiaho's Teachings</code> · 文本：<code>配置靈魂連結</code> ➜ **<code>配置伊基亞呼的教誨</code>**
- <code>[crafted] Allocates Ikiaho's Teachings</code> · 英文原文：<code>Allocates Spirit Bond</code> ➜ **<code>Allocates Ikiaho's Teachings</code>**
- <code>[crafted] Allocates Arohongui's Crescent</code> · 文本：<code>配置祖靈導體</code> ➜ **<code>配置艾蘿紅薇的新月</code>**
- <code>[crafted] Allocates Arohongui's Crescent</code> · 英文原文：<code>Allocates Ancestral Conduits</code> ➜ **<code>Allocates Arohongui's Crescent</code>**
- <code>[crafted] Allocates Tukohama's Fury</code> · 文本：<code>配置鑿刻大地</code> ➜ **<code>配置圖克哈瑪之怒</code>**
- <code>[crafted] Allocates Tukohama's Fury</code> · 英文原文：<code>Allocates Carved Earth</code> ➜ **<code>Allocates Tukohama's Fury</code>**
- <code>[crafted] Allocates Blistering Sandstorm</code> · 文本：<code>配置侵蝕鎖鏈</code> ➜ **<code>配置炙熱沙暴</code>**
- <code>[crafted] Allocates Blistering Sandstorm</code> · 英文原文：<code>Allocates Eroding Chains</code> ➜ **<code>Allocates Blistering Sandstorm</code>**
- <code>[crafted] Allocates Honed Blade</code> · 文本：<code>配置銳利目光</code> ➜ **<code>配置砥礪之刃</code>**
- <code>[crafted] Allocates Honed Blade</code> · 英文原文：<code>Allocates Sharp Sight</code> ➜ **<code>Allocates Honed Blade</code>**
- <code>[crafted] Allocates Kitava's Voracity</code> · 文本：<code>配置看守塔</code> ➜ **<code>配置奇塔弗的貪食</code>**
- <code>[crafted] Allocates Kitava's Voracity</code> · 英文原文：<code>Allocates Watchtowers</code> ➜ **<code>Allocates Kitava's Voracity</code>**
- <code>[crafted] Allocates Shapeshifted Damage</code> · 文本：<code>配置變形打擊</code> ➜ **<code>配置變形狀態傷害</code>**
- <code>[crafted] Allocates Shapeshifted Damage</code> · 英文原文：<code>Allocates Shifted Strikes</code> ➜ **<code>Allocates Shapeshifted Damage</code>**
- <code>[crafted] Allocates Wolf's Claw</code> · 文本：<code>配置狼嚎</code> ➜ **<code>配置狼之爪</code>**
- <code>[crafted] Allocates Wolf's Claw</code> · 英文原文：<code>Allocates Wolf's Howl</code> ➜ **<code>Allocates Wolf's Claw</code>**
- <code>[crafted] Allocates Ossification</code> · 文本：<code>配置撕裂血肉</code> ➜ **<code>配置骨化</code>**
- <code>[crafted] Allocates Ossification</code> · 英文原文：<code>Allocates Blood Tearing</code> ➜ **<code>Allocates Ossification</code>**
- <code>[crafted] Allocates Thrill of the Hunt</code> · 文本：<code>配置獵鷹下墜</code> ➜ **<code>配置狩獵快感</code>**
- <code>[crafted] Allocates Thrill of the Hunt</code> · 英文原文：<code>Allocates Falcon Dive</code> ➜ **<code>Allocates Thrill of the Hunt</code>**
- <code>[crafted] Allocates Finish the Job</code> · 文本：<code>配置真實之擊</code> ➜ **<code>配置完成任務</code>**
- <code>[crafted] Allocates Finish the Job</code> · 英文原文：<code>Allocates True Strike</code> ➜ **<code>Allocates Finish the Job</code>**
- <code>[crafted] Allocates Endless Dance</code> · 文本：<code>配置魁儡大師機率</code> ➜ **<code>配置無盡之舞</code>**
- <code>[crafted] Allocates Endless Dance</code> · 英文原文：<code>Allocates Puppet Master chance</code> ➜ **<code>Allocates Endless Dance</code>**
- <code>[crafted] Allocates Rapier</code> · 文本：<code>配置乘勝追擊</code> ➜ **<code>配置細劍</code>**
- <code>[crafted] Allocates Rapier</code> · 英文原文：<code>Allocates Push the Advantage</code> ➜ **<code>Allocates Rapier</code>**
- <code>[crafted] Allocates Ramako's Solstice</code> · 文本：<code>配置先祖同心</code> ➜ **<code>配置雷默科的至日</code>**
- <code>[crafted] Allocates Ramako's Solstice</code> · 英文原文：<code>Allocates Ancestral Unity</code> ➜ **<code>Allocates Ramako's Solstice</code>**
- <code>[crafted] Allocates Pefected Priming</code> · 文本：<code>配置廣域覆蓋</code> ➜ **<code>配置完美預備</code>**
- <code>[crafted] Allocates Pefected Priming</code> · 英文原文：<code>Allocates Widespread Coverage</code> ➜ **<code>Allocates Pefected Priming</code>**
- <code>[crafted] Allocates Crushing Fear</code> · 文本：<code>配置內出血</code> ➜ **<code>配置死懼碎擊</code>**
- <code>[crafted] Allocates Crushing Fear</code> · 英文原文：<code>Allocates Internal Bleeding</code> ➜ **<code>Allocates Crushing Fear</code>**
- <code>[crafted] Allocates Touch of the Grave</code> · 文本：<code>配置破裂之針</code> ➜ **<code>配置墓園之觸</code>**
- <code>[crafted] Allocates Touch of the Grave</code> · 英文原文：<code>Allocates Rupturing Pins</code> ➜ **<code>Allocates Touch of the Grave</code>**

> 仅展示前 50 项，其余 287 项见完整差异文件。

**🟢 新增 (66 项)**

- <code>[desecrated] # to maximum number of Summoned Totems which use Melee Attacks</code>
- <code>[desecrated] # to maximum number of Summoned Totems which cast Spells</code>
- <code>[desecrated] #% increased Culling Strike Threshold</code>
- <code>[desecrated] Invocated Spells deal #% increased Damage</code>
- <code>[desecrated] Add #% of maximum Energy Shield to your Stun Threshold</code>
- <code>[desecrated] Small Passive Skills in Radius also grant Add #% of maximum Energy Shield to your Ailment Threshold</code>
- <code>[desecrated] Small Passive Skills in Radius also grant Add #% of maximum Energy Shield to your Stun Threshold</code>
- <code>[desecrated] Add #% of maximum Energy Shield to your Ailment Threshold</code>
- <code>[desecrated] #% increased Damage over Time</code>
- <code>[enchant] Allocates Heavy Blade</code> ➜ <code>配置沉重之刃</code>
- <code>[enchant] Allocates Prospero's Pact</code> ➜ <code>配置普洛斯彼羅的協議</code>
- <code>[enchant] Allocates Devastating Devices</code> ➜ <code>配置破壞裝置</code>
- <code>[enchant] Allocates Blighted Blade</code> ➜ <code>配置凋落之刃</code>
- <code>[enchant] Allocates Spirit of Daresso</code> ➜ <code>配置德瑞索之靈</code>
- <code>[enchant] Allocates Perandus Heirloom</code> ➜ <code>配置普蘭德斯傳家寶</code>
- <code>[enchant] Allocates Ripping Blade</code> ➜ <code>配置撕裂之刃</code>
- <code>[enchant] Allocates Sharpened Storm</code> ➜ <code>配置鋒銳風暴</code>
- <code>[enchant] Allocates Clever Construction</code> ➜ <code>配置巧妙構築</code>
- <code>[explicit] # to maximum number of Summoned Totems which use Melee Attacks</code>
- <code>[explicit] Wind Skills which can be boosted by Elemental Ground Surfaces have #% chance to count as being boosted by Ignited Ground</code>
- <code>[explicit] Every 4 seconds, Recover 4 Life for every # Life Recovery per second from Regeneration</code>
- <code>[explicit] Deal #% of Overkill damage to enemies within 2 metres of the enemy killed</code> ➜ <code>對被擊殺敵人2公尺內的敵人造成等同於溢出傷害#%的傷害</code>
- <code>[explicit] Heavy Stuns targets with Opening Blows</code>
- <code>[explicit] # to maximum number of Summoned Totems which cast Spells</code>
- <code>[explicit] #% increased Culling Strike Threshold</code>
- <code>[explicit] Invocated Spells deal #% increased Damage</code>
- <code>[explicit] Slam Skills you use yourself cause an additional Aftershock</code>
- <code>[explicit] Allocates Heavy Blade</code> ➜ <code>配置沉重之刃</code>
- <code>[explicit] Allocates Prospero's Pact</code> ➜ <code>配置普洛斯彼羅的協議</code>
- <code>[explicit] Allocates Devastating Devices</code> ➜ <code>配置破壞裝置</code>
- <code>[explicit] Allocates Blighted Blade</code> ➜ <code>配置凋落之刃</code>
- <code>[explicit] Allocates Spirit of Daresso</code> ➜ <code>配置德瑞索之靈</code>
- <code>[explicit] Allocates Perandus Heirloom</code> ➜ <code>配置普蘭德斯傳家寶</code>
- <code>[explicit] Allocates Ripping Blade</code> ➜ <code>配置撕裂之刃</code>
- <code>[explicit] Allocates Sharpened Storm</code> ➜ <code>配置鋒銳風暴</code>
- <code>[explicit] Allocates Clever Construction</code> ➜ <code>配置巧妙構築</code>
- <code>[explicit] Add #% of maximum Energy Shield to your Stun Threshold</code>
- <code>[explicit] Small Passive Skills in Radius also grant Add #% of maximum Energy Shield to your Ailment Threshold</code>
- <code>[explicit] Withered you inflict also increases Fire Hit Damage Taken</code>
- <code>[explicit] Small Passive Skills in Radius also grant Add #% of maximum Energy Shield to your Stun Threshold</code>
- <code>[explicit] Add #% of maximum Energy Shield to your Ailment Threshold</code>
- <code>[explicit] Critical Hits Impale</code>
- <code>[explicit] Freezes targets with Opening Blows</code>
- <code>[explicit] Inflict Corrupted Blood equal to #% of your maximum Life when you Block</code>
- <code>[explicit] #% increased Damage over Time</code>
- <code>[fractured] Allocates Heavy Blade</code> ➜ <code>配置沉重之刃</code>
- <code>[fractured] Allocates Sharpened Storm</code> ➜ <code>配置鋒銳風暴</code>
- <code>[fractured] Allocates Clever Construction</code> ➜ <code>配置巧妙構築</code>
- <code>[fractured] Add #% of maximum Energy Shield to your Stun Threshold</code>
- <code>[fractured] Small Passive Skills in Radius also grant Add #% of maximum Energy Shield to your Ailment Threshold</code>

**🔴 删除： (118 项)**

- <code>[crafted] Allocates Heartbreaking</code> ➜ <code>配置裂心</code>
- <code>[crafted] Allocates Controlling Magic</code> ➜ <code>配置操控魔法</code>
- <code>[crafted] Allocates Shredding Contraptions</code> ➜ <code>配置粉碎裝置</code>
- <code>[crafted] Allocates Pinpoint Shot</code> ➜ <code>配置精確射擊</code>
- <code>[crafted] Allocates Unstable Bond</code> ➜ <code>配置不穩定連結</code>
- <code>[crafted] Allocates Stars Aligned</code> ➜ <code>配置行列眾星</code>
- <code>[crafted] Allocates Controlled Chaos</code> ➜ <code>配置受控混沌</code>
- <code>[crafted] Allocates Precise Volatility</code> ➜ <code>配置精確易爆</code>
- <code>[crafted] Allocates Heartstopping</code> ➜ <code>配置心寒</code>
- <code>[crafted] Allocates Struck Through</code> ➜ <code>配置擊穿防禦</code>
- <code>[crafted] Allocates Instability</code> ➜ <code>配置聚能之界</code>
- <code>[crafted] Allocates Careful Assassin</code> ➜ <code>配置謹慎的刺客</code>
- <code>[crafted] Allocates Steady Footing</code> ➜ <code>配置穩固立足</code>
- <code>[crafted] Allocates Precise Invocations</code> ➜ <code>配置精確祈願</code>
- <code>[crafted] Allocates Invigorating Grandeur</code> ➜ <code>配置振奮宏偉</code>
- <code>[crafted] Allocates Unbreaking</code> ➜ <code>配置堅不可摧</code>
- <code>[crafted] Allocates Critical Exploit</code> ➜ <code>配置弱點善用</code>
- <code>[crafted] Allocates Clear Space</code> ➜ <code>配置清空區域</code>
- <code>[crafted] Allocates Momentum</code> ➜ <code>配置氣勢</code>
- <code>[desecrated] Invocated Spells deal #% increased Damage</code> ➜ <code>祈願法術增加#%造成的傷害</code>
- <code>[desecrated] Small Passive Skills in Radius also grant Gain additional Stun Threshold equal to #% of maximum Energy Shield</code> ➜ <code>範圍內小型天賦也會賦予 獲得等同於最大能量護盾#%的額外暈眩門檻</code>
- <code>[desecrated] Melee Attack Skills have # to maximum number of Summoned Totems</code> ➜ <code>近戰攻擊技能#召喚圖騰的最大數量</code>
- <code>[desecrated] Spell Skills have # to maximum number of Summoned Totems</code> ➜ <code>法術技能#召喚圖騰的最大數量</code>
- <code>[desecrated] Gain additional Ailment Threshold equal to #% of maximum Energy Shield</code> ➜ <code>獲得等同於最大能量護盾#%的額外異常狀態門檻</code>
- <code>[desecrated] #% increased Culling Strike Threshold</code> ➜ <code>增加#%撲殺門檻</code>
- <code>[desecrated] Gain additional Stun Threshold equal to #% of maximum Energy Shield</code> ➜ <code>獲得等同於最大能量護盾#%的額外暈眩門檻</code>
- <code>[desecrated] Small Passive Skills in Radius also grant Gain additional Ailment Threshold equal to #% of maximum Energy Shield</code> ➜ <code>範圍內小型天賦也會賦予 獲得等同於最大能量護盾#%的額外異常狀態門檻</code>
- <code>[enchant] Allocates Heartbreaking</code> ➜ <code>配置裂心</code>
- <code>[enchant] Allocates Controlling Magic</code> ➜ <code>配置操控魔法</code>
- <code>[enchant] Allocates Shredding Contraptions</code> ➜ <code>配置粉碎裝置</code>
- <code>[enchant] Allocates Pinpoint Shot</code> ➜ <code>配置精確射擊</code>
- <code>[enchant] Allocates Unstable Bond</code> ➜ <code>配置不穩定連結</code>
- <code>[enchant] Allocates Stars Aligned</code> ➜ <code>配置行列眾星</code>
- <code>[enchant] Allocates Controlled Chaos</code> ➜ <code>配置受控混沌</code>
- <code>[enchant] Allocates Precise Volatility</code> ➜ <code>配置精確易爆</code>
- <code>[enchant] Allocates Heartstopping</code> ➜ <code>配置心寒</code>
- <code>[enchant] Allocates Struck Through</code> ➜ <code>配置擊穿防禦</code>
- <code>[enchant] Allocates Instability</code> ➜ <code>配置聚能之界</code>
- <code>[enchant] Allocates Careful Assassin</code> ➜ <code>配置謹慎的刺客</code>
- <code>[enchant] Allocates Steady Footing</code> ➜ <code>配置穩固立足</code>
- <code>[enchant] Allocates Precise Invocations</code> ➜ <code>配置精確祈願</code>
- <code>[enchant] Allocates Invigorating Grandeur</code> ➜ <code>配置振奮宏偉</code>
- <code>[enchant] Allocates Unbreaking</code> ➜ <code>配置堅不可摧</code>
- <code>[enchant] Allocates Critical Exploit</code> ➜ <code>配置弱點善用</code>
- <code>[enchant] Allocates Clear Space</code> ➜ <code>配置清空區域</code>
- <code>[enchant] Allocates Momentum</code> ➜ <code>配置氣勢</code>
- <code>[explicit] Invocated Spells deal #% increased Damage</code> ➜ <code>祈願法術增加#%造成的傷害</code>
- <code>[explicit] Lose all Fragile Regrowth when Hit</code> ➜ <code>遭擊中時，失去所有脆弱生長</code>
- <code>[explicit] Every 4 seconds, Recover 1 Life for every # Life Recovery per second from Regeneration</code> ➜ <code>每4秒，根據每#每秒回復的生命恢復1生命</code>
- <code>[explicit] Small Passive Skills in Radius also grant Gain additional Stun Threshold equal to #% of maximum Energy Shield</code> ➜ <code>範圍內小型天賦也會賦予 獲得等同於最大能量護盾#%的額外暈眩門檻</code>

### 🪙 通货材料变动 (static.json)

**🟡 翻译与原文变更 (1 项)**

- <code>[Runes] Rune of Liberation</code> · 文本：<code>崇敬巧技符文</code> ➜ **<code>崇敬解放符文</code>**
- <code>[Runes] Rune of Liberation</code> · 英文原文：<code>Rune of Acrobatics</code> ➜ **<code>Rune of Liberation</code>**

**🟢 新增 (25 项)**

- <code>[Forgemarks] 分类</code>
- <code>[Forgemarks] Auric Gold</code> ➜ <code>燦燿金錠</code>
- <code>[Forgemarks] Bloodstone of Sevira</code> ➜ <code>瑟薇拉的血石</code>
- <code>[Forgemarks] Bloodvial of Eldra</code> ➜ <code>艾爾德拉的血瓶</code>
- <code>[Forgemarks] Bloodvial of Komaki</code> ➜ <code>科馬凱的血瓶</code>
- <code>[Forgemarks] Bloodvial of Rithva</code> ➜ <code>瑞瑟瓦的血瓶</code>
- <code>[Forgemarks] Bloodvial of Sevira</code> ➜ <code>瑟薇拉的血瓶</code>
- <code>[Forgemarks] Crimson Copper</code> ➜ <code>腥紅銅錠</code>
- <code>[Forgemarks] Crimson Iron</code> ➜ <code>腥紅鐵錠</code>
- <code>[Forgemarks] Crimson Leather</code> ➜ <code>腥紅皮革</code>
- <code>[Forgemarks] Crimson Silver</code> ➜ <code>腥紅銀錠</code>
- <code>[Forgemarks] Eternal Gold</code> ➜ <code>永恆金錠</code>
- <code>[Forgemarks] Incurable Hide</code> ➜ <code>無救皮革</code>
- <code>[Forgemarks] Raw Bloodstone</code> ➜ <code>粗劣血石</code>
- <code>[Forgemarks] Sanguine Iron</code> ➜ <code>緋紅鐵錠</code>
- <code>[Forgemarks] Scarlet Hide</code> ➜ <code>鮮紅皮革</code>
- <code>[Forgemarks] Sovereign Iron</code> ➜ <code>君王鐵錠</code>
- <code>[Forgemarks] Undying Hide</code> ➜ <code>不死皮革</code>
- <code>[Forgemarks] Vermilion Gold</code> ➜ <code>朱紅金錠</code>
- <code>[Fragments] Sevira's First Signet</code> ➜ <code>瑟薇拉的第一圖印</code>
- <code>[Fragments] Sevira's Second Signet</code> ➜ <code>瑟薇拉的第二圖印</code>
- <code>[Fragments] Sevira's Third Signet</code> ➜ <code>瑟薇拉的第三圖印</code>
- <code>[Runes] Ancient Rune of Blades</code> ➜ <code>遠古刀刃符文</code>
- <code>[Runes] Ancient Rune of Extraction</code> ➜ <code>遠古榨取符文</code>
- <code>[Runes] Ancient Rune of Mechanism</code> ➜ <code>遠古機關符文</code>

**🔴 删除： (148 项)**

- <code>[Expedition] Thaumaturgic Flux (Level 2)</code> ➜ <code>奇術熔劑（等級2）</code>
- <code>[Expedition] Thaumaturgic Flux (Level 3)</code> ➜ <code>奇術熔劑（等級3）</code>
- <code>[Expedition] Thaumaturgic Flux (Level 4)</code> ➜ <code>奇術熔劑（等級4）</code>
- <code>[Expedition] Thaumaturgic Flux (Level 5)</code> ➜ <code>奇術熔劑（等級5）</code>
- <code>[Expedition] Thaumaturgic Flux (Level 6)</code> ➜ <code>奇術熔劑（等級6）</code>
- <code>[Expedition] Thaumaturgic Flux (Level 7)</code> ➜ <code>奇術熔劑（等級7）</code>
- <code>[LineageSupportGems] Ahn's Citadel</code> ➜ <code>漢恩的城塞</code>
- <code>[LineageSupportGems] Ailith's Chimes</code> ➜ <code>艾里絲的管鐘</code>
- <code>[LineageSupportGems] Amanamu's Tithe</code> ➜ <code>阿姆那姆的稅賦</code>
- <code>[LineageSupportGems] Arakaali's Lust</code> ➜ <code>艾爾卡莉之慾</code>
- <code>[LineageSupportGems] Arbiter's Ignition</code> ➜ <code>仲裁者的燃灼</code>
- <code>[LineageSupportGems] Arbiter's Reach</code> ➜ <code>仲裁者的延伸</code>
- <code>[LineageSupportGems] Arjun's Medal</code> ➜ <code>亞瓊的獎章</code>
- <code>[LineageSupportGems] Atalui's Bloodletting</code> ➜ <code>阿特路伊的出血</code>
- <code>[LineageSupportGems] Atziri's Allure</code> ➜ <code>阿茲里的魅惑</code>
- <code>[LineageSupportGems] Atziri's Communion</code> ➜ <code>阿茲里的共融</code>
- <code>[LineageSupportGems] Atziri's Impatience</code> ➜ <code>阿茲里的不耐</code>
- <code>[LineageSupportGems] Bhatair's Vengeance</code> ➜ <code>瓦特爾的復仇</code>
- <code>[LineageSupportGems] Breachlord's Amalgam</code> ➜ <code>裂痕領主的融合</code>
- <code>[LineageSupportGems] Breachlord's Rift</code> ➜ <code>裂痕領主的裂隙</code>
- <code>[LineageSupportGems] Brutus' Brain</code> ➜ <code>布魯特斯的腦</code>
- <code>[LineageSupportGems] Catha's Brilliance</code> ➜ <code>凱莎的輝煌</code>
- <code>[LineageSupportGems] Cirel's Cultivation</code> ➜ <code>西瑞爾的耕植</code>
- <code>[LineageSupportGems] Daresso's Passion</code> ➜ <code>德瑞索的熱情</code>
- <code>[LineageSupportGems] Dialla's Desire</code> ➜ <code>達拉的渴望</code>
- <code>[LineageSupportGems] Doedre's Undoing</code> ➜ <code>德瑞的毀滅</code>
- <code>[LineageSupportGems] Dominus' Grasp</code> ➜ <code>神主的掌握</code>
- <code>[LineageSupportGems] Einhar's Beastrite</code> ➜ <code>埃哈的野獸儀式</code>
- <code>[LineageSupportGems] Esh's Prowess</code> ➜ <code>艾許的威能</code>
- <code>[LineageSupportGems] Esh's Radiance</code> ➜ <code>艾許的光芒</code>
- <code>[LineageSupportGems] Garukhan's Resolve</code> ➜ <code>卡洛翰的決心</code>
- <code>[LineageSupportGems] Guatelitzi's Ablation</code> ➜ <code>瓜特利斯的消融</code>
- <code>[LineageSupportGems] Hayoxi's Fulmination</code> ➜ <code>荷霖蔡的轟鳴</code>
- <code>[LineageSupportGems] Her Declaration</code> ➜ <code>她的宣告</code>
- <code>[LineageSupportGems] Ixchel's Torment</code> ➜ <code>薩雷許的折磨</code>
- <code>[LineageSupportGems] Kalisa's Crescendo</code> ➜ <code>卡莉莎的漸強</code>
- <code>[LineageSupportGems] Kaom's Madness</code> ➜ <code>岡姆的癲狂</code>
- <code>[LineageSupportGems] Khatal's Rejuvenation</code> ➜ <code>卡塔爾的恢復</code>
- <code>[LineageSupportGems] Kulemak's Dominion</code> ➜ <code>骷髏馬克的支配</code>
- <code>[LineageSupportGems] Kurgal's Leash</code> ➜ <code>柯戈的繩索</code>
- <code>[LineageSupportGems] Medved's Felling</code> ➜ <code>梅德偉的殞落</code>
- <code>[LineageSupportGems] Morgana's Tempest</code> ➜ <code>魔甘娜的風暴</code>
- <code>[LineageSupportGems] Mórrigan's Insight</code> ➜ <code>莫里根的洞察</code>
- <code>[LineageSupportGems] Oisín's Oath</code> ➜ <code>歐辛的誓言</code>
- <code>[LineageSupportGems] Olroth's Conviction</code> ➜ <code>奧爾羅斯的信念</code>
- <code>[LineageSupportGems] Olroth's Hubris</code> ➜ <code>奧爾羅斯的傲慢</code>
- <code>[LineageSupportGems] Paquate's Pact</code> ➜ <code>帕科特的協議</code>
- <code>[LineageSupportGems] Prototype Seventeen</code> ➜ <code>十七號原型機</code>
- <code>[LineageSupportGems] Rakiata's Flow</code> ➜ <code>萊基亞塔的流動</code>
- <code>[LineageSupportGems] Ratha's Assault</code> ➜ <code>菈妲的強襲</code>

### 🔎 市集筛选变动 (filters.json)

**🟢 新增 (1 项)**

- <code>[type_filters] Item Category / weapon.trap</code> ➜ <code>陷阱</code>

[完整差异数据](CHANGELOG.diff.json)
