import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { VitePWA } from 'vite-plugin-pwa';

// Project pages serve from https://dallasread.github.io/game/, so production
// assets are based under /game/; local dev stays at the root. Keyed on `mode`
// (not `command`) so `vite preview` — which runs the serve command in
// production mode — matches the built base instead of falling back to root.
export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/game/' : '/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'robots.txt', 'img/icons/safari-pinned-tab.svg'],
      manifest: {
        name: 'Readton',
        short_name: 'game',
        description: 'A tile-based exploration game.',
        theme_color: '#FEFDEC',
        background_color: '#FEFDEC',
        display: 'standalone',
        icons: [
          { src: 'img/icons/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'img/icons/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'img/icons/android-chrome-maskable-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
          { src: 'img/icons/android-chrome-maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      }
    })
  ]
}));
