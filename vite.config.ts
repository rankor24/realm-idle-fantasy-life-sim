import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        // Embed the manifest and service worker into the build. No need to
        // ship a separate `sw.js` file in /public.
        injectRegister: 'auto',
        // Generate icon variants from public/icon.svg at build time
        // (requires `pwa-assets-generator` if you want auto-generated PNGs;
        // for now we ship the SVG and the platform picks the best format).
        pwaAssets: {
          disabled: false,
          config: true,
        },
        manifest: {
          name: 'Realm Idle — Fantasy Life Sim',
          short_name: 'Realm Idle',
          description:
            'A persistent browser-based idle RPG. Gather resources, craft gear, trade in town, and explore endless dungeons.',
          theme_color: '#0b101a',
          background_color: '#0b101a',
          display: 'standalone',
          orientation: 'portrait',
          start_url: '/',
          scope: '/',
          icons: [
            {
              src: '/icon.svg',
              sizes: '192x192 512x512',
              type: 'image/svg+xml',
              purpose: 'any',
            },
            {
              src: '/icon.svg',
              sizes: '512x512',
              type: 'image/svg+xml',
              purpose: 'maskable',
            },
          ],
        },
        // Caching: cache-first for the app shell (HTML/JS/CSS), network-first
        // for the rest. The game's localStorage save is preserved offline
        // (it's not a network resource).
        workbox: {
          globPatterns: ['**/*.{js,css,html,svg,png,ico,webp}'],
          navigateFallback: '/index.html',
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/cdn\.tailwindcss\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'tailwind-cdn',
                expiration: { maxEntries: 4, maxAgeSeconds: 60 * 60 * 24 * 30 },
              },
            },
            {
              urlPattern: /^https:\/\/aistudiocdn\.com\/.*/i,
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'aistudio-cdn',
                expiration: { maxEntries: 32, maxAgeSeconds: 60 * 60 * 24 * 7 },
              },
            },
          ],
        },
        devOptions: {
          // Don't enable PWA in `npm run dev` — the service worker interferes
          // with HMR and confuses local testing. Only active in `npm run build`
          // + `npm run preview`.
          enabled: false,
        },
      }),
    ],
    define: {
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      // Build hash for the on-screen build badge. Falls back to "dev" in
      // dev mode (Vite uses mode === 'development').
      __BUILD_ID__: JSON.stringify(
        mode === 'production'
          ? (process.env.GIT_COMMIT || `local-${Date.now().toString(36)}`)
          : 'dev',
      ),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
  };
});
