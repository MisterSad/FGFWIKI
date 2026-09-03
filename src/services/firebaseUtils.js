import { doc, getDoc, setDoc, updateDoc, collection, addDoc, runTransaction, query, orderBy, where, deleteDoc, onSnapshot, serverTimestamp, getDocs, arrayUnion, arrayRemove, increment } from "firebase/firestore";
import { db } from "./firebase";
import { DEFAULT_GIFT_CODES, sanitizeGiftCode } from "../lib/giftCodes";

/**
 * Save configuration data for a specific tool for a specific user.
 * 
 * @param {string} uid User ID
 * @param {string} toolId Unique identifier for the tool (e.g. 'buildTime')
 * @param {object} data The configuration data to save
 */
export const saveUserToolData = async (uid, toolId, data) => {
    if (!uid) return;

    try {
        const docRef = doc(db, "users", uid);

        // We use merge: true to avoid overwriting other tools
        await setDoc(docRef, {
            tools: {
                [toolId]: data
            },
            lastUpdated: new Date().toISOString()
        }, { merge: true });

    } catch (error) {
        console.error("Error saving tool data: ", error);
    }
};

/**
 * Load configuration data for a specific tool for a specific user.
 * 
 * @param {string} uid User ID
 * @param {string} toolId Unique identifier for the tool
 * @returns {Promise<object|null>} The saved configuration, or null if it doesn't exist
 */
export const loadUserToolData = async (uid, toolId) => {
    if (!uid) return null;

    try {
        const docRef = doc(db, "users", uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const data = docSnap.data();
            if (data.tools && data.tools[toolId]) {
                return data.tools[toolId];
            }
        }
        return null;
    } catch (error) {
        console.error("Error loading tool data: ", error);
        return null;
    }
};

/**
 * Load the public profile (nickname + server number) of a user.
 *
 * @param {string} uid User ID
 * @returns {Promise<{displayName: string, serverNumber: number}|null>}
 */
export const getUserProfile = async (uid) => {
    if (!db || !uid) return null;
    try {
        const docRef = doc(db, "users", uid);
        const docSnap = await getDoc(docRef);
        const data = docSnap.exists() ? docSnap.data() : {};
        if (typeof data.displayName !== 'string' || typeof data.serverNumber !== 'number') {
            return null;
        }
        return { displayName: data.displayName, serverNumber: data.serverNumber };
    } catch (error) {
        console.error("Error loading user profile: ", error);
        return null;
    }
};

/**
 * Save (or update) the public profile of a user.
 *
 * @param {string} uid User ID
 * @param {{displayName: string, serverNumber: number}} profile
 */
export const saveUserProfile = async (uid, { displayName, serverNumber }) => {
    if (!db || !uid) return;
    try {
        const docRef = doc(db, "users", uid);
        await setDoc(docRef, {
            displayName,
            serverNumber,
            updatedAt: new Date().toISOString()
        }, { merge: true });
    } catch (error) {
        console.error("Error saving user profile: ", error);
        throw error;
    }
};

/**
 * Subscribe to the comments of a news article or guide (live updates).
 *
 * @param {'news'|'guide'} type
 * @param {string} itemId
 * @param {(comments: Array) => void} onData Called with the list, newest last.
 * @returns {() => void} Unsubscribe function.
 */
export const subscribeComments = (type, itemId, onData) => {
    if (!db) {
        // Local dev without Firebase: report an empty list asynchronously.
        Promise.resolve().then(() => onData([]));
        return () => {};
    }
    const q = query(
        collection(db, "comments"),
        where("type", "==", type),
        where("itemId", "==", itemId),
        orderBy("createdAt", "asc")
    );
    return onSnapshot(q, (snapshot) => {
        const comments = snapshot.docs.map((docSnap) => ({
            id: docSnap.id,
            ...docSnap.data(),
        }));
        onData(comments);
    }, (error) => {
        console.error("Error subscribing to comments: ", error);
        onData([]);
    });
};

/**
 * Post a comment on a news article or guide.
 *
 * @param {'news'|'guide'} type
 * @param {string} itemId
 * @param {string} content
 * @param {{displayName: string, serverNumber: number}} profile
 * @param {string} uid
 */
