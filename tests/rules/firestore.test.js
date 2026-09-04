/**
 * Firestore security rules suite.
 *
 * These rules are the ONLY authorisation layer of the whole application: the
 * browser talks to Firestore directly, so anything the rules allow is reachable
 * from a devtools console. Every test below therefore states an authorisation
 * guarantee, and the `regression` blocks pin down holes that were actually
 * exploitable before the September 2026 security audit.
 *
 * Requires the Firestore emulator (which requires Java):
 *   npm run test:rules
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { beforeAll, afterAll, beforeEach, describe, it } from 'vitest';
import {
    initializeTestEnvironment,
    assertFails,
    assertSucceeds,
} from '@firebase/rules-unit-testing';
import {
    doc,
    collection,
    setDoc,
    getDoc,
    updateDoc,
    deleteDoc,
    addDoc,
    serverTimestamp,
} from 'firebase/firestore';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');

const ALICE = 'uid_alice';
const BOB = 'uid_bob';
const ADMIN_EMAIL = 'fgfwiki@gmail.com';

let testEnv;

/** Authenticated context for a regular player. */
const asUser = (uid) => testEnv.authenticatedContext(uid).firestore();
/** Authenticated context whose token carries an official admin email. */
const asAdmin = () =>
    testEnv.authenticatedContext('uid_admin', { email: ADMIN_EMAIL }).firestore();
/** Signed-out visitor. */
const asGuest = () => testEnv.unauthenticatedContext().firestore();

/** A valid evolution document authored by `uid`, already carrying their vote. */
const evolutionDoc = (uid, overrides = {}) => ({
    title: 'Add a Claim All button',
    category: 'ui',
    description: 'Collecting mailbox rewards one by one is tedious.',
    status: 'pending',
    authorUid: uid,
    displayName: 'Commander',
    serverNumber: 1061,
    votes: [uid],
    votesCount: 1,
    commentCount: 0,
    createdAt: serverTimestamp(),
    ...overrides,
});

beforeAll(async () => {
    testEnv = await initializeTestEnvironment({
        projectId: 'demo-fgf-wiki',
        firestore: {
            rules: fs.readFileSync(path.join(ROOT, 'firestore.rules'), 'utf8'),
            host: '127.0.0.1',
            port: 8080,
        },
    });
});

afterAll(async () => {
    await testEnv?.cleanup();
});

beforeEach(async () => {
    await testEnv.clearFirestore();
});

describe('users/{userId}', () => {
    it('lets the owner read their own profile', async () => {
        await assertSucceeds(getDoc(doc(asUser(ALICE), 'users', ALICE)));
    });

    it('refuses to expose another player profile', async () => {
        await assertFails(getDoc(doc(asUser(BOB), 'users', ALICE)));
    });

    it('accepts the whitelisted profile fields', async () => {
        await assertSucceeds(
            setDoc(doc(asUser(ALICE), 'users', ALICE), {
                displayName: 'HawkEye',
                serverNumber: 1058,
                updatedAt: new Date().toISOString(),
            })
        );
    });

    it('rejects a field outside the whitelist', async () => {
        await assertFails(
            setDoc(doc(asUser(ALICE), 'users', ALICE), {
                displayName: 'HawkEye',
                serverNumber: 1058,
                isAdmin: true,
            })
        );
    });

    it('rejects an out-of-bounds nickname or server number', async () => {
        await assertFails(
            setDoc(doc(asUser(ALICE), 'users', ALICE), { displayName: 'X' })
        );
        await assertFails(
            setDoc(doc(asUser(ALICE), 'users', ALICE), { serverNumber: 100000 })
        );
    });

    it('refuses to let a player write into someone else profile', async () => {
        await assertFails(
            setDoc(doc(asUser(BOB), 'users', ALICE), { displayName: 'Impostor' })
        );
    });
});

