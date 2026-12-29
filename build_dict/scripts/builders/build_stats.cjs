const fs = require('fs');
const path = require('path');
const { compileStatTemplate, auditStatTemplates, statKey } = require('../../../scripts/stat-template-tools.cjs');
const { searchPoe2dbStats } = require('../fallback/fallback_stats.cjs');
const { resolveNames } = require('../fallback/stat_evidence.cjs');
const { httpGet } = require('../fallback/poe2db_client.cjs');

const key = row => statKey(row.id, row.text);
const coreKey = row => statKey(row.id.replace(/^[^.]+\./, ''), row.text);
const valid = (en, zh) => !!zh?.text && !!compileStatTemplate(en, zh.template || zh.text).template;

function group(rows, identify) {
    const groups = new Map();
    for (const row of rows) {
        const id = identify(row);
        if (!groups.has(id)) groups.set(id, []);
        groups.get(id).push(row);
    }
    return groups;
}

function uniqueTranslation(rows, text) {
    const values = new Map();
    for (const { zh_tw: zh } of rows || []) {
        if (!zh?.text || zh.text === text) continue;
        values.set(JSON.stringify([zh.text, zh.template]), zh);
    }
    if (values.size !== 1) return null;
    const [zh] = values.values();
    return valid(text, zh) ? zh : null;
}

// 仅在同一完整 ID 内消歧。范围词须双向唯一，绝不按 API 行号配对。
function scope(text) {
    if (/\bmaps?\b|地圖/i.test(text)) return 'map';
    if (/\barea\b|區域/i.test(text)) return 'area';
    return 'other';
}

function officialText(entry, originals, candidates) {
    const en = new Set(originals.map(key));
    const tw = [...new Set(candidates.map(row => row.text).filter(Boolean))];
    if (en.size === 1 && tw.length === 1) return tw[0];
    if (!tw.length) return null;
    const target = scope(entry.text);
    const variants = new Set(originals.filter(row => scope(row.text) === target).map(key));
    const matches = tw.filter(text => scope(text) === target);
    if (variants.size !== 1 || matches.length !== 1) return null;
    if (target === 'other' && (en.size !== tw.length || !originals.some(row =>
        scope(row.text) !== 'other' && tw.some(text => scope(text) === scope(row.text))))) return null;
    return valid(entry.text, { text: matches[0] }) ? matches[0] : null;
}

async function buildStats(rawEnDir, rawTwDir, dictTwDir, services = { searchPoe2dbStats, resolveNames, httpGet }) {
    const read = dir => JSON.parse(fs.readFileSync(path.join(dir, 'stats.json'), 'utf8'));
    const en = read(rawEnDir), tw = read(rawTwDir);
    const builtStats = en.result || en;
    const twGroups = tw.result || tw;
    const entries = builtStats.flatMap(cat => cat.entries || []);
    const originals = group(entries, row => row.id);
    const translations = group(twGroups.flatMap(cat => cat.entries || []), row => row.id);
    const targetFile = path.join(dictTwDir, 'stats.json');
    const previous = group(fs.existsSync(targetFile) ? read(dictTwDir).result.flatMap(cat => cat.entries || []) : [], key);
    function cached(row) {
        const verified = (previous.get(key(row)) || []).filter(old =>
            old.zh_tw?.source?.startsWith('poe2db_verified') && old.zh_tw.evidence);
        const zh = uniqueTranslation(verified, row.text);
        return zh && { ...zh, source: 'poe2db_verified_cache' };
    }

    const unchangedNames = [], unresolved = [];
    for (const cat of builtStats) {
        const label = twGroups.find(g => g.id === cat.id)?.label;
        if (label && label !== cat.label) cat.zh_tw = { label };
        for (const entry of cat.entries || []) {
            const candidates = translations.get(entry.id) || [];
            const text = officialText(entry, originals.get(entry.id), candidates);
            if (!text) {
                unresolved.push({ category: cat.id, id: entry.id, text: entry.text, entryRef: entry,
                    ambiguous: candidates.length > 0 || originals.get(entry.id).length > 1 });
                continue;
            }
            entry.zh_tw = { text, source: 'official' };
            if (text === entry.text && !text.includes('#')) unchangedNames.push(entry);
        }
    }

    // 冻结候选集，防止先前继承的译文再次充当独立证据。
    const official = group(entries.filter(row => row.zh_tw), coreKey);
    const pending = [];
    for (const item of unresolved) {
        const sources = official.get(coreKey(item)) || [];
        const zh = uniqueTranslation(sources, item.text);
        if (!translations.has(item.id) && zh) {
            item.entryRef.zh_tw = { ...zh, source: 'official_core' };
        } else {
            if (sources.length) item.ambiguous = true;
            pending.push(item);
        }
    }

    const { statZhMap } = await services.searchPoe2dbStats(pending);
    for (const item of pending) {
        const found = statZhMap.get(key(item));
        const zh = valid(item.text, found) ? found : cached(item);
        if (!zh) continue;
        const enScope = scope(item.text), twScope = scope(zh.text);
        if (item.ambiguous && enScope !== 'other' && twScope !== 'other' && enScope !== twScope) continue;
        item.entryRef.zh_tw = zh;
    }
    const names = await services.resolveNames(unchangedNames, services.httpGet);
    for (const row of unchangedNames) {
        const zh = names.get(key(row)) || cached(row);
        if (valid(row.text, zh)) row.zh_tw = zh;
    }

    // 仅允许同核心编号、同原文、唯一且安全的父词缀。不得绕过已知冲突。
    const parents = group(entries.filter(row => row.id.startsWith('explicit.') && row.zh_tw), coreKey);
    const untranslated = [];
    for (const item of pending) {
        if (item.entryRef.zh_tw) continue;
        const parent = !item.ambiguous && ['fractured', 'crafted', 'desecrated'].includes(item.category)
            && uniqueTranslation(parents.get(coreKey(item)), item.text);
        if (parent) {
            item.entryRef.zh_tw = { ...parent, source: parent.evidence ? 'poe2db_verified_parent' : 'parent_explicit' };
        } else {
            untranslated.push({ category: item.category, id: item.id, en: item.text });
        }
    }

    for (const cat of builtStats) {
        cat.entries?.sort((a, b) => a.id.localeCompare(b.id) || a.text.localeCompare(b.text));
    }
    const total = entries.length, finalTranslated = total - untranslated.length;
    const officialTranslated = entries.filter(row => ['official', 'official_core'].includes(row.zh_tw?.source)).length;
    const templateAudit = auditStatTemplates(builtStats);
    fs.writeFileSync(targetFile, JSON.stringify({ result: builtStats }, null, 2), 'utf8');
    console.log('词缀模板可用 %d，不安全 %d，缺失 %d', templateAudit.usable, templateAudit.unsafe, templateAudit.missing);
    return {
        templateAudit, total, officialTranslated, missing: total - officialTranslated,
        poe2dbFound: finalTranslated - officialTranslated, poe2dbNotFound: untranslated.length,
        finalTranslated, finalRate: total ? (finalTranslated / total * 100).toFixed(2) + '%' : '不适用', untranslated
    };
}

module.exports = { buildStats };
