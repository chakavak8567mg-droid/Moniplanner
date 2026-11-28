import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'پلنر هوشمند و عادت‌ساز',
        short_name: 'پلنر من',
        description: 'نرم‌افزار جامع برنامه‌ریزی روزانه، عادت‌سازی و رشد فردی',
        theme_color: '#e8efe6',
        background_color: '#e8efe6',
        display: 'standalone',
        dir: 'rtl',
        lang: 'fa',
        start_url: './',
        icons: [
          {
            src: './icon-192.svg',
            sizes: '192x192',
            type: 'image/svg+xml'
          },
          {
            src: './icon-512.svg',
            sizes: '512x512',
            type: 'image/svg+xml'
          }
        ]
      }
    })
  ]
});
