/**
 * Decision logic for the dependency audit gate, kept pure so it can be tested
 * without a network round-trip. The I/O lives in scripts/check-audit.js.
 */

/**
 * @typedef {{ ok: boolean, message: string, annotation?: 'warning'|'error' }} AuditVerdict
 */

/**
 * Decide whether an `npm audit --json` report should fail the build.
 *
 * A missing report means npm could not reach the advisory endpoint, which must
 * never block a build: an outage has nothing to do with the code under review,
 * and a gate that cries wolf gets ignored or removed.
 *
 * @param {object|null} report Parsed `npm audit --json` output, or null.
 * @returns {AuditVerdict}
 */
export function evaluateAudit(report) {
    const counts = report?.metadata?.vulnerabilities;

    if (!counts) {
        return {
            ok: true,
            annotation: 'warning',
            message: 'npm audit could not reach the advisory endpoint; dependency gate skipped for this run.',
        };
    }

    const critical = counts.critical || 0;
    const high = counts.high || 0;
    const summary =
        `Audit: ${critical} critical, ${high} high, ` +
        `${counts.moderate || 0} moderate, ${counts.low || 0} low ` +
        `(${report.metadata.dependencies?.total ?? '?'} dependencies).`;

    if (critical + high > 0) {
        return {
            ok: false,
            annotation: 'error',
            message: `${summary} High or critical vulnerabilities found. Run \`npm audit\` for details.`,
        };
    }

    return { ok: true, message: summary };
}
