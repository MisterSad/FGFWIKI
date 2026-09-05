/**
 * Popup Logic for FGF Wiki Gift Codes Companion (Manifest V3)
 */

const FIRESTORE_URL = 'https://firestore.googleapis.com/v1/projects/galactic-frontier-guide-1ab02/databases/(default)/documents/gift_codes';

// Fallback verified codes to guarantee instant display even offline (newest first)
const DEFAULT_CODES = [
    { code: 'S2SupplyDrop', status: 'verified' },
    { code: 'GALAXYWITHYOU', status: 'verified' },
    { code: 'niu0716', status: 'verified' },
    { code: 'mizuyuno', status: 'verified' },
    { code: 'pudding1223', status: 'verified' },
    { code: 'sixwong', status: 'verified' },
    { code: 'thegoldman', status: 'verified' },
    { code: 'screencrush', status: 'verified' },
    { code: 'PLAYONPC2026', status: 'verified' },
    { code: 'HMT888', status: 'verified' },
    { code: 'heavyspoilers', status: 'verified' },
    { code: 'cinepals', status: 'verified' },
    { code: 'Cartoonz', status: 'verified' },
    { code: 'CHILDRENSDAY26', status: 'verified' },
    { code: 'vinegar2026', status: 'verified' },
    { code: 'YObonus', status: 'verified' },
    { code: 'HIT114', status: 'verified' },
    { code: 'HERO777', status: 'verified' },
    { code: 'Misoshirudayo', status: 'verified' },
    { code: 'hawkeyegamegift', status: 'verified' },
    { code: 'nemaru', status: 'verified' },
    { code: 'MOTHERDAY26', status: 'verified' },
    { code: 'ggya0327', status: 'verified' },
    { code: 'ugeple007', status: 'verified' },
    { code: 'ranchannelgift', status: 'verified' },
    { code: 'TONBOKIRI', status: 'verified' },
    { code: 'yamamidoriirogift', status: 'verified' },
    { code: 'fujinattugift', status: 'verified' },
    { code: 'NATV0327', status: 'verified' },
    { code: 'JiForceV', status: 'verified' },
    { code: 'yuyu', status: 'verified' },
    { code: 'SSAMDOL0327', status: 'verified' },
    { code: 'NARI0327', status: 'verified' },
    { code: 'KOOGNUJ0', status: 'verified' },
    { code: 'LEVELMAP0327', status: 'verified' },
    { code: 'AKTUBE0327', status: 'verified' },
    { code: 'YUNSEO0327', status: 'verified' },
    { code: 'GAMEMA27', status: 'verified' },
    { code: 'GALAXYTHANKS', status: 'verified' },
    { code: 'NEWFRONTIER', expiresAt: '2026-06-26T23:59:00Z', status: 'verified' },
    { code: 'FOUNDATION', status: 'verified' },
    { code: 'FURTHERFUTURE', status: 'verified' },
    { code: 'CHAMPIONSPIRIT', status: 'verified' },
    { code: 'VETERANSGIFT', status: 'verified' },
    { code: 'WIZARDS', status: 'verified' },
    { code: 'WANKIL', status: 'verified' },
    { code: 'Bitt3rSteel', status: 'verified' },
    { code: 'Sinkiller', status: 'verified' },
    { code: 'Nooch2Gud', status: 'verified' },
    { code: 'MrSneakyy', status: 'verified' },
    { code: 'catzilla', status: 'verified' },
    { code: 'ACTMAN', status: 'verified' },
    { code: 'gametheory', status: 'verified' },
    { code: 'TANKFISH', status: 'verified' },
    { code: 'FLEET777', status: 'verified' },
    { code: 'badstory', status: 'verified' },
    { code: 'oddcomet', status: 'verified' },
    { code: '520pupupipi', status: 'verified' },
    { code: 'CHING', status: 'verified' },
    { code: 'tesscube', status: 'verified' },
    { code: 'CMED', status: 'verified' },
    { code: 'SCPLAY', status: 'verified' },
    { code: 'alansmart123', status: 'verified' },
    { code: 'drumstick', status: 'verified' },
    { code: 'yuniko', status: 'verified' },
    { code: 'yuyu31555', status: 'verified' },
    { code: '888nicemonster', status: 'verified' },
    { code: 'mrbay888', status: 'verified' },
    { code: 'JAPHK', status: 'verified' },
    { code: 'HKICE', status: 'verified' },
    { code: 'bahagamecrazy', status: 'verified' },
    { code: 'ayi0303', status: 'verified' },
    { code: 'FantasyLibrary', status: 'verified' },
    { code: 'Bdwayne', status: 'verified' },
    { code: 'HERPOWER', expiresAt: '2026-04-08T11:59:00Z', status: 'verified' }
];

