/**
 * Visitor consent for non-essential processing (GDPR / ePrivacy).
 *
 * Essential processing is NOT gated here, because it exists only to deliver what
 * the visitor explicitly asked for: the Firebase Auth session, the saved language
 * preference, favourites and tool configurations. Measurement is gated: Vercel Web
 * Analytics is mounted only once `analytics` consent is granted.
 *
 * The decision is stored in localStorage on the visitor's own device. It is never
 * sent to a server, never attached to an account, and never shared.
 */

export const CONSENT_STORAGE_KEY = 'fgfwiki_consent';

/**
 * Window event that re-opens the consent banner, so a visitor can withdraw or
 * change a decision as easily as they gave it. Dispatched from the footer and
 * from the privacy policy page; listened to in App.jsx.
 */
export const CONSENT_OPEN_EVENT = 'fgfwiki:open-consent';

/**
 * Bump this when the consent categories change: any decision stored under an
 * older version is then treated as "not decided", so the banner asks again
 * instead of silently reusing consent given for a different scope.
 */
export const CONSENT_VERSION = 1;

/**
 * @typedef {{ version: number, analytics: boolean, decidedAt: string }} ConsentRecord
 */

/**
 * Read the visitor's stored decision.
 *
 * @returns {ConsentRecord|null} `null` when no valid decision has been recorded
 *   yet (first visit, private browsing, cleared storage, or an outdated version).
 */
export function readConsent() {
    try {
        const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
        if (!raw) return null;

        const parsed = JSON.parse(raw);
        if (!parsed || parsed.version !== CONSENT_VERSION) return null;
        if (typeof parsed.analytics !== 'boolean') return null;

        return parsed;
    } catch {
        // Storage disabled, private mode, or corrupted value: treat as undecided
        // rather than assuming consent.
        return null;
    }
}

/**
 * Persist the visitor's decision.
 *
 * @param {boolean} analytics Whether measurement is allowed.
 * @returns {ConsentRecord} The record that was stored (returned even when the
 *   write fails, so the choice still applies to the current page view).
 */
export function writeConsent(analytics) {
    const record = {
        version: CONSENT_VERSION,
        analytics: !!analytics,
        decidedAt: new Date().toISOString(),
    };

    try {
        localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
    } catch {
        // Nothing to recover: the in-memory record below still drives this session.
    }

    return record;
}
