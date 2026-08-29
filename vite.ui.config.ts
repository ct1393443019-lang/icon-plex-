import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

const uiRoot = decodeURIComponent(new URL('./src/ui/', import.meta.url).pathname);
const uiHtml = decodeURIComponent(new URL('./src/ui/ui.html', import.meta.url).pathname);

export default defineConfig({
  root: uiRoot,
  plugins: [react(), viteSingleFile()],
  build: {
    outDir: '../../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: uiHtml,
    },
  },
});
