const { fetchAllBlogs } = require('./_blogs-lib');
const { getEnhancedArticle } = require('./_article-enhancements');

module.exports = async function handler(req, res) {
  const rawBlogs = await fetchAllBlogs();
  const blogs = rawBlogs.map(getEnhancedArticle);

  const lines = [
    '# WHATIN — Academic & Technical Ecosystem for Engineering Students',
    '',
    '> WHATIN (https://whatin.in) is a centralized academic platform for AKTU and B.Tech CSE engineering students, founded by Dushyant Saini and co-architected by Neelesh Tiwari. It provides semester-wise notes, topper handwritten notes, previous year question papers (PYPs), unit-wise important questions, placement roadmaps, and educational guides.',
    '',
    '## Core Academic Hubs',
    '- [Home](https://whatin.in/): Main portal for engineering resources, study hubs, and announcements.',
    '- [Engineering Blogs](https://whatin.in/pages/blogs.html): In-depth AKTU exam guides, B.Tech CSE placement roadmaps, and tech tutorials.',
    '- [Academic Guidance](https://whatin.in/guidance.html): Semester preparation strategy and career direction.',
    '- [Padhai Hub](https://whatin.in/pages/padhai.html): Curated AKTU study hub and question banks.',
    '- [Topper Notes](https://whatin.in/pages/topper.html): Handwritten topper notes organized by semester and subject.',
    '- [Semester Notes](https://whatin.in/pages/notes.html): Subject-wise B.Tech study notes.',
    '- [Unit-Wise Questions](https://whatin.in/pages/unitwise.html): High-weightage unit-wise exam questions.',
    '- [Placement Preparation](https://whatin.in/pages/placement.html): DSA, core CS subjects, and interview preparation.',
    '- [Scholarship Guides](https://whatin.in/pages/scholarship.html): UP Scholarship eligibility and documentation guides.',
    '',
    '## Student Utility Tools',
    '- [Interactive Practice Quiz](https://whatin.in/pages/quizz.html): B.Tech CSE practice quizzes.',
    '- [Certificate & Affidavit Portal](https://whatin.in/pages/certificates.html): Student certificate and document preparation utilities.',
    '',
    '## Organization & Trust',
    '- [About WHATIN](https://whatin.in/pages/about.html)',
    '- [Team](https://whatin.in/pages/team.html)',
    '- [Contributors](https://whatin.in/pages/contributors.html)',
    '- [Contact](https://whatin.in/pages/contact.html)',
    '- [Privacy Policy](https://whatin.in/pages/privacy-policy.html)',
    '- [Terms & Conditions](https://whatin.in/pages/terms-conditions.html)',
    '- [Disclaimer](https://whatin.in/pages/disclaimer.html)',
    '',
    '## Published Engineering Articles'
  ];

  for (const b of blogs) {
    const title = String(b.title || 'Article').replace(/[\r\n]+/g, ' ').trim();
    const cat = String(b.category || 'Guide').replace(/[\r\n]+/g, ' ').trim();
    lines.push(`- [${title}](https://whatin.in/article/${encodeURIComponent(b.id)}) — ${cat}`);
  }

  lines.push('');
  lines.push('## Sitemaps & Crawling');
  lines.push('- [XML Sitemap](https://whatin.in/sitemap.xml)');
  lines.push('- [Robots Policy](https://whatin.in/robots.txt)');

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  res.end(lines.join('\n') + '\n');
};
