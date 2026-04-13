import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true, // Make describe, it, expect available globally
    environment: 'node', // Specify the test environment
    include: ['src/**/*.test.ts'], // Specify the files to include
    setupFiles: [], // Add any setup files if needed
  },
  // If you have TypeScript specific configurations, add them here.
  // For example, to resolve paths defined in tsconfig.json:
  // resolve: {
  //   alias: {
  //     '@': path.resolve(__dirname, './src'),
  //   },
  // },
});
