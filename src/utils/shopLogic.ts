import { STORE_CONFIG } from '../config/store.ts';
import type {
  CartItem,
  CategoryId,
  CheckoutDetails,
  CollectionId,
  Product,
  SortOption,
  WebsiteSettingsRecord,
} from '../types/shop';

export function formatPKR(amount: number): string {
  const rounded = Math.max(0, Math.round(amount));
  return `PKR ${rounded.toLocaleString('en-PK')}`;
}

export function getEffectiveProductPrice(product: Product): number {
  if (
    typeof product.discountPrice === 'number' &&
    product.discountPrice > 0 &&
    product.discountPrice < product.price
  ) {
    return product.discountPrice;
  }
  return product.price;
}

export function buildCartItemKey(
  productId: string,
  colorName: string,
  size: string
): string {
  return `${productId}__${colorName.trim().toLowerCase()}__${size.trim().toLowerCase()}`;
}

export function addOrIncrementCartItem(
  items: CartItem[],
  product: Product,
  selectedColorName: string,
  selectedSize: string,
  quantityToAdd = 1
): CartItem[] {
  const safeQuantity = Math.max(1, Math.floor(quantityToAdd));
  const colorObj =
    product.colors.find((c) => c.name === selectedColorName) || product.colors[0];
  const resolvedColorName = colorObj ? colorObj.name : 'Cream Ivory';
  const resolvedColorHex = colorObj ? colorObj.hex : '#F5ECE4';
  const resolvedSize =
    selectedSize || (product.sizes && product.sizes[0]) || 'One Size';
  const key = buildCartItemKey(product.id, resolvedColorName, resolvedSize);
  const unitPrice = getEffectiveProductPrice(product);

  const existingIndex = items.findIndex((item) => item.key === key);
  if (existingIndex >= 0) {
    return items.map((item, idx) =>
      idx === existingIndex
        ? { ...item, price: unitPrice, quantity: item.quantity + safeQuantity }
        : item
    );
  }

  return [
    ...items,
    {
      key,
      productId: product.id,
      name: product.name,
      price: unitPrice,
      selectedColor: resolvedColorName,
      selectedColorHex: resolvedColorHex,
      selectedSize: resolvedSize,
      quantity: safeQuantity,
      motif: product.motif,
      primaryImage: product.primaryImage,
    },
  ];
}

