import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

// Serves the Privacy Policy at /privacy during `vite` (dev) and `vite preview`.
// In production the build outputs dist/privacy/index.html, which static hosts
// serve at /privacy/ (most hosts redirect /privacy to /privacy/ automatically).
function privacyRoute() {
  const rewrite = (req, _res, next) => {
    const [path, query = ''] = (req.url ?? '').split('?')
    if (path === '/privacy' || path === '/privacy/') {
      req.url = `/privacy/index.html${query ? `?${query}` : ''}`
    }
    next()
  }

  return {
    name: 'privacy-route',
    configureServer(server) {
      server.middlewares.use(rewrite)
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), privacyRoute()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        privacy: fileURLToPath(new URL('./privacy/index.html', import.meta.url)),
      },
    },
  },
})
