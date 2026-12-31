import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Shared links need a full address for the preview image. Vercel gives the live one while it builds.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = host ? `https://${host}` : 'http://localhost:5173'

// Vite rewrites the script tag and drops this. Without it, page transitions would fade to an empty page.
const waitForScript: Plugin = {
  name: 'wait-for-script',
  apply: 'build',
  transformIndexHtml: { order: 'post', handler: (html) => html.replace('<script type="module" crossorigin', '<script type="module" blocking="render" crossorigin') },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), { name: 'site-url', transformIndexHtml: { order: 'pre', handler: (html) => html.replaceAll('%SITE_URL%', siteUrl) } }, waitForScript],
  build: {
    rollupOptions: {
      input: ['index.html', 'es.html', 'case-study/index.html', 'case-study/es/index.html'],
    },
  },
})