export const addComment = async (type, itemId, content, profile, uid) => {
    if (!db || !uid || !profile) return;
    try {
        await addDoc(collection(db, "comments"), {
            content,
            authorUid: uid,
            displayName: profile.displayName,
            serverNumber: profile.serverNumber,
            type,
            itemId,
            createdAt: serverTimestamp(),
        });
    } catch (error) {
        console.error("Error posting comment: ", error);
        throw error;
    }
};

/**
 * Delete one of the current user's comments.
 *
 * @param {string} commentId
 */
export const deleteComment = async (commentId) => {
    if (!db) return;
    try {
        await deleteDoc(doc(db, "comments", commentId));
    } catch (error) {
        console.error("Error deleting comment: ", error);
        throw error;
    }
};

// ==========================================
// GAME EVOLUTIONS & FEEDBACK SYSTEM
// ==========================================

const SEED_EVOLUTIONS = [];

/**
 * Subscribe to all evolution threads (live updates).
 *
 * @param {(threads: Array) => void} onData
 * @returns {() => void} Unsubscribe function
 */
export const subscribeEvolutionThreads = (onData) => {
    if (!db) {
        const loadLocal = () => {
            const stored = localStorage.getItem('fgf_evolutions_list');
            if (!stored) {
                localStorage.setItem('fgf_evolutions_list', JSON.stringify([]));
                onData([]);
            } else {
                try {
                    onData(JSON.parse(stored));
                } catch {
                    onData([]);
                }
            }
        };
        loadLocal();
        const handler = () => loadLocal();
        window.addEventListener('storage_evolutions_updated', handler);
        return () => window.removeEventListener('storage_evolutions_updated', handler);
    }

    const colRef = collection(db, "evolutions");
    const q = query(colRef, orderBy("createdAt", "desc"));
    return onSnapshot(q, (snapshot) => {
        const list = snapshot.docs.map((docSnap) => {
            const data = docSnap.data();
            return {
                id: docSnap.id,
                ...data,
                votesCount: typeof data.votesCount === 'number' ? data.votesCount : (Array.isArray(data.votes) ? data.votes.length : 0),
                commentCount: typeof data.commentCount === 'number' ? data.commentCount : 0,
            };
        });
        onData(list);
    }, (error) => {
        console.error("Error subscribing to evolutions: ", error);
        onData([]);
    });
};

/**
 * Add a new evolution thread.
 *
 * @param {{title: string, category: string, description: string, displayName?: string, serverNumber?: number|string}} threadData
 * @param {string} uid
 * @param {boolean} isAdmin
 * @returns {Promise<string>} Created thread ID
 */
export const addEvolutionThread = async ({ title, category, description, displayName, serverNumber }, uid, isAdmin = false) => {
    if (!uid) throw new Error("Authentication required");
    const authorName = (displayName || '').trim() || 'Commander';
    // Callers pass the raw form value, which is a string, but a number is just as
    // valid a caller contract — String() makes both paths explicit rather than
    // relying on parseInt coercing whatever it is handed.
    const serverNum = parseInt(String(serverNumber), 10) || 1;

    const newThread = {
        title: title.trim(),
        category: category || 'general',
        description: description.trim(),
        status: isAdmin ? 'approved' : 'pending',
        authorUid: uid,
        displayName: authorName,
        serverNumber: serverNum,
        votes: [uid],
        votesCount: 1,
        commentCount: 0,
        createdAt: new Date().toISOString(),
    };

    if (!db) {
        const stored = localStorage.getItem('fgf_evolutions_list');
        const list = stored ? JSON.parse(stored) : [];
        const threadWithId = { ...newThread, id: `local-evo-${Date.now()}` };
        list.unshift(threadWithId);
        localStorage.setItem('fgf_evolutions_list', JSON.stringify(list));
        window.dispatchEvent(new Event('storage_evolutions_updated'));
        return threadWithId.id;
    }

    try {
        const docRef = await addDoc(collection(db, "evolutions"), {
            ...newThread,
            createdAt: serverTimestamp(),
        });
        return docRef.id;
    } catch (error) {
        console.error("Error adding evolution thread: ", error);
        throw error;
    }
};

/**
 * Toggle user's vote on an evolution thread.
 *
 * @param {string} threadId
 * @param {string} uid
 */