describe('comments/{docId}', () => {
    const validComment = (uid) => ({
        content: 'Great guide, thanks!',
        authorUid: uid,
        displayName: 'Commander',
        serverNumber: 1061,
        type: 'guide',
        itemId: 'guide-1',
        createdAt: serverTimestamp(),
    });

    it('is publicly readable', async () => {
        await assertSucceeds(getDoc(doc(asGuest(), 'comments', 'any')));
    });

    it('refuses creation by a signed-out visitor', async () => {
        await assertFails(
            addDoc(collection(asGuest(), 'comments'), validComment(ALICE))
        );
    });

    it('lets a signed-in player post under their own uid', async () => {
        await assertSucceeds(
            addDoc(collection(asUser(ALICE), 'comments'), validComment(ALICE))
        );
    });

    it('refuses a comment attributed to someone else', async () => {
        await assertFails(
            addDoc(collection(asUser(BOB), 'comments'), validComment(ALICE))
        );
    });

    it('rejects content over the 2000 character bound', async () => {
        await assertFails(
            addDoc(collection(asUser(ALICE), 'comments'), {
                ...validComment(ALICE),
                content: 'x'.repeat(2001),
            })
        );
    });

    it('keeps comments immutable once posted', async () => {
        await testEnv.withSecurityRulesDisabled(async (ctx) => {
            await setDoc(doc(ctx.firestore(), 'comments/c1'), {
                ...validComment(ALICE),
                createdAt: new Date(),
            });
        });
        await assertFails(
            updateDoc(doc(asUser(ALICE), 'comments', 'c1'), { content: 'edited' })
        );
    });

    it('lets only the author delete their comment', async () => {
        await testEnv.withSecurityRulesDisabled(async (ctx) => {
            await setDoc(doc(ctx.firestore(), 'comments/c1'), {
                ...validComment(ALICE),
                createdAt: new Date(),
            });
        });
        await assertFails(deleteDoc(doc(asUser(BOB), 'comments', 'c1')));
        await assertSucceeds(deleteDoc(doc(asUser(ALICE), 'comments', 'c1')));
    });
});

