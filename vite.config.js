import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/', // Base for deploy (outlet routes ok)
  server: {
    proxy: {
      '/api': { // Proxy /api to BE for local dev (no CORS)
        target: process.env.REACT_APP_API_URL || 'http://localhost:5000',
        changeOrigin: true,
        secure: false
      }
    }
  }
});