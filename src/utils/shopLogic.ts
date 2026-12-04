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

export type CheckoutValidationErrors = Partial<Record<keyof CheckoutDetails, string>>;

export function validateCheckoutForm(
  details: CheckoutDetails
): CheckoutValidationErrors {
  const errors: CheckoutValidationErrors = {};
  if (!details.fullName.trim() || details.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const phoneDigits = details.phone.replace(/[^\d+]/g, '');
  if (!phoneDigits || phoneDigits.length < 10) {
    errors.phone = 'Please enter a valid contact phone number (at least 10 digits).';
  }
  const email = details.email.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!details.city.trim() || details.city.trim().length < 2) {
    errors.city = 'Please enter your city.';
  }
  if (!details.address.trim() || details.address.trim().length < 6) {
    errors.address = 'Please enter your complete delivery address.';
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
      customer.city?.trim() ||
      customer.address?.trim());

  if (hasCustomer && customer) {
    lines.push('');
    lines.push('*Customer Details:*');
    if (customer.fullName?.trim()) lines.push(`Name: ${customer.fullName.trim()}`);
    if (customer.phone?.trim()) lines.push(`Phone: ${customer.phone.trim()}`);
    if (customer.email?.trim()) lines.push(`Email: ${customer.email.trim()}`);
    if (customer.city?.trim()) lines.push(`City: ${customer.city.trim()}`);
    if (customer.address?.trim()) lines.push(`Address: ${customer.address.trim()}`);
    if (customer.notes?.trim()) lines.push(`Notes: ${customer.notes.trim()}`);
  }

  lines.push('');
  lines.push('Thank you!');
  return lines.join('\n');
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const cleanNumber = phoneNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function generateOrderNumber(): string {
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `FK-${suffix}`;
}
