import { STORE_CONFIG } from '../config/store.ts';
import {
  FEATURED_CATEGORIES,
  HERO_IMAGE,
  TRENDING_COLLECTIONS,
} from '../catalog/products.ts';
import type {
  CategoryRecord,
  CollectionRecord,
  PageRoute,
  Product,
  ReviewRecord,
  WebsiteSettingsRecord,
} from '../types/shop';
import {
  getEffectiveProductPrice,
  sanitizeExternalUrl,
} from './shopLogic.ts';

export interface CollectionLandingMeta {
  slug: string;
  title: string;
  h1: string;
  description: string;
  intro: string;
  keyword: string;
  filterType: 'collection' | 'category';
  filterId: string;
}

export const CANONICAL_COLLECTION_SLUGS: CollectionLandingMeta[] = [
  {
    slug: 'crochet-fashion',
    title: 'Crochet Fashion & Sweaters — Fizah Crochet Designs | FIZAH.KNITS',
    h1: 'Handmade Crochet Fashion & Sweaters',
    description:
      'Shop handmade crochet sweaters, granny square cardigans, breezy crochet clothing, bucket hats, and soft seasonal layers from FIZAH.KNITS.',
    intro:
      'Explore slow-crafted crochet fashion by Fizah Knits—from heirloom granny square cardigans and oversized crochet sweaters to lightweight crochet clothing stitched to order in breathable yarn.',
    keyword: 'crochet sweaters',
    filterType: 'collection',
    filterId: 'crochet-fashion',
  },
  {
    slug: 'crochet-bags',
    title: 'Handmade Crochet Bags & Daisy Totes | FIZAH.KNITS',
    h1: 'Handmade Crochet Bags',
    description:
      'Discover handmade crochet bags, daisy granny square totes, pastel shoulder bags, and coquette purses crafted by FIZAH.KNITS with nationwide delivery.',
    intro:
      'Carry everyday essentials in handcrafted crochet bags made stitch by stitch with 100% combed cotton yarn, cotton linings, and custom pastel palettes at the Fizah store.',
    keyword: 'handmade crochet products',
    filterType: 'collection',
    filterId: 'crochet-bags',
  },
  {
    slug: 'crochet-accessories',
    title: 'Handmade Crochet Accessories, Gloves & Bows | FIZAH.KNITS',
    h1: 'Handmade Crochet Accessories & Gloves',
    description:
      'Browse handmade crochet accessories including scalloped crochet gloves, coquette hair bows, scrunchies, flower clips, and dainty charms from FIZAH.KNITS.',
    intro:
      'Thoughtful finishing touches handmade with love—including fingerless crochet gloves, dainty coquette hair bows, headbands, and floral clips designed in small studio batches.',
    keyword: 'handmade crochet accessories',
    filterType: 'collection',
    filterId: 'crochet-accessories',
  },
  {
    slug: 'crochet-flowers',
    title: 'Everlasting Handmade Crochet Flowers & Bouquets | FIZAH.KNITS',
    h1: 'Everlasting Crochet Flowers & Bouquets',
    description:
      'Gift everlasting handmade crochet flowers, pastel tulip bouquets, crocheted roses, and sunflowers from FIZAH.KNITS—keepsake blooms that never wilt.',
    intro:
      'Hand-sculpted crochet flowers and ribbon-wrapped bouquets crafted for birthdays, anniversaries, and bedside styling—everlasting Fizah crochet designs made to keep.',
    keyword: 'Fizah crochet designs',
    filterType: 'collection',
    filterId: 'crochet-flowers',
  },
  {
    slug: 'crochet-plushies',
    title: 'Handmade Crochet Plushies & Amigurumi Gifts | FIZAH.KNITS',
    h1: 'Handmade Crochet Plushies & Amigurumi',
    description:
      'Adopt cozy handmade crochet plushies, amigurumi teddy bears, floppy bunnies, and pastel keepsakes stitched softly by FIZAH.KNITS.',
    intro:
      'Soft, huggable handmade crochet plushies crafted individually with child-safe details and gentle pastel yarns—ready for gifting across Pakistan.',
    keyword: 'handmade crochet products',
    filterType: 'collection',
    filterId: 'crochet-plushies',
  },
  {
    slug: 'crochet-home-decor',
    title: 'Handmade Crochet Home Decor & Cushions | FIZAH.KNITS',
    h1: 'Handmade Crochet Home Decor',
    description:
      'Warm up your space with handmade crochet home decor, pastel cushion covers, scalloped coasters, plant pot wraps, and cozy throws from FIZAH.KNITS.',
    intro:
      'Bring artisan texture to sunlit corners with Fizah Knits crochet home decor—hand-joined floral cushions, scalloped table coasters, and soft textured throws.',
    keyword: 'Fizah Knits crochet',
    filterType: 'collection',
    filterId: 'crochet-home-decor',
  },
  {
    slug: 'crochet-clothing',
    title: 'Handmade Crochet Clothing, Halter Tops & Skirts | FIZAH.KNITS',
    h1: 'Handmade Crochet Clothing',
    description:
      'Shop breathable handmade crochet clothing including floral halter tops, delicate shrugs, and cottagecore skirts stitched to order by FIZAH.KNITS.',
    intro:
      'Airy, made-to-order crochet clothing crafted from soft combed cotton yarn—customizable in your preferred sizing and pastel palette.',
    keyword: 'crochet clothing',
    filterType: 'category',
    filterId: 'clothing',
  },
  {
    slug: 'crochet-sweaters',
    title: 'Handmade Crochet Sweaters & Granny Cardigans | FIZAH.KNITS',
    h1: 'Handmade Crochet Sweaters & Cardigans',
    description:
      'Cozy handmade crochet sweaters and lavender granny square cardigans crafted one motif at a time by FIZAH.KNITS.',
    intro:
      'Heirloom crochet sweaters and relaxed-fit granny square cardigans blocked and joined by hand for effortless warmth and soft drape.',
    keyword: 'crochet sweaters',
    filterType: 'category',
    filterId: 'sweaters',
  },
  {
    slug: 'crochet-gloves',
    title: 'Handmade Crochet Gloves & Scalloped Wristlets | FIZAH.KNITS',
    h1: 'Handmade Crochet Gloves',
    description:
      'Keep warm with handmade scalloped fingerless crochet gloves and cozy wristlets crafted in pastel yarns at FIZAH.KNITS.',
    intro:
      'Lightweight, soft-edged crochet gloves designed for chilly study mornings, typing, and layering with pastel cardigans.',
    keyword: 'crochet gloves',
    filterType: 'category',
    filterId: 'gloves',
  },
];

