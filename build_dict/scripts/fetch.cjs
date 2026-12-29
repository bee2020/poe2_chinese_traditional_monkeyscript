/**
 * 【步骤一：双源官方数据采集】
 * 1. 从 GGG 国际服官方 API 拉取 4 大英文原件 -> 保存至 raw/raw_en/
 * 2. 从 GGG 台服官方 API 拉取 4 大繁中原件 -> 保存至 raw/raw_tw/
 */
const https = require('https');
const fs = require('fs');
const path = require('path');
const { setTimeout: delay } = require('node:timers/promises');

const RAW_EN_DIR = path.resolve(__dirname, '../raw/raw_en');
const RAW_TW_DIR = path.resolve(__dirname, '../raw/raw_tw');

const APIS = [
    { name: 'items', endpoint: '/api/trade2/data/items' },
    { name: 'stats', endpoint: '/api/trade2/data/stats' },
    { name: 'static', endpoint: '/api/trade2/data/static' },
    { name: 'filters', endpoint: '/api/trade2/data/filters' }
];

function fetchEndpoint(host, endpoint) {
    return new Promise((resolve, reject) => {
        const url = `https://${host}${endpoint}`;
        const req = https.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
                'Accept': 'application/json'
            },
            timeout: 20000
        }, (res) => {
            res.on('error', reject);
            if (res.statusCode !== 200) {
                res.resume();
                return reject(Object.assign(new Error(`HTTP ${res.statusCode} from ${url}`), { status: res.statusCode }));
            }
            const chunks = [];
            res.on('data', chunk => chunks.push(chunk));
            res.on('end', () => {
                try {
                    const data = Buffer.concat(chunks).toString('utf8');
                    resolve(JSON.parse(data));
                } catch (e) {
                    reject(new Error(`JSON 解析失败: ${e.message}`));
                }
            });
        });
        req.on('timeout', () => { req.destroy(); reject(new Error(`超时: ${url}`)); });
        req.on('error', reject);
    });
}

function validatePayload(json, kind) {
    const key = kind === 'filters' ? 'filters' : 'entries';
    if (!Array.isArray(json?.result) || !json.result.every(group => Array.isArray(group?.[key])) ||
        !json.result.some(group => group[key].length)) {
        throw new Error(`${kind} 返回空数据或格式异常`);
    }
    return json;
}

async function download(host, api, request, wait) {
    for (let attempt = 1; ; attempt++) {
        try {
            return validatePayload(await request(host, api.endpoint), api.name);
        } catch (error) {
            if (attempt >= 3 || (error.status && error.status < 500 && error.status !== 408)) throw error;
            console.warn(`${host}${api.endpoint} 第 ${attempt} 次拉取失败，稍后重试：${error.message}`);
            await wait(attempt * 3000);
        }
    }
}

async function fetchAllRaw({
    request = fetchEndpoint, wait = delay,
    requireFresh = process.env.POE2_REQUIRE_FRESH === '1',
    directories = { en: RAW_EN_DIR, tw: RAW_TW_DIR }
} = {}) {
    const results = { en: {}, tw: {}, provenance: [] };
    const pending = [];
    for (const [language, host] of [['en', 'www.pathofexile.com'], ['tw', 'pathofexile.tw']]) {
        const directory = directories[language];
        fs.mkdirSync(directory, { recursive: true });
        for (const api of APIS) {
            const target = path.join(directory, api.name + '.json');
            let json, mode = 'network';
            try {
                json = await download(host, api, request, wait);
                pending.push({ target, json });
            } catch (error) {
                if (requireFresh || !fs.existsSync(target)) {
                    throw new Error(`[${language}] ${api.name} 抓取失败，停止更新：${error.message}`);
                }
                mode = 'cache';
                console.warn(`[${language}] ${api.name} 使用本地缓存：${error.message}`);
                json = validatePayload(JSON.parse(fs.readFileSync(target, 'utf8')), api.name);
            }
            results[language][api.name] = json.result;
            results.provenance.push({ language, kind: api.name, mode });
            console.log(`[${language}] ${api.name}.json ${mode}`);
        }
    }
    // 所有端点校验通过后再写入，避免网络中断留下半批原始数据。
    for (const { target, json } of pending) {
        fs.writeFileSync(target, JSON.stringify(json, null, 2), 'utf8');
    }
    return results;
}

if (require.main === module) {
    fetchAllRaw().catch(err => {
        console.error('抓取失败:', err);
        process.exit(1);
    });
}

module.exports = { fetchAllRaw };