export const toggleVoteEvolution = async (threadId, uid) => {
    if (!uid) throw new Error("Authentication required");

    if (!db) {
        const stored = localStorage.getItem('fgf_evolutions_list');
        const list = stored ? JSON.parse(stored) : [...SEED_EVOLUTIONS];
        const index = list.findIndex(t => t.id === threadId);
        if (index !== -1) {
            const thread = list[index];
            const currentVotes = Array.isArray(thread.votes) ? thread.votes : [];
            const hasVoted = currentVotes.includes(uid);
            const newVotes = hasVoted ? currentVotes.filter(id => id !== uid) : [...currentVotes, uid];
            list[index] = {
                ...thread,
                votes: newVotes,
                votesCount: newVotes.length,
            };
            localStorage.setItem('fgf_evolutions_list', JSON.stringify(list));
            window.dispatchEvent(new Event('storage_evolutions_updated'));
        }
        return;
    }

    try {
        const threadRef = doc(db, "evolutions", threadId);
        await runTransaction(db, async (tx) => {
            const docSnap = await tx.get(threadRef);
            if (!docSnap.exists()) return;
            const data = docSnap.data();
            const currentVotes = Array.isArray(data.votes) ? data.votes : [];
            const hasVoted = currentVotes.includes(uid);
            if (hasVoted) {
                tx.update(threadRef, {
                    votes: arrayRemove(uid),
                    votesCount: increment(-1),
                });
            } else {
                tx.update(threadRef, {
                    votes: arrayUnion(uid),
                    votesCount: increment(1),
                });
            }
        });
    } catch (error) {
        console.error("Error toggling evolution vote: ", error);
        throw error;
    }
};

/**
 * Admin action: update evolution thread status.
 *
 * @param {string} threadId
 * @param {'pending'|'approved'|'in_progress'|'implemented'|'rejected'} newStatus
 */
export const updateEvolutionStatus = async (threadId, newStatus) => {
    if (!db) {
        const stored = localStorage.getItem('fgf_evolutions_list');
        const list = stored ? JSON.parse(stored) : [...SEED_EVOLUTIONS];
        const index = list.findIndex(t => t.id === threadId);
        if (index !== -1) {
            list[index] = { ...list[index], status: newStatus };
            localStorage.setItem('fgf_evolutions_list', JSON.stringify(list));
            window.dispatchEvent(new Event('storage_evolutions_updated'));
        }
        return;
    }

    try {
        const docRef = doc(db, "evolutions", threadId);
        await updateDoc(docRef, { status: newStatus, updatedAt: serverTimestamp() });
    } catch (error) {
        console.error("Error updating evolution status: ", error);
        throw error;
    }
};

/**
 * Delete an evolution thread (admin or author).
 *
 * @param {string} threadId
 */
export const deleteEvolutionThread = async (threadId) => {
    if (!db) {
        const stored = localStorage.getItem('fgf_evolutions_list');
        const list = stored ? JSON.parse(stored) : [...SEED_EVOLUTIONS];
        const filtered = list.filter(t => t.id !== threadId);
        localStorage.setItem('fgf_evolutions_list', JSON.stringify(filtered));
        window.dispatchEvent(new Event('storage_evolutions_updated'));
        return;
    }

    try {
        await deleteDoc(doc(db, "evolutions", threadId));
    } catch (error) {
        console.error("Error deleting evolution thread: ", error);
        throw error;
    }
};

/**
 * Subscribe to comments for a specific evolution thread.
 *
 * @param {string} threadId
 * @param {(comments: Array) => void} onData
 * @returns {() => void} Unsubscribe function
 */
export const subscribeEvolutionComments = (threadId, onData) => {
    if (!db) {
        const key = `fgf_evo_comments_${threadId}`;
        const loadLocal = () => {
            const stored = localStorage.getItem(key);
            onData(stored ? JSON.parse(stored) : []);
        };
        loadLocal();
        const handler = () => loadLocal();
        window.addEventListener(`storage_evo_comments_${threadId}`, handler);
        return () => window.removeEventListener(`storage_evo_comments_${threadId}`, handler);
    }

    const q = query(
        collection(db, "evolution_comments"),
        where("threadId", "==", threadId),
        orderBy("createdAt", "asc")
    );
    return onSnapshot(q, (snapshot) => {
        const comments = snapshot.docs.map((docSnap) => ({
            id: docSnap.id,
            ...docSnap.data(),
        }));
        onData(comments);
    }, (error) => {
        console.error("Error subscribing to evolution comments: ", error);
        onData([]);
    });
};

