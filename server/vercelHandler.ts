import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Express } from 'express';
import { createApiApp } from './createApp.ts';

let appPromise: Promise<Express> | null = null;

function getApp(): Promise<Express> {
  if (!appPromise) {
    appPromise = createApiApp().catch((err) => {
      appPromise = null;
      throw err;
    });
  }
  return appPromise;
}

function normalizeVercelRequestUrl(req: IncomingMessage): void {
  const rawUrl = req.url || '/';
  const parsed = new URL(rawUrl, 'http://localhost');
  const pathParam = parsed.searchParams.get('__path');

  if (pathParam === '__seo_sitemap') {
    req.url = '/sitemap.xml';
    return;
  }

  if (pathParam === '__seo_robots') {
    req.url = '/robots.txt';
    return;
  }

  if (pathParam === '__seo_page') {
    const routeParam = parsed.searchParams.get('__route') || '/';
    parsed.searchParams.delete('__path');
    parsed.searchParams.delete('__route');
    const cleanRoute = routeParam.startsWith('/') ? routeParam : `/${routeParam}`;
    const qs = parsed.searchParams.toString();
    req.url = `${cleanRoute}${qs ? `?${qs}` : ''}`;
    return;
  }

  if (
    pathParam !== null &&
    (parsed.pathname === '/api' ||
      parsed.pathname === '/api/' ||
      parsed.pathname === '/api/index' ||
      parsed.pathname === '/api/index.js')
  ) {
    parsed.searchParams.delete('__path');
    const cleanSub = pathParam.replace(/^\/+/, '');
    const qs = parsed.searchParams.toString();
    req.url = `/api${cleanSub ? `/${cleanSub}` : ''}${qs ? `?${qs}` : ''}`;
    return;
  }

  if (pathParam !== null) {
    parsed.searchParams.delete('__path');
    const qs = parsed.searchParams.toString();
    req.url = `${parsed.pathname}${qs ? `?${qs}` : ''}`;
  }
}

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse
): Promise<void> {
  normalizeVercelRequestUrl(req);
  const app = await getApp();
  app(req as Parameters<Express>[0], res as Parameters<Express>[1]);
}
