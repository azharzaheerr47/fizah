import fs from 'node:fs';
import path from 'node:path';
import express, { type Request } from 'express';
import { createApiApp } from './server/createApp.ts';
import type { SeoDocumentDescriptor } from './src/utils/seo.ts';

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  const app = await createApiApp({ enableSsrPageFallback: false });
  const renderSeoPage = app.locals.renderSeoPage as (
    req: Request,
    templateOverride?: string
  ) => Promise<{ html: string; descriptor: SeoDocumentDescriptor }>;

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), {
        maxAge: '1y',
        immutable: true,
      })
    );
    app.use(
      '/src/assets',
      express.static(path.join(distDir, 'src/assets'), {
        maxAge: '1y',
        immutable: true,
      })
    );
    app.use(express.static(distDir, { index: false }));

    app.get('*', async (req, res, next) => {
      if (req.path.startsWith('/api')) {
        res.status(404).json({ error: 'API route not found.' });
        return;
      }
      try {
        const { html, descriptor } = await renderSeoPage(req);
        if (descriptor.robots.includes('noindex')) {
          res.setHeader('X-Robots-Tag', 'noindex, nofollow');
          res.setHeader('Cache-Control', 'no-store');
        } else {
          res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
        }
        res.status(descriptor.statusCode).type('text/html; charset=utf-8').send(html);
      } catch (err) {
        next(err);
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    const publicDir = path.resolve(process.cwd(), 'public');
    if (fs.existsSync(publicDir)) {
      app.use(express.static(publicDir, { index: false }));
    }

    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      if (req.path.startsWith('/api')) {
        res.status(404).json({ error: 'API route not found.' });
        return;
      }
      try {
        const rawTemplate = fs.readFileSync(
          path.resolve(process.cwd(), 'index.html'),
          'utf8'
        );
        const { html: seoInjected, descriptor } = await renderSeoPage(
          req,
          rawTemplate
        );
        const transformed = await vite.transformIndexHtml(
          req.originalUrl,
          seoInjected
        );
        if (descriptor.robots.includes('noindex')) {
          res.setHeader('X-Robots-Tag', 'noindex, nofollow');
          res.setHeader('Cache-Control', 'no-store');
        }
        res.status(descriptor.statusCode).type('text/html; charset=utf-8').send(transformed);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FIZAH.KNITS server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start FIZAH.KNITS server:', err instanceof Error ? err.message : err);
  process.exit(1);
});
