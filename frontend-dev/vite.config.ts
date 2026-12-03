import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  server: {
    host:true,
    port:7777,
    strictPort:true,
    allowedHosts:[
        "turbid-bitingly-karyn.ngrok-free.dev",
    ],

    proxy: {
      '/api': {
        target: 'http://localhost:3000/api',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    outDir: '../Backend/static/',
    assetsDir: 'static',
    target: 'es2022',
    sourcemap: true,
    assetsInlineLimit: 8192, // Inline assets under 8 KB
    chunkSizeWarningLimit: 600,
    cssCodeSplit: true,
  },
})
