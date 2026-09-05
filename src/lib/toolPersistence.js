import { saveUserToolData } from '../services/firebaseUtils';

const STORAGE_PREFIX = 'fgf_tool_';

/**
 * Retrieve saved tool configuration from localStorage synchronously.
 * Safe against SSR, unavailable storage, or JSON parsing errors.
 *
 * @param {string} toolId Tool identifier (e.g. 'nexus', 'combatCraft')
 * @returns {object|null}
 */
export function getStoredToolData(toolId) {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    try {
        const raw = window.localStorage.getItem(STORAGE_PREFIX + toolId);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return typeof parsed === 'object' && parsed !== null ? parsed : null;
    } catch {
        return null;
    }
}

/**
 * Save tool configuration to localStorage synchronously.
 *
 * @param {string} toolId
 * @param {object} data
 */
export function setStoredToolData(toolId, data) {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
        window.localStorage.setItem(STORAGE_PREFIX + toolId, JSON.stringify(data));
    } catch {
        // QuotaExceeded or disabled storage
    }
}

/**
 * Save tool configuration to both localStorage and Firestore (if uid is provided).
 *
 * @param {string|null} uid Current user UID or null
 * @param {string} toolId Tool identifier
 * @param {object} data Tool state data
 */
export function persistToolData(uid, toolId, data) {
    setStoredToolData(toolId, data);
    if (uid) {
        saveUserToolData(uid, toolId, data);
    }
}

