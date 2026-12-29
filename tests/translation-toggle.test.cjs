const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// 每次导航都使用独立脚本上下文，只有浏览器存储和油猴配置跨页面保留。
const bundle = new vm.Script(fs.readFileSync(path.join(__dirname, '../dist/poe_trade.user.js'), 'utf8'));
function storage() {
    const values = new Map();
    return {
        getItem: key => values.get(key) ?? null,
        setItem: (key, value) => values.set(key, String(value)),
        removeItem: key => values.delete(key)
    };
}

async function run() {
    const localStorage = storage(), sessionStorage = storage();
    const item = 'Absent Amulet', bilingual = '虛無護身符 (Absent Amulet)';
    const metadata = () => ({ result: [{ id: 'accessory', entries: [{ type: item, text: item }] }] });
    const search = () => ({ result: [{ item: { typeLine: item } }] });
    const cache = 'lscache-trade2items';
    localStorage.setItem('unrelated', 'keep');
    let saved = 1, reloads = 0;

    function load(stored = saved) {
        const listeners = {};
        class XHR {
            constructor() { this.handlers = {}; }
            addEventListener(name, cb) { this.handlers[name] = cb; }
            getAllResponseHeaders() { return ''; }
            open(method, url) { this.responseURL = url; }
            send() {
                const payload = this.responseURL.includes('/data/') ? metadata() : search();
                if (this.responseType === 'json') this.response = payload;
                else this.response = this.responseText = JSON.stringify(payload);
                this.status = 200;
                this.readyState = 4;
                for (const type of ['readystatechange', 'load', 'loadend']) this.handlers[type]({ type });
            }
        }
        const page = {
            XMLHttpRequest: XHR, Response: class extends Response {},
            fetch: async () => new page.Response(JSON.stringify(metadata()))
        };
        const document = {
            readyState: 'complete', title: '', querySelector: () => null,
            getElementById: id => id === 'poe2-tw-floating-controls' ? {} : null,
            addEventListener: (type, cb) => { listeners[type] = cb; }
        };
        bundle.runInNewContext({
            window: {}, unsafeWindow: page, document, localStorage, sessionStorage,
            location: { reload: () => { reloads++; } },
            GM_getValue: (key, fallback) => key === 'applyState' ? stored : fallback,
            GM_setValue: (key, value) => { if (key === 'applyState') saved = value; },
            setInterval() {}, MutationObserver: class { observe() {} },
            console: { log() {}, error: console.error, warn: console.warn }
        });
        function click() {
            listeners.click({ preventDefault() {}, target: { closest: selector => selector.endsWith('.applyTw') } });
        }
        function xhr(type, url) {
            return new Promise(resolve => {
                const x = new page.XMLHttpRequest();
                x.open('GET', url);
                x.responseType = type;
                x.onload = () => resolve(x);
                x.send();
            });
        }
        async function checkFirstLoad(expected) {
            const url = '/api/trade2/data/items';
            const data = await (await page.fetch(url)).json();
            assert.equal(data.result[0].entries[0].text, expected);
            for (const type of ['', 'text', 'json']) {
                for (const endpoint of [url, '/api/trade2/fetch/1']) {
                    const x = await xhr(type, endpoint);
                    if (type !== 'json') assert.equal(x.response, x.responseText);
                    const row = (type === 'json' ? x.response : JSON.parse(x.response)).result[0];
                    assert.equal(endpoint === url ? row.entries[0].text : row.item.typeLine, expected);
                }
            }
        }
        return { click, checkFirstLoad };
    }

    const initial = load();
    initial.click();
    assert.equal(saved, 2);
    const disabled = load(1); // 故意模拟重新加载时的旧 GM 值
    await disabled.checkFirstLoad(item);
    localStorage.setItem(cache, item);
    disabled.click();
    disabled.click();
    assert.equal(saved, 1);
    assert.equal(reloads, 2, '每次切换只能刷新一次');
    assert.equal(localStorage.getItem(cache), null);
    localStorage.setItem(cache, item); // 旧页面卸载时写回原文
    localStorage.setItem(cache + '-cacheexpiration', '9999');
    const enabled = load(2);
    assert.equal(localStorage.getItem(cache), null);
    assert.equal(localStorage.getItem(cache + '-cacheexpiration'), null);
    assert.equal(localStorage.getItem('unrelated'), 'keep');
    await enabled.checkFirstLoad(bilingual);
    assert.equal(reloads, 2, '重新开启后不能额外刷新');
    localStorage.setItem(cache, bilingual);
    load();
    assert.equal(localStorage.getItem(cache), bilingual, '普通重载保留有效缓存');
    console.log('✅ 繁中开关回归通过，首次加载涵盖旧状态、缓存回写、Fetch 和 XHR');
}
module.exports = run;
if (require.main === module) run().catch(error => { console.error(error); process.exitCode = 1; });
