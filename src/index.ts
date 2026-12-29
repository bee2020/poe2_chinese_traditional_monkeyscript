// ==UserScript==
// @name         POE2-Trade-Traditional-Chinese
// @name:zh-CN   POE2 流放之路2 官方交易市集汉化增强版
// @name:zh-TW   POE2 流亡黯道2 官方交易市集繁體中文增強版
// @namespace    http://tampermonkey.net/
// @version      1.3.2
// @updateURL    https://raw.githubusercontent.com/bee2020/poe2_chinese_traditional_monkeyscript/main/dist/poe_trade.meta.js
// @downloadURL  https://raw.githubusercontent.com/bee2020/poe2_chinese_traditional_monkeyscript/main/dist/poe_trade.user.js
// @description  Adds Traditional Chinese translations to the Path of Exile 2 trade site for items, modifiers, passives and search filters. Toggle translations from the floating menu.
// @description:zh-CN 为 POE2 官方交易市集提供繁体中文翻译，涵盖装备、词缀、天赋和筛选条件，可通过悬浮菜单切换中英文。
// @description:zh-TW 為 POE2 官方交易市集提供繁體中文翻譯，涵蓋裝備、詞綴、天賦與篩選條件，可透過浮動選單切換中英文。
// @homepageURL  https://github.com/bee2020/poe2_chinese_traditional_monkeyscript
// @supportURL   https://github.com/bee2020/poe2_chinese_traditional_monkeyscript/issues
// @author       bee2020
// @match        https://www.pathofexile.com/trade2*
// @match        https://pathofexile.com/trade2*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        unsafeWindow
// @run-at       document-start
// @license      MIT
// ==/UserScript==
// Auto-synced with Greasy Fork Webhook

import { applyState, toggleTranslation } from './core/translationState';
import { ajaxHooker } from './core/ajaxHooker';
import { dispatchResponseHook } from './parser';
import { mountFloatingControls } from './ui/floatingControls';
import { openSaveModal } from './ui/presetManager';
import { domTranslations } from './ui/uiMapping';
import { initWeightSelector } from './ui/weightSelector';

/**
 * 🛡️ Cloudflare 验证检测守卫
 * 检测当前页面是否处于 Cloudflare 安全验证盾/挑战页状态
 */
function isCloudflareChallenge(): boolean {
    return !!(
        document.getElementById('challenge-stage') ||
        document.getElementById('challenge-form') ||
        document.querySelector('#cf-wrapper') ||
        document.querySelector('.cf-browser-verification') ||
        (document.title && document.title.includes('Just a moment'))
    );
}

/**
 * 🛡️ 判断是否已进入真实的 POE2 集市页面
 */
function isMarketPageReady(): boolean {
    return !!(
        document.querySelector('#trade') ||
        document.querySelector('ul.nav.nav-tabs.account') ||
        document.querySelector('.trade-container')
    );
}

/**
 * 🛡️ 静默守护协调器：
 * 遇到 Cloudflare 安全验证页时保持绝对静默，绝不触碰 DOM 或开启轮询/Observer；
 * 验证通过进入真实集市后，再唤醒启动主程序。
 */
function runWhenMarketReady(startApp: () => void) {
    if (isCloudflareChallenge()) {
        console.log('[POE2-Trade] 检测到 Cloudflare 安全验证页，脚本保持静默守护中...');
        const timer = setInterval(() => {
            if (!isCloudflareChallenge() && isMarketPageReady()) {
                clearInterval(timer);
                console.log('[POE2-Trade] 安全验证已通过，唤醒启动集市增强逻辑');
                startApp();
            }
        }, 1000);
        return;
    }

    // 非验证盾页面，立即执行
    startApp();
}

