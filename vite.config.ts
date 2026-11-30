import path from 'node:path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

// Eigenständige Konfiguration (ohne Replit-Plugins).
// Client-Build -> dist/public, SSR-Build (nur fürs Prerendering) -> dist/server.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, 'src') },
    dedupe: ['react', 'react-dom'],
  },
  build: {
    outDir: 'dist/public',
    emptyOutDir: true,
  },
});
