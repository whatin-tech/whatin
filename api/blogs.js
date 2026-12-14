const {
  fetchAllBlogs,
  calculateReadTime,
  sanitizeCoverImage,
  escapeHtml
} = require('./_blogs-lib');
const { getEnhancedArticle } = require('./_article-enhancements');

function cleanExcerpt(text) {
  return String(text || '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/^#+\s*/gm, '')
    .replace(/[*`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 220);
}

function normalizeDisplayPath(src, fallback) {
  if (!src) return fallback;
  if (src.startsWith('data:') || src.startsWith('http://') || src.startsWith('https://') || src.startsWith('/')) {
    return src;
  }
  return `/${src.replace(/^\.\.\//, '')}`;
}

module.exports = async function handler(req, res) {
  const rawBlogs = await fetchAllBlogs();
  const blogs = rawBlogs.map(getEnhancedArticle);

  // Collect default + custom categories dynamically from live Firestore blogs
  const defaultCats = [
    'AKTU Exam Guides',
    'Placement Roadmap',
    'Coding & Tech',
    'College Life & Tips',
    'GL Bajaj Updates',
    'Career Guidance'
  ];
  const seenCats = new Set(defaultCats.map((c) => c.toLowerCase()));
  const allCats = [...defaultCats];
  for (const b of blogs) {
    const cat = (b.category || '').trim();
    if (cat && !seenCats.has(cat.toLowerCase())) {
      seenCats.add(cat.toLowerCase());
      allCats.push(cat);
    }
  }

  const categoryPillsHtml = [
    `<button class="cat-pill active" data-category="all">All Articles</button>`,
    ...allCats.map(
      (cat) => `<button class="cat-pill" data-category="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
    )
  ].join('\n          ');

  const cardsHtml = blogs.length
    ? blogs
        .map((b) => {
          const dateStr = b.createdAt
            ? new Date(b.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
            : 'Recent';
          const authorName = (b.author && b.author.name) || 'WHATIN Team';
          const authorAvatar = normalizeDisplayPath(b.author && b.author.avatar, '/images/dushyant_profile1.png');
          const safeCover = normalizeDisplayPath(sanitizeCoverImage(b.coverImage, b.id), '/images/whatin_3d_emblem.png');
          const readTime = calculateReadTime(b.content || b.summary || '');
          const excerpt = cleanExcerpt(b.summary || '');
          const cat = (b.category || 'Guide').trim();
          const searchBlob = `${b.title || ''} ${excerpt} ${cat}`.toLowerCase();

          return `        <a href="/article/${encodeURIComponent(b.id)}" class="blog-card" data-category="${escapeHtml(cat.toLowerCase())}" data-search="${escapeHtml(searchBlob)}">
          <div class="blog-cover-wrapper">
            <img src="${escapeHtml(safeCover)}" alt="${escapeHtml(b.title)}" class="blog-cover-img" loading="lazy">
            <span class="blog-category-badge">${escapeHtml(cat)}</span>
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
                <img src="${escapeHtml(authorAvatar)}" alt="${escapeHtml(authorName)}" class="author-avatar">
                <span class="author-name">${escapeHtml(authorName)}</span>
              </div>
              <span class="read-more-link">Read Article <i class="fas fa-arrow-right"></i></span>
            </div>
          </div>
        </a>`;
        })
        .join('\n')
    : `<div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem;">
        <h3 style="color: #fff;">No articles published yet</h3>
        <p style="color: #94a3b8;">Check back soon for new engineering guides.</p>
      </div>`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>WHATIN Engineering Blogs | AKTU Exam Guides, Placement Roadmaps &amp; College Tech</title>

  <meta name="description" content="Read curated engineering articles, AKTU semester exam tips, 8.5+ SGPA preparation guides, CSE coding roadmaps, and GL Bajaj college insights by WHATIN.">
  <meta name="keywords" content="AKTU exam tips, B.Tech CSE roadmap, engineering blogs, GL Bajaj Mathura, how to score good SGPA in AKTU, placement prep 2026, WHATIN blogs">
  <meta name="author" content="Dushyant Saini">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://whatin.in/pages/blogs.html">

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "name": "WHATIN Engineering Blogs",
        "url": "https://whatin.in/pages/blogs.html",
        "description": "Curated AKTU semester guides, B.Tech CSE roadmaps, and engineering study articles."
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://whatin.in/" },
          { "@type": "ListItem", "position": 2, "name": "Engineering Blogs", "item": "https://whatin.in/pages/blogs.html" }
        ]
      }
    ]
  }
  </script>

  <meta property="og:type" content="website">
  <meta property="og:url" content="https://whatin.in/pages/blogs.html">
  <meta property="og:title" content="WHATIN Engineering Blogs | Study Guides &amp; Placement Prep">
  <meta property="og:description" content="Master engineering exams, boost SGPA, and crack tech placements with in-depth articles.">
  <meta property="og:image" content="https://whatin.in/images/whatin_3d_emblem.png">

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
    body { font-family: var(--font-main); background: #090d16; color: #f8fafc; }
    h1, h2, h3, h4, h5, h6 { font-family: var(--font-heading); }
    .breadcrumb { display: flex; gap: 0.5rem; list-style: none; padding: 1rem 0; font-size: 0.85rem; opacity: 0.7; margin-bottom: -2rem; position: relative; z-index: 10; }
    .breadcrumb a { color: #fff; text-decoration: none; }
    .breadcrumb li:not(:last-child)::after { content: "›"; margin-left: 0.5rem; color: #ec4899; }
    .blogs-hero { padding: 9.5rem 0 3rem; text-align: center; position: relative; }
    .category-pill-container { display: flex; justify-content: center; gap: 0.65rem; flex-wrap: wrap; margin: 2rem 0 2.5rem; }
    .cat-pill { padding: 0.55rem 1.3rem; border-radius: 50px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); color: #94a3b8; font-size: 0.86rem; font-weight: 600; cursor: pointer; transition: all 0.25s ease; user-select: none; }
    .cat-pill:hover, .cat-pill.active { background: linear-gradient(135deg, rgba(236,72,153,0.2), rgba(168,85,247,0.2)); color: #ffffff; border-color: #ec4899; box-shadow: 0 4px 18px rgba(236,72,153,0.25); transform: translateY(-2px); }
    .search-box-wrap { max-width: 540px; margin: 0 auto 1.5rem; position: relative; }
    .search-box-wrap input { width: 100%; padding: 0.95rem 1.4rem 0.95rem 3.1rem; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.12); border-radius: 50px; color: #fff; font-size: 0.95rem; outline: none; transition: all 0.3s; box-shadow: 0 10px 30px rgba(0,0,0,0.3); }
    .search-box-wrap input:focus { border-color: #ec4899; box-shadow: 0 0 25px rgba(236,72,153,0.35); background: rgba(255,255,255,0.07); }
    .search-box-wrap i { position: absolute; left: 1.25rem; top: 50%; transform: translateY(-50%); color: #ec4899; font-size: 1.1rem; }
    .blogs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(330px, 1fr)); gap: 2rem; margin-bottom: 5rem; }
    .blog-card { background: rgba(15,23,42,0.7); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; overflow: hidden; display: flex; flex-direction: column; transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1); text-decoration: none; color: inherit; position: relative; backdrop-filter: blur(12px); }
    .blog-card:hover { transform: translateY(-7px); border-color: rgba(236,72,153,0.4); box-shadow: 0 20px 40px rgba(236,72,153,0.15); }
    .blog-cover-wrapper { position: relative; width: 100%; height: 200px; overflow: hidden; background: #1e293b; }
    .blog-cover-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
    .blog-card:hover .blog-cover-img { transform: scale(1.06); }
    .blog-category-badge { position: absolute; top: 1rem; left: 1rem; background: rgba(15,23,42,0.85); backdrop-filter: blur(8px); border: 1px solid rgba(236,72,153,0.4); color: #f472b6; padding: 0.35rem 0.85rem; border-radius: 50px; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase; }
    .blog-body { padding: 1.6rem; display: flex; flex-direction: column; flex-grow: 1; }
    .blog-meta-top { display: flex; align-items: center; gap: 12px; font-size: 0.8rem; color: #94a3b8; margin-bottom: 0.75rem; }
    .blog-title { font-size: 1.3rem; font-weight: 700; color: #ffffff; line-height: 1.38; margin: 0 0 0.75rem 0; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; transition: color 0.2s; }
    .blog-card:hover .blog-title { color: #ec4899; }
    .blog-excerpt { font-size: 0.9rem; color: #94a3b8; line-height: 1.6; margin: 0 0 1.5rem 0; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; flex-grow: 1; }
    .blog-footer { border-top: 1px solid rgba(255,255,255,0.06); padding-top: 1rem; display: flex; align-items: center; justify-content: space-between; }
    .author-box { display: flex; align-items: center; gap: 0.65rem; }
    .author-avatar { width: 32px; height: 32px; border-radius: 50%; object-fit: cover; border: 1px solid rgba(236,72,153,0.3); }
    .author-name { font-size: 0.82rem; font-weight: 600; color: #e2e8f0; }
    .read-more-link { color: #ec4899; font-size: 0.85rem; font-weight: 700; display: inline-flex; align-items: center; gap: 5px; }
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
          <li><a href="/pages/blogs.html" class="active" style="color: #ec4899; font-weight: 700;">Blogs</a></li>
          <li><a href="/pages/team.html">Team</a></li>
          <li><a href="/pages/contributors.html">Contributors</a></li>
          <li><a href="https://chat.whatsapp.com/BegnxxKgYZa4IWMV35CPxO" target="_blank" style="color: #25D366; font-weight: 600; display: inline-flex; align-items: center; gap: 0.4rem;"><i class="fab fa-whatsapp" style="font-size: 1.2rem;"></i> WhatsApp</a></li>
          <li><a href="/pages/login.html" class="admin-link"><i class="fas fa-user-circle"></i> Sign In</a></li>
          <li><a href="/index.html#projects" class="cta-btn-header">Resources</a></li>
        </ul>
      </nav>
      <div class="mobile-menu-btn" id="mobile-menu-btn"><i class="fas fa-bars"></i></div>
    </div>
  </header>

  <main>
    <div class="container">
      <nav aria-label="Breadcrumb" style="padding-top: 2rem;">
        <ul class="breadcrumb">
          <li><a href="/index.html">Home</a></li>
          <li style="color: #ec4899;">Engineering Blogs</li>
        </ul>
      </nav>

      <section class="blogs-hero">
        <div style="display: inline-block; background: rgba(236, 72, 153, 0.12); border: 1px solid rgba(236, 72, 153, 0.35); padding: 0.4rem 1.2rem; border-radius: 50px; color: #f472b6; font-size: 0.85rem; font-weight: 600; margin-bottom: 1.2rem;">
          <i class="fas fa-graduation-cap"></i> Academic Knowledge Base &amp; Career Guides
        </div>
        <h1 class="hero-title" style="font-size: clamp(2.2rem, 5vw, 3.6rem); margin-bottom: 1rem;">
          WHATIN <span class="gradient-text" style="background: linear-gradient(90deg, #ec4899, #a855f7); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Engineering Blogs</span>
        </h1>
        <p class="hero-subtitle" style="max-width: 680px; margin: 0 auto;">
          Proven AKTU semester scoring tips, B.Tech CSE roadmaps, placement preparation strategies, and college insights curated by toppers.
        </p>

        <div class="search-box-wrap" style="margin-top: 2rem;">
          <i class="fas fa-search"></i>
          <input type="text" id="blogSearchInput" placeholder="Search by topic, e.g. SGPA, AKTU, DSA, Placement...">
        </div>

        <div class="category-pill-container" id="categoryFilterContainer">
          ${categoryPillsHtml}
        </div>
      </section>

      <div class="blogs-grid" id="blogsGrid">
${cardsHtml}
      </div>

      <div id="noBlogsMatch" style="display: none; text-align: center; padding: 3rem 1rem 5rem;">
        <i class="fas fa-search" style="font-size: 2.5rem; color: #ec4899; opacity: 0.45; margin-bottom: 0.8rem;"></i>
        <h3 style="color: #fff; margin-bottom: 0.4rem;">No matching articles found</h3>
        <p style="color: #94a3b8; max-width: 400px; margin: 0 auto;">Try clearing your search query or selecting another category.</p>
      </div>
    </div>
  </main>

  <footer style="background: #060911; border-top: 1px solid rgba(255,255,255,0.06); padding: 3rem 0; margin-top: 5rem; text-align: center; color: #94a3b8; font-size: 0.88rem;">
    <div class="container">
      <p style="margin: 0 0 0.5rem 0;">Designed &amp; Architected by <strong>Dushyant Saini</strong> | Co-Architected &amp; Managed by <strong>Neelesh Tiwari</strong></p>
      <p style="margin: 0; opacity: 0.6;">&copy; 2026 WHATIN Tech Ecosystem. All rights reserved.</p>
    </div>
  </footer>

  <script type="module" src="/js/script.js"></script>
  <script>
    (function () {
      const searchInput = document.getElementById('blogSearchInput');
      const catContainer = document.getElementById('categoryFilterContainer');
      const cards = Array.from(document.querySelectorAll('#blogsGrid .blog-card'));
      const noMatchEl = document.getElementById('noBlogsMatch');
      let currentCat = 'all';

      function applyFilter() {
        const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
        let visible = 0;
        for (const card of cards) {
          const cardCat = card.getAttribute('data-category') || '';
          const cardSearch = card.getAttribute('data-search') || '';
          const matchCat = currentCat === 'all' || cardCat === currentCat.toLowerCase();
          const matchSearch = !q || cardSearch.includes(q);
          if (matchCat && matchSearch) {
            card.style.display = 'flex';
            visible++;
          } else {
            card.style.display = 'none';
          }
        }
        if (noMatchEl) noMatchEl.style.display = visible === 0 ? 'block' : 'none';
      }

      if (searchInput) searchInput.addEventListener('input', applyFilter);
      if (catContainer) {
        catContainer.addEventListener('click', (e) => {
          const pill = e.target.closest('.cat-pill');
          if (!pill) return;
          catContainer.querySelectorAll('.cat-pill').forEach((p) => p.classList.remove('active'));
          pill.classList.add('active');
          currentCat = pill.getAttribute('data-category') || 'all';
          applyFilter();
        });
      }
    })();
  </script>
</body>
</html>`;

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=10, stale-while-revalidate=30');
  res.end(html);
};