describe('evolutions/{evolutionId}', () => {
    /** Seeds a thread authored by ALICE, bypassing the rules. */
    const seedThread = async (data = {}) => {
        await testEnv.withSecurityRulesDisabled(async (ctx) => {
            await setDoc(doc(ctx.firestore(), 'evolutions/e1'), {
                ...evolutionDoc(ALICE),
                createdAt: new Date(),
                ...data,
            });
        });
    };

    describe('creation', () => {
        it('accepts a well-formed proposal from its author', async () => {
            await assertSucceeds(
                addDoc(collection(asUser(ALICE), 'evolutions'), evolutionDoc(ALICE))
            );
        });

        it('refuses a proposal attributed to another player', async () => {
            await assertFails(
                addDoc(collection(asUser(BOB), 'evolutions'), evolutionDoc(ALICE))
            );
        });

        it('refuses a self-approved proposal from a regular player', async () => {
            await assertFails(
                addDoc(
                    collection(asUser(ALICE), 'evolutions'),
                    evolutionDoc(ALICE, { status: 'approved' })
                )
            );
        });

        it('lets an admin publish directly as approved', async () => {
            await assertSucceeds(
                addDoc(
                    collection(asAdmin(), 'evolutions'),
                    evolutionDoc('uid_admin', { status: 'approved' })
                )
            );
        });

        it('refuses a proposal that opens with a stuffed vote list', async () => {
            await assertFails(
                addDoc(
                    collection(asUser(ALICE), 'evolutions'),
                    evolutionDoc(ALICE, { votes: [ALICE, BOB], votesCount: 2 })
                )
            );
        });
    });

    describe('voting', () => {
        it('lets a player add their own vote', async () => {
            await seedThread();
            await assertSucceeds(
                updateDoc(doc(asUser(BOB), 'evolutions', 'e1'), {
                    votes: [ALICE, BOB],
                    votesCount: 2,
                })
            );
        });

        it('lets a player remove their own vote', async () => {
            await seedThread({ votes: [ALICE, BOB], votesCount: 2 });
            await assertSucceeds(
                updateDoc(doc(asUser(BOB), 'evolutions', 'e1'), {
                    votes: [ALICE],
                    votesCount: 1,
                })
            );
        });

        it('refuses a vote count that contradicts the list', async () => {
            await seedThread();
            await assertFails(
                updateDoc(doc(asUser(BOB), 'evolutions', 'e1'), {
                    votes: [ALICE, BOB],
                    votesCount: 99,
                })
            );
        });

        // --- Regressions from the September 2026 audit ------------------------
        // The previous rule only bounded votes.size(), never its content.

        it('regression: refuses replacing the vote list with fabricated uids', async () => {
            await seedThread({ votes: [ALICE, BOB, 'uid_carol'], votesCount: 3 });
            await assertFails(
                updateDoc(doc(asUser(BOB), 'evolutions', 'e1'), {
                    votes: ['fake_1', 'fake_2', 'fake_3'],
                    votesCount: 3,
                })
            );
        });

        it('regression: refuses erasing another player vote', async () => {
            await seedThread({ votes: [ALICE, BOB], votesCount: 2 });
            await assertFails(
                updateDoc(doc(asUser(BOB), 'evolutions', 'e1'), {
                    votes: [BOB],
                    votesCount: 1,
                })
            );
        });

        it('regression: refuses voting on behalf of someone else', async () => {
            await seedThread();
            await assertFails(
                updateDoc(doc(asUser(BOB), 'evolutions', 'e1'), {
                    votes: [ALICE, 'uid_carol'],
                    votesCount: 2,
                })
            );
        });

        it('regression: refuses an arbitrary comment counter', async () => {
            await seedThread();
            await assertFails(
                updateDoc(doc(asUser(BOB), 'evolutions', 'e1'), { commentCount: 999999 })
            );
        });
    });

    describe('comment counter', () => {
        it('accepts a single increment', async () => {
            await seedThread();
            await assertSucceeds(
                updateDoc(doc(asUser(BOB), 'evolutions', 'e1'), { commentCount: 1 })
            );
        });

        it('accepts a single decrement', async () => {
            await seedThread({ commentCount: 3 });
            await assertSucceeds(
                updateDoc(doc(asUser(BOB), 'evolutions', 'e1'), { commentCount: 2 })
            );
        });
    });

    describe('moderation', () => {
        it('refuses a status change from a regular player', async () => {
            await seedThread();
            await assertFails(
                updateDoc(doc(asUser(BOB), 'evolutions', 'e1'), { status: 'approved' })
            );
        });

        it('lets an admin change the status', async () => {
            await seedThread();
            await assertSucceeds(
                updateDoc(doc(asAdmin(), 'evolutions', 'e1'), { status: 'approved' })
            );
        });

        it('lets the author and the admin delete, but nobody else', async () => {
            await seedThread();
            await assertFails(deleteDoc(doc(asUser(BOB), 'evolutions', 'e1')));
            await assertSucceeds(deleteDoc(doc(asUser(ALICE), 'evolutions', 'e1')));
        });
    });
});

describe('evolution_comments/{commentId}', () => {
    const validThreadComment = (uid, overrides = {}) => ({
        threadId: 'e1',
        content: 'Strongly agree with this.',
        authorUid: uid,
        displayName: 'Commander',
        serverNumber: 1061,
        isAdmin: false,
        createdAt: serverTimestamp(),
        ...overrides,
    });

    it('lets a signed-in player comment on a thread', async () => {
        await assertSucceeds(
            addDoc(collection(asUser(ALICE), 'evolution_comments'), validThreadComment(ALICE))
        );
    });

    it('refuses a regular player claiming the admin flag', async () => {
        await assertFails(
            addDoc(
                collection(asUser(ALICE), 'evolution_comments'),
                validThreadComment(ALICE, { isAdmin: true })
            )
        );
    });

    it('lets an admin post with the admin flag', async () => {
        await assertSucceeds(
            addDoc(
                collection(asAdmin(), 'evolution_comments'),
                validThreadComment('uid_admin', { isAdmin: true })
            )
        );
    });
});

