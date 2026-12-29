const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { extractEvidence, resolveEvidence, resolveNames } = require('../build_dict/scripts/fallback/stat_evidence.cjs');
const { matchEvidence } = require('../build_dict/scripts/fallback/fallback_stats.cjs');
const { buildStats } = require('../build_dict/scripts/builders/build_stats.cjs');
const { statKey, compileStatTemplate, renderStatTemplate } = require('../scripts/stat-template-tools.cjs');

async function run() {
    const card = body => `<div class="col"><a href="Stable_Rune">Rune</a><div class="bondedMod">${body}</div></div>`;
    const slot = '<a class="ItemClasses" href="Gloves">Gloves</a>: ';
    const value = text => `<span class='mod-value'>${text}</span>`;
    const keyword = (key, text) => `<a data-keyword="${key}" href="${key}" data-hover="https://cdn.poe2db.tw/value">${text}</a>`;
    const us = card(slot + value('1') + '% increased Damage per 15 ' + keyword('Strength', 'Strength'));
    const tw = card(slot + '每15點' + keyword('Strength', '力量') + '增加' + value('1') + '%傷害');
    const pairs = extractEvidence(us, tw, 'https://poe2db.tw/us/Stable_Rune');
    const result = resolveEvidence('Bonded: #% increased Damage per 15 Strength', pairs);
    assert(result);
    assert.equal(result.template, '每15點力量增加{0}%傷害');
    assert.equal(renderStatTemplate(compileStatTemplate('Bonded: #% increased Damage per 15 Strength', result.template).template,
        'Bonded: 20% increased Damage per 15 Strength'), '每15點力量增加20%傷害');
    assert.equal(resolveEvidence('Bonded: #% increased Damage per 10 Strength', pairs), null);
    assert.equal(resolveEvidence('Bonded: 1% increased Damage per # Strength', pairs), null, '不能把来源中的固定数值当成变量');
    const wrongConstant = extractEvidence(us, tw.replace('每15', '每14'), 'url');
    assert.equal(resolveEvidence('Bonded: #% increased Damage per 15 Strength', wrongConstant), null);
    const noSlot = extractEvidence(card(value('10') + '% increased Damage per ' + keyword('Curse', 'Curse') + ' on you'),
        card('你身上每有一個' + keyword('Curse', '詛咒') + '，增加' + value('10') + '%傷害'), 'url');
    assert(resolveEvidence('#% increased Damage per Curse on you', noSlot), 'https: 不能被识别成部位分隔符');
    const u2 = card(slot + value('10') + ' ' + keyword('Damage', 'Damage') + ' and ' + value('20') + ' ' + keyword('Life', 'Life'));
    const t2 = card(slot + value('20') + keyword('Life', '生命') + '與' + value('10') + keyword('Damage', '傷害'));
    const mapped = resolveEvidence('# Damage and # Life', extractEvidence(u2, t2, 'url'));
    assert.equal(mapped.template, '{1}生命與{0}傷害');
    assert.equal(renderStatTemplate(compileStatTemplate('# Damage and # Life', mapped.template).template,
        '30 Damage and 40 Life'), '40生命與30傷害');
    assert.equal(resolveEvidence('# Damage and # Life', extractEvidence(u2.replace('20', '10'), t2.replace('20', '10'), 'url')), null, '相同数值的变量不能靠顺序猜测');
    assert.equal(extractEvidence(card('Armour: ' + value('1') + ' Damage'), card('護甲: ' + value('1') + '傷害'), 'url').length, 0);
    const id = 'explicit.stat_57434274';
    const xp = '#% increased Experience gain', inMap = xp + ' in Map';
    const xpTw = '增加#%經驗獲得', mapTw = '增加#%地圖內所獲取的經驗量';
    const row = (code, text) => '<tr><td>T1</td><td><span class="badge">1</span>' + text +
        '</td><td><div data-code="' + code + '"></div></td></tr>';
    const range = value('(12<span class="ndash">—</span>18)');
    const enMap = inMap.replace('#', range), zhMap = mapTw.replace('#', range);
    const enTable = row('temporaryA', enMap) + row('temporaryB', xp.replace('#', range));
    const twTable = row('temporaryB', xpTw.replace('#', range)) + row('temporaryA', zhMap);
    const tablePairs = extractEvidence(enTable, twTable, 'tablet');
    const mod = resolveEvidence(inMap, tablePairs);
    assert.equal(mod.template, '增加{0}%地圖內所獲取的經驗量');
    assert(!JSON.stringify(mod).includes('temporaryA'), '临时编号不能进入持久化证据');
    assert.equal(renderStatTemplate(compileStatTemplate(inMap, mod.template).template,
        '15% increased Experience gain in Map'), '增加15%地圖內所獲取的經驗量');
    const lookup = matchEvidence([{ id, text: xp }, { id, text: inMap }], tablePairs).statZhMap;
    assert.equal(lookup.size, 2);
    assert.equal(lookup.get(statKey(id, xp)).text, xpTw);
    assert.equal(lookup.get(statKey(id, inMap)).text, mapTw);
    assert.equal(resolveEvidence(inMap, extractEvidence(enTable, twTable + row('temporaryA', zhMap), 'tablet')), null);
    assert.equal(resolveEvidence(inMap, extractEvidence(enTable, twTable.replace('temporaryA', 'newCode'), 'tablet')), null);
    assert.equal(resolveEvidence(inMap, extractEvidence(enTable, twTable.replace(zhMap, zhMap.replace('12', '11')), 'tablet')), null);
    const view = str => 'new ModsView(' + JSON.stringify({normal: [{ hover: 'temp', str, ModFamilyList: ['XP'], Level: '1' }]}) + ');';
    assert.equal(resolveEvidence(inMap, extractEvidence(view(enMap), view(zhMap), 'tablet')).template, mod.template);
    assert.equal(matchEvidence([{ id, text: '#% increased Damage per 15 Strength' }], pairs).statZhMap.size, 0);
    const namePage = (title, id, hash) => `<meta property="og:title" content="${title}"><tr><td>ID</td><td>${id}</td></tr><tr><td>PassiveSkillsHash</td><td>${hash}</td></tr>`;
    const entries = [{ id: 'explicit.test', text: 'Example' }];
    const mockGet = async url => ({ statusCode: 200, body: namePage(url.includes('/us/') ? 'Example' : '範例', 'passive_code', '123') });
    const names = await resolveNames(entries, mockGet);
    assert.equal(names.get(statKey('explicit.test', 'Example')).text, '範例');
    const conflicts = await resolveNames(entries, async url => ({ statusCode: 200, body: namePage(url.includes('/us/') ? 'Example' : '範例', 'passive_code', url.includes('/us/') ? '123' : '456') }));
    assert.equal(conflicts.size, 0);
    const root = path.resolve(__dirname, '../temp');
    fs.mkdirSync(root, { recursive: true });
    const dir = fs.mkdtempSync(path.join(root, 'verified-stats-test-'));
    try {
        const enDir = path.join(dir, 'en'), twDir = path.join(dir, 'tw'), outDir = path.join(dir, 'dict');
        for (const subdir of [enDir, twDir, outDir]) fs.mkdirSync(subdir);
        const en = { result: [{ id: 'explicit', entries: [
            { id: 'explicit.keep', text: '# damage per 15 Strength' },
            { id: 'explicit.unverified', text: '# Life' }
        ] }] };
        fs.writeFileSync(path.join(enDir, 'stats.json'), JSON.stringify(en));
        fs.writeFileSync(path.join(twDir, 'stats.json'), JSON.stringify({ result: [] }));
        const old = JSON.parse(JSON.stringify(en));
        old.result[0].entries[0].zh_tw = { text: '每15力量#傷害', template: '每15力量{0}傷害', source: 'poe2db_verified_html', evidence: { key: 'stable', url: 'https://poe2db.tw/us/example' } };
        old.result[0].entries[1].zh_tw = { text: '#生命', source: 'poe2db_dynamic' };
        fs.writeFileSync(path.join(outDir, 'stats.json'), JSON.stringify(old));
        await require('../build_dict/scripts/builders/build_stats.cjs').buildStats(enDir, twDir, outDir, {
            searchPoe2dbStats: async () => ({ statZhMap: new Map(), foundCount: 0 }),
            resolveNames: async () => new Map(), httpGet: async () => ({ statusCode: 503 })
        });
        const rebuilt = JSON.parse(fs.readFileSync(path.join(outDir, 'stats.json'), 'utf8')).result[0].entries;
        assert.equal(rebuilt.find(e => e.id === 'explicit.keep').zh_tw.template, '每15力量{0}傷害');
        assert.equal(rebuilt.find(e => e.id === 'explicit.keep').zh_tw.source, 'poe2db_verified_cache');
        assert.equal(rebuilt.find(e => e.id === 'explicit.unverified').zh_tw, undefined, '不能盲目继承未经验证的旧译文');

        const offline = { searchPoe2dbStats: async () => ({ statZhMap: new Map() }), resolveNames: async () => new Map() };
        const rows = (cat, entries) => ({ id: cat, entries: entries.map(([code, text]) => ({ id: cat + '.' + code, text })) });
        const code = id.split('.')[1];
        const common = [['conflict', '# Life'], ['unsafe', '# Damage per 10 Strength']];
        const source = { result: [
            rows('explicit', [[code, xp], [code, inMap], ['prefix', 'Bonded: # Mana'], ...common]),
            rows('implicit', [['conflict', '# Life']]),
            rows('crafted', [[code, inMap], [code, xp], ['prefix', '# Mana'], ...common])
        ] };
        const target = { result: [
            rows('explicit', [[code, mapTw], [code, xpTw], ['prefix', '命定: #魔力'], ['conflict', '#生命'], ['unsafe', '每15力量#傷害']]),
            rows('implicit', [['conflict', '#最大生命']])
        ] };
        async function rebuild(en, tw, services = offline) {
            fs.writeFileSync(path.join(enDir, 'stats.json'), JSON.stringify(en));
            fs.writeFileSync(path.join(twDir, 'stats.json'), JSON.stringify(tw));
            await buildStats(enDir, twDir, outDir, services);
            return JSON.parse(fs.readFileSync(path.join(outDir, 'stats.json'), 'utf8')).result;
        }
        const built = await rebuild(source, target);
        target.result[0].entries.reverse();
        source.result[0].entries.reverse();
        assert.deepStrictEqual(await rebuild(source, target), built, '双端行序不能改变译文');
        for (const group of [built[0], built[2]]) {
            assert.equal(group.entries.find(x => x.text === xp).zh_tw.text, xpTw);
            assert.equal(group.entries.find(x => x.text === inMap).zh_tw.text, mapTw);
        }
        for (const row of built[2].entries.filter(x => !x.id.endsWith(code))) {
            assert.equal(row.zh_tw, undefined, '不能继承冲突译文、错误常量或命定前缀');
        }
        const only = { result: [rows('explicit', [[code, inMap], [code, xp]])] };
        const empty = { result: [] };
        await rebuild(only, empty, { ...offline, searchPoe2dbStats: async () => ({ statZhMap: lookup }) });
        const fromCache = (await rebuild(only, empty))[0].entries;
        assert.deepEqual(fromCache.map(x => x.zh_tw.text), [xpTw, mapTw]);
        assert(fromCache.every(x => x.zh_tw.source === 'poe2db_verified_cache'));
        const unknown = { result: [rows('explicit', [[code, 'Unknown #'], [code, 'Other #']])] };
        assert((await rebuild(unknown, target))[0].entries.every(x => !x.zh_tw), '新原文不能命中旧缓存或按位置猜译');
    } finally {
        if (path.dirname(dir) !== root) throw new Error('测试目录越界');
        fs.rmSync(dir, { recursive: true, force: true });
    }
    console.log('✅ 动态词缀来源验证通过：变量追踪、常量保留、编号重排、歧义拒绝与稳定节点名称');
}
module.exports = run;
if (require.main === module) run().catch(error => { console.error(error); process.exitCode = 1; });
