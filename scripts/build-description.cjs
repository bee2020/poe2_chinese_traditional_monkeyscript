const fs = require('node:fs');
const path = require('node:path');
const { auditStatTemplates } = require('./stat-template-tools.cjs');

const docs = path.resolve(__dirname, '../docs');
const repo = 'https://github.com/bee2020/poe2_chinese_traditional_monkeyscript';
const trade = 'https://www.pathofexile.com/trade2';
const log = repo + '/blob/main/build_dict/changelogs/CHANGELOG.md';

function descriptions(audit) {
    const items = require('../src/dict/items.json').flatMap(group => group.entries);
    const stats = require('../src/dict/stats.json');
    const passives = require('../src/dict/passives.json').entries;
    const count = n => n.toLocaleString('en-US');
    const types = count(items.filter(e => e.type && e.zh_tw?.type).length);
    const names = count(items.filter(e => e.name && e.zh_tw?.name).length);
    const templates = count((audit ?? auditStatTemplates(stats)).usable);
    const oils = count(stats.result.flatMap(group => group.entries).filter(e =>
        e.id.startsWith('enchant.stat_2954116742|') && e.zh_tw?.text).length);
    const effects = count(passives.filter(e => e.twName && e.tw?.length && e.en?.length).length);

    return {
        'zh-CN': `## 使用方法

安装后打开 [POE2 官方交易市集](${trade})。脚本默认开启繁体中文翻译。搜索装备时，可以对照物品名称和词缀后保留的英文原文，核对交易条件。

点击页面右侧的「文ᴬ」圆钮，选择「取消繁體化」可切回英文，选择「開啟繁體化」可恢复翻译。切换后页面会自动刷新一次。

## 翻译范围

脚本翻译搜索筛选条件、装备属性、词缀和天赋说明。遇到同名天赋时，会核对完整效果。无法可靠匹配的内容保留英文。

| 字典内容 | 条目数 |
| --- | ---: |
| 物品基底译名 | ${types} |
| 暗金物品译名 | ${names} |
| 通过校验的词缀模板 | ${templates} |
| 涂油天赋译名 | ${oils} |
| 天赋效果说明 | ${effects} |

表中按字典条目统计，同一天赋可能同时有译名和效果说明。

## 更新与反馈

项目每天检查国际服和台服的官方数据，并用 PoE2DB 补充部分缺失的翻译。词典随脚本发布，请在脚本管理器中开启自动更新。

发现错译或漏译时，请在 [GitHub Issues](${repo}/issues) 提供英文原文、当前译文和脚本版本。

[字典更新日志](${log}) · [项目源码](${repo})
`,
        'zh-TW': `## 使用方式

安裝後開啟 [POE2 官方交易市集](${trade})。腳本預設開啟繁體中文翻譯。搜尋裝備時，可對照物品名稱與詞綴後方保留的英文原文，確認交易條件。

點選頁面右側的「文ᴬ」圓鈕，選擇「取消繁體化」可切回英文，選擇「開啟繁體化」可恢復翻譯。切換後頁面會自動重新整理一次。

## 翻譯範圍

腳本翻譯搜尋篩選條件、裝備屬性、詞綴與天賦說明。遇到同名天賦時，會比對完整效果。無法確認對應譯文的內容會保留英文。

| 字典內容 | 筆數 |
| --- | ---: |
| 物品基底譯名 | ${types} |
| 傳奇物品譯名 | ${names} |
| 通過檢查的詞綴範本 | ${templates} |
| 塗油天賦譯名 | ${oils} |
| 天賦效果說明 | ${effects} |

表中依字典資料筆數統計，同一天賦可能同時有譯名和效果說明。

## 更新與回報

專案每天檢查國際服與台服的官方資料，並用 PoE2DB 補充部分缺漏的翻譯。字典隨腳本發布，請在腳本管理器中開啟自動更新。

發現誤譯或漏譯時，請在 [GitHub Issues](${repo}/issues) 提供英文原文、目前譯文與腳本版本。

[字典更新紀錄](${log}) · [專案原始碼](${repo})
`
    };
}

function buildDescriptions({ audit, check = false } = {}) {
    if (!check) fs.mkdirSync(docs, { recursive: true });
    for (const [locale, content] of Object.entries(descriptions(audit))) {
        const file = path.join(docs, 'greasyfork.' + locale + '.md');
        if (fs.existsSync(file) && fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n') === content) continue;
        if (check) throw new Error(file + ' 未同步，请运行 npm run build:description');
        fs.writeFileSync(file, content, 'utf8');
        console.log('已生成 docs/' + path.basename(file));
    }
}

if (require.main === module) buildDescriptions({ check: process.argv.includes('--check') });
module.exports = { buildDescriptions };
