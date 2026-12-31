import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Shared links need a full address for the preview image. Vercel gives the live one while it builds.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = host ? `https://${host}` : 'http://localhost:5173'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), { name: 'site-url', transformIndexHtml: { order: 'pre', handler: (html) => html.replaceAll('%SITE_URL%', siteUrl) } }],
  build: {
    rollupOptions: {
      input: ['index.html', 'case-study/index.html', 'case-study/es/index.html'],
    },
  },
})