export const CATEGORY_TO_COLLECTION_SLUG: Record<string, string> = {
  bags: 'crochet-bags',
  flowers: 'crochet-flowers',
  clothing: 'crochet-clothing',
  sweaters: 'crochet-sweaters',
  gloves: 'crochet-gloves',
  accessories: 'crochet-accessories',
  plushies: 'crochet-plushies',
  'home-decor': 'crochet-home-decor',
};

export function resolveCollectionSlugFromCategory(categoryId: string): string {
  const clean = categoryId.trim().toLowerCase();
  if (CATEGORY_TO_COLLECTION_SLUG[clean]) {
    return CATEGORY_TO_COLLECTION_SLUG[clean];
  }
  const bySlug = CANONICAL_COLLECTION_SLUGS.find(
    (entry) => entry.slug === clean || entry.filterId === clean
  );
  if (bySlug) return bySlug.slug;
  return clean.startsWith('crochet-') ? clean : `crochet-${clean}`;
}

export function findCollectionLandingMeta(
  slugOrId: string,
  categories?: CategoryRecord[],
  collections?: CollectionRecord[]
): CollectionLandingMeta | null {
  const clean = slugOrId.trim().toLowerCase();
  const staticMatch = CANONICAL_COLLECTION_SLUGS.find((c) => c.slug === clean);
  if (staticMatch) {
    // Allow dynamic CMS overrides from DB collections/categories if present
    const dbCol = (collections || []).find(
      (col) => col.id.toLowerCase() === staticMatch.filterId || col.slug.toLowerCase() === clean
    );
    if (dbCol && staticMatch.filterType === 'collection') {
      return {
        ...staticMatch,
        h1: dbCol.name || staticMatch.h1,
        intro: dbCol.description || staticMatch.intro,
      };
    }
    const dbCat = (categories || []).find(
      (cat) => cat.id.toLowerCase() === staticMatch.filterId || cat.slug.toLowerCase() === clean
    );
    if (dbCat && staticMatch.filterType === 'category') {
      return {
        ...staticMatch,
        h1: dbCat.name || staticMatch.h1,
        intro: dbCat.description || dbCat.subtitle || staticMatch.intro,
      };
    }
    return staticMatch;
  }

  // Dynamic collection created in Admin CMS
  const dynamicCol = (collections || []).find(
    (c) => c.visible !== false && (c.slug.toLowerCase() === clean || c.id.toLowerCase() === clean)
  );
  if (dynamicCol) {
    return {
      slug: dynamicCol.slug || dynamicCol.id,
      title: `${dynamicCol.name} — Handmade Crochet | FIZAH.KNITS`,
      h1: dynamicCol.name,
      description: truncateMetaDescription(
        dynamicCol.description ||
          `Explore ${dynamicCol.name} handcrafted to order at FIZAH.KNITS with nationwide delivery across Pakistan.`,
        158
      ),
      intro: dynamicCol.description || `Explore ${dynamicCol.name} stitched with love at FIZAH.KNITS.`,
      keyword: dynamicCol.name.toLowerCase(),
      filterType: 'collection',
      filterId: dynamicCol.id,
    };
  }

  // Dynamic category created in Admin CMS
  const dynamicCat = (categories || []).find(
    (c) =>
      c.visible !== false &&
      (c.slug.toLowerCase() === clean ||
        c.id.toLowerCase() === clean ||
        resolveCollectionSlugFromCategory(c.id) === clean)
  );
  if (dynamicCat) {
    const canonicalSlug = resolveCollectionSlugFromCategory(dynamicCat.id);
    return {
      slug: canonicalSlug,
      title: `${dynamicCat.name} — Handmade Crochet | FIZAH.KNITS`,
      h1: dynamicCat.name,
      description: truncateMetaDescription(
        dynamicCat.description ||
          dynamicCat.subtitle ||
          `Shop ${dynamicCat.name} handcrafted individually to order at FIZAH.KNITS.`,
        158
      ),
      intro: dynamicCat.description || dynamicCat.subtitle,
      keyword: dynamicCat.name.toLowerCase(),
      filterType: 'category',
      filterId: dynamicCat.id,
    };
  }

  // Also check fallback FEATURED_CATEGORIES / TRENDING_COLLECTIONS
  const fallbackCol = TRENDING_COLLECTIONS.find((c) => c.id === clean);
  if (fallbackCol) {
    return {
      slug: fallbackCol.id,
      title: `${fallbackCol.name} | FIZAH.KNITS`,
      h1: fallbackCol.name,
      description: truncateMetaDescription(fallbackCol.description, 158),
      intro: fallbackCol.description,
      keyword: fallbackCol.name.toLowerCase(),
      filterType: 'collection',
      filterId: fallbackCol.id,
    };
  }

  const fallbackCat = FEATURED_CATEGORIES.find(
    (c) => c.id === clean || resolveCollectionSlugFromCategory(c.id) === clean
  );
  if (fallbackCat) {
    return {
      slug: resolveCollectionSlugFromCategory(fallbackCat.id),
      title: `${fallbackCat.name} | FIZAH.KNITS`,
      h1: fallbackCat.name,
      description: truncateMetaDescription(fallbackCat.subtitle, 158),
      intro: fallbackCat.subtitle,
      keyword: fallbackCat.name.toLowerCase(),
      filterType: 'category',
      filterId: fallbackCat.id,
    };
  }

  return null;
}