(async () => {
    'use strict';
    try {
        const dataMap = GM_getValue('dataMap') || {};

        console.log('%c[POE2繁中增强]%c 脚本已挂载 | 状态: ' + (applyState === 1 ? '繁体化已开启' : '繁体化已关闭'), 'background:#2196F3;color:#fff;font-weight:bold;padding:2px 6px;border-radius:3px;', '');

        // 只处理交易字典与搜索结果，私聊和设置请求交给交易站。
        ajaxHooker.filter([{ url: /\/api\/trade2\/(?:data|fetch)(?:[/?#]|$)/ }]);
        ajaxHooker.hook((request: any) => {
            console.log('[POE2繁中增强] 📡 拦截到交易接口请求:', request.url);
            request.response = (res: any) => {
                try {
                    dispatchResponseHook(request, res, applyState, dataMap);
                } catch (hookErr) {
                    console.error('[POE2繁中增强] 响应拦截处理异常:', hookErr);
                }
            };
        });

        // 🛡️ DOM 与业务生命周期守卫：遇到 Cloudflare 安全验证页时保持静默，等待进入真实集市
        runWhenMarketReady(() => {
            try {
                initMarketApp();
            } catch (initErr) {
                console.error('[POE2繁中增强] 集市初始化异常:', initErr);
            }
        });

        function initMarketApp() {
            const initUI = () => {
                try {
                    setupUIEventListeners();
                    mountFloatingControls(applyState === 1);
                    initWeightSelector();
                } catch (uiErr) {
                    console.error('[POE2繁中增强] UI 初始化异常:', uiErr);
                }
            };

            if (document.readyState === 'complete' || document.readyState === 'interactive') {
                initUI();
            } else {
                window.addEventListener('load', initUI);
            }

            if (applyState === 1) {
                console.log('[POE2繁中增强] 🎨 DOM 实时繁中化监听已启动');
                initLiveDOMTranslator();
            }
        }

    function setupUIEventListeners() {
        document.addEventListener('click', function(event: any) {
            if (event.target.closest('#poe2-tw-floating-controls .applyTw')) {
                event.preventDefault();
                toggleTranslation();
                return;
            }
            if (event.target.closest('.saveStat')) {
                const saveStatElements = document.querySelectorAll('.saveStat');
                const saveStatArray = Array.from(saveStatElements);
                const clickedElement = event.target.closest('.saveStat');
                const index = saveStatArray.indexOf(clickedElement);
                openSaveModal(index);
            }
        });
    }

    // 替换文本节点中的静态 UI 内容 (使用安全 split/join 彻底避免 + 号等字符正则语法崩溃)
    function replaceText(node: any) {
        if (node.nodeType !== 3) return;
        let text = node.textContent;
        if (!text || !text.trim()) return;
        let modified = false;
        for (const [original, translated] of Object.entries(domTranslations)) {
            if (text.includes(original)) {
                text = text.split(original).join(translated);
                modified = true;
            }
        }
        if (modified && !node.parentElement?.closest("script,style,template,noscript")) {
            node.textContent = text;
        }
    }

    // 递归替换元素节点中的文本内容 (严格跳过 SCRIPT, STYLE, TEMPLATE 等代码容器)
    function replaceTextInNode(node: any) {
        if (!node) return;
        if (node.nodeType === 3) return replaceText(node);
        const tag = node.tagName ? node.tagName.toUpperCase() : '';
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEMPLATE' || tag === 'NOSCRIPT') return;

        node.childNodes.forEach((child: any) => {
            if (child.nodeType === 3 || child.nodeType === 1) replaceTextInNode(child);
        });
    }

    // 🌟 全生命周期实时 DOM 替换 (高性能 MutationObserver + 保底定时器)
    function initLiveDOMTranslator() {
        if (document.body) {
            replaceTextInNode(document.body);
        }

        const filterObserver = new MutationObserver((mutations) => {
            for (const mutation of mutations) {
                if (mutation.type === 'childList') {
                    mutation.addedNodes.forEach((node: any) => {
                        replaceTextInNode(node);
                    });
                } else if (mutation.type === 'characterData' && mutation.target) {
                    replaceText(mutation.target);
                }
            }
        });

        // document-start 时根元素可能还未创建。
        filterObserver.observe(document, { childList: true, subtree: true, characterData: true });
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => replaceTextInNode(document.body), { once: true });
        }

        setInterval(() => {
            if (document.body) {
                replaceTextInNode(document.body);
            }
        }, 2000);
    }
} catch (globalErr) {
    console.error('[POE2繁中增强 致命错误]', globalErr);
}
})();

