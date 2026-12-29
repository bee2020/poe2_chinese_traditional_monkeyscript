import rawPassives from '../dict/passives.json';

interface PassiveDescription {
    id: string;
    enName: string;
    twName: string;
    en: string[];
    tw: string[];
}

const clean = (text: string) => text.replace(/\[[^|\]]*\||[\][]/g, '').replace(/\s+/g, ' ').trim();
const normalized = (text: string) => clean(text).toLowerCase();
const byName = new Map<string, PassiveDescription[]>();
for (const entry of (rawPassives as any).entries as PassiveDescription[]) {
    for (const key of new Set([normalized(entry.enName), normalized(entry.twName)])) {
        if (!byName.has(key)) byName.set(key, []);
        byName.get(key)!.push(entry);
    }
}

/** 按构建时核对过 ID 的节点，严格核对整段原文，保留常量与全部英文。 */
export function translatePassiveDescription(name: string, values: any[]): { name: string; values: any[] } | null {
    if (typeof name !== 'string' || !Array.isArray(values) || !values.length) return null;
    const candidates = byName.get(normalized(name));
    if (!candidates || values.some(row => !Array.isArray(row) || row.length !== 2 || typeof row[0] !== 'string' || row[1] !== values[0][1])) return null;
    const original = values.map(row => row[0]);
    const effects = original.map(normalized);
    const matches = candidates.filter(row => row.en.length === effects.length &&
        row.en.every((line, i) => normalized(line) === effects[i]));
    if (matches.length !== 1) return null;
    const entry = matches[0];
    // 整段说明配对，不推测每一行的中英文对应顺序，也不回填任何数字。
    const description = `${entry.tw.join('\n')}\n(${original.join('\n')})`;
    return {
        name: name === entry.twName ? name : `${entry.twName} (${name})`,
        values: [[description, values[0][1]]]
    };
}
