import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: false,
    lib: {
      entry: 'src/plugin/code.ts',
      name: 'IconVaultPlugin',
      formats: ['iife'],
      fileName: () => 'code.js',
    },
  },
});
