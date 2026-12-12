import { createEl } from './domHelper';
import { UI_TEXT } from './uiMapping';

const hostId = 'poe2-tw-floating-controls';
const panelId = 'poe2-tw-floating-actions';

export function mountFloatingControls(translationEnabled: boolean) {
    if (document.getElementById(hostId)) return;

    const host = createEl('div', { id: hostId });
    const trigger = createEl('button', {
        className: 'trigger',
        attrs: {
            type: 'button',
            'aria-label': UI_TEXT.floatingControls,
            'aria-controls': panelId,
            'aria-expanded': 'false'
        },
        text: '文ᴬ'
    });
    const translation = createEl('button', {
        className: 'applyTw',
        attrs: { type: 'button' },
        children: [createEl('span', { text: translationEnabled ? UI_TEXT.btnCancelTw : UI_TEXT.btnEnableTw })]
    });
    const stash = createEl('button', {
        className: 'applyAutoLg',
        attrs: { type: 'button' },
        text: UI_TEXT.btnAutoLg
    });
    const panel = createEl('div', {
        id: panelId,
        attrs: { hidden: '' },
        children: [createEl('div', { className: 'actions', children: [translation, stash] })]
    });
    host.append(createEl('style', { text: styles }), trigger, panel);

    let pinned = false;
    const show = () => {
        panel.hidden = false;
        trigger.setAttribute('aria-expanded', 'true');
    };
    const close = () => {
        pinned = false;
        panel.hidden = true;
        trigger.setAttribute('aria-expanded', 'false');
    };

    host.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') show();
    });
    host.addEventListener('pointerleave', event => {
        if (event.pointerType === 'mouse' && !pinned && !panel.contains(document.activeElement)) close();
    });
    trigger.addEventListener('click', () => {
        if (pinned) {
            close();
        } else {
            pinned = true;
            show();
        }
    });
    host.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || panel.hidden) return;
        event.stopPropagation();
        trigger.focus();
        close();
    });
    host.addEventListener('focusout', event => {
        if (!host.contains(event.relatedTarget as Node | null) && !host.matches(':hover')) close();
    });
    document.addEventListener('pointerdown', event => {
        if (!panel.hidden && !event.composedPath().includes(host)) close();
    });
    document.body.append(host);
}

const styles = `
    #${hostId} {
        position: fixed;
        inset: 26% 12px auto auto;
        z-index: 1000;
    }
    #${hostId} button {
        font-family: system-ui, sans-serif;
        color: #f5f1e7;
        cursor: pointer;
    }
    #${hostId} .trigger {
        width: 44px;
        height: 44px;
        border: 1px solid #576c70;
        border-radius: 13px;
        background: #304246;
        box-shadow: 0 3px 12px #0009;
        font-size: 21px;
        font-weight: 700;
    }
    #${panelId} {
        position: absolute;
        top: 0;
        right: 100%;
        padding-right: 8px;
    }
    #${panelId}[hidden] { display: none; }
    #${panelId} .actions {
        display: grid;
        gap: 3px;
        width: min(11rem, calc(100vw - 80px));
        padding: 4px;
        background: #202a2c;
        border: 1px solid #576c70;
        border-radius: 10px;
        box-shadow: 0 3px 12px #0009;
    }
    #${panelId} button {
        min-height: 38px;
        padding: 6px 8px;
        border: 0;
        border-radius: 5px;
        background: transparent;
        font-size: 14px;
        text-align: left;
    }
    #${hostId} button:hover { background: #41585d; }
    #${hostId} button:focus-visible { outline: 2px solid #e9cd93; outline-offset: -2px; }
`;