/**
 * Fetch comments once for an evolution thread (useful for report exports).
 * 
 * @param {string} threadId
 * @returns {Promise<Array>}
 */
export const fetchEvolutionComments = async (threadId) => {
    if (!db) {
        const key = `fgf_evo_comments_${threadId}`;
        const stored = localStorage.getItem(key);
        return stored ? JSON.parse(stored) : [];
    }

    try {
        const q = query(
            collection(db, "evolution_comments"),
            where("threadId", "==", threadId),
            orderBy("createdAt", "asc")
        );
        const snapshot = await getDocs(q);
        return snapshot.docs.map((docSnap) => ({
            id: docSnap.id,
            ...docSnap.data(),
        }));
    } catch (error) {
        console.error("Error fetching evolution comments:", error);
        return [];
    }
};

/**
 * Add a comment to an evolution thread.
 *
 * @param {string} threadId
 * @param {string} content
 * @param {{displayName: string, serverNumber: number}} profile
 * @param {string} uid
 * @param {boolean} isAdmin
 */
export const addEvolutionComment = async (threadId, content, profile, uid, isAdmin = false) => {
    if (!uid || !profile) return;
    const newComment = {
        threadId,
        content: content.trim(),
        authorUid: uid,
        displayName: profile.displayName || 'Commander',
        serverNumber: profile.serverNumber || 1,
        isAdmin: !!isAdmin,
        createdAt: new Date().toISOString(),
    };

    if (!db) {
        const key = `fgf_evo_comments_${threadId}`;
        const stored = localStorage.getItem(key);
        const list = stored ? JSON.parse(stored) : [];
        list.push({ ...newComment, id: `local-comm-${Date.now()}` });
        localStorage.setItem(key, JSON.stringify(list));
        window.dispatchEvent(new Event(`storage_evo_comments_${threadId}`));

        // Update commentCount on thread
        const storedThreads = localStorage.getItem('fgf_evolutions_list');
        if (storedThreads) {
            const tList = JSON.parse(storedThreads);
            const idx = tList.findIndex(t => t.id === threadId);
            if (idx !== -1) {
                tList[idx].commentCount = (tList[idx].commentCount || 0) + 1;
                localStorage.setItem('fgf_evolutions_list', JSON.stringify(tList));
                window.dispatchEvent(new Event('storage_evolutions_updated'));
            }
        }
        return;
    }

    try {
        await addDoc(collection(db, "evolution_comments"), {
            ...newComment,
            createdAt: serverTimestamp(),
        });
        const threadRef = doc(db, "evolutions", threadId);
        await updateDoc(threadRef, {
            commentCount: increment(1),
        });
    } catch (error) {
        console.error("Error adding evolution comment: ", error);
        throw error;
    }
};

/**
 * Delete an evolution comment.
 *
 * @param {string} threadId
 * @param {string} commentId
 */
export const deleteEvolutionComment = async (threadId, commentId) => {
    if (!db) {
        const key = `fgf_evo_comments_${threadId}`;
        const stored = localStorage.getItem(key);
        if (stored) {
            const list = JSON.parse(stored);
            const filtered = list.filter(c => c.id !== commentId);
            localStorage.setItem(key, JSON.stringify(filtered));
            window.dispatchEvent(new Event(`storage_evo_comments_${threadId}`));

            const storedThreads = localStorage.getItem('fgf_evolutions_list');
            if (storedThreads) {
                const tList = JSON.parse(storedThreads);
                const idx = tList.findIndex(t => t.id === threadId);
                if (idx !== -1) {
                    tList[idx].commentCount = Math.max(0, (tList[idx].commentCount || 1) - 1);
                    localStorage.setItem('fgf_evolutions_list', JSON.stringify(tList));
                    window.dispatchEvent(new Event('storage_evolutions_updated'));
                }
            }
        }
        return;
    }

    try {
        await deleteDoc(doc(db, "evolution_comments", commentId));
        const threadRef = doc(db, "evolutions", threadId);
        await updateDoc(threadRef, {
            commentCount: increment(-1),
        });
    } catch (error) {
        console.error("Error deleting evolution comment: ", error);
        throw error;
    }
};

