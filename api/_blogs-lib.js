// Shared Firestore REST + Markdown/HTML rendering utilities for WHATIN Blogs & Sitemap
const https = require('https');

const FIRESTORE_PROJECT_ID = 'whatin-98232';
const FIRESTORE_BLOGS_URL = `https://firestore.googleapis.com/v1/projects/${FIRESTORE_PROJECT_ID}/databases/(default)/documents/blogs`;

const STATIC_SITE_URLS = [
  { loc: 'https://whatin.in/', changefreq: 'daily', priority: '1.00', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/guidance.html', changefreq: 'weekly', priority: '0.95', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/blogs.html', changefreq: 'daily', priority: '0.95', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/padhai.html', changefreq: 'weekly', priority: '0.90', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/topper.html', changefreq: 'weekly', priority: '0.90', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/notes.html', changefreq: 'weekly', priority: '0.90', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/unitwise.html', changefreq: 'weekly', priority: '0.85', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/bsapyp.html', changefreq: 'weekly', priority: '0.85', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/collegepyp.html', changefreq: 'weekly', priority: '0.80', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/placement.html', changefreq: 'weekly', priority: '0.85', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/scholarship.html', changefreq: 'weekly', priority: '0.85', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/jobs.html', changefreq: 'daily', priority: '0.80', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/hiring.html', changefreq: 'weekly', priority: '0.80', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/quizz.html', changefreq: 'weekly', priority: '0.80', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/game.html', changefreq: 'monthly', priority: '0.75', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/certificates.html', changefreq: 'monthly', priority: '0.80', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/assistance.html', changefreq: 'monthly', priority: '0.75', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/caste.html', changefreq: 'monthly', priority: '0.75', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/domicile.html', changefreq: 'monthly', priority: '0.75', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/income.html', changefreq: 'monthly', priority: '0.75', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/about.html', changefreq: 'monthly', priority: '0.80', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/team.html', changefreq: 'monthly', priority: '0.75', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/contributors.html', changefreq: 'monthly', priority: '0.75', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/contact.html', changefreq: 'monthly', priority: '0.70', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/privacy-policy.html', changefreq: 'yearly', priority: '0.50', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/terms-conditions.html', changefreq: 'yearly', priority: '0.50', lastmod: '2026-12-05' },
  { loc: 'https://whatin.in/pages/disclaimer.html', changefreq: 'yearly', priority: '0.50', lastmod: '2026-12-05' }
];

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { timeout: 8000 }, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        if (res.statusCode && res.statusCode >= 400) {
          return reject(new Error(`HTTP ${res.statusCode}`));
        }
        try {
          resolve(JSON.parse(data));
        } catch (err) {
          reject(err);
        }
      });
    });
    req.on('error', reject);
    req.on('timeout', () => {
      req.destroy(new Error('Request timeout'));
    });
  });
}

function decodeFirestoreValue(val) {
  if (!val || typeof val !== 'object') return null;
  if ('stringValue' in val) return val.stringValue;
  if ('booleanValue' in val) return val.booleanValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('timestampValue' in val) return val.timestampValue;
  if ('nullValue' in val) return null;
  if ('arrayValue' in val) {
    const values = val.arrayValue.values || [];
    return values.map(decodeFirestoreValue);
  }
  if ('mapValue' in val) {
    const fields = val.mapValue.fields || {};
    const out = {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = decodeFirestoreValue(v);
    }
    return out;
  }
  return null;
}

function decodeFirestoreDoc(doc) {
  if (!doc || !doc.name) return null;
  const id = doc.name.split('/').pop();
  const fields = doc.fields || {};
  const obj = { id };
  for (const [k, v] of Object.entries(fields)) {
    obj[k] = decodeFirestoreValue(v);
  }
  return obj;
}

async function fetchAllBlogs() {
  try {
    const docs = [];
    let pageToken = '';
    do {
      const url = `${FIRESTORE_BLOGS_URL}?pageSize=100${pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : ''}`;
      const json = await fetchJson(url);
      if (Array.isArray(json.documents)) {
        for (const d of json.documents) {
          const parsed = decodeFirestoreDoc(d);
          if (parsed && parsed.published !== false && parsed.title) {
            docs.push(parsed);
          }
        }
      }
      pageToken = json.nextPageToken || '';
    } while (pageToken);

    docs.sort((a, b) => {
      const ta = new Date(a.createdAt || a.updatedAt || 0).getTime() || 0;
      const tb = new Date(b.createdAt || b.updatedAt || 0).getTime() || 0;
      return tb - ta;
    });
    return docs;
  } catch (err) {
    console.warn('Firestore fetchAllBlogs warning:', err.message);
    return [];
  }
}

