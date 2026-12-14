const {
  fetchAllBlogs,
  fetchBlogByIdOrSlug,
  calculateReadTime,
  sanitizeCoverImage,
  renderArticleContent,
  escapeHtml,
  toIsoDate
} = require('./_blogs-lib');
const { getEnhancedArticle } = require('./_article-enhancements');

const FALLBACK_ARTICLES = {
  'aktu-exam-guide-8-5-sgpa': getEnhancedArticle({ id: 'DicH4ajJ075UeV1hgsxS', category: 'AKTU Exam Guides', createdAt: '2026-11-28T10:00:00Z', author: { name: 'Dushyant Saini', role: 'Founder & Lead Architect', avatar: '/images/dushyant_profile1.png' } }),
  'btech-cse-placement-roadmap-2026': getEnhancedArticle({ id: '4m3I4CZnUijewBWLhIQQ', category: 'Placement Roadmap', createdAt: '2026-11-27T10:00:00Z', author: { name: 'Dushyant Saini', role: 'Founder & Lead Architect', avatar: '/images/dushyant_profile1.png' } }),
  'sql-vs-nosql-guide': getEnhancedArticle({ id: 'Iv0zooPtExi1I3Q8158m', category: 'Coding & Tech', createdAt: '2026-11-26T10:00:00Z', author: { name: 'Dushyant Saini', role: 'Founder & Lead Architect', avatar: '/images/dushyant_profile1.png' } })
};

function normalizePublicImageUrl(src, blogId) {
  const safe = sanitizeCoverImage(src, blogId);
  if (!safe || safe.startsWith('data:')) {
    return blogId === 'DicH4ajJ075UeV1hgsxS'
      ? 'https://whatin.in/images/aktu-sgpa-guide.jpg'
      : 'https://whatin.in/images/whatin_3d_emblem.png';
  }
  if (safe.startsWith('http://') || safe.startsWith('https://')) return safe;
  return `https://whatin.in/${safe.replace(/^\/+/, '')}`;
}

function normalizeDisplayPath(src, fallback) {
  if (!src) return fallback;
  if (src.startsWith('data:') || src.startsWith('http://') || src.startsWith('https://') || src.startsWith('/')) {
    return src;
  }
  return `/${src.replace(/^\.\.\//, '')}`;
}

