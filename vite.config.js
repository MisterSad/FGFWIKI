import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        minify: {
          compress: {
            dropConsole: true,
            dropDebugger: true,
          },
        },
        manualChunks(id) {
          if (/node_modules[\\/](@firebase|firebase)[\\/]/.test(id)) {
            // Split the Firebase SDK so no single chunk crosses the 500 kB
            // warning threshold: Firestore is the heaviest part, and App Check
            // (loaded on demand) stays out of the critical auth chunk.
            if (id.includes('app-check')) return 'firebase-appcheck';
            if (id.includes('firestore') || id.includes('webchannel')) return 'firebase-firestore';
            return 'firebase';
          }
        },
      },
    },
  },
  test: {
    environment: 'node',
    // Component tests opt into jsdom per file via a `@vitest-environment` docblock.
    include: ['tests/**/*.test.{js,jsx,ts,tsx}'],
    // Rules tests need the Firestore emulator (and therefore Java), so they run
    // through their own config via `npm run test:rules`.
    exclude: ['**/node_modules/**', '**/dist/**', 'tests/rules/**'],
  },
})