export function normalizeCanonicalOrigin(rawOrigin?: string): string {
  const fallback = 'https://fizahknits.com';
  const candidate = (rawOrigin || '').trim().replace(/\/+$/, '');
  if (!candidate) return fallback;
  const withScheme = /^https?:\/\//i.test(candidate)
    ? candidate
    : /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(candidate)
      ? `http://${candidate}`
      : `https://${candidate}`;
  try {
    const parsed = new URL(withScheme);
    const isLocal =
      parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
    if (!isLocal && parsed.protocol === 'http:') {
      parsed.protocol = 'https:';
    }
    return parsed.origin;
  } catch {
    return fallback;
  }
}

export function toAbsoluteAssetUrl(origin: string, assetPath?: string): string {
  const cleanOrigin = normalizeCanonicalOrigin(origin);
  const raw = (assetPath || '').trim();
  if (!raw) return `${cleanOrigin}${HERO_IMAGE}`;
  if (/^https?:\/\//i.test(raw)) return raw;
  return `${cleanOrigin}${raw.startsWith('/') ? '' : '/'}${raw}`;
}

export function truncateMetaDescription(text: string, maxLen = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const slice = clean.slice(0, maxLen - 1);
  const lastSpace = slice.lastIndexOf(' ');
  return `${(lastSpace > 80 ? slice.slice(0, lastSpace) : slice).trim()}…`;
}

export function buildRouteCanonicalPath(route: PageRoute): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'shop':
      if (route.newOnly) return '/new';
      if (route.collection && route.collection !== 'all') {
        return `/collections/${encodeURIComponent(route.collection)}`;
      }
      if (route.category && route.category !== 'all') {
        return `/collections/${encodeURIComponent(
          resolveCollectionSlugFromCategory(route.category)
        )}`;
      }
      return '/shop';
    case 'collections':
      return '/collections';
    case 'product':
      return `/product/${encodeURIComponent(route.productId)}`;
    case 'about':
      return '/about';
    case 'contact':
      return '/contact';
    case 'checkout':
      return '/checkout';
    case 'admin':
      return route.section && route.section !== 'dashboard'
        ? `/admin/${route.section}`
        : '/admin';
    case 'not-found':
      return '/';
  }
}

