// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@app': path.resolve(__dirname, 'src/app'),
      '@apis': path.resolve(__dirname, 'src/app/apis'),
      '@components': path.resolve(__dirname, 'src/app/components'),
      '@constants': path.resolve(__dirname, 'src/app/constants'),
      '@contexts': path.resolve(__dirname, 'src/app/contexts'),
      '@hooks': path.resolve(__dirname, 'src/app/hooks'),
      '@layouts': path.resolve(__dirname, 'src/app/layouts'),
      '@pages': path.resolve(__dirname, 'src/app/pages'),
      '@routes': path.resolve(__dirname, 'src/app/routes'),
      '@services': path.resolve(__dirname, 'src/app/services'),
      '@store': path.resolve(__dirname, 'src/app/store'),
      '@styles': path.resolve(__dirname, 'src/app/styles'),
      '@utils': path.resolve(__dirname, 'src/app/utils'),
    },
  },
});
