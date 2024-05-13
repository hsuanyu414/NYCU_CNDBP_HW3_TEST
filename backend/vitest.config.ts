import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    pool: 'forks', 
    reporters: process.env.GITHUB_ACTIONS ? ['dot', 'github-actions'] : ['dot'],
    outputFile: './test-result/test-result.json', 
    coverage: {
      provider: 'v8',
      reporter: ['json'],
      reportsDirectory: './test-result'
    }
  }
})