let state = {
    codes: [...DEFAULT_CODES],
    redeemed: new Set(),
    hideRedeemed: false
};

async function getStorageData(keys) {
    if (typeof chrome !== 'undefined' && chrome?.storage?.local) {
        try {
            return await chrome.storage.local.get(keys);
        } catch (e) {
            console.warn('[FGF Popup] Error reading chrome.storage.local:', e);
        }
    }
    const res = {};
    for (const key of (Array.isArray(keys) ? keys : [keys])) {
        try {
            const val = localStorage.getItem(key);
            res[key] = val ? JSON.parse(val) : undefined;
        } catch {
            // ignore localStorage parsing errors
        }
    }
    return res;
}

async function setStorageData(obj) {
    if (typeof chrome !== 'undefined' && chrome?.storage?.local) {
        try {
            await chrome.storage.local.set(obj);
        } catch (e) {
            console.warn('[FGF Popup] Error writing chrome.storage.local:', e);
        }
    }
    if (typeof localStorage !== 'undefined') {
        for (const [k, v] of Object.entries(obj)) {
            try {
                localStorage.setItem(k, JSON.stringify(v));
            } catch {
                // ignore localStorage quota/access errors
            }
        }
    }
}

function notifyBackground(msg) {
    if (typeof chrome !== 'undefined' && chrome?.runtime?.sendMessage) {
        try {
            chrome.runtime.sendMessage(msg).catch?.(() => {});
        } catch {
            // ignore message transmission errors if background script is inactive
        }
    }
}

const sortByRecency = (a, b) => {
    const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    if (timeA && timeB) return timeB - timeA;
    if (timeA && !timeB) return -1;
    if (!timeA && timeB) return 1;
    return 0;
};

async function init() {
    // 1. Load local preferences
    const stored = await getStorageData(['fgf_redeemed_codes', 'fgf_hide_redeemed']);
    if (Array.isArray(stored.fgf_redeemed_codes)) {
        state.redeemed = new Set(stored.fgf_redeemed_codes.map(c => String(c).trim().toUpperCase()));
    }
    state.hideRedeemed = Boolean(stored.fgf_hide_redeemed);
    updateToggleBtnUI();

    // 2. Initial render with cached/default codes
    state.codes.sort(sortByRecency);
    renderCodes();

    // 3. Fetch latest live codes from Firestore REST API
    try {
        const res = await fetch(FIRESTORE_URL, { cache: 'no-store' });
        if (res.ok) {
            const data = await res.json();
            if (data.documents && Array.isArray(data.documents)) {
                const liveDocs = data.documents.map(doc => {
                    const fields = doc.fields || {};
                    const createdAt =
                        fields.createdAt?.timestampValue ||
                        fields.createdAt?.stringValue ||
                        (fields.createdAt?.integerValue ? new Date(Number(fields.createdAt.integerValue)).toISOString() : null) ||
                        doc.createTime ||
                        null;

                    const expiresAt =
                        fields.expiresAt?.stringValue ||
                        fields.expiresAt?.timestampValue ||
                        null;

                    return {
                        code: fields.code?.stringValue || '',
                        status: fields.status?.stringValue || 'pending',
                        rewards: fields.rewards?.stringValue || '',
                        submittedBy: fields.submittedBy?.stringValue || '',
                        expiresAt,
                        createdAt
                    };
                }).filter(c => c.code && c.status !== 'expired');

                if (liveDocs.length > 0) {
                    const liveNames = new Set(liveDocs.map(c => c.code.toUpperCase()));
                    const missingDefaults = DEFAULT_CODES.filter(d => !liveNames.has(d.code.toUpperCase()));
                    const combined = [...liveDocs, ...missingDefaults];
                    combined.sort(sortByRecency);
                    state.codes = combined;
                    renderCodes();
                }
            }
        }
    } catch (err) {
        console.warn('[FGF Popup] Using cached fallback codes:', err);
    }
}

function updateToggleBtnUI() {
    const btn = document.getElementById('toggle-redeemed-btn');
    const label = document.getElementById('toggle-redeemed-label');
    if (!btn || !label) return;

    if (state.hideRedeemed) {
        btn.classList.add('active');
        label.textContent = 'Show Redeemed';
    } else {
        btn.classList.remove('active');
        label.textContent = 'Hide Redeemed';
    }
}

