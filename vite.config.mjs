import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react({ jsxRuntime: 'classic' })],
  build: { outDir: 'build' },
  server: { port: 3000 },
  test: { environment: 'jsdom' },
});
