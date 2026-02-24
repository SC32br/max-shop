import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// SPA fallback: serve index.html for routes that don't match static files (so /catalog, /cart etc work on refresh)
function spaFallback() {
  const handler = (req: unknown, _res: unknown, next: () => void) => {
    const r = req as { method?: string; url?: string }
    const url = (r.url ?? '').split('?')[0]
    if (r.method === 'GET' && !url.startsWith('/api') && !url.startsWith('/@') && !url.startsWith('/node_modules') && !url.includes('.') && url !== '/') {
      r.url = '/index.html'
    }
    next()
  }
  return {
    name: 'spa-fallback',
    apply: 'serve' as const,
    configureServer(server: { middlewares: { stack: Array<{ route: string; handle: (a: unknown, b: unknown, c: () => void) => void }> } }) {
      server.middlewares.stack.unshift({ route: '', handle: handler })
    },
  }
}

export default defineConfig({
  plugins: [react(), spaFallback()],
  base: process.env.GITHUB_PAGES === 'true' ? '/max-shop/' : '/',
  resolve: {
    alias: { '@': path.resolve(__dirname, 'src') },
  },
  server: {
    port: 5173,
    strictPort: true,
    open: true,
    proxy: {
      '/api': { target: 'http://127.0.0.1:5000', changeOrigin: true },
    },
  },
})
