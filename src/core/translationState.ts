// 先于词典初始化执行，保证本次加载的按钮、DOM 和每个响应使用同一状态。
const pendingKey = 'poe2-tw:next-apply-state';
const cacheKeys = ['data', 'items', 'stats', 'static', 'filters'];

function invalidateTradeCache() {
    try {
        for (const kind of cacheKeys) {
            const key = 'lscache-trade2' + kind;
            localStorage.removeItem(key);
            localStorage.removeItem(key + '-cacheexpiration');
        }
    } catch (error) {
        console.warn('[POE2繁中增强] 无法清理交易缓存', error);
    }
}

function initialState(): 1 | 2 {
    try {
        const next = sessionStorage.getItem(pendingKey);
        if (next === '1' || next === '2') {
            // 旧页面可能在 pagehide 时再次写回原语言，启动时再清理一次。
            invalidateTradeCache();
            sessionStorage.removeItem(pendingKey);
            return next === '1' ? 1 : 2;
        }
    } catch (error) {
        console.warn('[POE2繁中增强] 无法读取本次切换状态', error);
    }
    return Number(GM_getValue('applyState', 1)) === 2 ? 2 : 1;
}

export const applyState = initialState();
let switching = false;

export function toggleTranslation() {
    if (switching) return;
    const next = applyState === 1 ? 2 : 1;
    GM_setValue('applyState', next);
    switching = true;
    try {
        // 同标签页的一次性状态，避免重载后读到尚未同步的油猴存储。
        sessionStorage.setItem(pendingKey, String(next));
    } catch (error) {
        console.warn('[POE2繁中增强] 无法暂存切换状态，使用油猴存储', error);
    }
    invalidateTradeCache();
    location.reload();
}
