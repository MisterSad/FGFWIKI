import { describe, it, expect } from 'vitest';
import { evaluateAudit } from '../scripts/lib/auditReport.js';

/**
 * The audit gate decides whether CI passes, so its own behaviour is pinned here.
 * The rule that matters: it must fail on real findings and never on an outage —
 * the endpoint returned 503 once already, turning main red for a reason that had
 * nothing to do with the code.
 */
const report = (vulnerabilities, total = 334) => ({
    metadata: { vulnerabilities, dependencies: { total } },
});

const clean = { info: 0, low: 0, moderate: 0, high: 0, critical: 0, total: 0 };

describe('dependency audit gate', () => {
    it('passes a clean tree', () => {
        expect(evaluateAudit(report(clean)).ok).toBe(true);
    });

    it('fails on a high finding', () => {
        const verdict = evaluateAudit(report({ ...clean, high: 1, total: 1 }));
        expect(verdict.ok).toBe(false);
        expect(verdict.annotation).toBe('error');
    });

    it('fails on a critical finding', () => {
        expect(evaluateAudit(report({ ...clean, critical: 1, total: 1 })).ok).toBe(false);
    });

    it('lets moderate and low through, since Dependabot already raises those', () => {
        const verdict = evaluateAudit(report({ ...clean, moderate: 4, low: 9, total: 13 }));
        expect(verdict.ok).toBe(true);
        expect(verdict.annotation).toBeUndefined();
    });

    it('reports the counts it acted on', () => {
        expect(evaluateAudit(report({ ...clean, moderate: 2, total: 2 })).message)
            .toContain('2 moderate');
    });

    // Regression: `npm audit` exits non-zero on a 503 too. Treating that as a
    // finding blocked an unrelated push to main.
    it.each([
        ['no report at all', null],
        ['an error payload', { error: 'Service Unavailable' }],
        ['a report without metadata', { auditReportVersion: 2 }],
    ])('warns but passes when npm returned %s', (_label, payload) => {
        const verdict = evaluateAudit(payload);
        expect(verdict.ok).toBe(true);
        expect(verdict.annotation).toBe('warning');
    });
});
