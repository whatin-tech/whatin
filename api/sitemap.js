const {
  STATIC_SITE_URLS,
  fetchAllBlogs,
  escapeXml,
  toIsoDate
} = require('./_blogs-lib');

module.exports = async function handler(req, res) {
  const blogs = await fetchAllBlogs();

  const urlEntries = [...STATIC_SITE_URLS];
  for (const blog of blogs) {
    urlEntries.push({
      loc: `https://whatin.in/article/${encodeURIComponent(blog.id)}`,
      lastmod: toIsoDate(blog.updatedAt || blog.createdAt),
      changefreq: 'weekly',
      priority: '0.85'
    });
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries
  .map(
    (item) => `  <url>
    <loc>${escapeXml(item.loc)}</loc>
    <lastmod>${escapeXml(item.lastmod || '2026-12-05')}</lastmod>
    <changefreq>${escapeXml(item.changefreq || 'weekly')}</changefreq>
    <priority>${escapeXml(item.priority || '0.80')}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  res.end(xml);
};
