// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Allow network access
    port: 5173, // Try to stick to 5173 first, Vite will find next if busy
  },
  base: '/',
});