async function fetchBlogByIdOrSlug(idOrSlug) {
  if (!idOrSlug) return null;
  const clean = String(idOrSlug).trim();

  try {
    const direct = await fetchJson(`${FIRESTORE_BLOGS_URL}/${encodeURIComponent(clean)}`);
    const parsed = decodeFirestoreDoc(direct);
    if (parsed && parsed.published !== false) return parsed;
  } catch (_) {}

  const all = await fetchAllBlogs();
  return all.find((b) => b.id === clean || b.slug === clean) || null;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function formatInlineMarkdown(escapedLine) {
  return escapedLine
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color: #ec4899; text-decoration: underline;">$1</a>');
}

/**
 * Converts Markdown and structured plain text (headings, bullet lists, numbered steps) into semantic HTML.
 */
function renderArticleContent(raw) {
  if (!raw) return '';
  const text = String(raw).replace(/\r\n/g, '\n');

  // Extract fenced code blocks first
  const codeBlocks = [];
  const withPlaceholders = text.replace(/```([\s\S]*?)```/g, (_, code) => {
    const idx = codeBlocks.length;
    codeBlocks.push(`<pre><code>${escapeHtml(code.trim())}</code></pre>`);
    return `\n__CODE_BLOCK_${idx}__\n`;
  });

  const lines = withPlaceholders.split('\n');
  const out = [];
  let inUl = false;
  let inOl = false;

  const closeLists = () => {
    if (inUl) { out.push('</ul>'); inUl = false; }
    if (inOl) { out.push('</ol>'); inOl = false; }
  };

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();

    if (!trimmed) {
      closeLists();
      continue;
    }

    const codeMatch = trimmed.match(/^__CODE_BLOCK_(\d+)__$/);
    if (codeMatch) {
      closeLists();
      out.push(codeBlocks[Number(codeMatch[1])]);
      continue;
    }

    if (/^---+$/.test(trimmed)) {
      closeLists();
      out.push('<hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.08); margin: 2rem 0;">');
      continue;
    }

    if (trimmed.startsWith('### ')) {
      closeLists();
      out.push(`<h3>${formatInlineMarkdown(escapeHtml(trimmed.slice(4).trim()))}</h3>`);
      continue;
    }

    if (trimmed.startsWith('## ') || trimmed.startsWith('# ')) {
      closeLists();
      const body = trimmed.replace(/^#+\s*/, '');
      out.push(`<h2>${formatInlineMarkdown(escapeHtml(body))}</h2>`);
      continue;
    }

    if (trimmed.startsWith('> ')) {
      closeLists();
      out.push(`<blockquote>${formatInlineMarkdown(escapeHtml(trimmed.slice(2).trim()))}</blockquote>`);
      continue;
    }

    if (/^(?:•|-|\*)\s+/.test(trimmed)) {
      if (inOl) { out.push('</ol>'); inOl = false; }
      if (!inUl) { out.push('<ul>'); inUl = true; }
      const item = trimmed.replace(/^(?:•|-|\*)\s+/, '');
      out.push(`<li>${formatInlineMarkdown(escapeHtml(item))}</li>`);
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      if (inUl) { out.push('</ul>'); inUl = false; }
      if (!inOl) { out.push('<ol>'); inOl = true; }
      const item = trimmed.replace(/^\d+\.\s+/, '');
      out.push(`<li>${formatInlineMarkdown(escapeHtml(item))}</li>`);
      continue;
    }

    closeLists();

    // Detect standalone short step/section headings like "Step 1: ..." or "Common Mistakes to Avoid" or "Conclusion"
    const isPlainHeading =
      /^(Step\s+\d+:|Phase\s+\d+:|Conclusion|Introduction|Common Mistakes to Avoid|Useful Practice Platforms|Frequently Asked Questions)/i.test(trimmed) &&
      trimmed.length <= 90;

    if (isPlainHeading) {
      out.push(`<h2>${formatInlineMarkdown(escapeHtml(trimmed))}</h2>`);
    } else {
      out.push(`<p>${formatInlineMarkdown(escapeHtml(trimmed))}</p>`);
    }
  }

  closeLists();
  return out.join('\n');
}

function toIsoDate(ts) {
  if (!ts) return '2026-12-05';
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return '2026-12-05';
  return d.toISOString().split('T')[0];
}

module.exports = {
  STATIC_SITE_URLS,
  fetchAllBlogs,
  fetchBlogByIdOrSlug,
  renderArticleContent,
  escapeHtml,
  escapeXml,
  toIsoDate
};