function renderCodes() {
    const spinner = document.getElementById('loading-spinner');
    const listEl = document.getElementById('codes-list');
    const emptyEl = document.getElementById('empty-state');
    const statsEl = document.getElementById('stats-text');

    if (spinner) spinner.style.display = 'none';

    const now = new Date();
    const activeList = state.codes.filter(item => {
        if (!item.code) return false;
        if (item.expiresAt && now > new Date(item.expiresAt)) return false;
        return item.status !== 'expired';
    });

    const totalActive = activeList.length;
    let unredeemedCount = 0;

    activeList.forEach(item => {
        if (!state.redeemed.has(item.code.toUpperCase())) {
            unredeemedCount++;
        }
    });

    if (statsEl) {
        statsEl.textContent = `${totalActive} active • ${unredeemedCount} unredeemed`;
    }

    const filteredList = activeList.filter(item => {
        const isRedeemed = state.redeemed.has(item.code.toUpperCase());
        return !(state.hideRedeemed && isRedeemed);
    });

    if (filteredList.length === 0) {
        if (listEl) listEl.style.display = 'none';
        if (emptyEl) emptyEl.style.display = 'flex';
        return;
    }

    if (emptyEl) emptyEl.style.display = 'none';
    if (!listEl) return;

    listEl.style.display = 'flex';
    listEl.innerHTML = '';

    filteredList.forEach(item => {
        const isRedeemed = state.redeemed.has(item.code.toUpperCase());

        const card = document.createElement('div');
        card.className = `code-card ${isRedeemed ? 'redeemed' : ''}`;

        const info = document.createElement('div');
        info.className = 'code-info';

        const codeSpan = document.createElement('span');
        codeSpan.className = 'code-name';
        codeSpan.textContent = item.code;
        info.appendChild(codeSpan);

        if (item.rewards || item.submittedBy) {
            const sub = document.createElement('span');
            sub.className = 'code-subtext';
            sub.textContent = item.rewards ? `🎁 ${item.rewards}` : `by ${item.submittedBy}`;
            info.appendChild(sub);
        }

        const actions = document.createElement('div');
        actions.className = 'code-actions';

        // Check/Uncheck redeemed button
        const checkBtn = document.createElement('button');
        checkBtn.className = `redeem-check-btn ${isRedeemed ? 'checked' : ''}`;
        checkBtn.title = isRedeemed ? 'Mark as unredeemed' : 'Mark as redeemed';
        checkBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
        checkBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleRedeemed(item.code);
        });

        // 1-Click Copy button
        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-btn';
        copyBtn.title = 'Copy to clipboard';
        copyBtn.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;

        copyBtn.addEventListener('click', async () => {
            await navigator.clipboard.writeText(item.code);
            copyBtn.classList.add('copied');
            copyBtn.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

            // Automatically mark as redeemed if not yet redeemed
            if (!state.redeemed.has(item.code.toUpperCase())) {
                state.redeemed.add(item.code.toUpperCase());
                await setStorageData({ fgf_redeemed_codes: Array.from(state.redeemed) });
                notifyBackground({ type: 'REFRESH_BADGE' });
                card.classList.add('redeemed');
                checkBtn.classList.add('checked');
            }

            setTimeout(() => {
                copyBtn.classList.remove('copied');
                copyBtn.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;
            }, 2000);
        });

        actions.appendChild(checkBtn);
        actions.appendChild(copyBtn);

        card.appendChild(info);
        card.appendChild(actions);
        listEl.appendChild(card);
    });
}

async function toggleRedeemed(code) {
    const upper = code.trim().toUpperCase();
    if (state.redeemed.has(upper)) {
        state.redeemed.delete(upper);
    } else {
        state.redeemed.add(upper);
    }

    await setStorageData({ fgf_redeemed_codes: Array.from(state.redeemed) });
    notifyBackground({ type: 'REFRESH_BADGE' });
    renderCodes();
}

document.getElementById('toggle-redeemed-btn')?.addEventListener('click', async () => {
    state.hideRedeemed = !state.hideRedeemed;
    await setStorageData({ fgf_hide_redeemed: state.hideRedeemed });
    updateToggleBtnUI();
    renderCodes();
});

document.addEventListener('DOMContentLoaded', init);