export interface SeoDocumentDescriptor {
  title: string;
  description: string;
  canonicalUrl: string;
  robots: 'index, follow' | 'noindex, nofollow';
  ogType: 'website' | 'product';
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogUrl: string;
  priceAmount?: string;
  priceCurrency?: string;
  availability?: 'in stock' | 'out of stock';
  jsonLd: Record<string, unknown>[];
  statusCode: number;
}

export function buildOrganizationJsonLd(
  origin: string,
  settings?: WebsiteSettingsRecord | null
): Record<string, unknown> {
  const brandName = settings?.brandName || STORE_CONFIG.brandName;
  const igUrl = sanitizeExternalUrl(
    settings?.instagramUrl,
    STORE_CONFIG.instagramUrl
  );
  const waNumber =
    settings?.whatsappBusinessNumber || STORE_CONFIG.whatsappBusinessNumber;
  const email = settings?.contactEmail || STORE_CONFIG.studioEmail;
  const sameAs = [igUrl];
  if (waNumber) {
    sameAs.push(`https://wa.me/${waNumber.replace(/[^\d]/g, '')}`);
  }
  if (settings?.facebookUrl && /^https?:\/\//i.test(settings.facebookUrl)) {
    try {
      const fbUrl = new URL(settings.facebookUrl);
      if (fbUrl.pathname && fbUrl.pathname !== '/') {
        sameAs.push(fbUrl.toString());
      }
    } catch {
      // Ignore malformed Facebook URL
    }
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${origin}/#organization`,
    name: brandName,
    alternateName: ['Fizah Knits', 'Fizah Store', 'FIZAH.KNITS'],
    url: `${origin}/`,
    logo: toAbsoluteAssetUrl(origin, settings?.logoUrl || '/icon-512.png'),
    email,
    sameAs,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: `+${waNumber.replace(/[^\d]/g, '')}`,
        email,
        availableLanguage: ['English', 'Urdu'],
      },
    ],
  };
}

