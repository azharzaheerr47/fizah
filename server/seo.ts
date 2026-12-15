import fs from 'node:fs';
import path from 'node:path';
import type { Request } from 'express';
import { STORE_CONFIG } from '../src/config/store.ts';
import type {
  CategoryRecord,
  CollectionRecord,
  PageRoute,
  Product,
  WebsiteSettingsRecord,
} from '../src/types/shop';
import type { StoreRepository } from './store.ts';
import {
  buildSeoDescriptor,
  CANONICAL_COLLECTION_SLUGS,
  CATEGORY_TO_COLLECTION_SLUG,
  findCollectionLandingMeta,
  normalizeCanonicalOrigin,
  resolveCollectionSlugFromCategory,
  type SeoDocumentDescriptor,
} from '../src/utils/seo.ts';
import { formatPKR, getEffectiveProductPrice } from '../src/utils/shopLogic.ts';

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeXml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function resolveRequestOrigin(req: Request): string {
  const explicit =
    process.env.SITE_URL?.trim() ||
    process.env.CANONICAL_DOMAIN?.trim() ||
    '';

  if (explicit) {
    return normalizeCanonicalOrigin(explicit);
  }

  const forwardedHost = req.get('x-forwarded-host')?.split(',')[0]?.trim();
  const host = forwardedHost || req.get('host') || '';
  const lowerHost = host.toLowerCase();
  const isCustomOrLocalHost =
    Boolean(lowerHost) && !lowerHost.endsWith('.vercel.app');

  if (isCustomOrLocalHost) {
    const forwardedProto = req.get('x-forwarded-proto')?.split(',')[0]?.trim();
    const proto = forwardedProto || req.protocol || 'http';
    return normalizeCanonicalOrigin(`${proto}://${host}`);
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim()}`
    : '';
  if (vercelProd) {
    return normalizeCanonicalOrigin(vercelProd);
  }

  if (host) {
    return normalizeCanonicalOrigin(`https://${host}`);
  }

  if (
    process.env.APP_URL &&
    process.env.APP_URL !== 'MY_APP_URL' &&
    /^https?:\/\//i.test(process.env.APP_URL.trim())
  ) {
    return normalizeCanonicalOrigin(process.env.APP_URL.trim());
  }

  return normalizeCanonicalOrigin('http://localhost:3000');
}

export function getCanonicalRedirectUrl(req: Request): string | null {
  if (req.method !== 'GET' && req.method !== 'HEAD') return null;

  const pathname = req.path;
  if (
    pathname.startsWith('/api') ||
    pathname.startsWith('/assets') ||
    pathname.startsWith('/src/') ||
    pathname === '/sitemap.xml' ||
    pathname === '/robots.txt'
  ) {
    return null;
  }

  const origin = resolveRequestOrigin(req);
  const canonicalHost = process.env.CANONICAL_HOST?.trim().toLowerCase() || '';
  const forwardedHost = (req.get('x-forwarded-host') || req.get('host') || '')
    .split(',')[0]
    .trim()
    .toLowerCase();
  const isLocal =
    forwardedHost.startsWith('localhost') ||
    forwardedHost.startsWith('127.0.0.1') ||
    !forwardedHost;
  const isVercelPreview = forwardedHost.endsWith('.vercel.app');

  let targetHostOrigin = origin;
  let hostRedirectNeeded = false;
  if (
    canonicalHost &&
    !isLocal &&
    !isVercelPreview &&
    forwardedHost &&
    forwardedHost !== canonicalHost
  ) {
    targetHostOrigin = normalizeCanonicalOrigin(`https://${canonicalHost}`);
    hostRedirectNeeded = true;
  }

  let nextPath = pathname;
  let pathRedirectNeeded = false;

  // Strip trailing slash except root
  if (nextPath.length > 1 && nextPath.endsWith('/')) {
    nextPath = nextPath.replace(/\/+$/, '') || '/';
    pathRedirectNeeded = true;
  }

  const lower = nextPath.toLowerCase();
  if (lower === '/home' || lower === '/index.html') {
    nextPath = '/';
    pathRedirectNeeded = true;
  } else if (lower.startsWith('/products/')) {
    const slug = nextPath.slice('/products/'.length);
    if (slug) {
      nextPath = `/product/${slug}`;
      pathRedirectNeeded = true;
    }
  } else if (lower.startsWith('/collections/')) {
    const rawSlug = decodeURIComponent(nextPath.slice('/collections/'.length)).toLowerCase();
    const mapped = CATEGORY_TO_COLLECTION_SLUG[rawSlug];
    if (mapped && mapped !== rawSlug) {
      nextPath = `/collections/${mapped}`;
      pathRedirectNeeded = true;
    }
  } else if (lower === '/shop' && typeof req.query.category === 'string' && req.query.category.trim()) {
    const slug = resolveCollectionSlugFromCategory(req.query.category);
    return `${origin}/collections/${encodeURIComponent(slug)}`;
  }

  if (!hostRedirectNeeded && !pathRedirectNeeded) {
    return null;
  }

  const queryIndex = req.originalUrl.indexOf('?');
  const qs = queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : '';
  return `${hostRedirectNeeded ? targetHostOrigin : origin}${nextPath}${qs}`;
}

