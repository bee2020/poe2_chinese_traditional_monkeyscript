import { parseItemsData } from './itemsParser';
import { parseStatsData } from './statsParser';
import { parseStaticData } from './staticParser';
import { parseFiltersData } from './filtersParser';
import { parseFetchResults } from './fetchParser';

/**
 * 🌟 网络拦截响应统一分发处理器 (严格联动 applyState 开关状态)
 */
export function dispatchResponseHook(
    request: any,
    res: any,
    applyState: number,
    dataMap: any
) {
    if (applyState !== 1) return;
    const xhrJson = request.type === 'xhr' && res.responseType === 'json';
    const responseText = xhrJson ? res.response : res.responseText;
    if (!responseText) return;

    // 页面可能先用 response 渲染，再用 responseText 写缓存，两者必须一致。
    function writeResponse(modified: any) {
        if (xhrJson) {
            res.response = modified;
        } else if (request.type === 'xhr') {
            res.response = res.responseText = JSON.stringify(modified);
        } else if ('json' in res) {
            res.json = modified;
        } else {
            res.responseText = JSON.stringify(modified);
        }
    }

    // 处理搜索结果详情 (/api/trade2/fetch)
    if (request.url.includes('api/trade2/fetch')) {
        try {
            const response = typeof responseText === 'string' ? JSON.parse(responseText) : responseText;
            const modified = parseFetchResults(response);
            writeResponse(modified);
            const count = Array.isArray(modified?.result) ? modified.result.length : 0;
            console.log(`[POE2繁中增强] ✅ fetch 搜索结果注入成功 (${count} 件装备已繁中化)`);
        } catch (e) {
            console.error('[POE2繁中增强] ❌ [Dispatch Fetch Error]', e);
        }
        return;
    }

    // 处理元数据字典接口 (/api/trade2/data/*)
    if (request.url.includes('api/trade2/data')) {
        const cleanUrl = request.url.split('?')[0];
        const key = cleanUrl.split('/').pop();
        try {
            const response = typeof responseText === 'string' ? JSON.parse(responseText) : responseText;
            let modified = response;

            if (key === 'items') {
                modified = parseItemsData(response, dataMap);
                console.log('[POE2繁中增强] 📦 items 元数据解析完成');
            } else if (key === 'stats') {
                modified = parseStatsData(response, dataMap);
                console.log('[POE2繁中增强] 📦 stats 词缀元数据解析完成');
            } else if (key === 'static') {
                modified = parseStaticData(response, dataMap);
                console.log('[POE2繁中增强] 📦 static 静态资源元数据解析完成');
            } else if (key === 'filters') {
                modified = parseFiltersData(response, dataMap);
                console.log('[POE2繁中增强] 📦 filters 过滤器元数据解析完成');
            }

            writeResponse(modified);
            console.log(`[POE2繁中增强] 🚀 [${key}] 繁中元数据已成功写回浏览器响应！`);
        } catch (e) {
            console.error(`[POE2繁中增强] ❌ [Dispatch ${key} Error]`, e);
        }
    }
}