export function buildWebSiteJsonLd(
  origin: string,
  settings?: WebsiteSettingsRecord | null
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    name: settings?.brandName || STORE_CONFIG.brandName,
    alternateName: 'Fizah Knits',
    url: `${origin}/`,
    publisher: {
      '@id': `${origin}/#organization`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${origin}/shop?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; url: string }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildProductJsonLd(
  origin: string,
  product: Product,
  productReviews: ReviewRecord[] = []
): Record<string, unknown> {
  const effectivePrice = getEffectiveProductPrice(product);
  const outOfStock =
    product.inStock === false ||
    (typeof product.stockQty === 'number' && product.stockQty <= 0);
  const productUrl = `${origin}/product/${encodeURIComponent(
    product.slug || product.id
  )}`;

  const images: string[] = [];
  if (product.primaryImage) {
    images.push(toAbsoluteAssetUrl(origin, product.primaryImage));
  }
  if (product.secondaryLifestyleImage) {
    const sec = toAbsoluteAssetUrl(origin, product.secondaryLifestyleImage);
    if (!images.includes(sec)) images.push(sec);
  }
  if (Array.isArray(product.galleryImages)) {
    for (const img of product.galleryImages) {
      if (img?.url) {
        const abs = toAbsoluteAssetUrl(origin, img.url);
        if (!images.includes(abs)) images.push(abs);
      }
    }
  }
  if (images.length === 0) {
    images.push(toAbsoluteAssetUrl(origin, HERO_IMAGE));
  }

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${productUrl}#product`,
    name: product.name,
    description: product.description || product.shortDescription,
    sku: product.sku || product.id,
    image: images,
    category: product.categoryLabel,
    material: product.yarnMaterial,
    brand: {
      '@type': 'Brand',
      name: 'FIZAH.KNITS',
    },
    offers: {
      '@type': 'Offer',
      url: productUrl,
      priceCurrency: 'PKR',
      price: String(Math.round(effectivePrice)),
      availability: outOfStock
        ? 'https://schema.org/OutOfStock'
        : 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'Organization',
        name: 'FIZAH.KNITS',
      },
    },
  };

  // Only emit AggregateRating and Review when genuine approved database reviews exist
  const approved = productReviews.filter((r) => r.status === 'APPROVED');
  if (approved.length > 0) {
    const avg =
      approved.reduce((sum, r) => sum + Number(r.rating || 0), 0) /
      approved.length;
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: Number(avg.toFixed(1)),
      reviewCount: approved.length,
      bestRating: 5,
      worstRating: 1,
    };
    schema.review = approved.slice(0, 5).map((r) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: r.customerName,
      },
      datePublished: r.createdAt
        ? new Date(r.createdAt).toISOString().split('T')[0]
        : undefined,
      reviewBody: r.comment,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: r.rating,
        bestRating: 5,
        worstRating: 1,
      },
    }));
  }

  return schema;
}

export interface BuildSeoParams {
  origin: string;
  route: PageRoute;
  products?: Product[];
  categories?: CategoryRecord[];
  collections?: CollectionRecord[];
  settings?: WebsiteSettingsRecord | null;
  productReviews?: ReviewRecord[];
  hasNonIndexableQuery?: boolean;
}