// ==========================================
// GIFT CODES & COMMUNITY VOTING SYSTEM
// ==========================================

/**
 * Subscribe to the live list of gift codes.
 *
 * @param {(codes: Array<object>) => void} onData
 * @returns {() => void} Unsubscribe function
 */
export const subscribeGiftCodes = (onData) => {
    if (!db) {
        const loadLocal = () => {
            const stored = localStorage.getItem('fgf_gift_codes_list');
            if (!stored) {
                localStorage.setItem('fgf_gift_codes_list', JSON.stringify(DEFAULT_GIFT_CODES));
                onData(DEFAULT_GIFT_CODES);
            } else {
                try {
                    const parsed = JSON.parse(stored);
                    onData(Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_GIFT_CODES);
                } catch {
                    onData(DEFAULT_GIFT_CODES);
                }
            }
        };
        loadLocal();
        const handler = () => loadLocal();
        window.addEventListener('storage_gift_codes_updated', handler);
        return () => window.removeEventListener('storage_gift_codes_updated', handler);
    }

    const colRef = collection(db, "gift_codes");
    const q = query(colRef, orderBy("createdAt", "desc"));
    return onSnapshot(q, (snapshot) => {
        if (snapshot.empty) {
            onData(DEFAULT_GIFT_CODES);
            return;
        }
        const list = snapshot.docs.map((docSnap) => {
            const data = docSnap.data();
            const codeString = typeof data.code === 'string' ? data.code : '';
            return {
                id: docSnap.id,
                code: codeString,
                ...data,
                upvotesCount: typeof data.upvotesCount === 'number' ? data.upvotesCount : (Array.isArray(data.upvotes) ? data.upvotes.length : 0),
                downvotesCount: typeof data.downvotesCount === 'number' ? data.downvotesCount : (Array.isArray(data.downvotes) ? data.downvotes.length : 0),
            };
        });

        // Ensure default seed codes remain available
        const firestoreCodeNames = new Set(list.map(item => (item.code || '').toUpperCase()));
        const missingSeeds = DEFAULT_GIFT_CODES.filter(seed => !firestoreCodeNames.has(seed.code.toUpperCase()));

        onData([...list, ...missingSeeds]);
    }, (error) => {
        console.error("Error subscribing to gift codes: ", error);
        onData(DEFAULT_GIFT_CODES);
    });
};

/**
 * Submit a new community gift code proposal.
 *
 * @param {{ code: string, submittedBy?: string, rewards?: string }} payload
 * @param {string} uid
 * @returns {Promise<string>}
 */
export const submitGiftCode = async ({ code, submittedBy, rewards }, uid) => {
    if (!uid) throw new Error("Authentication required");
    const cleanCode = sanitizeGiftCode(code);
    if (!cleanCode || cleanCode.length < 2 || cleanCode.length > 32) {
        throw new Error("Invalid gift code format");
    }

    const authorName = (submittedBy || '').trim().slice(0, 40) || 'Commander';
    const cleanRewards = (rewards || '').trim().slice(0, 100);

    const newCodeDoc = {
        code: cleanCode,
        submittedBy: authorName,
        submitterUid: uid,
        rewards: cleanRewards,
        status: 'pending',
        upvotes: [uid],
        downvotes: [],
        upvotesCount: 1,
        downvotesCount: 0,
        createdAt: new Date().toISOString(),
    };

    if (!db) {
        const stored = localStorage.getItem('fgf_gift_codes_list');
        let list;
        try {
            list = stored ? JSON.parse(stored) : [...DEFAULT_GIFT_CODES];
        } catch {
            list = [...DEFAULT_GIFT_CODES];
        }
        const docWithId = { ...newCodeDoc, id: `local-code-${Date.now()}` };
        list.unshift(docWithId);
        localStorage.setItem('fgf_gift_codes_list', JSON.stringify(list));
        window.dispatchEvent(new Event('storage_gift_codes_updated'));
        return docWithId.id;
    }

    try {
        const docRef = await addDoc(collection(db, "gift_codes"), {
            ...newCodeDoc,
            createdAt: serverTimestamp(),
        });
        return docRef.id;
    } catch (error) {
        console.error("Error submitting gift code: ", error);
        throw error;
    }
};

