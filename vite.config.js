import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const NGROK_ALLOWED_HOSTS = [
  'ebay-plant-prepay.ngrok-free.dev',
  '.ngrok-free.dev',
  '.ngrok-free.app',
  '.ngrok.io',
];

// Base './' keeps asset URLs portable across Vercel, GitHub Pages project repos, and root domains.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    allowedHosts: NGROK_ALLOWED_HOSTS,
  },
  preview: {
    allowedHosts: NGROK_ALLOWED_HOSTS,
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
});
