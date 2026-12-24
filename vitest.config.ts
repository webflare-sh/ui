import { defineConfig } from 'vitest/config'

export default defineConfig({
  // Load docs metadata before Nuxt generates the app's referenced tsconfigs.
  tsconfig: './scripts/tsconfig.json',
  test: {
    include: ['test/**/*.test.ts'],
    globalSetup: ['./test/pack.ts'],
  },
})