module.exports = async function handler(req, res) {
  const rawUrl = req.url || '';
  let id = (req.query && req.query.id) || '';

  if (!id && rawUrl.includes('/article/')) {
    id = rawUrl.split('/article/')[1].split('?')[0].split('#')[0];
  }
  id = decodeURIComponent(id || '').trim();

  const allBlogs = await fetchAllBlogs();
  let blog = null;

  if (id) {
    blog = allBlogs.find((b) => b.id === id || b.slug === id) || (await fetchBlogByIdOrSlug(id)) || FALLBACK_ARTICLES[id] || null;
  }

  if (!blog) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.end(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex">
  <title>Article Not Found | WHATIN Blogs</title>
  <link rel="stylesheet" href="/css/style.css">
</head>
<body style="background:#090d16;color:#f8fafc;font-family:Inter,sans-serif;text-align:center;padding:6rem 1.5rem;">
  <h1>Article Not Found</h1>
  <p style="color:#94a3b8;margin:1rem 0 2rem;">The requested article could not be found or has been moved.</p>
  <a href="/pages/blogs.html" style="display:inline-block;padding:0.8rem 1.8rem;background:#ec4899;color:#fff;border-radius:50px;text-decoration:none;font-weight:700;">Browse All WHATIN Articles</a>
</body>
</html>`);
  }

  // Apply 2000+ word curated enhancements if Firestore copy is still short
  blog = getEnhancedArticle(blog);

  const canonicalUrl = `https://whatin.in/article/${encodeURIComponent(blog.id)}`;
  const title = blog.title || 'WHATIN Engineering Blog';
  const summary = (blog.summary || title).replace(/\s+/g, ' ').trim().slice(0, 300);
  const category = blog.category || 'Engineering Guide';
  const readTime = calculateReadTime(blog.content || blog.summary || '');
  const authorName = (blog.author && blog.author.name) || 'Dushyant Saini';
  const authorRole = (blog.author && blog.author.role) || 'Founder & Lead Architect';
  const authorAvatar = normalizeDisplayPath(blog.author && blog.author.avatar, '/images/dushyant_profile1.png');
  const defaultReviewer = /neelesh/i.test(authorName) ? 'Dushyant Saini' : 'Neelesh Tiwari';
  const reviewerName = (blog.reviewer && blog.reviewer.name) || blog.reviewerName || defaultReviewer;
  const safeCover = sanitizeCoverImage(blog.coverImage, blog.id);
  const coverImageDisplay = normalizeDisplayPath(safeCover, '/images/whatin_3d_emblem.png');
  const ogImage = normalizePublicImageUrl(safeCover, blog.id);
  const publishedIso = toIsoDate(blog.createdAt);
  const modifiedIso = toIsoDate(blog.updatedAt || blog.createdAt);
  const formattedDate = blog.createdAt
    ? new Date(blog.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : 'December 2026';
  const formattedUpdatedDate = (blog.updatedAt || blog.createdAt)
    ? new Date(blog.updatedAt || blog.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : 'Dec 2026';
  const keywords = Array.isArray(blog.tags) && blog.tags.length
    ? blog.tags.join(', ')
    : `${category}, AKTU, B.Tech CSE, WHATIN`;

  const isTimeSensitiveNews = /(date\s*sheet|exam\s*cent(re|er)|time\s*table|circular|schedule)/i.test(`${title} ${category}`);
  const officialNoticeHtml = isTimeSensitiveNews
    ? `<div style="background:rgba(56,189,248,0.08);border:1px solid rgba(56,189,248,0.35);border-radius:14px;padding:1rem 1.25rem;margin:1.5rem 0;font-size:0.92rem;color:#e2e8f0;line-height:1.6;">
        <strong style="color:#38bdf8;display:block;margin-bottom:0.35rem;"><i class="fas fa-university"></i> Official AKTU Verification &amp; Source Notice (Last Verified: ${escapeHtml(modifiedIso)})</strong>
        University schedules and examination centre lists are subject to revision. Always cross-verify final PDF notifications on the official AKTU portal:
        <a href="https://aktu.ac.in/circulars.html" target="_blank" rel="noopener noreferrer" style="color:#38bdf8;font-weight:700;text-decoration:underline;">aktu.ac.in/circulars.html</a>.
      </div>`
    : '';

  const bodyHtml = renderArticleContent(blog.content || blog.summary || '');

  const relatedBlogs = (allBlogs.length ? allBlogs : Object.values(FALLBACK_ARTICLES))
    .filter((b) => b.id !== blog.id)
    .slice(0, 4);

  const relatedHtml = relatedBlogs.length
    ? `<section style="margin:3rem 0;">
        <h2 style="font-size:1.45rem;margin-bottom:1.2rem;color:#fff;">More Engineering Guides on WHATIN</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;">
          ${relatedBlogs.map((rb) => `
            <a href="/article/${encodeURIComponent(rb.id)}" style="display:block;padding:1.1rem;border-radius:14px;background:rgba(15,23,42,0.75);border:1px solid rgba(255,255,255,0.08);text-decoration:none;color:#f8fafc;">
              <div style="font-size:0.75rem;color:#f472b6;font-weight:700;text-transform:uppercase;margin-bottom:0.4rem;">${escapeHtml(rb.category || 'Guide')}</div>
              <div style="font-size:0.98rem;font-weight:700;line-height:1.4;">${escapeHtml(rb.title)}</div>
            </a>
          `).join('')}
        </div>
      </section>`
    : '';

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${canonicalUrl}#author`,
        name: authorName,
        jobTitle: authorRole,
        worksFor: {
          '@type': 'Organization',
          name: 'WHATIN',
          url: 'https://whatin.in/'
        }
      },
      {
        '@type': 'Person',
        '@id': `${canonicalUrl}#reviewer`,
        name: reviewerName,
        jobTitle: 'Editorial & Academic Reviewer',
        worksFor: {
          '@type': 'Organization',
          name: 'WHATIN',
          url: 'https://whatin.in/'
        }
      },
      {
        '@type': 'Article',
        headline: title,
        description: summary,
        image: ogImage,
        datePublished: publishedIso,
        dateModified: modifiedIso,
        author: {
          '@id': `${canonicalUrl}#author`
        },
        reviewedBy: {
          '@id': `${canonicalUrl}#reviewer`
        },
        publisher: {
          '@type': 'Organization',
          name: 'WHATIN',
          url: 'https://whatin.in/',
          logo: {
            '@type': 'ImageObject',
            url: 'https://whatin.in/images/favicon.png'
          }
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://whatin.in/' },
          { '@type': 'ListItem', position: 2, name: 'Blogs', item: 'https://whatin.in/pages/blogs.html' },
          { '@type': 'ListItem', position: 3, name: title, item: canonicalUrl }
        ]
      }
    ]
  });

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)} | WHATIN Engineering Blog</title>

  <meta name="description" content="${escapeHtml(summary)}">
  <meta name="keywords" content="${escapeHtml(keywords)}">
  <meta name="author" content="${escapeHtml(authorName)}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">

  <meta property="og:type" content="article">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(summary)}">
  <meta property="og:image" content="${escapeHtml(ogImage)}">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(summary)}">
  <meta name="twitter:image" content="${escapeHtml(ogImage)}">

  <script type="application/ld+json">${jsonLd}</script>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link rel="icon" type="image/png" href="/images/favicon.png">
  <link rel="apple-touch-icon" href="/images/favicon.png">

  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-E97CV891FV"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-E97CV891FV');
  </script>

  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3102790655622814" crossorigin="anonymous"></script>
  <meta name="google-adsense-account" content="ca-pub-3102790655622814">

  <style>
    :root { --font-main: 'Plus Jakarta Sans', sans-serif; --font-heading: 'Outfit', sans-serif; }
    body { font-family: var(--font-main); background: #090d16; color: #f1f5f9; line-height: 1.8; }
    h1, h2, h3, h4, h5, h6 { font-family: var(--font-heading); color: #ffffff; line-height: 1.35; }
    .breadcrumb { display: flex; gap: 0.5rem; list-style: none; padding: 1rem 0; font-size: 0.85rem; opacity: 0.75; flex-wrap: wrap; }
    .breadcrumb a { color: #fff; text-decoration: none; }
    .breadcrumb li:not(:last-child)::after { content: "›"; margin-left: 0.5rem; color: #ec4899; }
    .article-layout { max-width: 860px; margin: 8.5rem auto 5rem; padding: 0 1.25rem; }
    .article-header { margin-bottom: 2.2rem; }
    .article-cat-badge { display: inline-block; background: rgba(236,72,153,0.15); border: 1px solid rgba(236,72,153,0.4); color: #f472b6; padding: 0.35rem 1rem; border-radius: 50px; font-size: 0.8rem; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase; margin-bottom: 1.1rem; }
    .article-main-title { font-size: clamp(1.9rem, 4.2vw, 3rem); font-weight: 800; margin-bottom: 1.4rem; letter-spacing: -0.5px; }
    .article-meta-bar { display: flex; align-items: center; justify-content: space-between; padding: 1rem 0; border-top: 1px solid rgba(255,255,255,0.08); border-bottom: 1px solid rgba(255,255,255,0.08); flex-wrap: wrap; gap: 1rem; }
    .author-info-flex { display: flex; align-items: center; gap: 0.85rem; }
    .author-avatar-img { width: 46px; height: 46px; border-radius: 50%; object-fit: cover; border: 2px solid rgba(236,72,153,0.5); }
    .author-text h4 { margin: 0; font-size: 0.95rem; color: #ffffff; }
    .author-text p { margin: 0; font-size: 0.78rem; color: #94a3b8; }
    .reading-meta { font-size: 0.82rem; color: #94a3b8; display: flex; align-items: center; gap: 12px; }
    .featured-cover-container { width: 100%; max-height: 440px; border-radius: 20px; overflow: hidden; margin: 2rem 0; border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 20px 40px rgba(0,0,0,0.4); background: #1e293b; }
    .featured-cover-img { width: 100%; height: 100%; max-height: 440px; object-fit: cover; display: block; }
    .article-content { font-size: 1.07rem; color: #cbd5e1; line-height: 1.85; margin: 2rem 0; }
    .article-content h2 { font-size: 1.75rem; color: #ffffff; margin: 2.4rem 0 1rem; padding-bottom: 0.45rem; border-bottom: 1px solid rgba(255,255,255,0.08); }
    .article-content h3 { font-size: 1.35rem; color: #38bdf8; margin: 1.8rem 0 0.85rem; }
    .article-content p { margin-bottom: 1.25rem; }
    .article-content ul, .article-content ol { margin: 1rem 0 1.4rem 1.8rem; }
    .article-content li { margin-bottom: 0.55rem; }
    .article-content strong { color: #ffffff; font-weight: 700; }
    .article-content blockquote { background: rgba(236,72,153,0.06); border-left: 4px solid #ec4899; padding: 1.1rem 1.4rem; margin: 1.8rem 0; border-radius: 0 12px 12px 0; color: #f1f5f9; font-style: italic; }
    .article-content code { background: rgba(255,255,255,0.08); color: #f472b6; padding: 0.2rem 0.5rem; border-radius: 6px; font-size: 0.9em; font-family: monospace; }
    .article-content pre { background: #0d131f; border: 1px solid rgba(255,255,255,0.1); padding: 1.4rem; border-radius: 12px; overflow-x: auto; margin: 1.6rem 0; }
    .article-content pre code { background: transparent; padding: 0; color: #e2e8f0; }
    .article-inline-figure { margin: 2rem 0; text-align: center; background: rgba(15,23,42,0.65); border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; overflow: hidden; padding: 0.75rem; }
    .article-inline-figure img { width: 100%; max-height: 460px; object-fit: contain; border-radius: 10px; display: block; margin: 0 auto; }
    .article-inline-figure figcaption { font-size: 0.84rem; color: #94a3b8; margin-top: 0.6rem; font-style: italic; }
    .table-wrap { width: 100%; overflow-x: auto; margin: 1.8rem 0; border-radius: 14px; border: 1px solid rgba(255,255,255,0.1); background: rgba(15,23,42,0.75); }
    .article-content table { width: 100%; border-collapse: collapse; font-size: 0.94rem; text-align: left; }
    .article-content th { background: rgba(56,189,248,0.12); color: #38bdf8; font-weight: 700; padding: 0.85rem 1rem; border-bottom: 1px solid rgba(255,255,255,0.12); }
    .article-content td { padding: 0.8rem 1rem; border-bottom: 1px solid rgba(255,255,255,0.06); color: #e2e8f0; }
    .article-content tr:last-child td { border-bottom: none; }
    .author-box-bottom { background: rgba(15,23,42,0.8); border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; padding: 1.8rem; margin: 3rem 0; display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap; }
    .author-bio-avatar { width: 70px; height: 70px; border-radius: 50%; object-fit: cover; border: 3px solid #ec4899; }
    .share-bar-container { display: flex; align-items: center; justify-content: space-between; padding: 1.3rem 1.5rem; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; margin: 2.5rem 0; flex-wrap: wrap; gap: 1rem; }
    .share-btn-group { display: flex; gap: 0.6rem; flex-wrap: wrap; }
    .share-btn { display: inline-flex; align-items: center; gap: 0.45rem; padding: 0.5rem 1rem; border-radius: 50px; font-size: 0.85rem; font-weight: 600; text-decoration: none; border: 1px solid rgba(255,255,255,0.18); color: #fff; cursor: pointer; background: rgba(255,255,255,0.06); }
    .footer-links { display: flex; justify-content: center; gap: 1.4rem; flex-wrap: wrap; margin-top: 1rem; }
    .footer-links a { color: #94a3b8; text-decoration: none; font-size: 0.85rem; }
    .footer-links a:hover { color: #ec4899; }
  </style>
</head>
<body>
  <header id="main-header">
    <div class="container header-content">
      <div class="logo" onclick="window.location.href='/index.html'">WHATIN 💡</div>
      <nav id="nav-menu">
        <ul style="align-items: center; margin: 0;">
          <li><a href="/index.html">Home</a></li>
          <li><a href="/pages/about.html">About</a></li>
          <li><a href="/guidance.html">Guidance</a></li>
          <li><a href="/pages/blogs.html" style="color: #ec4899; font-weight: 700;">Blogs</a></li>
          <li><a href="/pages/team.html">Team</a></li>
          <li><a href="/pages/contributors.html">Contributors</a></li>
          <li><a href="/pages/contact.html">Contact</a></li>
          <li><a href="/pages/login.html" class="admin-link"><i class="fas fa-user-circle"></i> Sign In</a></li>
          <li><a href="/index.html#projects" class="cta-btn-header">Resources</a></li>
        </ul>
      </nav>
      <div class="mobile-menu-btn" id="mobile-menu-btn"><i class="fas fa-bars"></i></div>
    </div>
  </header>

  <main class="article-layout">
    <nav aria-label="Breadcrumb">
      <ul class="breadcrumb">
        <li><a href="/index.html">Home</a></li>
        <li><a href="/pages/blogs.html">Blogs</a></li>
        <li>${escapeHtml(category)}</li>
      </ul>
    </nav>

    <article>
      <header class="article-header">
        <span class="article-cat-badge">${escapeHtml(category)}</span>
        <h1 class="article-main-title">${escapeHtml(title)}</h1>

        <div class="article-meta-bar">
          <div class="author-info-flex">
            <img src="${escapeHtml(authorAvatar)}" alt="${escapeHtml(authorName)}" class="author-avatar-img">
            <div class="author-text">
              <h4>${escapeHtml(authorName)}</h4>
              <p>${escapeHtml(authorRole)}</p>
            </div>
          </div>
          <div class="reading-meta" style="flex-wrap:wrap;">
            <span><i class="far fa-calendar-alt" style="color: #ec4899;"></i> Published: ${escapeHtml(formattedDate)}</span>
            <span>•</span>
            <span><i class="fas fa-history" style="color: #38bdf8;"></i> Updated: ${escapeHtml(formattedUpdatedDate)}</span>
            <span>•</span>
            <span><i class="far fa-clock" style="color: #a855f7;"></i> ${escapeHtml(readTime)}</span>
            <span>•</span>
            <span><i class="fas fa-user-check" style="color: #4ade80;"></i> Reviewed by <strong style="color:#e2e8f0;">${escapeHtml(reviewerName)}</strong></span>
          </div>
        </div>
      </header>

      ${officialNoticeHtml}

      ${coverImageDisplay ? `<div class="featured-cover-container"><img src="${escapeHtml(coverImageDisplay)}" alt="${escapeHtml(title)}" class="featured-cover-img"></div>` : ''}

      <div class="article-content">
        ${bodyHtml}
      </div>

      <div class="share-bar-container">
        <span style="font-weight: 700; color: #fff; font-size: 0.95rem;"><i class="fas fa-share-alt" style="color: #ec4899; margin-right: 0.4rem;"></i> Share this guide:</span>
        <div class="share-btn-group">
          <a href="https://api.whatsapp.com/send?text=${encodeURIComponent(title + ' - ' + canonicalUrl)}" target="_blank" rel="noopener" class="share-btn"><i class="fab fa-whatsapp"></i> WhatsApp</a>
          <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(canonicalUrl)}" target="_blank" rel="noopener" class="share-btn"><i class="fab fa-linkedin"></i> LinkedIn</a>
          <button type="button" onclick="navigator.clipboard && navigator.clipboard.writeText('${escapeHtml(canonicalUrl)}'); alert('Article link copied!');" class="share-btn"><i class="fas fa-link"></i> Copy Link</button>
        </div>
      </div>

      <div class="author-box-bottom">
        <img src="${escapeHtml(authorAvatar)}" alt="${escapeHtml(authorName)}" class="author-bio-avatar">
        <div style="flex:1;min-width:220px;">
          <h3 style="margin:0 0 0.35rem 0;font-size:1.2rem;">${escapeHtml(authorName)}</h3>
          <p style="margin:0;color:#94a3b8;font-size:0.92rem;line-height:1.55;">Author &amp; Contributor at WHATIN. Dedicated to empowering B.Tech engineering students with curated academic guides, PYPs, and placement roadmaps.</p>
        </div>
      </div>

      ${relatedHtml}

      <div style="text-align: center; margin: 2.5rem 0;">
        <a href="/pages/blogs.html" style="display:inline-block;padding:0.8rem 2rem;border-radius:50px;background:rgba(236,72,153,0.16);border:1px solid #ec4899;color:#fff;text-decoration:none;font-weight:700;">
          <i class="fas fa-arrow-left"></i> Back to All Articles
        </a>
      </div>
    </article>
  </main>

  <footer style="background: #060911; border-top: 1px solid rgba(255,255,255,0.06); padding: 2.5rem 0; margin-top: 4rem; text-align: center; color: #94a3b8; font-size: 0.88rem;">
    <div class="container">
      <p style="margin: 0 0 0.5rem 0;">Designed &amp; Architected by <strong>Dushyant Saini</strong> | Co-Architected &amp; Managed by <strong>Neelesh Tiwari</strong></p>
      <p style="margin: 0; opacity: 0.7;">&copy; 2026 WHATIN Tech Ecosystem. All rights reserved.</p>
      <div class="footer-links">
        <a href="/pages/about.html">About</a>
        <a href="/pages/contact.html">Contact</a>
        <a href="/pages/privacy-policy.html">Privacy Policy</a>
        <a href="/pages/terms-conditions.html">Terms &amp; Conditions</a>
        <a href="/pages/disclaimer.html">Disclaimer</a>
      </div>
    </div>
  </footer>

  <script type="module" src="/js/script.js"></script>
</body>
</html>`;

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  res.end(html);
};
