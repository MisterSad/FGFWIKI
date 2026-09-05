import { describe, it, expect } from 'vitest';
import {
    sanitizeGiftCode,
    computeCodeStatus,
    isCodeRedeemed,
    toggleRedeemedCode,
    processGiftCodesList,
    DEFAULT_GIFT_CODES,
} from '../src/lib/giftCodes.js';
import { CHROME_WEB_STORE_URL } from '../src/components/common/ExtensionStoreBadges';

describe('Gift Codes Pure Logic & Community Verification', () => {
    it('should sanitize raw code inputs correctly', () => {
        expect(sanitizeGiftCode('  GALAXY-2026!@# ')).toBe('GALAXY-2026');
        expect(sanitizeGiftCode('HERPOWER')).toBe('HERPOWER');
        expect(sanitizeGiftCode('   code_123   ')).toBe('code_123');
        expect(sanitizeGiftCode(null)).toBe('');
    });

    it('should compute expired status when expiration date is in the past', () => {
        const pastDate = new Date('2025-01-01T00:00:00Z');
        const futureDate = new Date('2027-01-01T00:00:00Z');
        const now = new Date('2026-09-04T00:00:00Z');

        expect(computeCodeStatus({ code: 'OLD', expiresAt: pastDate }, now)).toBe('expired');
        expect(computeCodeStatus({ code: 'VALID', expiresAt: futureDate }, now)).toBe('verified');
    });

    it('should compute verified status when community upvotes reach threshold', () => {
        const codePending = { code: 'TEST1', upvotesCount: 1, downvotesCount: 0 };
        expect(computeCodeStatus(codePending)).toBe('pending');

        const codeVerified = { code: 'TEST2', upvotesCount: 3, downvotesCount: 0 };
        expect(computeCodeStatus(codeVerified)).toBe('verified');

        const codeControversial = { code: 'TEST3', upvotesCount: 3, downvotesCount: 2 };
        expect(computeCodeStatus(codeControversial)).toBe('pending');

        const codeDownvoted = { code: 'TEST4', upvotesCount: 0, downvotesCount: 3 };
        expect(computeCodeStatus(codeDownvoted)).toBe('expired');
    });

    it('should toggle and check redeemed status without case sensitivity', () => {
        const list = ['HERPOWER', 'BDWAYNE'];
        expect(isCodeRedeemed('herpower', list)).toBe(true);
        expect(isCodeRedeemed('unknown', list)).toBe(false);

        const afterAdd = toggleRedeemedCode('newcode', list);
        expect(afterAdd).toContain('newcode');
        expect(afterAdd.length).toBe(3);

        const afterRemove = toggleRedeemedCode('herpower', afterAdd);
        expect(afterRemove.map(c => c.toUpperCase())).not.toContain('HERPOWER');
        expect(afterRemove.length).toBe(2);
    });

    it('should categorize codes into verified, pending, and expired lists', () => {
        const mockCodes = [
            { id: '1', code: 'V1', status: 'verified' },
            { id: '2', code: 'P1', status: 'pending', upvotesCount: 1, downvotesCount: 0 },
            { id: '3', code: 'E1', expiresAt: '2020-01-01T00:00:00Z' },
        ];

        const res = processGiftCodesList(mockCodes, {
            redeemedCodes: ['V1'],
            hideRedeemed: false,
        });

        expect(res.verified.length).toBe(1);
        expect(res.pending.length).toBe(1);
        expect(res.expired.length).toBe(1);
        expect(res.totalActiveCount).toBe(2);
        expect(res.unredeemedActiveCount).toBe(1);

        const filtered = processGiftCodesList(mockCodes, {
            redeemedCodes: ['V1'],
            hideRedeemed: true,
        });
        expect(filtered.verified.length).toBe(0); // V1 was hidden
        expect(filtered.pending.length).toBe(1);
    });

    it('should fallback to DEFAULT_GIFT_CODES when empty list is provided', () => {
        const res = processGiftCodesList([]);
        expect(res.totalActiveCount).toBeGreaterThan(0);
        expect(res.verified.length).toBeGreaterThan(0);
        expect(DEFAULT_GIFT_CODES[0].code).toBe('S2SupplyDrop');
        expect(DEFAULT_GIFT_CODES[DEFAULT_GIFT_CODES.length - 1].code).toBe('HERPOWER');
        expect(res.verified[0].code).toBe('S2SupplyDrop');
    });

    it('should sort codes by recency with newly created codes on top', () => {
        const mixedCodes = [
            { id: '1', code: 'OLDER_SUBMISSION', status: 'verified', createdAt: '2026-08-01T10:00:00Z' },
            { id: '2', code: 'NEWEST_SUBMISSION', status: 'verified', createdAt: '2026-09-03T12:00:00Z' },
            { id: '3', code: 'SEED_CODE', status: 'verified' }, // No createdAt
        ];

        const res = processGiftCodesList(mixedCodes);
        expect(res.verified.map(c => c.code)).toEqual([
            'NEWEST_SUBMISSION',
            'OLDER_SUBMISSION',
            'SEED_CODE'
        ]);
    });

    describe('Gift Codes Extension & Official Store Badges', () => {
        it('should have valid official Chrome Web Store URL with secure HTTPS scheme and matching ID', () => {
            expect(CHROME_WEB_STORE_URL).toMatch(/^https:\/\/chromewebstore\.google\.com\/detail\//);
            expect(CHROME_WEB_STORE_URL).toContain('gdalcigjhpllfhmmkaanllongmacogjm');
            expect(CHROME_WEB_STORE_URL).toContain('hl=fr');
        });
    });
});

