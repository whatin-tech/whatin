const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const NOINDEX_PAGES = new Set([
  'admin.html',
  'login.html',
  'signin.html',
  'finishSignUp.html',
  'game.html',
  'jobs.html',
  'blog-view.html'
]);

const targets = [
  { file: 'index.html', url: 'https://whatin.in/', name: 'Home' },
  { file: 'guidance.html', url: 'https://whatin.in/guidance.html', name: 'Guidance' },
  ...fs
    .readdirSync(path.join(ROOT, 'pages'))
    .filter((f) => f.endsWith('.html'))
    .map((f) => ({
      file: path.join('pages', f),
      filename: f,
      url: `https://whatin.in/pages/${f}`,
      name: f.replace('.html', '').replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    }))
];

const SOFTWARE_TOOL_PAGES = {
  'quizz.html': {
    name: 'WHATIN B.Tech Interactive Quiz Tool',
    category: 'EducationalApplication',
    description: 'Interactive engineering and B.Tech CSE practice quiz web tool for AKTU students.'
  },
  'certificates.html': {
    name: 'WHATIN Certificate & Document Portal',
    category: 'UtilitiesApplication',
    description: 'Online student certificate and affidavit generator utility for academic and scholarship forms.'
  },
  'caste.html': {
    name: 'WHATIN Caste Certificate Affidavit Generator',
    category: 'UtilitiesApplication',
    description: 'Interactive form tool to generate caste certificate application affidavits for UP scholarship and college verification.'
  },
  'domicile.html': {
    name: 'WHATIN Domicile Certificate Affidavit Generator',
    category: 'UtilitiesApplication',
    description: 'Interactive web utility to prepare domicile certificate affidavit drafts quickly.'
  },
  'income.html': {
    name: 'WHATIN Income Certificate Affidavit Generator',
    category: 'UtilitiesApplication',
    description: 'Interactive student utility to generate income certificate affidavit documents.'
  },
  'assistance.html': {
    name: 'WHATIN Student Document & Affidavit Assistant',
    category: 'UtilitiesApplication',
    description: 'Guided student utility for preparing scholarship and academic verification documents.'
  }
};

let canonicalAdded = 0;
let schemaAdded = 0;
let softwareSchemaAdded = 0;
let noindexAdded = 0;
let lazyImgsUpdated = 0;

for (const item of targets) {
  const fullPath = path.join(ROOT, item.file);
  let html = fs.readFileSync(fullPath, 'utf8');
  const orig = html;
  const isNoindex = NOINDEX_PAGES.has(item.filename || '');

  // 1. Ensure robots meta on private/disallowed pages
  if (isNoindex) {
    if (!/name=["']robots["']/i.test(html) && /<\/head>/i.test(html)) {
      html = html.replace(/<\/head>/i, '    <meta name="robots" content="noindex, nofollow">\n</head>');
      noindexAdded++;
    }
  } else {
    // 2. Ensure Canonical URL on all public pages
    if (!/rel=["']canonical["']/i.test(html) && /<\/head>/i.test(html)) {
      html = html.replace(/<\/head>/i, `    <link rel="canonical" href="${item.url}">\n</head>`);
      canonicalAdded++;
    }

    // 3. Ensure JSON-LD Schema (WebPage + BreadcrumbList) on all public pages missing it
    if (!/application\/ld\+json/i.test(html) && /<\/head>/i.test(html)) {
      const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
      const pageTitle = (titleMatch ? titleMatch[1] : `${item.name} | WHATIN`).trim();
      const jsonLd = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            name: pageTitle,
            url: item.url
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://whatin.in/' },
              { '@type': 'ListItem', position: 2, name: item.name, item: item.url }
            ]
          }
        ]
      });
      html = html.replace(/<\/head>/i, `    <script type="application/ld+json">${jsonLd}</script>\n</head>`);
      schemaAdded++;
    }

    // 3b. Add SoftwareApplication Schema on actual interactive tool pages
    const toolMeta = SOFTWARE_TOOL_PAGES[item.filename || ''];
    if (toolMeta && !/SoftwareApplication/i.test(html) && /<\/head>/i.test(html)) {
      const toolLd = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: toolMeta.name,
        description: toolMeta.description,
        url: item.url,
        applicationCategory: toolMeta.category,
        operatingSystem: 'Web',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR'
        },
        publisher: {
          '@type': 'Organization',
          name: 'WHATIN',
          url: 'https://whatin.in/'
        }
      });
      html = html.replace(/<\/head>/i, `    <script type="application/ld+json">${toolLd}</script>\n</head>`);
      softwareSchemaAdded++;
    }
  }

  // 4. Core Web Vitals: add loading="lazy" decoding="async" on below-the-fold <img> tags (skip first <img> for LCP)
  let imgCount = 0;
  html = html.replace(/<img\b([^>]*)>/gi, (full, attrs) => {
    imgCount++;
    if (imgCount === 1) return full; // Keep first image eager for LCP
    let nextAttrs = attrs;
    let changed = false;
    if (!/\bloading\s*=/i.test(nextAttrs)) {
      nextAttrs += ' loading="lazy"';
      changed = true;
    }
    if (!/\bdecoding\s*=/i.test(nextAttrs)) {
      nextAttrs += ' decoding="async"';
      changed = true;
    }
    if (changed) lazyImgsUpdated++;
    return `<img${nextAttrs}>`;
  });

  if (html !== orig) {
    fs.writeFileSync(fullPath, html, 'utf8');
  }
}

console.log({
  totalPagesScanned: targets.length,
  canonicalAdded,
  schemaAdded,
  softwareSchemaAdded,
  noindexAdded,
  lazyImgsUpdated
});
