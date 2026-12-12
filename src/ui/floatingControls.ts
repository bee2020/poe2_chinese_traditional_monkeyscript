import { createEl } from './domHelper';
import { UI_TEXT } from './uiMapping';

interface FloatingControlActions {
    translationEnabled: boolean;
    toggleTranslation: () => void;
    applyStashLocation: () => void;
}

export function mountFloatingControls(actions: FloatingControlActions) {
    const hostId = 'poe2-tw-floating-controls';
    if (document.getElementById(hostId)) return;

    const host = createEl('div', { id: hostId });
    const shadow = host.attachShadow({ mode: 'open' });
    const trigger = createEl('button', {
        className: 'trigger',
        attrs: {
            type: 'button',
            'aria-label': UI_TEXT.floatingControls,
            'aria-controls': 'actions',
            'aria-expanded': 'false'
        },
        text: '文ᴬ'
    });
    const translation = createEl('button', {
        attrs: { type: 'button' },
        text: actions.translationEnabled ? UI_TEXT.btnCancelTw : UI_TEXT.btnEnableTw,
        on: { click: actions.toggleTranslation }
    });
    const stash = createEl('button', {
        attrs: { type: 'button' },
        text: UI_TEXT.btnAutoLg,
        on: { click: actions.applyStashLocation }
    });
    const panel = createEl('div', {
        id: 'actions',
        attrs: { hidden: '' },
        children: [createEl('div', { className: 'actions', children: [translation, stash] })]
    });
    const controls = createEl('div', { className: 'controls', children: [trigger, panel] });
    shadow.append(createEl('style', { text: styles }), controls);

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

    controls.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') show();
    });
    controls.addEventListener('pointerleave', event => {
        if (event.pointerType === 'mouse' && !pinned && !panel.contains(shadow.activeElement)) close();
    });
    trigger.addEventListener('click', () => {
        if (pinned) {
            close();
        } else {
            pinned = true;
            show();
        }
    });
    controls.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || panel.hidden) return;
        event.stopPropagation();
        trigger.focus();
        close();
    });
    controls.addEventListener('focusout', event => {
        if (!controls.contains(event.relatedTarget as Node | null) && !controls.matches(':hover')) close();
    });
    document.addEventListener('pointerdown', event => {
        if (!panel.hidden && !event.composedPath().includes(host)) close();
    });
    document.body.append(host);
}

const styles = `
    :host {
        position: fixed;
        inset: 26% 12px auto auto;
        z-index: 1000;
    }
    .controls { position: relative; }
    button {
        font-family: system-ui, sans-serif;
        color: #f5f1e7;
        cursor: pointer;
    }
    .trigger {
        width: 44px;
        height: 44px;
        border: 1px solid #576c70;
        border-radius: 13px;
        background: #304246;
        box-shadow: 0 3px 12px #0009;
        font-size: 21px;
        font-weight: 700;
    }
    #actions {
        position: absolute;
        top: 0;
        right: 100%;
        padding-right: 8px;
    }
    .actions {
        display: grid;
        gap: 3px;
        width: min(11rem, calc(100vw - 80px));
        padding: 4px;
        background: #202a2c;
        border: 1px solid #576c70;
        border-radius: 10px;
        box-shadow: 0 3px 12px #0009;
    }
    .actions button {
        min-height: 38px;
        padding: 6px 8px;
        border: 0;
        border-radius: 5px;
        background: transparent;
        font-size: 14px;
        text-align: left;
    }
    .trigger:hover, .actions button:hover { background: #41585d; }
    button:focus-visible { outline: 2px solid #e9cd93; outline-offset: -2px; }
`;
