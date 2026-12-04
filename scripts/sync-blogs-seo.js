const fs = require('fs');
const path = require('path');
const {
  STATIC_SITE_URLS,
  fetchAllBlogs,
  calculateReadTime,
  sanitizeCoverImage,
  escapeHtml,
  escapeXml,
  toIsoDate
} = require('../api/_blogs-lib');
const { getEnhancedArticle } = require('../api/_article-enhancements');

function cleanExcerptText(str) {
  return String(str || '')
    .replace(/^#+\s*/gm, '')
    .replace(/[*`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 210);
}

async function main() {
  const rawBlogs = await fetchAllBlogs();
  const blogs = rawBlogs.map(getEnhancedArticle);
  console.log(`Fetched ${blogs.length} live blogs from Firestore.`);

  // 1. Pre-populate static HTML blog cards in pages/blogs.html for zero-JS crawler discovery
  const blogsHtmlPath = path.resolve(__dirname, '..', 'pages', 'blogs.html');
  let html = fs.readFileSync(blogsHtmlPath, 'utf8');

  if (blogs.length > 0) {
    const cardsHtml = blogs
      .map((b) => {
        const dateStr = b.createdAt
          ? new Date(b.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
          : 'Recent';
        const authorName = (b.author && b.author.name) || 'WHATIN Team';
        const rawAvatar = (b.author && b.author.avatar) || '../images/dushyant_profile1.png';
        const avatar = rawAvatar.startsWith('/images/') ? `..${rawAvatar}` : rawAvatar;
        const safeCover = sanitizeCoverImage(b.coverImage, b.id);
        const cover = safeCover.startsWith('data:')
          ? '../images/whatin_3d_emblem.png'
          : (safeCover.startsWith('/images/') ? `..${safeCover}` : safeCover);
        const readTime = calculateReadTime(b.content || b.summary || '');
        const excerpt = cleanExcerptText(b.summary || '');

        return `                <a href="/article/${encodeURIComponent(b.id)}" class="blog-card">
                    <div class="blog-cover-wrapper">
                        <img src="${escapeHtml(cover)}" alt="${escapeHtml(b.title)}" class="blog-cover-img">
                        <span class="blog-category-badge">${escapeHtml(b.category || 'Guide')}</span>
                    </div>
                    <div class="blog-body">
                        <div class="blog-meta-top">
                            <span><i class="far fa-calendar-alt" style="color: #ec4899;"></i> ${escapeHtml(dateStr)}</span>
                            <span>•</span>
                            <span><i class="far fa-clock" style="color: #a855f7;"></i> ${escapeHtml(readTime)}</span>
                        </div>
                        <h3 class="blog-title">${escapeHtml(b.title)}</h3>
                        <p class="blog-excerpt">${escapeHtml(excerpt)}</p>
                        <div class="blog-footer">
                            <div class="author-box">
                                <img src="${escapeHtml(avatar)}" alt="${escapeHtml(authorName)}" class="author-avatar">
                                <span class="author-name">${escapeHtml(authorName)}</span>
                            </div>
                            <span class="read-more-link">Read Article <i class="fas fa-arrow-right"></i></span>
                        </div>
                    </div>
                </a>`;
      })
      .join('\n');

    html = html.replace(
      /<!-- SEO_BLOG_CARDS_START -->[\s\S]*?<!-- SEO_BLOG_CARDS_END -->/,
      `<!-- SEO_BLOG_CARDS_START -->\n${cardsHtml}\n                <!-- SEO_BLOG_CARDS_END -->`
    );
    fs.writeFileSync(blogsHtmlPath, html, 'utf8');
    console.log('Updated pages/blogs.html with static crawlable article cards.');
  }

  // 2. Sync root sitemap.xml as fallback reference
  const allEntries = [
    ...STATIC_SITE_URLS,
    ...blogs.map((b) => ({
      loc: `https://whatin.in/article/${encodeURIComponent(b.id)}`,
      lastmod: toIsoDate(b.updatedAt || b.createdAt),
      changefreq: 'weekly',
      priority: '0.85'
    }))
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allEntries
  .map(
    (item) => `  <url>
    <loc>${escapeXml(item.loc)}</loc>
    <lastmod>${escapeXml(item.lastmod)}</lastmod>
    <changefreq>${escapeXml(item.changefreq)}</changefreq>
    <priority>${escapeXml(item.priority)}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  fs.writeFileSync(path.resolve(__dirname, '..', 'sitemap.xml'), xml, 'utf8');
  console.log(`Synced sitemap.xml with ${allEntries.length} total URLs.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
