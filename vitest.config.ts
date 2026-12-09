import { configDefaults, defineConfig, type ViteUserConfig } from 'vitest/config'

const config: ViteUserConfig = defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'unit',
          include: ['src/**/*.test.ts', 'test/**/*.test.ts'],
          exclude: [...configDefaults.exclude, 'test/redis/**', 'test/smoke/**'],
        },
      },
      {
        // Needs a running Redis. Locally: `npm run test:redis` starts one in Docker.
        test: {
          name: 'redis',
          include: ['test/redis/**/*.test.ts'],
        },
      },
      {
        // Real provider calls. Each suite skips itself when its API key is missing.
        // Smoke clients use a 25 s per-attempt timeout (3 attempts + backoff <= 91 s), so 100 s
        // lets moraq finish its own retries before Vitest aborts. `retry: 1` covers mid-stream
        // stalls after the first chunk, where moraq intentionally does not retry.
        test: {
          name: 'smoke',
          include: ['test/smoke/**/*.test.ts'],
          testTimeout: 100_000,
          retry: 1,
        },
      },
    ],
  },
})

export default config