export function updateCartItemQuantity(
  items: CartItem[],
  key: string,
  delta: number
): CartItem[] {
  return items
    .map((item) =>
      item.key === key ? { ...item, quantity: item.quantity + delta } : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeCartItem(items: CartItem[], key: string): CartItem[] {
  return items.filter((item) => item.key !== key);
}

export function calculateCartCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function calculateCartSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function calculateDeliveryFee(
  subtotalAfterDiscount: number,
  settings?: WebsiteSettingsRecord | null,
  city?: string
): number {
  if (subtotalAfterDiscount <= 0) return 0;
  const threshold = settings?.freeShippingThreshold ?? STORE_CONFIG.freeShippingThreshold;
  if (subtotalAfterDiscount >= threshold) return 0;
  if (settings && city && city.trim()) {
    const normalized = city.trim().toLowerCase();
    const matched = settings.cityDeliveryRates.find(
      (c) => c.city.trim().toLowerCase() === normalized
    );
    if (matched) return matched.fee;
  }
  return settings?.standardDeliveryFee ?? STORE_CONFIG.standardDeliveryFee;
}

export function calculateOrderTotal(
  subtotal: number,
  discountAmount = 0,
  settings?: WebsiteSettingsRecord | null,
  city?: string
): number {
  const afterDiscount = Math.max(0, subtotal - Math.max(0, discountAmount));
  return afterDiscount + calculateDeliveryFee(afterDiscount, settings, city);
}

export interface ProductFilterCriteria {
  category?: CategoryId | 'all';
  collection?: CollectionId | 'all';
  searchQuery?: string;
  newOnly?: boolean;
  wishlistOnly?: boolean;
  wishlistIds?: string[];
  sortBy?: SortOption;
}

export function filterProducts(
  products: Product[],
  criteria: ProductFilterCriteria
): Product[] {
  const {
    category = 'all',
    collection = 'all',
    searchQuery = '',
    newOnly = false,
    wishlistOnly = false,
    wishlistIds = [],
    sortBy = 'featured',
  } = criteria;

  const q = searchQuery.trim().toLowerCase();

  const filtered = products.filter((p) => {
    if (p.published === false) return false;
    if (category !== 'all' && p.category !== category) return false;
    if (collection !== 'all' && p.collection !== collection) return false;
    if (newOnly && !p.isNewArrival) return false;
    if (wishlistOnly && !wishlistIds.includes(p.id)) return false;

    if (q) {
      const matchesName = p.name.toLowerCase().includes(q);
      const matchesShort = p.shortDescription.toLowerCase().includes(q);
      const matchesCat = p.categoryLabel.toLowerCase().includes(q);
      const matchesCol = p.collectionLabel.toLowerCase().includes(q);
      const matchesTags = (p.tags || []).some((t) => t.toLowerCase().includes(q));
      const matchesColor = p.colors.some((c) => c.name.toLowerCase().includes(q));
      if (
        !matchesName &&
        !matchesShort &&
        !matchesCat &&
        !matchesCol &&
        !matchesTags &&
        !matchesColor
      ) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];
  if (sortBy === 'price-asc') {
    sorted.sort((a, b) => getEffectiveProductPrice(a) - getEffectiveProductPrice(b));
  } else if (sortBy === 'price-desc') {
    sorted.sort((a, b) => getEffectiveProductPrice(b) - getEffectiveProductPrice(a));
  } else if (sortBy === 'newest') {
    sorted.sort((a, b) => {
      if (a.isNewArrival && !b.isNewArrival) return -1;
      if (!a.isNewArrival && b.isNewArrival) return 1;
      return 0;
    });
  } else {
    sorted.sort((a, b) => {
      if (a.isBestSeller && !b.isBestSeller) return -1;
      if (!a.isBestSeller && b.isBestSeller) return 1;
      return 0;
    });
  }

  return sorted;
}

export type CheckoutValidationErrors = Partial<
  Record<
    | keyof CheckoutDetails
    | 'primaryPhone'
    | 'whatsappPhone'
    | 'deliveryAddress'
    | 'contactPreference',
    string
  >
>;

export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export function isValidEmailAddress(raw: string): boolean {
  const email = normalizeEmail(raw);
  if (!email || email.length > 254 || /\s/.test(email)) return false;
  const parts = email.split('@');
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (!local || !domain || local.length > 64 || domain.length > 253) return false;
  if (local.startsWith('.') || local.endsWith('.') || local.includes('..')) return false;
  if (domain.startsWith('.') || domain.endsWith('.') || domain.includes('..')) return false;
  if (!/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(local)) return false;
  const domainLabels = domain.split('.');
  if (domainLabels.length < 2) return false;
  const tld = domainLabels[domainLabels.length - 1];
  if (!/^[a-z]{2,24}$/i.test(tld)) return false;
  return domainLabels.every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
}

export function normalizePakistaniMobile(raw: string): string | null {
  const cleaned = raw.trim().replace(/[\s\-().]/g, '');
  if (!cleaned) return null;
  const match = cleaned.match(/^(?:\+?92|0092|0)(3\d{9})$/);
  if (!match) return null;
  return `+92${match[1]}`;
}

export function normalizeAlternativePhone(raw: string): string | null {
  const pk = normalizePakistaniMobile(raw);
  if (pk) return pk;
  const cleaned = raw.trim().replace(/[\s\-().]/g, '');
  if (/^\+[1-9]\d{7,14}$/.test(cleaned)) {
    return cleaned;
  }
  return null;
}

export function normalizeCheckoutDetails(details: CheckoutDetails): CheckoutDetails {
  const rawPrimary = (details.primaryPhone ?? details.phone ?? '').trim();
  const normalizedPrimary = normalizePakistaniMobile(rawPrimary) || rawPrimary;
  const sameAsPrimary = details.sameAsPrimaryForWhatsapp !== false;
  const rawWhatsapp = (details.whatsappPhone ?? '').trim();
  const normalizedWhatsapp = sameAsPrimary
    ? normalizedPrimary
    : normalizeAlternativePhone(rawWhatsapp) || rawWhatsapp;
  const address = (details.deliveryAddress ?? details.address ?? '').trim();
  const notes = (details.additionalInstructions ?? details.notes ?? '').trim();
  const email = normalizeEmail(details.email || '');
  const contactPreference =
    details.contactPreference === 'Phone Call' ||
    details.contactPreference === 'Email' ||
    details.contactPreference === 'WhatsApp'
      ? details.contactPreference
      : 'WhatsApp';

  return {
    fullName: (details.fullName || '').trim().replace(/\s+/g, ' '),
    phone: normalizedPrimary,
    primaryPhone: normalizedPrimary,
    whatsappPhone: normalizedWhatsapp,
    sameAsPrimaryForWhatsapp: sameAsPrimary,
    contactPreference,
    email,
    city: (details.city || '').trim().replace(/\s+/g, ' '),
    address,
    deliveryAddress: address,
    notes,
    additionalInstructions: notes,
  };
}

export function validateCheckoutForm(
  details: CheckoutDetails
): CheckoutValidationErrors {
  const errors: CheckoutValidationErrors = {};
  const fullName = (details.fullName || '').trim().replace(/\s+/g, ' ');
  if (fullName.length < 3 || fullName.length > 100 || !/[a-zA-Z\u0600-\u06FF]/.test(fullName)) {
    errors.fullName = 'Please enter your full name (3–100 characters).';
  }

  const email = normalizeEmail(details.email || '');
  if (!isValidEmailAddress(email)) {
    errors.email = 'Please enter a valid email address (e.g. name@example.com).';
  }

  const rawPrimary = (details.primaryPhone ?? details.phone ?? '').trim();
  const normalizedPrimary = normalizePakistaniMobile(rawPrimary);
  if (!normalizedPrimary) {
    const msg =
      'Please enter a valid Pakistani mobile number (03XXXXXXXXX, 923XXXXXXXXX, or +923XXXXXXXXX).';
    errors.phone = msg;
    errors.primaryPhone = msg;
  }

  const sameAsPrimary = details.sameAsPrimaryForWhatsapp !== false;
  if (!sameAsPrimary) {
    const rawWa = (details.whatsappPhone || '').trim();
    if (!normalizeAlternativePhone(rawWa)) {
      errors.whatsappPhone =
        'Please enter a valid WhatsApp / alternative number (e.g. 03001234567 or +923001234567).';
    }
  }

  const city = (details.city || '').trim();
  if (city.length < 2 || city.length > 80) {
    errors.city = 'Please enter your city (2–80 characters).';
  }

  const address = (details.deliveryAddress ?? details.address ?? '').trim();
  if (address.length < 10 || address.length > 300) {
    const msg =
      'Please enter your complete delivery address including house/street/area details (at least 10 characters).';
    errors.address = msg;
    errors.deliveryAddress = msg;
  }

  if (
    details.contactPreference &&
    !['WhatsApp', 'Phone Call', 'Email'].includes(details.contactPreference)
  ) {
    errors.contactPreference = 'Please select how you prefer to be contacted.';
  }

  return errors;
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  subtotal: number,
  deliveryFee: number,
  total: number,
  customer?: Partial<CheckoutDetails>,
  discountAmount = 0,
  couponCode?: string,
  brandName: string = STORE_CONFIG.brandName
): string {
  const lines: string[] = [
    `Hello ${brandName}! I would like to place a handmade crochet order:`,
    '',
    '*Selected Pieces:*',
  ];

  items.forEach((item, index) => {
    const lineTotal = item.price * item.quantity;
    lines.push(
      `${index + 1}. ${item.name} — Qty: ${item.quantity} | Color: ${item.selectedColor} | Size: ${item.selectedSize} | ${formatPKR(lineTotal)}`
    );
  });

  lines.push('');
  lines.push(`Subtotal: ${formatPKR(subtotal)}`);
  if (discountAmount > 0) {
    lines.push(
      `Discount${couponCode ? ` (${couponCode})` : ''}: -${formatPKR(discountAmount)}`
    );
  }
  lines.push(
    `Delivery: ${deliveryFee === 0 ? 'Free Shipping' : formatPKR(deliveryFee)}`
  );
  lines.push(`*Total Payable: ${formatPKR(total)}*`);

  const hasCustomer =
    customer &&
    (customer.fullName?.trim() ||
      customer.phone?.trim() ||
      customer.primaryPhone?.trim() ||
      customer.city?.trim() ||
      customer.address?.trim());

  if (hasCustomer && customer) {
    const primary = (customer.primaryPhone || customer.phone || '').trim();
    const wa = (customer.whatsappPhone || '').trim();
    const addr = (customer.deliveryAddress || customer.address || '').trim();
    const notes = (customer.additionalInstructions || customer.notes || '').trim();
    lines.push('');
    lines.push('*Customer Details:*');
    if (customer.fullName?.trim()) lines.push(`Name: ${customer.fullName.trim()}`);
    if (primary) lines.push(`Phone: ${primary}`);
    if (wa && wa !== primary) lines.push(`WhatsApp: ${wa}`);
    if (customer.email?.trim()) lines.push(`Email: ${customer.email.trim()}`);
    if (customer.contactPreference) lines.push(`Preferred Contact: ${customer.contactPreference}`);
    if (customer.city?.trim()) lines.push(`City: ${customer.city.trim()}`);
    if (addr) lines.push(`Address: ${addr}`);
    if (notes) lines.push(`Instructions: ${notes}`);
  }

  lines.push('');
  lines.push('Thank you!');
  return lines.join('\n');
}

export function buildAdminCustomerWhatsAppMessage(
  customerName: string,
  orderId: string
): string {
  return [
    `Hello ${customerName.trim()}!`,
    '',
    'Thank you for placing your order with FIZAH.KNITS.',
    '',
    `We are contacting you regarding your order ${orderId.trim()}.`,
    '',
    'Please confirm the details of your order.',
    '',
    'Thank you!',
  ].join('\n');
}

export function formatOrderStatusLabel(status: string): string {
  switch (status) {
    case 'PENDING_CONFIRMATION':
    case 'PENDING':
      return 'Pending Confirmation';
    case 'CONFIRMED':
      return 'Confirmed';
    case 'PROCESSING':
      return 'Processing';
    case 'SHIPPED':
      return 'Shipped';
    case 'DELIVERED':
      return 'Delivered';
    case 'CANCELLED':
      return 'Cancelled';
    case 'REFUNDED':
      return 'Refunded';
    default:
      return status;
  }
}

export function normalizeWhatsAppBusinessNumber(raw: string): string | null {
  const cleaned = raw.trim().replace(/[\s\-().]/g, '');
  if (!cleaned) return null;
  const pkMatch = cleaned.match(/^(?:\+?92|0092|0)(3\d{9})$/);
  if (pkMatch) {
    return `92${pkMatch[1]}`;
  }
  const digits = cleaned.replace(/^\+/, '');
  if (/^[1-9]\d{9,14}$/.test(digits)) {
    return digits;
  }
  return null;
}

export function isValidInstagramUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return false;
    }
    const host = parsed.hostname.toLowerCase();
    return host === 'instagram.com' || host === 'www.instagram.com';
  } catch {
    return false;
  }
}

export function normalizeInstagramHandle(raw: string): string {
  const trimmed = raw.trim().replace(/\s+/g, '');
  if (!trimmed) return STORE_CONFIG.instagramHandle;
  return trimmed.startsWith('@') ? trimmed : `@${trimmed}`;
}

export function sanitizeExternalUrl(raw: string | undefined, fallback: string): string {
  if (!raw || !raw.trim()) return fallback;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // Fallback below
  }
  return fallback;
}

export function buildGeneralWhatsAppMessage(customDefault?: string): string {
  const clean = customDefault?.trim();
  return clean || STORE_CONFIG.whatsappDefaultMessage;
}

export function buildProductInquiryWhatsAppMessage(productName: string): string {
  return `Hello FIZAH.KNITS! I am interested in ${productName.trim()}. Could you please provide more details?`;
}

export function buildOrderInquiryWhatsAppMessage(orderId: string): string {
  return `Hello FIZAH.KNITS! I would like to inquire about my order ${orderId.trim()}.`;
}

export function buildWhatsAppUrl(phoneNumber: string, message?: string): string {
  const normalized =
    normalizeWhatsAppBusinessNumber(phoneNumber) ||
    phoneNumber.replace(/[^\d]/g, '').replace(/^0+/, '');
  const target = normalized || STORE_CONFIG.whatsappBusinessNumber;
  if (message && message.trim()) {
    return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
  }
  return `https://wa.me/${target}`;
}

export function generateOrderNumber(): string {
  const suffix = Math.floor(100000 + Math.random() * 900000);
  return `FK-${suffix}`;
}
