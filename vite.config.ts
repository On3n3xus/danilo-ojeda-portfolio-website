import { resolve } from 'node:path'
import { defineConfig, type PreviewServer } from 'vite'
import react from '@vitejs/plugin-react'

function servePortfolioPages(server: Pick<PreviewServer, 'middlewares'>) {
  server.middlewares.use((request, _response, next) => {
    // Serve the same HTML as the production rewrite, with or without a trailing slash.
    request.url = request.url
      ?.replace(/^(\/es)?\/(opportunities|ai-work)\/?(?=\?|$)/, '$1/$2.html')
      .replace(/^\/es(?:\/(?:privacy(?:-policy)?|terms(?:-of-use)?))?\/?(?=\?|$)/, '/es/index.html')
    next()
  })
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-pages',
      configureServer: servePortfolioPages,
      configurePreviewServer: servePortfolioPages,
    },
  ],
  build: {
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        opportunities: resolve(import.meta.dirname, 'opportunities.html'),
        aiWork: resolve(import.meta.dirname, 'ai-work.html'),
        esHome: resolve(import.meta.dirname, 'es/index.html'),
        esOpportunities: resolve(import.meta.dirname, 'es/opportunities.html'),
        esAiWork: resolve(import.meta.dirname, 'es/ai-work.html'),
      },
    },
  },
  server: {
    port: Number(process.env.PORT) || 5173,
    strictPort: false,
  },
})
