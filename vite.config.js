import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// base: './' — относительные пути, чтобы сайт работал на GitHub Pages
// под любым именем репозитория (username.github.io/<repo>/).
export default defineConfig({
  base: './',
  // Основной бандл ~170 КБ gzip, из них больше половины — тексты 121 урока.
  // Их всё равно нужно скачать целиком для офлайна, поэтому порог предупреждения выше.
  build: { chunkSizeWarningLimit: 700 },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      // Шрифт кэшируем только с кириллицей и латиницей: остальные наборы не нужны.
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png}', '**/inter-tight-{cyrillic,latin}-wght-normal-*.woff2'],
        // Firebase (~200 КБ gzip) нужен только для входа: не качаем его заранее,
        // а кэшируем при первом использовании.
        globIgnores: ['**/index.esm-*.js'],
        runtimeCaching: [
          {
            urlPattern: /\/assets\/index\.esm-.*\.js$/,
            handler: 'CacheFirst',
            options: { cacheName: 'firebase-sdk' },
          },
        ],
      },
      manifest: {
        name: 'До junior frontend',
        short_name: 'До junior',
        description: 'Программа обучения до junior frontend',
        lang: 'ru',
        start_url: '.',
        scope: '.',
        display: 'standalone',
        background_color: '#f2f5fb',
        theme_color: '#005bff',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
})
