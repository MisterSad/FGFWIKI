import { defineConfig } from 'vitest/config';

// Firestore rules tests run against the emulator, which is a single shared
// instance: files run serially so that clearFirestore() in one file can never
// wipe another file's fixtures mid-run. Kept out of `npm test` (see
// vite.config.js) because the emulator requires Java, which contributors are
// not expected to have installed just to run the unit suite.
export default defineConfig({
    test: {
        environment: 'node',
        include: ['tests/rules/**/*.test.js'],
        fileParallelism: false,
        testTimeout: 20000,
        hookTimeout: 30000,
    },
});
