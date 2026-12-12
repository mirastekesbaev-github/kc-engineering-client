import { defineConfig } from '@playwright/test'

const port = 4173
const baseURL = `http://127.0.0.1:${port}`

export default defineConfig({
  reporter: process.env.GITHUB_ACTIONS ? [['line'], ['github']] : 'list',
  testDir: './tests',
  testMatch: '*.e2e.ts',
  use: { baseURL, browserName: 'chromium', trace: 'retain-on-failure' },
  webServer: {
    command: `npm run preview -- --host 127.0.0.1 --port ${port} --strictPort`,
    url: baseURL,
  },
})
