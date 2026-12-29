const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('🧪 开始执行 poe2_chinese_traditional_monkeyscript 产物、字典与真实解析器回归验证...\n');

// 1. 验证目标产物文件
const distFile = path.resolve(__dirname, 'dist/poe_trade.user.js');
assert(fs.existsSync(distFile), 'dist/poe_trade.user.js 文件不存在！');
const distContent = fs.readFileSync(distFile, 'utf8');

console.log('✅ [1/5] 编译产物存在性验证通过 (体积: ' + (distContent.length / 1024 / 1024).toFixed(2) + ' MB, ' + distContent.length + ' 字符)');
assert(distContent.length <= 2097152, `编译产物体积超出 Greasy Fork 2,097,152 字符限制！当前: ${distContent.length} 字符`);

// 2. 验证 UserScript Header
assert(distContent.includes('// ==UserScript=='), '缺少 UserScript Header 开头');
assert(distContent.includes('// ==/UserScript=='), '缺少 UserScript Header 结尾');
assert(distContent.includes('@name         POE2-Trade-Traditional-Chinese'), '主脚本名称未正确写入');
assert(distContent.includes('@match        https://www.pathofexile.com/trade2*'), '缺少 match 规则');

const meta = fs.readFileSync(path.join(__dirname, 'dist/poe_trade.meta.js'), 'utf8').replace(/\r\n/g, '\n');
assert.strictEqual(meta, distContent.replace(/\r\n/g, '\n').split('// ==/UserScript==')[0] + '// ==/UserScript==\n');
assert.match(meta, /^\/\/ @namespace\s+http:\/\/tampermonkey\.net\/$/m);
assert.match(meta, /^\/\/ @description\s+[A-Za-z]/m);
for (const locale of ['zh-CN', 'zh-TW']) {
    for (const key of ['name', 'description']) {
        assert.match(meta, new RegExp('^// @' + key + ':' + locale + '[ \\t]+\\S', 'm'));
    }
}
assert.strictEqual(meta.match(/@supportURL\s+(\S+)/)?.[1], 'https://github.com/bee2020/poe2_chinese_traditional_monkeyscript/issues');
assert(!/127\.0\.0\.1:29899|\/api\/trade2\/(?:settings|whisper)|whisperMap|whisper_token|applyAutoLg|應用倉庫物品定位|GM_xmlhttpRequest/.test(distContent), '发布文件包含已移除的仓库定位相关代码');
require('./scripts/build-description.cjs').buildDescriptions({ check: true });
const updateRoot = 'https://raw.githubusercontent.com/bee2020/poe2_chinese_traditional_monkeyscript/main/dist/';
assert.strictEqual(meta.match(/@updateURL\s+(\S+)/)?.[1], updateRoot + 'poe_trade.meta.js');
assert.strictEqual(meta.match(/@downloadURL\s+(\S+)/)?.[1], updateRoot + 'poe_trade.user.js');
assert.strictEqual(meta.match(/@version\s+(\d+\.\d+\.\d+)(?:\.\d{8}(?:\.\d+)?)?$/m)?.[1], require('./package.json').version);
require('./tests/userscript-version.test.cjs');
console.log('✅ [2/5] UserScript Header 规范性验证通过');

// 3. 验证严禁手写死字典策略 (绝对消灭 typeTransMap.json 和 allocates.json)
assert(!fs.existsSync(path.resolve(__dirname, 'src/dict/typeTransMap.json')), '严重错误：检测到废弃的 typeTransMap.json 仍然存在！');
assert(!fs.existsSync(path.resolve(__dirname, 'src/dict/allocates.json')), '严重错误：检测到废弃的 allocates.json 仍然存在！');

console.log('✅ [3/5] 零死数据合规验证通过 (已彻底清除 typeTransMap.json 与 allocates.json)');

// 4. 验证字典中的物品与天赋数据
// 通过源码或模块验证动态提取功能
const statsJson = require('./src/dict/stats.json');
const itemsJson = require('./src/dict/items.json');

