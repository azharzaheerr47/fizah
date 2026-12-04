import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { createApiApp } from './server/createApp.ts';

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  const app = await createApiApp();

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api')) {
        res.status(404).json({ error: 'API route not found.' });
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'), (err) => {
        if (err) next(err);
      });
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    const publicDir = path.resolve(process.cwd(), 'public');
    if (fs.existsSync(publicDir)) {
      app.use(express.static(publicDir));
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FIZAH.KNITS server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start FIZAH.KNITS server:', err instanceof Error ? err.message : err);
  process.exit(1);
});
