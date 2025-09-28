export default defineEventHandler(async (event) => {
  // Configuration du site
  const siteUrl = 'https://osteopathe-grenoble.fr'
  const currentDate = new Date().toISOString().split('T')[0]
  
  // Pages du site avec leurs priorités et fréquences de mise à jour
  const pages = [
    {
      url: '/',
      changefreq: 'weekly',
      priority: '1.0',
      lastmod: currentDate
    },
    {
      url: '/services',
      changefreq: 'monthly',
      priority: '0.9',
      lastmod: currentDate
    },
    {
      url: '/a-propos',
      changefreq: 'monthly',
      priority: '0.8',
      lastmod: currentDate
    },
    {
      url: '/contact',
      changefreq: 'monthly',
      priority: '0.9',
      lastmod: currentDate
    },
    {
      url: '/mentions-legales',
      changefreq: 'yearly',
      priority: '0.3',
      lastmod: currentDate
    },
    {
      url: '/politique-confidentialite',
      changefreq: 'yearly',
      priority: '0.3',
      lastmod: currentDate
    }
  ]
  
  // Génération du XML du sitemap
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${pages.map(page => `  <url>
    <loc>${siteUrl}${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
</urlset>`

  // Configuration des headers pour le XML
  setHeader(event, 'Content-Type', 'application/xml')
  setHeader(event, 'Cache-Control', 'max-age=3600') // Cache d'1 heure
  
  return sitemap
})

