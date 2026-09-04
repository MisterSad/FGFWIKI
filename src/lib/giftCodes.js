/**
 * Pure business logic for Gift Codes management, community voting evaluation,
 * and redeemed codes tracking in Foundation: Galactic Frontier.
 *
 * Conforms to React 19 fast refresh guidelines (0 JSX here).
 */

/**
 * Storage key for redeemed codes list in localStorage.
 */
export const REDEEMED_STORAGE_KEY = 'fgf_redeemed_codes';

/**
 * Default fallback list of verified gift codes.
 * Ensures the wiki remains 100% functional even offline or without Firebase.
 */
export const DEFAULT_GIFT_CODES = [
    { id: 'code-s2supplydrop', code: 'S2SupplyDrop', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-galaxywithyou', code: 'GALAXYWITHYOU', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-niu0716', code: 'niu0716', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-mizuyuno', code: 'mizuyuno', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-pudding1223', code: 'pudding1223', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-sixwong', code: 'sixwong', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-thegoldman', code: 'thegoldman', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-screencrush', code: 'screencrush', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-playonpc2026', code: 'PLAYONPC2026', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-hmt888', code: 'HMT888', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-heavyspoilers', code: 'heavyspoilers', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-cinepals', code: 'cinepals', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-cartoonz', code: 'Cartoonz', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-childrensday26', code: 'CHILDRENSDAY26', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-vinegar2026', code: 'vinegar2026', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-yobonus', code: 'YObonus', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-hit114', code: 'HIT114', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-hero777', code: 'HERO777', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-misoshirudayo', code: 'Misoshirudayo', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-hawkeyegamegift', code: 'hawkeyegamegift', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-nemaru', code: 'nemaru', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-motherday26', code: 'MOTHERDAY26', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-ggya0327', code: 'ggya0327', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-ugeple007', code: 'ugeple007', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-ranchannelgift', code: 'ranchannelgift', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-tonbokiri', code: 'TONBOKIRI', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-yamamidoriirogift', code: 'yamamidoriirogift', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-fujinattugift', code: 'fujinattugift', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-natv0327', code: 'NATV0327', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-jiforcev', code: 'JiForceV', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-yuyu', code: 'yuyu', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-ssamdol0327', code: 'SSAMDOL0327', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-nari0327', code: 'NARI0327', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-koognuj0', code: 'KOOGNUJ0', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-levelmap0327', code: 'LEVELMAP0327', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-aktube0327', code: 'AKTUBE0327', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-yunseo0327', code: 'YUNSEO0327', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-gamema27', code: 'GAMEMA27', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-galaxythanks', code: 'GALAXYTHANKS', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-newfrontier', code: 'NEWFRONTIER', expiresAt: '2026-06-26T23:59:00Z', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-foundation', code: 'FOUNDATION', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-furtherfuture', code: 'FURTHERFUTURE', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-championspirit', code: 'CHAMPIONSPIRIT', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-veteransgift', code: 'VETERANSGIFT', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-wizards', code: 'WIZARDS', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-wankil', code: 'WANKIL', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-bitt3rsteel', code: 'Bitt3rSteel', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-sinkiller', code: 'Sinkiller', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-nooch2gud', code: 'Nooch2Gud', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-mrsneakyy', code: 'MrSneakyy', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-catzilla', code: 'catzilla', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-actman', code: 'ACTMAN', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-gametheory', code: 'gametheory', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-tankfish', code: 'TANKFISH', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-fleet777', code: 'FLEET777', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-badstory', code: 'badstory', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-oddcomet', code: 'oddcomet', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-520pupupipi', code: '520pupupipi', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-ching', code: 'CHING', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-tesscube', code: 'tesscube', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-cmed', code: 'CMED', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-scplay', code: 'SCPLAY', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-alansmart123', code: 'alansmart123', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-drumstick', code: 'drumstick', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-yuniko', code: 'yuniko', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-yuyu31555', code: 'yuyu31555', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-888nicemonster', code: '888nicemonster', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-mrbay888', code: 'mrbay888', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-japhk', code: 'JAPHK', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-hkice', code: 'HKICE', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-bahagamecrazy', code: 'bahagamecrazy', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-ayi0303', code: 'ayi0303', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-fantasylibrary', code: 'FantasyLibrary', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-bdwayne', code: 'Bdwayne', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
    { id: 'code-herpower', code: 'HERPOWER', expiresAt: '2026-04-08T11:59:00Z', status: 'verified', upvotesCount: 5, downvotesCount: 0 },
];

/**
 * Clean and format a user-submitted code.
 *
 * @param {string} rawCode
 * @returns {string}
 */
export function sanitizeGiftCode(rawCode) {
    if (typeof rawCode !== 'string') return '';
    return rawCode.trim().replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Evaluate the live status of a gift code ('verified' | 'pending' | 'expired').
 *
 * Rules:
 * 1. If explicit expiration date has passed, always 'expired'.
 * 2. If status was explicitly set by an admin to 'verified' or 'expired', respect it.
 * 3. Community voting logic:
 *    - +3 net upvotes (upvotes >= 3 and upvotes - downvotes >= 2) -> 'verified'
 *    - -3 net downvotes (downvotes >= 3 and downvotes - upvotes >= 2) -> 'expired'
 *    - Otherwise -> 'pending'
 *
 * @param {{
 *   status?: string,
 *   expiresAt?: string|Date|null,
 *   upvotesCount?: number,
 *   downvotesCount?: number,
 *   upvotes?: string[],
 *   downvotes?: string[]
 * }} item
 * @param {Date} [now=new Date()]
 * @returns {'verified'|'pending'|'expired'}
 */
export function computeCodeStatus(item, now = new Date()) {
    if (!item) return 'expired';

    // 1. Check expiration date
    if (item.expiresAt) {
        const exp = new Date(item.expiresAt);
        if (!Number.isNaN(exp.getTime()) && now > exp) {
            return 'expired';
        }
    }

    const explicitStatus = item.status;
    if (explicitStatus === 'verified' || explicitStatus === 'expired') {
        return explicitStatus;
    }

    // An official code with an expiration date in the future is verified by default
    if (item.expiresAt && !item.status) {
        return 'verified';
    }

    // 2. Count votes
    const up = typeof item.upvotesCount === 'number'
        ? item.upvotesCount
        : (Array.isArray(item.upvotes) ? item.upvotes.length : 0);
    const down = typeof item.downvotesCount === 'number'
        ? item.downvotesCount
        : (Array.isArray(item.downvotes) ? item.downvotes.length : 0);

    const net = up - down;

    if (up >= 3 && net >= 2) {
        return 'verified';
    }
    if (down >= 3 && -net >= 2) {
        return 'expired';
    }

    return 'pending';
}

/**
 * Read the list of redeemed code strings from browser storage.
 *
 * @returns {string[]}
 */
export function getStoredRedeemedCodes() {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    try {
        const raw = window.localStorage.getItem(REDEEMED_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

/**
 * Save the list of redeemed code strings to browser storage.
 *
 * @param {string[]} codes
 */
export function setStoredRedeemedCodes(codes) {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
        const cleanList = Array.from(new Set(codes.map(c => String(c).trim()))).filter(Boolean);
        window.localStorage.setItem(REDEEMED_STORAGE_KEY, JSON.stringify(cleanList));
    } catch (e) {
        console.error('Failed to save redeemed codes:', e);
    }
}

/**
 * Check if a code is marked as redeemed.
 *
 * @param {string} code
 * @param {string[]} redeemedCodes
 * @returns {boolean}
 */
export function isCodeRedeemed(code, redeemedCodes = []) {
    if (!code || !Array.isArray(redeemedCodes)) return false;
    const target = code.trim().toUpperCase();
    return redeemedCodes.some(c => c.trim().toUpperCase() === target);
}

/**
 * Toggle a code's redeemed status in an array.
 *
 * @param {string} code
 * @param {string[]} currentList
 * @returns {string[]}
 */
export function toggleRedeemedCode(code, currentList = []) {
    if (!code) return currentList;
    const clean = code.trim();
    const upper = clean.toUpperCase();
    const exists = currentList.some(c => c.trim().toUpperCase() === upper);

    if (exists) {
        return currentList.filter(c => c.trim().toUpperCase() !== upper);
    }
    return [...currentList, clean];
}

/**
 * @typedef {Object} GiftCodeItem
 * @property {string} [id]
 * @property {string} code
 * @property {string} [submittedBy]
 * @property {string} [submitterUid]
 * @property {string} [rewards]
 * @property {string} [status]
 * @property {string|Date|null} [expiresAt]
 * @property {string|Date|any} [createdAt]
 * @property {number} [upvotesCount]
 * @property {number} [downvotesCount]
 * @property {string[]} [upvotes]
 * @property {string[]} [downvotes]
 * @property {string} [computedStatus]
 * @property {boolean} [isRedeemed]
 */

/**
 * Filter and categorize codes into verified, pending, and expired lists.
 *
 * @param {Array<GiftCodeItem>} rawCodes
 * @param {{
 *   redeemedCodes?: string[],
 *   hideRedeemed?: boolean,
 *   now?: Date
 * }} [options={}]
 * @returns {{
 *   verified: Array<GiftCodeItem>,
 *   pending: Array<GiftCodeItem>,
 *   expired: Array<GiftCodeItem>,
 *   totalActiveCount: number,
 *   unredeemedActiveCount: number
 * }}
 */
export function processGiftCodesList(rawCodes = [], options = {}) {
    const {
        redeemedCodes = [],
        hideRedeemed = false,
        now = new Date()
    } = options;

    /** @type {Array<GiftCodeItem>} */
    const verified = [];
    /** @type {Array<GiftCodeItem>} */
    const pending = [];
    /** @type {Array<GiftCodeItem>} */
    const expired = [];

    let totalActiveCount = 0;
    let unredeemedActiveCount = 0;

    const list = Array.isArray(rawCodes) && rawCodes.length > 0 ? rawCodes : DEFAULT_GIFT_CODES;

    for (const item of list) {
        if (!item || !item.code) continue;
        const status = computeCodeStatus(item, now);
        const redeemed = isCodeRedeemed(item.code, redeemedCodes);

        const enriched = {
            ...item,
            computedStatus: status,
            isRedeemed: redeemed,
        };

        if (status === 'expired') {
            expired.push(enriched);
        } else {
            totalActiveCount++;
            if (!redeemed) {
                unredeemedActiveCount++;
            }

            if (hideRedeemed && redeemed) {
                // Skip display when filter is active
                continue;
            }

            if (status === 'verified') {
                verified.push(enriched);
            } else {
                pending.push(enriched);
            }
        }
    }

    /**
     * Helper to safely extract a millisecond timestamp from various formats:
     * Date instance, ISO string, numeric timestamp, or Firestore Timestamp object.
     *
     * @param {any} val
     * @returns {number}
     */
    const extractTimestamp = (val) => {
        if (!val) return 0;
        if (typeof val === 'number') return val;
        if (typeof val?.toDate === 'function') return val.toDate().getTime();
        if (typeof val?.seconds === 'number') return val.seconds * 1000;
        const parsed = new Date(val).getTime();
        return Number.isNaN(parsed) ? 0 : parsed;
    };

    /**
     * Comparator ensuring newly submitted codes appear on top, followed by
     * default historical codes in their established order.
     *
     * @param {GiftCodeItem} a
     * @param {GiftCodeItem} b
     * @returns {number}
     */
    const sortByRecency = (a, b) => {
        const timeA = extractTimestamp(a.createdAt);
        const timeB = extractTimestamp(b.createdAt);
        if (timeA && timeB) return timeB - timeA;
        if (timeA && !timeB) return -1;
        if (!timeA && timeB) return 1;
        return 0;
    };

    verified.sort(sortByRecency);
    pending.sort(sortByRecency);
    expired.sort(sortByRecency);

    return {
        verified,
        pending,
        expired,
        totalActiveCount,
        unredeemedActiveCount,
    };
}
