
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // Necesario para Docker
    port: 5173,
    watch: {
      usePolling: true, // Necesario para que el hot-reload funcione en Windows/Docker
    },
    // Proxy evita CORS: las peticiones a /api van al backend en 8000
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
    },
  },
});
