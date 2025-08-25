import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/', // Base path for deploy (outlet routes ok)
  server: {
    proxy: {
      '/api': {
        target: process.env.REACT_APP_API_URL || 'http://localhost:5000', // Proxy local dev to BE
        changeOrigin: true,
        secure: false
      }
    }
  }
});