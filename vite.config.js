import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Fills absolute SEO URLs (canonical, Open Graph, JSON-LD) from VITE_SITE_URL.
 * When it is empty, canonical/og:url are omitted and images stay relative.
 */
function seoUrls(siteUrl = '') {
  const url = siteUrl.trim().replace(/\/+$/, '')
  return {
    name: 'hse-seo-urls',
    transformIndexHtml(html) {
      const canonical = url
        ? `<link rel="canonical" href="${url}/" />\n    <meta property="og:url" content="${url}/" />`
        : ''
      let out = html.replace('<!-- SEO:canonical -->', canonical)
      if (!url) out = out.replace(/\s*"url": "__SITE_URL__\/",/, '')
      return out.replaceAll('__SITE_URL__', url)
    },
  }
}

// `base: './'` keeps the production build portable: it works on a root
// domain, a sub-folder (e.g. GitHub Pages) or any static host.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    base: './',
    plugins: [react(), tailwindcss(), seoUrls(env.VITE_SITE_URL)],
    build: {
      target: 'es2020',
      chunkSizeWarningLimit: 700,
    },
    server: { host: true, port: 5173 },
    preview: { host: true, port: 4173 },
  }
})
