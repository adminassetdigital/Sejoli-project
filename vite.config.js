import { defineConfig } from 'vite';
import { resolve } from 'path';
import fs from 'fs';

// Auto-scan semua folder tema di dalam /themes/*/index.html
function getThemeInputs() {
  const themesDir = resolve(__dirname, 'themes');
  const themeInputs = {};
  if (fs.existsSync(themesDir)) {
    const entries = fs.readdirSync(themesDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory()) {
        const indexPath = resolve(themesDir, entry.name, 'index.html');
        if (fs.existsSync(indexPath)) {
          const safeKey = `theme_${entry.name.replace(/[^a-zA-Z0-9_]/g, '_')}`;
          themeInputs[safeKey] = indexPath;
        }
      }
    }
  }
  return themeInputs;
}

export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        admin: resolve(__dirname, 'admin/index.html'),
        editor: resolve(__dirname, 'editor/index.html'),
        login: resolve(__dirname, 'login/index.html'),
        notfound: resolve(__dirname, '404.html'),
        theme_velvet_champagne: resolve(__dirname, 'themes/velvet-champagne/index.html'),
        theme_nordic_minimalist: resolve(__dirname, 'themes/nordic-minimalist/index.html'),
        theme_royal_emerald: resolve(__dirname, 'themes/royal-emerald/index.html'),
        theme_golden_sunset: resolve(__dirname, 'themes/golden-sunset/index.html'),
        theme_minimalist_elegant: resolve(__dirname, 'themes/minimalist-elegant/index.html'),
        theme_royal_ivory: resolve(__dirname, 'themes/royal-ivory/index.html'),
        theme_alabaster_bronze: resolve(__dirname, 'themes/alabaster-bronze/index.html'),
        theme_editorial_marun: resolve(__dirname, 'themes/editorial-marun/index.html'),
        theme_champagne_ivory: resolve(__dirname, 'themes/champagne-ivory/index.html'),
        ...getThemeInputs(),
      },
    },
  },
  // Mengizinkan file statis di root tetap bisa diakses
  publicDir: 'public', 
});
