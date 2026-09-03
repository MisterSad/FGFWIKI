import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
    readConsent,
    writeConsent,
    CONSENT_STORAGE_KEY,
    CONSENT_VERSION,
} from '../src/lib/consent.js';

/**
 * The consent record decides whether measurement runs at all, so the rule that
 * matters most is the one about ambiguity: anything we cannot read back as a
 * deliberate, current decision must count as "not decided", never as consent.
 *
 * localStorage is stubbed rather than borrowed from jsdom because Node 22+
 * exposes its own experimental `localStorage` global that shadows jsdom's, and
 * because a stub is the only way to exercise the storage-throws paths.
 */
function memoryStorage(overrides = {}) {
    const data = new Map();
    return {
        getItem: (key) => (data.has(key) ? data.get(key) : null),
        setItem: (key, value) => { data.set(key, String(value)); },
        removeItem: (key) => { data.delete(key); },
        clear: () => data.clear(),
        ...overrides,
    };
}

describe('consent storage', () => {
    beforeEach(() => {
        vi.stubGlobal('localStorage', memoryStorage());
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('reports no decision on a first visit', () => {
        expect(readConsent()).toBeNull();
    });

    it('persists an acceptance and reads it back', () => {
        expect(writeConsent(true).analytics).toBe(true);
        expect(readConsent().analytics).toBe(true);
    });

    it('treats a refusal as a real decision, so it is never re-asked', () => {
        writeConsent(false);
        const stored = readConsent();

        expect(stored).not.toBeNull();
        expect(stored.analytics).toBe(false);
    });

    it('stamps every decision with a valid date', () => {
        expect(Number.isNaN(Date.parse(writeConsent(true).decidedAt))).toBe(false);
    });

    it('re-asks when the stored decision predates the current consent version', () => {
        localStorage.setItem(
            CONSENT_STORAGE_KEY,
            JSON.stringify({
                version: CONSENT_VERSION - 1,
                analytics: true,
                decidedAt: new Date().toISOString(),
            })
        );

        expect(readConsent()).toBeNull();
    });

    it('treats a corrupted record as undecided rather than as consent', () => {
        localStorage.setItem(CONSENT_STORAGE_KEY, 'not json at all');
        expect(readConsent()).toBeNull();

        localStorage.setItem(
            CONSENT_STORAGE_KEY,
            JSON.stringify({ version: CONSENT_VERSION, analytics: 'yes' })
        );
        expect(readConsent()).toBeNull();
    });

    it('survives storage being unavailable, without inventing consent', () => {
        vi.stubGlobal('localStorage', memoryStorage({
            getItem: () => { throw new Error('SecurityError: storage disabled'); },
        }));

        expect(readConsent()).toBeNull();
    });

    it('still reports the choice for the current page view when the write fails', () => {
        vi.stubGlobal('localStorage', memoryStorage({
            setItem: () => { throw new Error('QuotaExceededError'); },
        }));

        expect(writeConsent(true).analytics).toBe(true);
    });
});
