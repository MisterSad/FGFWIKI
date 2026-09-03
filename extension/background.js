/**
 * Background Service Worker for FGF Wiki Gift Codes Companion (Manifest V3)
 * Handles periodic badge updates and notifications for unredeemed codes.
 */

const FIRESTORE_URL = 'https://firestore.googleapis.com/v1/projects/galactic-frontier-guide-1ab02/databases/(default)/documents/gift_codes';

// Fallback seed count if offline
const DEFAULT_CODES_COUNT = 74;

async function updateBadge() {
    try {
        const stored = await chrome.storage.local.get(['fgf_redeemed_codes']);
        const redeemedList = Array.isArray(stored.fgf_redeemed_codes) ? stored.fgf_redeemed_codes : [];
        const redeemedSet = new Set(redeemedList.map(c => String(c).trim().toUpperCase()));

        let activeCodes = [];

        try {
            const res = await fetch(FIRESTORE_URL, { cache: 'no-store' });
            if (res.ok) {
                const data = await res.json();
                if (data.documents && Array.isArray(data.documents)) {
                    activeCodes = data.documents.map(doc => {
                        const fields = doc.fields || {};
                        const code = fields.code && fields.code.stringValue ? fields.code.stringValue : '';
                        const status = fields.status && fields.status.stringValue ? fields.status.stringValue : 'pending';
                        return { code, status };
                    }).filter(item => item.code && item.status !== 'expired');
                }
            }
        } catch (fetchErr) {
            console.warn('[FGF Background] Firestore fetch error, using fallback count:', fetchErr);
        }

        // If Firestore had no custom docs yet, calculate against default count
        const totalCodes = Math.max(activeCodes.length, DEFAULT_CODES_COUNT);
        const unredeemedCount = Math.max(0, totalCodes - redeemedSet.size);

        const badgeText = unredeemedCount > 0 ? (unredeemedCount > 99 ? '99+' : String(unredeemedCount)) : '';

        await chrome.action.setBadgeText({ text: badgeText });
        await chrome.action.setBadgeBackgroundColor({ color: '#c9a84c' });
        if (chrome.action.setBadgeTextColor) {
            await chrome.action.setBadgeTextColor({ color: '#0b0e14' });
        }
    } catch (err) {
        console.error('[FGF Background] Failed to update badge:', err);
    }
}

// Lifecycle listeners
chrome.runtime.onInstalled.addListener(() => {
    updateBadge();
    chrome.alarms.create('fgf_check_codes', { periodInMinutes: 60 });
});

chrome.runtime.onStartup.addListener(() => {
    updateBadge();
});

chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === 'fgf_check_codes') {
        updateBadge();
    }
});

chrome.runtime.onMessage.addListener((message) => {
    if (message && message.type === 'REFRESH_BADGE') {
        updateBadge();
    }
});
