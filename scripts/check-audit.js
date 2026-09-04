/**
 * Dependency audit gate for CI.
 *
 * `npm audit` exits non-zero for two very different reasons: it found
 * vulnerabilities, or it could not reach npm's advisory endpoint. Only the first
 * should ever fail a build — an outage blocking an unrelated hotfix is noise,
 * and noise trains people to ignore the gate. So we parse the report rather than
 * trusting the exit code; the decision itself lives in scripts/lib/auditReport.js.
 *
 * npm already retries internally (an outage costs it ~5 minutes before giving
 * up), so there is no retry loop here — just a hard ceiling, because a gate
 * nobody is willing to wait for is a gate that gets deleted.
 *
 *   npm run audit:check
 */
import { execFileSync } from 'child_process';
import { evaluateAudit } from './lib/auditReport.js';

const TIMEOUT_MS = 90_000;

/** @returns {object|null} The parsed report, or null when npm could not produce one. */
function runAudit() {
    let stdout;

    try {
        stdout = execFileSync('npm', ['audit', '--json'], {
            encoding: 'utf8',
            stdio: ['ignore', 'pipe', 'ignore'],
            timeout: TIMEOUT_MS,
            maxBuffer: 32 * 1024 * 1024,
        });
    } catch (err) {
        // A non-zero exit is expected when vulnerabilities exist — the report is
        // still on stdout. Only a missing or unparsable report means "could not run".
        stdout = err.stdout || '';
    }

    try {
        return JSON.parse(stdout);
    } catch {
        return null;
    }
}

const verdict = evaluateAudit(runAudit());

console.log(verdict.annotation ? `::${verdict.annotation}::${verdict.message}` : verdict.message);
process.exit(verdict.ok ? 0 : 1);