export function parseServerPageRoute(
  rawPathname: string,
  query: Record<string, unknown>
): { route: PageRoute; hasNonIndexableQuery: boolean } {
  const cleanPath = rawPathname.replace(/\/+$/, '') || '/';
  const lower = cleanPath.toLowerCase();
  const hasQueryFilter =
    Boolean(typeof query.q === 'string' && query.q.trim()) ||
    Boolean(typeof query.wishlist === 'string' && query.wishlist.trim()) ||
    Boolean(typeof query.sort === 'string' && query.sort.trim());

  if (lower === '/') {
    return { route: { page: 'home' }, hasNonIndexableQuery: false };
  }
  if (lower === '/shop') {
    const wishlistOnly = query.wishlist === '1' || query.wishlist === 'true';
    return {
      route: { page: 'shop', category: 'all', collection: 'all', wishlistOnly },
      hasNonIndexableQuery: hasQueryFilter || wishlistOnly,
    };
  }
  if (lower === '/new') {
    return {
      route: { page: 'shop', category: 'all', collection: 'all', newOnly: true },
      hasNonIndexableQuery: hasQueryFilter,
    };
  }
  if (lower === '/collections') {
    return { route: { page: 'collections' }, hasNonIndexableQuery: hasQueryFilter };
  }
  if (lower.startsWith('/collections/')) {
    const slug = decodeURIComponent(cleanPath.slice('/collections/'.length)).toLowerCase();
    const meta = findCollectionLandingMeta(slug);
    if (meta) {
      return {
        route: {
          page: 'shop',
          category: meta.filterType === 'category' ? meta.filterId : 'all',
          collection: meta.filterType === 'collection' ? meta.filterId : 'all',
        },
        hasNonIndexableQuery: hasQueryFilter,
      };
    }
    return {
      route: {
        page: 'shop',
        category: 'all',
        collection: slug,
      },
      hasNonIndexableQuery: hasQueryFilter,
    };
  }
  if (lower.startsWith('/product/')) {
    const slug = decodeURIComponent(cleanPath.slice('/product/'.length));
    if (slug) {
      return { route: { page: 'product', productId: slug }, hasNonIndexableQuery: false };
    }
  }
  if (lower === '/about') {
    return { route: { page: 'about' }, hasNonIndexableQuery: false };
  }
  if (lower === '/contact') {
    return { route: { page: 'contact' }, hasNonIndexableQuery: false };
  }
  if (lower === '/checkout') {
    return { route: { page: 'checkout' }, hasNonIndexableQuery: true };
  }
  if (lower === '/admin' || lower.startsWith('/admin/')) {
    const sub = lower.startsWith('/admin/') ? lower.slice('/admin/'.length) : 'dashboard';
    return {
      route: { page: 'admin', section: sub as PageRoute extends { page: 'admin'; section?: infer S } ? S : never },
      hasNonIndexableQuery: true,
    };
  }
  return {
    route: { page: 'not-found', attemptedPath: cleanPath },
    hasNonIndexableQuery: true,
  };
}

