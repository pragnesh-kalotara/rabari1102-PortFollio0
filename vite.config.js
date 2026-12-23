import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { SITE_URL } from './src/data/site.js'
import { dayInIndia } from './src/lib/today.js'

// index.html carries the home page's head for `npm run dev`; its absolute URLs come from the same
// SITE_URL as every built page, sitemap and robots.txt.
const siteUrl = () => ({ name: 'site-url', transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', SITE_URL) })

export default defineConfig({
  plugins: [react(), siteUrl()],
  define: {
    // Lets the browser bundle agree with the server render on whether draft articles exist
    // (see src/data/posts.js). Empty unless a preview build sets SHOW_DRAFTS=1.
    'process.env.SHOW_DRAFTS': JSON.stringify(process.env.SHOW_DRAFTS || ''),
    // The day the pages were written (see src/lib/today.js).
    __BUILD_DAY__: JSON.stringify(dayInIndia()),
  },
  build: {
    // Read by scripts/prerender.mjs to preload the chunk of a page that lives in its own file.
    manifest: true,
    rollupOptions: {
      output: {
        // Libraries change far less often than the site's own code. Keeping them in their own
        // files means a returning visitor re-downloads only what actually changed after a deploy.
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom|@remix-run)[\\/]/.test(id)) return 'react'
          if (/[\\/]node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/.test(id)) return 'motion'
        },
      },
    },
  },
})
