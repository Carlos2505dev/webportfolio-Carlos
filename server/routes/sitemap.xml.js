import portfolio from '../../localData/portfolio'

const SITE_URL = 'https://carlosnetodev.vercel.app'

/**
 * Generates a <url> pair (pt + en) with hreflang alternates,
 * matching the i18n strategy `prefix_except_default` (pt = no prefix).
 */
function urlPair(ptPath, enPath, priority) {
    const ptUrl = `${SITE_URL}${ptPath}`
    const enUrl = `${SITE_URL}${enPath}`
    const alternates = `    <xhtml:link rel="alternate" hreflang="pt-BR" href="${ptUrl}" />
    <xhtml:link rel="alternate" hreflang="en-US" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${ptUrl}" />`

    return `  <url>
    <loc>${ptUrl}</loc>
${alternates}
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>
  <url>
    <loc>${enUrl}</loc>
${alternates}
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`
}

export default defineEventHandler((event) => {
    const entries = [
        urlPair('/', '/en', '1.0'),
        urlPair('/portfolio', '/en/portfolio', '0.8'),
        ...portfolio.map((project) =>
            urlPair(`/portfolio/${project.slug}`, `/en/portfolio/${project.slug}`, '0.7')
        )
    ]

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`

    setResponseHeader(event, 'Content-Type', 'application/xml; charset=UTF-8')
    return xml
})
