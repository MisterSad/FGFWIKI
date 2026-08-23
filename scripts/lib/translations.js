import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOCALES_DIR = path.resolve(__dirname, '../../public/locales');

/**
 * Load one locale's translation.json (deep object).
 */
export function loadLocale(lang) {
    const file = path.join(LOCALES_DIR, lang, 'translation.json');
    return JSON.parse(fs.readFileSync(file, 'utf8'));
}

/**
 * Build an i18next-like resolver for a locale object.
 * Supports dot-notation keys and defaultValue fallback,
 * mirroring how React components call t().
 *
 * @param {object} localeJson parsed translation.json
 * @returns {(key: string, options?: {defaultValue?: string}) => string}
 */
export function makeT(localeJson) {
    return function t(key, options = {}) {
        const parts = String(key).split('.');
        let node = localeJson;
        for (const part of parts) {
            if (node && typeof node === 'object' && part in node) {
                node = node[part];
            } else {
                node = undefined;
                break;
            }
        }
        if (typeof node === 'string' && node.length > 0) return node;
        return options.defaultValue !== undefined ? options.defaultValue : String(key);
    };
}