export function generateRobotsTxt(origin: string): string {
  const cleanOrigin = normalizeCanonicalOrigin(origin);
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin/',
    'Disallow: /admin',
    'Disallow: /api/',
    'Disallow: /checkout',
    '',
    `Sitemap: ${cleanOrigin}/sitemap.xml`,
    '',
  ].join('\n');
}

export async function generateSitemapXml(
  origin: string,
  store: StoreRepository
): Promise<string> {
  const cleanOrigin = normalizeCanonicalOrigin(origin);
  const [products, categories, collections] = await Promise.all([
    store.listProducts(false),
    store.listCategories(false),
    store.listCollections(false),
  ]);

  const publishedProducts = products.filter((p) => p.published !== false);

  interface SitemapEntry {
    loc: string;
    lastmod?: string;
    changefreq?: string;
    priority?: string;
  }

  const seenLocs = new Set<string>();
  const entries: SitemapEntry[] = [];
  const pushEntry = (entry: SitemapEntry) => {
    if (seenLocs.has(entry.loc)) return;
    seenLocs.add(entry.loc);
    entries.push(entry);
  };

  pushEntry({ loc: `${cleanOrigin}/`, changefreq: 'weekly', priority: '1.0' });
  pushEntry({ loc: `${cleanOrigin}/shop`, changefreq: 'daily', priority: '0.9' });
  pushEntry({ loc: `${cleanOrigin}/collections`, changefreq: 'weekly', priority: '0.9' });
  if (publishedProducts.some((p) => p.isNewArrival)) {
    pushEntry({ loc: `${cleanOrigin}/new`, changefreq: 'weekly', priority: '0.8' });
  }
  pushEntry({ loc: `${cleanOrigin}/about`, changefreq: 'monthly', priority: '0.7' });
  pushEntry({ loc: `${cleanOrigin}/contact`, changefreq: 'monthly', priority: '0.7' });

  // Non-empty canonical collections & categories
  for (const colMeta of CANONICAL_COLLECTION_SLUGS) {
    const count = publishedProducts.filter((p) =>
      colMeta.filterType === 'collection'
        ? p.collection === colMeta.filterId
        : p.category === colMeta.filterId
    ).length;
    if (count > 0) {
      pushEntry({
        loc: `${cleanOrigin}/collections/${encodeURIComponent(colMeta.slug)}`,
        changefreq: 'weekly',
        priority: '0.8',
      });
    }
  }

  for (const col of collections) {
    if (col.visible === false) continue;
    const slug = col.slug || col.id;
    const count = publishedProducts.filter((p) => p.collection === col.id).length;
    if (count > 0) {
      pushEntry({
        loc: `${cleanOrigin}/collections/${encodeURIComponent(slug)}`,
        changefreq: 'weekly',
        priority: '0.8',
      });
    }
  }

  for (const cat of categories) {
    if (cat.visible === false) continue;
    const count = publishedProducts.filter((p) => p.category === cat.id).length;
    if (count > 0) {
      const slug = resolveCollectionSlugFromCategory(cat.id);
      pushEntry({
        loc: `${cleanOrigin}/collections/${encodeURIComponent(slug)}`,
        changefreq: 'weekly',
        priority: '0.8',
      });
    }
  }

  // Published products (with real createdAt date only when valid)
  for (const product of publishedProducts) {
    const slug = product.slug || product.id;
    let lastmod: string | undefined;
    if (product.createdAt) {
      const d = new Date(product.createdAt);
      if (!Number.isNaN(d.getTime())) {
        lastmod = d.toISOString().split('T')[0];
      }
    }
    pushEntry({
      loc: `${cleanOrigin}/product/${encodeURIComponent(slug)}`,
      lastmod,
      changefreq: 'weekly',
      priority: '0.85',
    });
  }

  const urlNodes = entries
    .map((e) => {
      const lines = [`  <url>`, `    <loc>${escapeXml(e.loc)}</loc>`];
      if (e.lastmod) lines.push(`    <lastmod>${escapeXml(e.lastmod)}</lastmod>`);
      if (e.changefreq) lines.push(`    <changefreq>${escapeXml(e.changefreq)}</changefreq>`);
      if (e.priority) lines.push(`    <priority>${escapeXml(e.priority)}</priority>`);
      lines.push(`  </url>`);
      return lines.join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlNodes,
    '</urlset>',
    '',
  ].join('\n');
}

function buildSeoHeadBlock(descriptor: SeoDocumentDescriptor): string {
  const tags: string[] = [
    `<title>${escapeHtml(descriptor.title)}</title>`,
    `<meta name="description" content="${escapeHtml(descriptor.description)}" />`,
    `<meta name="robots" content="${escapeHtml(descriptor.robots)}" />`,
    `<link rel="canonical" href="${escapeHtml(descriptor.canonicalUrl)}" />`,
    `<meta property="og:site_name" content="FIZAH.KNITS" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:type" content="${escapeHtml(descriptor.ogType)}" />`,
    `<meta property="og:title" content="${escapeHtml(descriptor.ogTitle)}" />`,
    `<meta property="og:description" content="${escapeHtml(descriptor.ogDescription)}" />`,
    `<meta property="og:url" content="${escapeHtml(descriptor.ogUrl)}" />`,
    `<meta property="og:image" content="${escapeHtml(descriptor.ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(descriptor.ogTitle)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(descriptor.ogDescription)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(descriptor.ogImage)}" />`,
  ];

  if (descriptor.ogType === 'product') {
    if (descriptor.priceAmount) {
      tags.push(
        `<meta property="product:price:amount" content="${escapeHtml(descriptor.priceAmount)}" />`
      );
    }
    if (descriptor.priceCurrency) {
      tags.push(
        `<meta property="product:price:currency" content="${escapeHtml(descriptor.priceCurrency)}" />`
      );
    }
    if (descriptor.availability) {
      tags.push(
        `<meta property="product:availability" content="${escapeHtml(descriptor.availability)}" />`
      );
    }
  }

  for (const schema of descriptor.jsonLd) {
    const safeJson = JSON.stringify(schema).replace(/<\/script>/gi, '<\\/script>');
    tags.push(
      `<script type="application/ld+json" data-fizah-seo="jsonld">${safeJson}</script>`
    );
  }

  return tags.join('\n    ');
}

function buildSemanticSsrBody(
  route: PageRoute,
  products: Product[],
  categories: CategoryRecord[],
  collections: CollectionRecord[],
  settings: WebsiteSettingsRecord | null
): string {
  const published = products.filter((p) => p.published !== false);
  const brand = escapeHtml(settings?.brandName || STORE_CONFIG.brandName);
  const waDisplay = escapeHtml(
    settings?.whatsappDisplayNumber || STORE_CONFIG.whatsappDisplayNumber
  );
  const waNum = escapeHtml(
    (settings?.whatsappBusinessNumber || STORE_CONFIG.whatsappBusinessNumber).replace(/[^\d]/g, '')
  );
  const igUrl = escapeHtml(settings?.instagramUrl || STORE_CONFIG.instagramUrl);

  const navLinks = `
    <header style="padding:16px;border-bottom:1px solid #EBDCE1;">
      <a href="/"><strong>${brand}</strong></a>
      <nav aria-label="Primary">
        <a href="/">Home</a> |
        <a href="/shop">Shop</a> |
        <a href="/collections">Collections</a> |
        <a href="/new">New Arrivals</a> |
        <a href="/about">About Us</a> |
        <a href="/contact">Contact</a>
      </nav>
    </header>
  `;

  let mainContent = '';
  if (route.page === 'home') {
    const featured = published.slice(0, 8);
    mainContent = `
      <main>
        <h1>Little Stitches, Big Warmth — ${brand}</h1>
        <p>Handcrafted crochet bags, crochet sweaters, everlasting crochet flowers, gloves, plushies, and custom crochet products stitched slowly with love.</p>
        <section>
          <h2>Explore Crochet Collections</h2>
          <ul>
            ${CANONICAL_COLLECTION_SLUGS.map(
              (c) => `<li><a href="/collections/${escapeHtml(c.slug)}">${escapeHtml(c.h1)}</a></li>`
            ).join('\n')}
          </ul>
        </section>
        <section>
          <h2>Featured Handmade Crochet Pieces</h2>
          <ul>
            ${featured
              .map(
                (p) =>
                  `<li><a href="/product/${escapeHtml(p.slug || p.id)}">${escapeHtml(
                    p.name
                  )}</a> — ${escapeHtml(formatPKR(getEffectiveProductPrice(p)))}</li>`
              )
              .join('\n')}
          </ul>
        </section>
      </main>
    `;
  } else if (route.page === 'collections') {
    mainContent = `
      <main>
        <h1>Fizah Crochet Collections &amp; Handmade Designs</h1>
        <p>Explore curated handmade crochet products across crochet fashion, sweaters, clothing, bags, accessories, gloves, flowers, plushies, and home decor.</p>
        <ul>
          ${CANONICAL_COLLECTION_SLUGS.map(
            (c) =>
              `<li><a href="/collections/${escapeHtml(c.slug)}">${escapeHtml(c.h1)}</a> — ${escapeHtml(
                c.description
              )}</li>`
          ).join('\n')}
        </ul>
      </main>
    `;
  } else if (route.page === 'shop') {
    const activeSlug =
      route.collection && route.collection !== 'all'
        ? route.collection
        : route.category && route.category !== 'all'
          ? resolveCollectionSlugFromCategory(route.category)
          : '';
    const meta = activeSlug
      ? findCollectionLandingMeta(activeSlug, categories, collections)
      : null;
    const list = published.filter((p) => {
      if (route.newOnly && !p.isNewArrival) return false;
      if (meta?.filterType === 'collection' && p.collection !== meta.filterId) return false;
      if (meta?.filterType === 'category' && p.category !== meta.filterId) return false;
      if (!meta && route.collection && route.collection !== 'all' && p.collection !== route.collection) {
        return false;
      }
      return true;
    });
    const heading = route.newOnly
      ? 'New Arrivals — Latest Fizah Crochet Designs'
      : meta
        ? meta.h1
        : 'Shop Handmade Crochet Products';
    const intro = route.newOnly
      ? 'Discover the newest small-batch crochet pieces fresh off the hook at FIZAH.KNITS.'
      : meta
        ? meta.intro
        : 'Browse every handmade crochet bag, cardigan, sweater, flower bouquet, glove pair, plushie, and home decor creation at the Fizah store.';

    mainContent = `
      <main>
        <h1>${escapeHtml(heading)}</h1>
        <p>${escapeHtml(intro)}</p>
        <ul>
          ${list
            .map(
              (p) =>
                `<li><a href="/product/${escapeHtml(p.slug || p.id)}">${escapeHtml(
                  p.name
                )}</a> — ${escapeHtml(formatPKR(getEffectiveProductPrice(p)))} (${escapeHtml(
                  p.categoryLabel
                )})</li>`
            )
            .join('\n')}
        </ul>
      </main>
    `;
  } else if (route.page === 'product') {
    const product = published.find(
      (p) => p.slug === route.productId || p.id === route.productId
    );
    if (product) {
      const colSlug =
        product.collection || resolveCollectionSlugFromCategory(product.category);
      mainContent = `
        <main>
          <nav aria-label="Breadcrumb">
            <a href="/">Home</a> / <a href="/shop">Shop</a> /
            <a href="/collections/${escapeHtml(colSlug)}">${escapeHtml(
              product.collectionLabel || product.categoryLabel
            )}</a> /
            <span>${escapeHtml(product.name)}</span>
          </nav>
          <h1>${escapeHtml(product.name)}</h1>
          <p>${escapeHtml(formatPKR(getEffectiveProductPrice(product)))}</p>
          <p>${escapeHtml(product.description)}</p>
          <p>Yarn &amp; Craft: ${escapeHtml(product.yarnMaterial)}. Preparation Time: ${escapeHtml(
            product.preparationTime
          )}.</p>
        </main>
      `;
    } else {
      mainContent = `
        <main>
          <h1>Product Not Found</h1>
          <p>We could not find that handmade crochet creation. <a href="/shop">Browse the Fizah store</a>.</p>
        </main>
      `;
    }
  } else if (route.page === 'about') {
    mainContent = `
      <main>
        <h1>About ${brand} — Handmade Crochet Boutique</h1>
        <p>${brand} began around a sunlit wooden table with pastel yarn and a single crochet hook—creating handmade crochet clothing, crochet bags, sweaters, and everlasting flower bouquets one stitch at a time.</p>
        <p><a href="/shop">Explore our handmade catalogue</a> or <a href="/contact">request a custom crochet order</a>.</p>
      </main>
    `;
  } else if (route.page === 'contact') {
    mainContent = `
      <main>
        <h1>Contact ${brand} — Custom Crochet Orders &amp; Store Support</h1>
        <p>Reach out to the Fizah store on WhatsApp (${waDisplay}) or Instagram (<a href="${igUrl}">${igUrl}</a>) for custom crochet orders, bespoke shades, sizing, and delivery support across Pakistan.</p>
        <p><a href="https://wa.me/${waNum}">Chat on WhatsApp</a></p>
      </main>
    `;
  } else if (route.page === 'checkout' || route.page === 'admin') {
    mainContent = `<main><h1>${brand}</h1></main>`;
  } else {
    mainContent = `
      <main>
        <h1>Page Not Found</h1>
        <p>The page you requested could not be found. <a href="/">Return Home</a> or <a href="/shop">Browse All Products</a>.</p>
      </main>
    `;
  }

  return `<div data-ssr-fallback="true" style="max-width:72rem;margin:0 auto;padding:16px;font-family:sans-serif;color:#30262B;">${navLinks}${mainContent}</div>`;
}

export function injectSeoIntoHtml(
  templateHtml: string,
  descriptor: SeoDocumentDescriptor,
  route: PageRoute,
  products: Product[],
  categories: CategoryRecord[],
  collections: CollectionRecord[],
  settings: WebsiteSettingsRecord | null
): string {
  const headTags = buildSeoHeadBlock(descriptor);
  let html = templateHtml.replace(
    /<!--\s*SEO_META_START\s*-->[\s\S]*?<!--\s*SEO_META_END\s*-->/,
    `<!-- SEO_META_START -->\n    ${headTags}\n    <!-- SEO_META_END -->`
  );

  const ssrBody = buildSemanticSsrBody(route, products, categories, collections, settings);
  html = html.replace(
    /<!--\s*SEO_SSR_START\s*-->[\s\S]*?<!--\s*SEO_SSR_END\s*-->/,
    `<!-- SEO_SSR_START -->${ssrBody}<!-- SEO_SSR_END -->`
  );

  return html;
}

export function resolveHtmlTemplatePath(): string {
  const candidates = [
    path.resolve(process.cwd(), 'api/_lib/index.html'),
    path.resolve(process.cwd(), 'dist/index.html'),
    path.resolve(process.cwd(), 'index.html'),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return candidates[candidates.length - 1];
}

export async function renderSeoPageHtml(
  req: Request,
  store: StoreRepository,
  templateOverride?: string
): Promise<{ html: string; descriptor: SeoDocumentDescriptor }> {
  const origin = resolveRequestOrigin(req);
  const { route, hasNonIndexableQuery } = parseServerPageRoute(
    req.path,
    req.query as Record<string, unknown>
  );

  const [products, categories, collections, settings] = await Promise.all([
    store.listProducts(false),
    store.listCategories(false),
    store.listCollections(false),
    store.getSettings(),
  ]);

  let productReviews = [] as Awaited<ReturnType<StoreRepository['listReviewsForProduct']>>;
  if (route.page === 'product') {
    const matched = products.find(
      (p) =>
        p.published !== false &&
        (p.slug === route.productId || p.id === route.productId)
    );
    if (matched) {
      productReviews = await store.listReviewsForProduct(matched.id);
    }
  }

  const descriptor = buildSeoDescriptor({
    origin,
    route,
    products,
    categories,
    collections,
    settings,
    productReviews,
    hasNonIndexableQuery,
  });

  const templateHtml =
    templateOverride ?? fs.readFileSync(resolveHtmlTemplatePath(), 'utf8');
  const html = injectSeoIntoHtml(
    templateHtml,
    descriptor,
    route,
    products,
    categories,
    collections,
    settings
  );

  return { html, descriptor };
}
