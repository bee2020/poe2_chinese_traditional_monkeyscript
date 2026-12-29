import rawTwStats from '../dict/stats.json';
import { compileStatTemplate, statKey } from '../core/statTemplate';

const categories: any[] = (rawTwStats as any).result || [];
const translations = new Map<string, any>();
export const dynamicAllocatesMap = new Map<string, string | null>();

function addName(name: string, translation: string) {
    if (!name) return;
    const existing = dynamicAllocatesMap.get(name);
    dynamicAllocatesMap.set(name, !translation || (existing !== undefined && existing !== translation) ? null : translation);
}

for (const group of categories) {
    for (const entry of group.entries || []) {
        if (!entry.id || !entry.text) continue;
        const tw = entry.zh_tw;
        if (entry.id.startsWith('enchant.stat_2954116742|')) {
            const name = entry.text.replace(/^Allocates\s+/i, '').replace(/\[[^|\]]*\||[\][]/g, '').trim();
            const title = (tw?.text || '').replace(/^配置\s*/i, '').replace(/\[[^|\]]*\||[\][]/g, '').trim();
            addName(name, title);
            addName(name.replace(/'s/g, 's'), title);
        }
        const key = statKey(entry.id, entry.text);
        const previous = translations.get(key);
        if (previous === null) continue;
        if (!tw?.text || (previous && (previous.zh_tw.text !== tw.text || previous.zh_tw.template !== tw.template))) {
            translations.set(key, null);
        } else {
            translations.set(key, entry);
        }
    }
}

// 跨分类继承只在构建端完成。未命中的新原文必须保留英文。
export function parseStatsData(response: any, dataMap: any): any {
    try {
        if (!Array.isArray(response.result)) return response;
        for (const group of response.result) {
            const label = categories.find(cat => cat.id === group.id)?.zh_tw?.label;
            if (label) group.label = label;
            for (const entry of group.entries || []) {
                if (!entry.id || typeof entry.text !== 'string') continue;
                const match = translations.get(statKey(entry.id, entry.text));
                if (!match) continue;
                const tw = match.zh_tw;
                if (!compileStatTemplate(entry.text, tw.template || tw.text).template) continue;
                if (entry.option?.options && entry.text.includes('#')) {
                    for (const option of entry.option.options) {
                        const found = match.option?.options?.find((o: any) => o.id === option.id);
                        const text = found?.zh_tw?.text;
                        if (text && text !== option.text) {
                            option.text = text + '(' + option.text + ')';
                            option.twText = text;
                        }
                    }
                } else if (tw.text !== entry.text) {
                    entry.text = tw.text + '(' + entry.text + ')';
                    entry.twText = tw.text;
                }
            }
        }
        dataMap.stats = response.result;
        GM_setValue('dataMap', dataMap);
    } catch (e) {
        console.error('[StatsParser Error]', e);
    }
    return response;
}