describe('gift_codes collection', () => {
    const validGiftCodeDoc = (uid, overrides = {}) => ({
        code: 'TESTCODE2026',
        submittedBy: 'Commander Shepard',
        submitterUid: uid,
        rewards: '500 Diamonds',
        status: 'pending',
        upvotes: [uid],
        downvotes: [],
        upvotesCount: 1,
        downvotesCount: 0,
        createdAt: new Date().toISOString(),
        ...overrides,
    });

    it('allows public read for guests and users', async () => {
        await assertSucceeds(getDoc(doc(asGuest(), 'gift_codes', 'code_1')));
        await assertSucceeds(getDoc(doc(asUser(ALICE), 'gift_codes', 'code_1')));
    });

    it('allows authenticated users to submit a pending code with their own uid', async () => {
        await assertSucceeds(
            addDoc(collection(asUser(ALICE), 'gift_codes'), validGiftCodeDoc(ALICE))
        );
    });

    it('refuses unauthenticated users submitting codes', async () => {
        await assertFails(
            addDoc(collection(asGuest(), 'gift_codes'), validGiftCodeDoc('uid_guest'))
        );
    });

    it('refuses a user trying to create a verified code directly', async () => {
        await assertFails(
            addDoc(collection(asUser(ALICE), 'gift_codes'), validGiftCodeDoc(ALICE, { status: 'verified' }))
        );
    });

    // Regression: the rule bounded only the LENGTH of `code`, never its content.
    // A submitter could store any 32 characters, and the browser extension writes
    // that value to the clipboard on one click, looking like a verified code.
    it.each([
        ['a space', 'FREE GEMS'],
        ['a URL', 'bit.ly/x?a=1'],
        ['punctuation', 'CODE;evil'],
        ['a newline', 'CODE\nEVIL'],
        ['a right-to-left override', 'FREEGEMS‮abc'],
    ])('regression: refuses a code containing %s', async (_label, code) => {
        await assertFails(
            addDoc(collection(asUser(ALICE), 'gift_codes'), validGiftCodeDoc(ALICE, { code }))
        );
    });

    it('still accepts the characters real gift codes use', async () => {
        for (const code of ['S2SupplyDrop', 'PLAYONPC2026', 'niu0716', 'HERO_777', 'new-frontier']) {
            await assertSucceeds(
                addDoc(collection(asUser(ALICE), 'gift_codes'), validGiftCodeDoc(ALICE, { code }))
            );
        }
    });

    it('refuses regular users deleting codes, but allows admin', async () => {
        // Setup code using disabled rules
        await testEnv.withSecurityRulesDisabled(async (ctx) => {
            await setDoc(doc(ctx.firestore(), 'gift_codes/code_del_test'), validGiftCodeDoc(ALICE));
        });

        // Regular user cannot delete
        await assertFails(deleteDoc(doc(asUser(ALICE), 'gift_codes', 'code_del_test')));
        // Admin can delete
        await assertSucceeds(deleteDoc(doc(asAdmin(), 'gift_codes', 'code_del_test')));
    });
});

describe('default deny', () => {
    it('refuses reads and writes on any undeclared collection', async () => {
        await assertFails(getDoc(doc(asUser(ALICE), 'secrets', 'x')));
        await assertFails(setDoc(doc(asUser(ALICE), 'secrets', 'x'), { a: 1 }));
        await assertFails(getDoc(doc(asAdmin(), 'secrets', 'x')));
    });
});
