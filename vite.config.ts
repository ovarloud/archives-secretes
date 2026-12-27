import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: '/archives-secretes/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.png', 'icons/*.png', 'art/*.webp'],
      manifest: {
        id: '/archives-secretes/',
        name: 'Archives Secrètes — Enquêtes Histoire & Science',
        short_name: 'Archives Secrètes',
        description:
          'Résous 9 enquêtes historiques et scientifiques inspirées de tes univers préférés.',
        lang: 'fr',
        start_url: '/archives-secretes/',
        scope: '/archives-secretes/',
        display: 'standalone',
        orientation: 'portrait',
        theme_color: '#12100E',
        background_color: '#12100E',
        icons: [
          {
            src: 'icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'icons/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,webp,woff2}'],
        navigateFallback: 'index.html',
      },
    }),
  ],
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
});
