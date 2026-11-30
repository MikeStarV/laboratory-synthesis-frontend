import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

export default defineConfig(({ mode, isPreview }) => {
  const env = loadEnv(mode, '.', '')
  const tlsDirectory = isPreview ? process.env.LAB7_TLS_DIR : undefined
  if (mode === 'lan' && isPreview && !tlsDirectory) {
    throw new Error('Set LAB7_TLS_DIR to the directory with server.pem and server-key.pem.')
  }
  const https = tlsDirectory ? {
    key: readFileSync(resolve(tlsDirectory, 'server-key.pem')),
    cert: readFileSync(resolve(tlsDirectory, 'server.pem')),
  } : undefined
  const proxy = {
    '/api': {
      target: env.LAB6_API_TARGET || 'http://127.0.0.1:8014',
      changeOrigin: true,
    },
    '/media-store': {
      target: env.LAB6_MINIO_TARGET || 'http://127.0.0.1:9000',
      changeOrigin: true,
      rewrite: (url) => url.replace(/^\/media-store/, ''),
    },
  }
  return {
    base: './',
    plugins: [react()],
    server: { proxy },
    preview: { proxy, https },
  }
})
