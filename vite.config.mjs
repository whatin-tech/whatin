import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    {
      name: 'api-serverless-dev-middleware',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          const url = req.url || '';
          if (url.startsWith('/api/send-email-otp')) {
            try {
              let bodyStr = '';
              req.on('data', chunk => { bodyStr += chunk; });
              req.on('end', async () => {
                try {
                  req.body = bodyStr ? JSON.parse(bodyStr) : {};
                  const sendOtpHandler = (await import('./api/send-email-otp.js')).default || require('./api/send-email-otp.js');
                  res.status = (code) => { res.statusCode = code; return res; };
                  res.json = (data) => {
                    res.setHeader('Content-Type', 'application/json');
                    res.end(JSON.stringify(data));
                  };
                  await sendOtpHandler(req, res);
                } catch (e) {
                  res.statusCode = 500;
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({ success: false, error: e.message }));
                }
              });
            } catch (err) {
              next(err);
            }
            return;
          }

          if (url === '/sitemap.xml' || url.startsWith('/api/sitemap')) {
            try {
              const sitemapHandler = (await import('./api/sitemap.js')).default || require('./api/sitemap.js');
              await sitemapHandler(req, res);
            } catch (err) {
              next(err);
            }
            return;
          }

          if (url === '/llms.txt' || url.startsWith('/api/llms')) {
            try {
              const llmsHandler = (await import('./api/llms.js')).default || require('./api/llms.js');
              await llmsHandler(req, res);
            } catch (err) {
              next(err);
            }
            return;
          }

          if (url === '/pages/blogs.html' || url === '/blogs' || url.startsWith('/api/blogs')) {
            try {
              const blogsHandler = (await import('./api/blogs.js')).default || require('./api/blogs.js');
              await blogsHandler(req, res);
            } catch (err) {
              next(err);
            }
            return;
          }

          if (url.startsWith('/article/') || url.startsWith('/api/article')) {
            try {
              const qIdx = url.indexOf('?');
              const params = new URLSearchParams(qIdx >= 0 ? url.slice(qIdx + 1) : '');
              req.query = Object.fromEntries(params.entries());
              const articleHandler = (await import('./api/article.js')).default || require('./api/article.js');
              await articleHandler(req, res);
            } catch (err) {
              next(err);
            }
            return;
          }

          next();
        });
      }
    }
  ],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        guidance: 'guidance.html',
        admin: 'pages/admin.html',
        notes: 'pages/notes.html',
        placement: 'pages/placement.html',
        login: 'pages/login.html',
        signin: 'pages/signin.html',
        about: 'pages/about.html',
        bsapyp: 'pages/bsapyp.html',
        certificates: 'pages/certificates.html',
        domicile: 'pages/domicile.html',
        caste: 'pages/caste.html',
        income: 'pages/income.html',
        assistance: 'pages/assistance.html',
        collegepyp: 'pages/collegepyp.html',
        contact: 'pages/contact.html',
        contributors: 'pages/contributors.html',
        disclaimer: 'pages/disclaimer.html',
        game: 'pages/game.html',
        hiring: 'pages/hiring.html',
        jobs: 'pages/jobs.html',
        padhai: 'pages/padhai.html',
        privacy: 'pages/privacy-policy.html',
        quizz: 'pages/quizz.html',
        scholarship: 'pages/scholarship.html',
        team: 'pages/team.html',
        terms: 'pages/terms-conditions.html',
        topper: 'pages/topper.html',
        unitwise: 'pages/unitwise.html',
        blogview: 'pages/blog-view.html',
      }
    }
  }
});
