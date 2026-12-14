import {
  DAISY_TOTE_IMAGE,
  FEATURED_CATEGORIES,
  HERO_IMAGE,
  INSTAGRAM_GALLERY,
  LAVENDER_CARDIGAN_IMAGE,
  TRENDING_COLLECTIONS,
} from '../src/catalog/products.ts';
import { STORE_CONFIG } from '../src/config/store.ts';
import type {
  CategoryRecord,
  CollectionRecord,
  WebsiteSettingsRecord,
} from '../src/types/shop.ts';

export function buildDefaultCategories(): CategoryRecord[] {
  return FEATURED_CATEGORIES.map((c, index) => ({
    id: c.id,
    slug: c.id,
    name: c.name,
    subtitle: c.subtitle,
    description: c.subtitle,
    motif: c.motif,
    accentHex: c.accentHex,
    image: c.image,
    visible: true,
    sortOrder: index,
  }));
}

export function buildDefaultCollections(): CollectionRecord[] {
  return TRENDING_COLLECTIONS.map((c, index) => ({
    id: c.id,
    slug: c.id,
    name: c.name,
    description: c.description,
    accentHex: '#DCD2F0',
    visible: true,
    sortOrder: index,
  }));
}

export function buildDefaultWebsiteSettings(): WebsiteSettingsRecord {
  return {
    brandName: STORE_CONFIG.brandName,
    tagline: STORE_CONFIG.tagline,
    logoUrl: '/logo.svg',
    faviconUrl: '/favicon.svg',
    contactEmail: STORE_CONFIG.studioEmail,
    whatsappBusinessNumber: STORE_CONFIG.whatsappBusinessNumber,
    whatsappDisplayNumber: STORE_CONFIG.whatsappDisplayNumber,
    whatsappDefaultMessage: STORE_CONFIG.whatsappDefaultMessage,
    instagramHandle: STORE_CONFIG.instagramHandle,
    instagramUrl: STORE_CONFIG.instagramUrl,
    facebookUrl: 'https://facebook.com',
    studioLocation: STORE_CONFIG.studioLocation,
    currencyCode: STORE_CONFIG.currencyCode,
    standardDeliveryFee: STORE_CONFIG.standardDeliveryFee,
    freeShippingThreshold: STORE_CONFIG.freeShippingThreshold,
    cityDeliveryRates: [
      { city: 'Lahore', fee: 200 },
      { city: 'Karachi', fee: 300 },
      { city: 'Islamabad', fee: 250 },
      { city: 'Rawalpindi', fee: 250 },
    ],
    estimatedDeliveryText: '3–6 business days across Pakistan',
    storeAnnouncement: '',
    storeAvailable: true,
    privacyPolicy:
      'Customer contact and delivery details are used solely to stitch, dispatch, and track your handmade FIZAH.KNITS orders.',
    termsConditions:
      'Each crochet design is handmade to order. Minor artisanal variations make every stitch one of a kind.',
    refundPolicy:
      'Eligible unused items may be exchanged or refunded within 7 days of delivery. Custom colorways are lovingly tailored to order.',
    bankTransferEnabled: false,
    bankName: '',
    bankAccountTitle: '',
    bankAccountNumber: '',
    bankIban: '',
    bankInstructions:
      'Please transfer the order total and share your payment reference with our team on WhatsApp or email along with your Order ID.',
    homepageContent: {
      heroEyebrow: `${STORE_CONFIG.brandName} · ${STORE_CONFIG.tagline}`,
      heroHeading: 'Little Stitches, Big Warmth.',
      heroDescription:
        'Handcrafted crochet bags, everlasting pastel blooms, heirloom cardigans, and gentle keepsakes stitched slowly with love.',
      heroImage: HERO_IMAGE,
      heroBannerText: '',
      brandStoryEyebrow: 'Our Craftsmanship',
      brandStoryHeading: 'Every Stitch Tells a Story.',
      brandStoryBody1:
        'Unlike machine-knitted fast fashion, true crochet can only be made by human hands. Every loop of yarn at FIZAH.KNITS is pulled, tensioned, and shaped one stitch at a time—taking anywhere from three hours for a dainty bow to thirty hours for an heirloom cardigan.',
      brandStoryBody2:
        'Because each piece is made to order in soft combed cotton and cloud-soft blends, no two creations are ever completely identical—each carries its own gentle character made just for you.',
      brandStoryImage: LAVENDER_CARDIGAN_IMAGE,
      aboutHeading: 'Softness Woven Slowly in an Impatient World.',
      aboutBody1:
        'FIZAH.KNITS began around a sunlit wooden table with three skeins of pastel yarn, a single crochet hook, and a wish to create everyday treasures that feel deeply personal.',
      aboutBody2:
        'What started as handmade daisy totes and crocheted tulip gifts for close friends grew into an independent crochet boutique celebrating slow craft, gentle color palettes, and pieces meant to be kept for years.',
      instagramGallery: INSTAGRAM_GALLERY.map((g) => ({
        id: g.id,
        title: g.title,
        categoryHint: g.categoryHint,
        linkedProductId: g.linkedProductId,
        motif: g.motif,
        colorHex: g.colorHex,
        accentHex: g.accentHex,
        image: g.image || DAISY_TOTE_IMAGE,
      })),
    },
  };
}