// (a) 验证动态装备基底与暗金映射
let totalEquipTypes = 0;
let totalEquipNames = 0;
for (const group of itemsJson) {
    if (group.entries) {
        for (const entry of group.entries) {
            if (entry.type && entry.zh_tw?.type) totalEquipTypes++;
            if (entry.name && entry.zh_tw?.name) totalEquipNames++;
        }
    }
}
console.log(`  - 动态从 items.json 提取装备基底映射: ${totalEquipTypes} 条, 暗金名称: ${totalEquipNames} 条`);
assert(totalEquipTypes > 100, 'items.json 动态基底提取数量过低！');
assert(totalEquipNames > 100, 'items.json 动态暗金名称提取数量过低！');

// (b) 按本轮官方数据验证动态涂油天赋提取
const getAllocates = data => data.result.flatMap(group => group.entries || [])
    .filter(entry => entry.id?.startsWith('enchant.stat_2954116742|'));
const officialEn = getAllocates(require('./build_dict/raw/raw_en/stats.json'));
const officialTw = new Map();
for (const entry of getAllocates(require('./build_dict/raw/raw_tw/stats.json'))) {
    if (!officialTw.has(entry.id)) officialTw.set(entry.id, new Set());
    officialTw.get(entry.id).add(entry.text);
}
const builtAllocates = getAllocates(statsJson);
assert(officialEn.length > 0 && officialTw.size > 0, '官方涂油数据为空');
assert.deepStrictEqual(
    builtAllocates.map(entry => entry.id).sort(),
    officialEn.map(entry => entry.id).sort(),
    '产物涂油词条 ID 与官方英文数据不一致'
);

const dynamicAllocates = new Map();
let officialPairs = 0;
for (const entry of builtAllocates) {
    const enRaw = entry.text || '';
    const twRaw = entry.zh_tw?.text || '';
    const candidates = officialTw.get(entry.id);
    const officialText = candidates?.size === 1 ? [...candidates][0] : null;
    if (officialText && officialText !== enRaw) {
        assert.strictEqual(twRaw, officialText, `官方涂油翻译不一致: ${entry.id}`);
        officialPairs++;
    }
    const enName = enRaw.replace(/^Allocates\s+/i, '').replace(/\[[^|\]]*\||[\][]/g, '').trim();
    const twName = twRaw.replace(/^配置\s*/i, '').replace(/\[[^|\]]*\||[\][]/g, '').trim();
    if (enName && twName) {
        const old = dynamicAllocates.get(enName);
        dynamicAllocates.set(enName, old !== undefined && old !== twName ? null : twName);
    }
}
assert(officialPairs > 0, '缺少官方双语涂油词条');
console.log(`  - 动态从 stats.json 提取官方附魔词条: ${builtAllocates.length} 条, 无冲突天赋名称: ${[...dynamicAllocates.values()].filter(Boolean).length} 条`);
assert.strictEqual(dynamicAllocates.get('Beef'), '壯漢', 'Beef 涂油翻译验证失败！');
assert.strictEqual(dynamicAllocates.get('Breath of Ice'), '寒冰之息', 'Breath of Ice 涂油翻译验证失败！');
assert.strictEqual(dynamicAllocates.get('Icebreaker'), '破冰者', 'Icebreaker 涂油翻译验证失败！');

console.log('✅ [4/5] 动态涂油天赋验证通过');

// 5. 基础属性字典检查
// 验证 props 繁体翻译
const propsJson = require('./src/dict/props.json');
assert.strictEqual(propsJson["Level"], "等級");
assert.strictEqual(propsJson["Critical Hit Chance"], "暴擊率");
assert.strictEqual(propsJson["Armour"], "護甲");

console.log('✅ [5/5] 繁体基础属性与需求字典验证 100% 通过');

require('./tests/stat-template.test.cjs');
require('./tests/item-name.test.cjs');
require('./tests/dictionary-report.test.cjs')()
    .then(require('./tests/passive-description.test.cjs'))
    .then(require('./tests/stat-evidence.test.cjs'))
    .then(require('./tests/translation-toggle.test.cjs'))
    .then(() => {
        console.log('\n✅ 自动检查通过；浏览器页面交互仍需安装油猴脚本验证。\n');
    }).catch(error => { console.error(error); process.exitCode = 1; });