/**
 * Vote on a gift code (upvote or downvote).
 *
 * @param {string} codeId
 * @param {'up'|'down'} voteType
 * @param {string} uid
 */
export const voteGiftCode = async (codeId, voteType, uid) => {
    if (!uid) throw new Error("Authentication required");

    if (!db) {
        const stored = localStorage.getItem('fgf_gift_codes_list');
        const list = stored ? JSON.parse(stored) : [...DEFAULT_GIFT_CODES];
        const idx = list.findIndex(c => c.id === codeId);
        if (idx !== -1) {
            const item = list[idx];
            let upvotes = Array.isArray(item.upvotes) ? [...item.upvotes] : [];
            let downvotes = Array.isArray(item.downvotes) ? [...item.downvotes] : [];

            if (voteType === 'up') {
                if (upvotes.includes(uid)) {
                    upvotes = upvotes.filter(id => id !== uid);
                } else {
                    upvotes.push(uid);
                    downvotes = downvotes.filter(id => id !== uid);
                }
            } else if (voteType === 'down') {
                if (downvotes.includes(uid)) {
                    downvotes = downvotes.filter(id => id !== uid);
                } else {
                    downvotes.push(uid);
                    upvotes = upvotes.filter(id => id !== uid);
                }
            }

            item.upvotes = upvotes;
            item.upvotesCount = upvotes.length;
            item.downvotes = downvotes;
            item.downvotesCount = downvotes.length;

            if (item.status === 'pending') {
                if (item.upvotesCount >= 3 && (item.upvotesCount - item.downvotesCount) >= 2) {
                    item.status = 'verified';
                } else if (item.downvotesCount >= 3 && (item.downvotesCount - item.upvotesCount) >= 2) {
                    item.status = 'expired';
                }
            }

            list[idx] = item;
            localStorage.setItem('fgf_gift_codes_list', JSON.stringify(list));
            window.dispatchEvent(new Event('storage_gift_codes_updated'));
        }
        return;
    }

    try {
        const codeRef = doc(db, "gift_codes", codeId);
        await runTransaction(db, async (tx) => {
            const snap = await tx.get(codeRef);
            if (!snap.exists()) return;
            const data = snap.data();

            let upvotes = Array.isArray(data.upvotes) ? [...data.upvotes] : [];
            let downvotes = Array.isArray(data.downvotes) ? [...data.downvotes] : [];

            if (voteType === 'up') {
                if (upvotes.includes(uid)) {
                    upvotes = upvotes.filter(id => id !== uid);
                } else {
                    upvotes.push(uid);
                    downvotes = downvotes.filter(id => id !== uid);
                }
            } else if (voteType === 'down') {
                if (downvotes.includes(uid)) {
                    downvotes = downvotes.filter(id => id !== uid);
                } else {
                    downvotes.push(uid);
                    upvotes = upvotes.filter(id => id !== uid);
                }
            }

            const upvotesCount = upvotes.length;
            const downvotesCount = downvotes.length;
            /** @type {Record<string, any>} */
            const updates = {
                upvotes,
                upvotesCount,
                downvotes,
                downvotesCount,
            };

            if (data.status === 'pending') {
                if (upvotesCount >= 3 && (upvotesCount - downvotesCount) >= 2) {
                    updates.status = 'verified';
                } else if (downvotesCount >= 3 && (downvotesCount - upvotesCount) >= 2) {
                    updates.status = 'expired';
                }
            }

            tx.update(codeRef, updates);
        });
    } catch (error) {
        console.error("Error voting on gift code: ", error);
        throw error;
    }
};

/**
 * Admin action to set status of a gift code.
 *
 * @param {string} codeId
 * @param {'verified'|'pending'|'expired'} status
 */
export const adminSetGiftCodeStatus = async (codeId, status) => {
    if (!db) return;
    try {
        const codeRef = doc(db, "gift_codes", codeId);
        await updateDoc(codeRef, { status });
    } catch (error) {
        console.error("Error updating code status: ", error);
        throw error;
    }
};

/**
 * Admin action to delete a gift code.
 *
 * @param {string} codeId
 */
export const adminDeleteGiftCode = async (codeId) => {
    if (!db) return;
    try {
        await deleteDoc(doc(db, "gift_codes", codeId));
    } catch (error) {
        console.error("Error deleting gift code: ", error);
        throw error;
    }
};
