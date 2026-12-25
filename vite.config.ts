import { defineConfig, loadEnv, runnerImport, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/** Derlemede arama motorları için: hazır metin, şirket bilgisi, robots.txt ve sitemap.xml */
function seo(site: string): Plugin {
  return {
    name: 'okkali-seo',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      async handler(html) {
        const { module } = await runnerImport<typeof import('./src/prerender')>('./src/prerender.tsx', { configFile: false, plugins: [react()] })
        const data = JSON.stringify(module.companyData(site)).replace(/</g, '\\u003c')
        return html
          .replace('</head>', () => `  <script type="application/ld+json">${data}</script>\n  </head>`)
          .replace('<div id="root"></div>', () => `<div id="root"><div class="onyazi">${module.markup()}</div></div>`)
      },
    },
    generateBundle() {
      const lines = { 'robots.txt': `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`, 'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc></url>\n</urlset>\n` }
      for (const [fileName, source] of Object.entries(lines)) this.emitFile({ type: 'asset', fileName, source })
    },
  }
}

export default defineConfig(({ mode }) => ({
  base: './', // kök adreste de alt klasörde (kullanici.github.io/depo) de çalışır
  plugins: [react(), tailwindcss(), seo(loadEnv(mode, '.').VITE_SITE_URL)],
}))
