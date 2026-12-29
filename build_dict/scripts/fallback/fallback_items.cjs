/**
 * 【业务分立模块：装备物品 PoEDB 纯动态兜底匹配器 (fallback_items.cjs)】
 * 职责：专注装备与暗金物品的纯动态 CDN 初筛与空状态定向查补，彻底与词缀逻辑解耦
 */
const { httpGet, fetchLatestAutocompleteJson, mapConcurrent, parseDetailFields } = require('./poe2db_client.cjs');
const { cleanAndToSign } = require('../utils/clean_util.cjs');

// 官方交易数据只有名称，资源身份来自 PoE2DB 双语详情页。
function verifiedItem(usHtml, twHtml, item, field) {
    const us = parseDetailFields(usHtml), tw = parseDetailFields(twHtml);
    for (const key of ['Type', 'Icon', 'DropLevel']) {
        const left = us.get(key), right = tw.get(key);
        if (left?.size !== 1 || right?.size !== 1) return null;
        const [value] = left;
        if (!right.has(value) || (key === 'Type' && !value.startsWith('Metadata/')) ||
            (key === 'DropLevel' && !/^\d+$/.test(value))) return null;
    }
    if (us.get('BaseType')?.size !== 1 || !us.get('BaseType').has(item.type) ||
        !tw.get('BaseType')?.has(item.type)) return null;
    const candidates = [...tw.get('BaseType')].filter(v => v !== item.type && /[\u3400-\u9fff]/.test(v));
    if (candidates.length > 1 || tw.get('BaseType').size !== candidates.length + 1) return null;
    if (field === 'type' && candidates.length === 1) return candidates[0];
    const title = html => cleanAndToSign(html.match(/<title>(.*?)<\/title>/i)?.[1]?.replace(/\s*-\s*(?:流亡|PoE).*$/i, '') || '');
    const en = title(usHtml), zh = title(twHtml);
    if (field === 'type' ? en !== item.type : (en !== item.name && en !== item.name + ' ' + item.type)) return null;
    if (!/[\u3400-\u9fff]/.test(zh) || /404|Home|家園/i.test(zh) || candidates.includes(zh)) return null;
    return candidates.length === 1 && zh.endsWith(' ' + candidates[0]) ? zh.slice(0, -candidates[0].length).trim() : zh;
}

async function fetchVerifiedItem(item, field, get = httpGet) {
    const query = item[field];
    if (!query || !item.type) return null;
    const variants = new Set([query, query.replace(/['’]/g, '')]);
    for (const name of variants) {
        const slug = encodeURIComponent(name.replace(/\s+/g, '_'));
        const urls = ['us', 'tw'].map(lang => 'https://poe2db.tw/' + lang + '/' + slug);
        try {
            const pages = await Promise.all(urls.map(url => get(url, { timeout: 8000 })));
            if (pages.some((res, index) => res.statusCode !== 200 || typeof res.body !== 'string' ||
                (res.url && decodeURIComponent(res.url) !== decodeURIComponent(urls[index])))) continue;
            const result = verifiedItem(pages[0].body, pages[1].body, item, field);
            if (result) return result;
        } catch { /* 两端未同时确认时，保留原文。 */ }
    }
    return null;
}

async function searchPoe2dbItems(untranslatedItems) {
    console.log(`\n🌐 启动装备物品动态匹配流程 (待对齐空状态: ${untranslatedItems.length} 件)...`);
    const data = await fetchLatestAutocompleteJson();

    const itemZhMap = new Map();
    let foundCount = 0;
    const remainingEmpty = [];

    // 阶段 1: CDN 全量字典闪电初筛 (含撇号智能容错)
    if (data && Array.isArray(data)) {
        const slugMap = new Map();
        for (const item of data) {
            if (item.value && item.label) {
                const v = item.value.toLowerCase();
                const l = item.label;
                slugMap.set(v, l);
                slugMap.set(v.replace(/_/g, ' '), l);
                const noQuote = v.replace(/['’]/g, '');
                slugMap.set(noQuote, l);
                slugMap.set(noQuote.replace(/_/g, ' '), l);
            }
        }

        for (const item of untranslatedItems) {
            const raw = (item.name || item.type).trim().toLowerCase();
            const noQuote = raw.replace(/['’]/g, '');

            const zh = slugMap.get(raw)
                    || slugMap.get(raw.replace(/\s+/g, '_'))
                    || slugMap.get(noQuote)
                    || slugMap.get(noQuote.replace(/\s+/g, '_'));

            if (zh) {
                foundCount++;
                const key = item.name ? `unique_${item.name}` : `base_${item.type}`;
                itemZhMap.set(key, zh);
            } else {
                remainingEmpty.push(item);
            }
        }
    } else {
        remainingEmpty.push(...untranslatedItems);
    }

    console.log(`  ⚡ CDN 字典初筛命中: ${foundCount} 件，捕获到 ${remainingEmpty.length} 个空状态条目`);

    // 阶段 2: 针对初筛后仍处于“空状态”的极少数装备发起动态定向直查
    if (remainingEmpty.length > 0) {
        console.log(`  🎯 正在针对 ${remainingEmpty.length} 件空状态装备发起动态定向检索...`);
        await mapConcurrent(remainingEmpty, 3, async (item) => {
            const zh = await fetchVerifiedItem(item, item.name ? 'name' : 'type');
            if (zh) {
                foundCount++;
                itemZhMap.set(item.name ? 'unique_' + item.name : 'base_' + item.type, zh);
            }
        });
    }

    const notFoundCount = untranslatedItems.length - foundCount;
    console.log(`  ✅ 装备动态对齐执行完成: 成功对齐 ${foundCount} 件, 最终未对齐 ${notFoundCount} 件`);
    return { foundCount, notFoundCount, itemZhMap };
}

module.exports = { searchPoe2dbItems, fetchVerifiedItem, verifiedItem };
