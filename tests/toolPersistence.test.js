import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getStoredToolData, setStoredToolData, persistToolData } from '../src/lib/toolPersistence';
import * as firebaseUtils from '../src/services/firebaseUtils';

describe('toolPersistence', () => {
    beforeEach(() => {
        // Mock a working window.localStorage
        const store = {};
        const localStorageMock = {
            getItem: vi.fn((key) => store[key] || null),
            setItem: vi.fn((key, value) => {
                store[key] = String(value);
            }),
            removeItem: vi.fn((key) => {
                delete store[key];
            }),
            clear: vi.fn(() => {
                for (const key of Object.keys(store)) {
                    delete store[key];
                }
            }),
        };
        vi.stubGlobal('localStorage', localStorageMock);
        vi.stubGlobal('window', { localStorage: localStorageMock });
    });

    it('returns null when no data is saved for toolId', () => {
        expect(getStoredToolData('nonExistentTool')).toBeNull();
    });

    it('returns null when stored data is malformed JSON', () => {
        window.localStorage.setItem('fgf_tool_broken', '{invalid_json');
        expect(getStoredToolData('broken')).toBeNull();
    });

    it('stores and retrieves tool data properly', () => {
        const payload = { weaponType: 'ion', fromStage: 2, toStage: 5 };
        setStoredToolData('nexus', payload);

        const retrieved = getStoredToolData('nexus');
        expect(retrieved).toEqual(payload);
        expect(window.localStorage.setItem).toHaveBeenCalledWith(
            'fgf_tool_nexus',
            JSON.stringify(payload)
        );
    });

    it('calls saveUserToolData when uid is provided in persistToolData', () => {
        const spy = vi.spyOn(firebaseUtils, 'saveUserToolData').mockImplementation(() => Promise.resolve());
        const payload = { currentLevel: 45, targetLevel: 100 };

        persistToolData('user_123', 'championUpgrade', payload);

        expect(getStoredToolData('championUpgrade')).toEqual(payload);
        expect(spy).toHaveBeenCalledWith('user_123', 'championUpgrade', payload);
        spy.mockRestore();
    });

    it('does not call saveUserToolData when uid is null', () => {
        const spy = vi.spyOn(firebaseUtils, 'saveUserToolData').mockImplementation(() => Promise.resolve());
        const payload = { levels: { 1: 3 } };

        persistToolData(null, 'gvg', payload);

        expect(getStoredToolData('gvg')).toEqual(payload);
        expect(spy).not.toHaveBeenCalled();
        spy.mockRestore();
    });
});
