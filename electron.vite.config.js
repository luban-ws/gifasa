import { defineConfig, externalizeDepsPlugin } from 'electron-vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()],
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src/main'),
      },
    },
    build: {
      rollupOptions: {
        external: ['electron'],
      },
    },
  },
  preload: {
    // Don't use externalizeDepsPlugin for preload - we need Node.js modules bundled
    plugins: [],
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src/preload'),
      },
    },
    build: {
      rollupOptions: {
        // Only externalize electron itself, bundle all other dependencies
        // Note: Node.js built-in modules (fs, path) are available in preload context
        // but npm packages need to be bundled
        external: ['electron'],
        output: {
          format: 'cjs', // Use CommonJS format for preload scripts
        },
      },
    },
  },
  renderer: {
    plugins: [react()],
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src/renderer'),
      },
      extensions: ['.ts', '.tsx', '.js', '.jsx'],
    },
    css: {
      preprocessorOptions: {
        scss: {
          // SCSS 配置
        },
      },
    },
    server: {
      port: 1212,
    },
  },
});