const LEGACY_PLACEHOLDER_WHATSAPP_BUSINESS = new Set([
  '923001234567',
  '+923001234567',
  '03001234567',
]);

const LEGACY_PLACEHOLDER_WHATSAPP_DISPLAY = new Set([
  '+92 300 123 4567',
  '+923001234567',
  '0300 1234567',
  '03001234567',
]);

const LEGACY_PLACEHOLDER_INSTAGRAM_URLS = new Set([
  'https://instagram.com/fizah.knits',
  'http://instagram.com/fizah.knits',
]);

export function mergeWebsiteSettingsWithDefaults(
  stored?: Partial<WebsiteSettingsRecord> | null
): WebsiteSettingsRecord {
  const defaults = buildDefaultWebsiteSettings();
  if (!stored) return defaults;

  const merged: WebsiteSettingsRecord = {
    ...defaults,
    ...stored,
    homepageContent: {
      ...defaults.homepageContent,
      ...(stored.homepageContent || {}),
    },
  };

  if (
    !merged.whatsappBusinessNumber ||
    LEGACY_PLACEHOLDER_WHATSAPP_BUSINESS.has(merged.whatsappBusinessNumber.trim())
  ) {
    merged.whatsappBusinessNumber = defaults.whatsappBusinessNumber;
  }

  if (
    !merged.whatsappDisplayNumber ||
    LEGACY_PLACEHOLDER_WHATSAPP_DISPLAY.has(merged.whatsappDisplayNumber.trim())
  ) {
    merged.whatsappDisplayNumber = defaults.whatsappDisplayNumber;
  }

  if (
    !merged.instagramUrl ||
    LEGACY_PLACEHOLDER_INSTAGRAM_URLS.has(merged.instagramUrl.trim())
  ) {
    merged.instagramUrl = defaults.instagramUrl;
  }

  if (!merged.whatsappDefaultMessage || !merged.whatsappDefaultMessage.trim()) {
    merged.whatsappDefaultMessage = defaults.whatsappDefaultMessage;
  }

  return merged;
}

export function sanitizeNoSqlPayload<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeNoSqlPayload(item)) as unknown as T;
  }
  if (value && typeof value === 'object') {
    const clean: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (k.startsWith('$') || k.includes('.')) {
        continue;
      }
      clean[k] = sanitizeNoSqlPayload(v);
    }
    return clean as T;
  }
  return value;
}

export function isValidImageUrl(url: unknown): url is string {
  if (typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/src/assets/') || trimmed.startsWith('/')) {
    return !trimmed.startsWith('//');
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function escapeCsvCell(value: unknown): string {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}