export function buildSeoDescriptor({
  origin,
  route,
  products = [],
  categories = [],
  collections = [],
  settings = null,
  productReviews = [],
  hasNonIndexableQuery = false,
}: BuildSeoParams): SeoDocumentDescriptor {
  const cleanOrigin = normalizeCanonicalOrigin(origin);
  const brandName = settings?.brandName || STORE_CONFIG.brandName;
  const heroImage = toAbsoluteAssetUrl(
    cleanOrigin,
    settings?.homepageContent?.heroImage || HERO_IMAGE
  );
  const orgSchema = buildOrganizationJsonLd(cleanOrigin, settings);
  const websiteSchema = buildWebSiteJsonLd(cleanOrigin, settings);

  if (route.page === 'home') {
    const title = `${brandName} — Handmade Crochet Boutique | Fizah Knits`;
    const description = truncateMetaDescription(
      'Welcome to FIZAH.KNITS (Fizah Knits)—our handmade crochet boutique for daisy crochet bags, crochet sweaters, everlasting flowers, crochet gloves, plushies, and custom crochet products.',
      158
    );
    return {
      title,
      description,
      canonicalUrl: `${cleanOrigin}/`,
      robots: 'index, follow',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogImage: heroImage,
      ogUrl: `${cleanOrigin}/`,
      jsonLd: [orgSchema, websiteSchema],
      statusCode: 200,
    };
  }

  if (route.page === 'collections') {
    const title = `Crochet Collections & Designs | ${brandName}`;
    const description = truncateMetaDescription(
      'Browse curated Fizah crochet designs across handmade crochet bags, crochet sweaters, crochet clothing, crochet accessories, crochet flowers, plushies, and home decor.',
      158
    );
    const canonicalUrl = `${cleanOrigin}/collections`;
    return {
      title,
      description,
      canonicalUrl,
      robots: 'index, follow',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogImage: heroImage,
      ogUrl: canonicalUrl,
      jsonLd: [
        orgSchema,
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'FIZAH.KNITS Handmade Crochet Collections',
          url: canonicalUrl,
          description,
        },
        buildBreadcrumbJsonLd([
          { name: 'Home', url: `${cleanOrigin}/` },
          { name: 'Collections', url: canonicalUrl },
        ]),
      ],
      statusCode: 200,
    };
  }

  if (route.page === 'shop') {
    if (route.wishlistOnly) {
      const canonicalUrl = `${cleanOrigin}/shop`;
      return {
        title: `Saved Wishlist | ${brandName}`,
        description: 'View your saved handmade crochet pieces at FIZAH.KNITS.',
        canonicalUrl,
        robots: 'noindex, nofollow',
        ogType: 'website',
        ogTitle: `Saved Wishlist | ${brandName}`,
        ogDescription: 'Your saved handmade crochet favorites.',
        ogImage: heroImage,
        ogUrl: canonicalUrl,
        jsonLd: [orgSchema],
        statusCode: 200,
      };
    }

    if (route.newOnly) {
      const canonicalUrl = `${cleanOrigin}/new`;
      const title = `New Arrivals — Latest Fizah Crochet Designs | ${brandName}`;
      const description = truncateMetaDescription(
        'Shop the newest Fizah crochet designs stitched in small batches—fresh crochet bags, coquette hair bows, pastel bouquets, and seasonal knits.',
        158
      );
      return {
        title,
        description,
        canonicalUrl,
        robots: hasNonIndexableQuery ? 'noindex, nofollow' : 'index, follow',
        ogType: 'website',
        ogTitle: title,
        ogDescription: description,
        ogImage: heroImage,
        ogUrl: canonicalUrl,
        jsonLd: [
          orgSchema,
          buildBreadcrumbJsonLd([
            { name: 'Home', url: `${cleanOrigin}/` },
            { name: 'Shop', url: `${cleanOrigin}/shop` },
            { name: 'New Arrivals', url: canonicalUrl },
          ]),
        ],
        statusCode: 200,
      };
    }

    const activeSlug =
      route.collection && route.collection !== 'all'
        ? route.collection
        : route.category && route.category !== 'all'
          ? resolveCollectionSlugFromCategory(route.category)
          : '';

    if (activeSlug) {
      const meta = findCollectionLandingMeta(activeSlug, categories, collections);
      if (meta) {
        const canonicalUrl = `${cleanOrigin}/collections/${encodeURIComponent(
          meta.slug
        )}`;
        const filtered = products.filter(
          (p) =>
            p.published !== false &&
            (meta.filterType === 'collection'
              ? p.collection === meta.filterId
              : p.category === meta.filterId)
        );
        const firstImage = filtered.find((p) => p.primaryImage)?.primaryImage;
        return {
          title: meta.title,
          description: truncateMetaDescription(meta.description, 158),
          canonicalUrl,
          robots: hasNonIndexableQuery ? 'noindex, nofollow' : 'index, follow',
          ogType: 'website',
          ogTitle: meta.title,
          ogDescription: truncateMetaDescription(meta.description, 158),
          ogImage: toAbsoluteAssetUrl(cleanOrigin, firstImage || heroImage),
          ogUrl: canonicalUrl,
          jsonLd: [
            orgSchema,
            {
              '@context': 'https://schema.org',
              '@type': 'CollectionPage',
              name: meta.h1,
              url: canonicalUrl,
              description: meta.description,
            },
            buildBreadcrumbJsonLd([
              { name: 'Home', url: `${cleanOrigin}/` },
              { name: 'Collections', url: `${cleanOrigin}/collections` },
              { name: meta.h1, url: canonicalUrl },
            ]),
          ],
          statusCode: 200,
        };
      }
    }

    const canonicalUrl = `${cleanOrigin}/shop`;
    const title = `Shop Handmade Crochet Products | Fizah Store — ${brandName}`;
    const description = truncateMetaDescription(
      'Shop the official Fizah store for handmade crochet products: crochet bags, crochet clothing, crochet sweaters, crochet gloves, everlasting flowers, plushies, and custom crochet gifts.',
      158
    );
    return {
      title,
      description,
      canonicalUrl,
      robots: hasNonIndexableQuery ? 'noindex, nofollow' : 'index, follow',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogImage: heroImage,
      ogUrl: canonicalUrl,
      jsonLd: [
        orgSchema,
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Shop All Handmade Crochet Products',
          url: canonicalUrl,
          description,
        },
        buildBreadcrumbJsonLd([
          { name: 'Home', url: `${cleanOrigin}/` },
          { name: 'Shop', url: canonicalUrl },
        ]),
      ],
      statusCode: 200,
    };
  }

  if (route.page === 'product') {
    const product = products.find(
      (p) =>
        p.published !== false &&
        (p.slug === route.productId || p.id === route.productId)
    );
    if (!product) {
      return {
        title: `Product Not Found | ${brandName}`,
        description:
          'This crochet design could not be found. Browse our full handmade crochet catalogue at FIZAH.KNITS.',
        canonicalUrl: `${cleanOrigin}/shop`,
        robots: 'noindex, nofollow',
        ogType: 'website',
        ogTitle: `Product Not Found | ${brandName}`,
        ogDescription: 'Browse all handmade crochet creations at FIZAH.KNITS.',
        ogImage: heroImage,
        ogUrl: `${cleanOrigin}/shop`,
        jsonLd: [orgSchema],
        statusCode: 404,
      };
    }

    const slug = product.slug || product.id;
    const canonicalUrl = `${cleanOrigin}/product/${encodeURIComponent(slug)}`;
    const effectivePrice = getEffectiveProductPrice(product);
    const outOfStock =
      product.inStock === false ||
      (typeof product.stockQty === 'number' && product.stockQty <= 0);
    const collectionSlug =
      product.collection || resolveCollectionSlugFromCategory(product.category);
    const title = `${product.name} — Handmade ${product.categoryLabel} | ${brandName}`;
    const description = truncateMetaDescription(
      `${product.shortDescription} Crafted in ${product.yarnMaterial}. PKR ${Math.round(effectivePrice).toLocaleString('en-PK')} at FIZAH.KNITS.`,
      158
    );

    return {
      title,
      description,
      canonicalUrl,
      robots: 'index, follow',
      ogType: 'product',
      ogTitle: title,
      ogDescription: description,
      ogImage: toAbsoluteAssetUrl(cleanOrigin, product.primaryImage || heroImage),
      ogUrl: canonicalUrl,
      priceAmount: String(Math.round(effectivePrice)),
      priceCurrency: 'PKR',
      availability: outOfStock ? 'out of stock' : 'in stock',
      jsonLd: [
        orgSchema,
        buildProductJsonLd(cleanOrigin, product, productReviews),
        buildBreadcrumbJsonLd([
          { name: 'Home', url: `${cleanOrigin}/` },
          { name: 'Shop', url: `${cleanOrigin}/shop` },
          {
            name: product.collectionLabel || product.categoryLabel,
            url: `${cleanOrigin}/collections/${encodeURIComponent(collectionSlug)}`,
          },
          { name: product.name, url: canonicalUrl },
        ]),
      ],
      statusCode: 200,
    };
  }

  if (route.page === 'about') {
    const canonicalUrl = `${cleanOrigin}/about`;
    const title = `About ${brandName} — Fizah Knits Craft Story & Handmade Process`;
    const description = truncateMetaDescription(
      'Discover the story of Fizah Knits. Every bag, crochet sweater, bouquet, and accessory is looped stitch by stitch by hand in curated pastel yarns.',
      158
    );
    return {
      title,
      description,
      canonicalUrl,
      robots: 'index, follow',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogImage: heroImage,
      ogUrl: canonicalUrl,
      jsonLd: [
        orgSchema,
        {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: `About ${brandName}`,
          url: canonicalUrl,
          description,
        },
        buildBreadcrumbJsonLd([
          { name: 'Home', url: `${cleanOrigin}/` },
          { name: 'About Us', url: canonicalUrl },
        ]),
      ],
      statusCode: 200,
    };
  }

  if (route.page === 'contact') {
    const canonicalUrl = `${cleanOrigin}/contact`;
    const title = `Contact ${brandName} — Custom Crochet Orders & Store Support`;
    const description = truncateMetaDescription(
      'Contact the Fizah store on WhatsApp (03275443502) or Instagram (@fizah.knits) for custom crochet products, bespoke colorways, sizing, and order support.',
      158
    );
    return {
      title,
      description,
      canonicalUrl,
      robots: 'index, follow',
      ogType: 'website',
      ogTitle: title,
      ogDescription: description,
      ogImage: heroImage,
      ogUrl: canonicalUrl,
      jsonLd: [
        orgSchema,
        {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: `Contact ${brandName}`,
          url: canonicalUrl,
          description,
        },
        buildBreadcrumbJsonLd([
          { name: 'Home', url: `${cleanOrigin}/` },
          { name: 'Contact Us', url: canonicalUrl },
        ]),
      ],
      statusCode: 200,
    };
  }

  if (route.page === 'checkout') {
    const canonicalUrl = `${cleanOrigin}/checkout`;
    return {
      title: `Checkout | ${brandName}`,
      description: 'Complete your handmade crochet order with FIZAH.KNITS.',
      canonicalUrl,
      robots: 'noindex, nofollow',
      ogType: 'website',
      ogTitle: `Checkout | ${brandName}`,
      ogDescription: 'Complete your handmade crochet order.',
      ogImage: heroImage,
      ogUrl: canonicalUrl,
      jsonLd: [],
      statusCode: 200,
    };
  }

  if (route.page === 'admin') {
    const canonicalUrl = `${cleanOrigin}/admin`;
    return {
      title: `Studio Admin | ${brandName}`,
      description: 'Private FIZAH.KNITS store administration panel.',
      canonicalUrl,
      robots: 'noindex, nofollow',
      ogType: 'website',
      ogTitle: `Studio Admin | ${brandName}`,
      ogDescription: 'Private FIZAH.KNITS administration.',
      ogImage: heroImage,
      ogUrl: canonicalUrl,
      jsonLd: [],
      statusCode: 200,
    };
  }

  return {
    title: `Page Not Found | ${brandName}`,
    description:
      'The page you are looking for could not be found. Explore handmade crochet bags, sweaters, flowers, and accessories at FIZAH.KNITS.',
    canonicalUrl: `${cleanOrigin}/`,
    robots: 'noindex, nofollow',
    ogType: 'website',
    ogTitle: `Page Not Found | ${brandName}`,
    ogDescription: 'Explore handmade crochet creations at FIZAH.KNITS.',
    ogImage: heroImage,
    ogUrl: `${cleanOrigin}/`,
    jsonLd: [orgSchema],
    statusCode: 404,
  };
}
