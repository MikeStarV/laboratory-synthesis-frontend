import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  const proxy = {
    '/api': {
      target: env.LAB6_API_TARGET || 'http://127.0.0.1:8014',
      changeOrigin: true,
    },
    '/media-store': {
      target: env.LAB6_MINIO_TARGET || 'http://127.0.0.1:9000',
      changeOrigin: true,
      rewrite: (url: string) => url.replace(/^\/media-store/, ''),
    },
  }
  return {
    base: './',
    plugins: [react()],
    server: { proxy },
    preview: { proxy },
  }
})
