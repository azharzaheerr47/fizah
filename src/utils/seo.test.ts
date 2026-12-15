import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../catalog/products.ts';
import {
  buildOrganizationJsonLd,
  buildProductJsonLd,
  buildRouteCanonicalPath,
  buildSeoDescriptor,
  findCollectionLandingMeta,
  normalizeCanonicalOrigin,
  resolveCollectionSlugFromCategory,
  truncateMetaDescription,
} from './seo.ts';

test('normalizeCanonicalOrigin enforces HTTPS for production hosts and preserves localhost HTTP', () => {
  assert.equal(normalizeCanonicalOrigin('http://fizahknits.com/'), 'https://fizahknits.com');
  assert.equal(normalizeCanonicalOrigin('fizahknits.com'), 'https://fizahknits.com');
  assert.equal(normalizeCanonicalOrigin('https://www.fizahknits.com/shop'), 'https://www.fizahknits.com');
  assert.equal(normalizeCanonicalOrigin('http://localhost:3000'), 'http://localhost:3000');
  assert.equal(normalizeCanonicalOrigin('http://127.0.0.1:4000'), 'http://127.0.0.1:4000');
});

test('collection and category canonical mapping produces clean non-duplicate slugs', () => {
  assert.equal(resolveCollectionSlugFromCategory('bags'), 'crochet-bags');
  assert.equal(resolveCollectionSlugFromCategory('flowers'), 'crochet-flowers');
  assert.equal(resolveCollectionSlugFromCategory('sweaters'), 'crochet-sweaters');
  assert.equal(resolveCollectionSlugFromCategory('gloves'), 'crochet-gloves');
  assert.equal(resolveCollectionSlugFromCategory('clothing'), 'crochet-clothing');

  const glovesMeta = findCollectionLandingMeta('crochet-gloves');
  assert.ok(glovesMeta);
  assert.equal(glovesMeta.filterType, 'category');
  assert.equal(glovesMeta.filterId, 'gloves');

  assert.equal(
    buildRouteCanonicalPath({ page: 'shop', category: 'bags', collection: 'all' }),
    '/collections/crochet-bags'
  );
  assert.equal(
    buildRouteCanonicalPath({ page: 'shop', category: 'all', collection: 'all', newOnly: true }),
    '/new'
  );
  assert.equal(
    buildRouteCanonicalPath({ page: 'product', productId: 'crochet-daisy-tote-bag' }),
    '/product/crochet-daisy-tote-bag'
  );
});

test('buildSeoDescriptor generates unique titles, descriptions, canonicals, and robots directives', () => {
  const origin = 'https://fizahknits.com';

  const home = buildSeoDescriptor({ origin, route: { page: 'home' }, products: PRODUCTS });
  assert.equal(home.canonicalUrl, 'https://fizahknits.com/');
  assert.equal(home.robots, 'index, follow');
  assert.match(home.title, /FIZAH\.KNITS/i);
  assert.ok(home.jsonLd.some((s) => s['@type'] === 'Organization'));
  assert.ok(home.jsonLd.some((s) => s['@type'] === 'WebSite'));

  const shop = buildSeoDescriptor({
    origin,
    route: { page: 'shop', category: 'all', collection: 'all' },
    products: PRODUCTS,
  });
  assert.equal(shop.canonicalUrl, 'https://fizahknits.com/shop');
  assert.equal(shop.robots, 'index, follow');
  assert.match(shop.title, /Fizah Store/i);

  const searchFiltered = buildSeoDescriptor({
    origin,
    route: { page: 'shop', category: 'all', collection: 'all' },
    products: PRODUCTS,
    hasNonIndexableQuery: true,
  });
  assert.equal(searchFiltered.robots, 'noindex, nofollow');
  assert.equal(searchFiltered.canonicalUrl, 'https://fizahknits.com/shop');

  const checkout = buildSeoDescriptor({ origin, route: { page: 'checkout' }, products: PRODUCTS });
  assert.equal(checkout.robots, 'noindex, nofollow');

  const admin = buildSeoDescriptor({
    origin,
    route: { page: 'admin', section: 'orders' },
    products: PRODUCTS,
  });
  assert.equal(admin.robots, 'noindex, nofollow');

  const missingProduct = buildSeoDescriptor({
    origin,
    route: { page: 'product', productId: 'non-existent-crochet-piece' },
    products: PRODUCTS,
  });
  assert.equal(missingProduct.statusCode, 404);
  assert.equal(missingProduct.robots, 'noindex, nofollow');
});

test('buildProductJsonLd includes real offer data and emits reviews ONLY when genuine approved reviews exist', () => {
  const origin = 'https://fizahknits.com';
  const product = PRODUCTS[0];

  const withoutReviews = buildProductJsonLd(origin, product, []);
  assert.equal(withoutReviews['@type'], 'Product');
  assert.equal((withoutReviews.offers as Record<string, unknown>).priceCurrency, 'PKR');
  assert.equal(withoutReviews.aggregateRating, undefined);
  assert.equal(withoutReviews.review, undefined);

  const withGenuineReviews = buildProductJsonLd(origin, product, [
    {
      id: 'rev-1',
      productId: product.id,
      productName: product.name,
      customerName: 'Hina',
      city: 'Lahore',
      rating: 5,
      comment: 'So neat and soft!',
      verifiedPurchase: true,
      status: 'APPROVED',
      createdAt: '2026-10-01T10:00:00.000Z',
    },
    {
      id: 'rev-2',
      productId: product.id,
      productName: product.name,
      customerName: 'Pending User',
      city: 'Karachi',
      rating: 1,
      comment: 'Pending moderation should not leak into schema',
      verifiedPurchase: false,
      status: 'PENDING',
      createdAt: '2026-10-02T10:00:00.000Z',
    },
  ]);

  assert.deepEqual(
    (withGenuineReviews.aggregateRating as Record<string, unknown>).reviewCount,
    1
  );
  assert.equal((withGenuineReviews.review as unknown[]).length, 1);

  const org = buildOrganizationJsonLd(origin);
  assert.ok((org.sameAs as string[]).includes('https://www.instagram.com/fizah.knits/'));
  assert.ok((org.sameAs as string[]).includes('https://wa.me/923275443502'));

  const truncated = truncateMetaDescription('word '.repeat(50), 158);
  assert.ok(truncated.length <= 158);
});
