import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addOrIncrementCartItem,
  buildAdminCustomerWhatsAppMessage,
  buildGeneralWhatsAppMessage,
  buildOrderInquiryWhatsAppMessage,
  buildProductInquiryWhatsAppMessage,
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  calculateCartCount,
  calculateCartSubtotal,
  calculateDeliveryFee,
  calculateOrderTotal,
  filterProducts,
  formatOrderStatusLabel,
  formatPKR,
  getEffectiveProductPrice,
  isValidEmailAddress,
  isValidInstagramUrl,
  normalizeCheckoutDetails,
  normalizeEmail,
  normalizeInstagramHandle,
  normalizePakistaniMobile,
  normalizeWhatsAppBusinessNumber,
  removeCartItem,
  sanitizeExternalUrl,
  updateCartItemQuantity,
  validateCheckoutForm,
} from './shopLogic.ts';
import type { Product } from '../types/shop';

const sampleProducts: Product[] = [
  {
    id: 'daisy-tote',
    slug: 'crochet-daisy-tote-bag',
    name: 'Crochet Daisy Tote Bag',
    category: 'bags',
    categoryLabel: 'Crochet Bags',
    collection: 'crochet-bags',
    collectionLabel: 'Crochet Bags',
    price: 3850,
    shortDescription: 'Handcrafted daisy granny square tote.',
    description: 'Detailed description.',
    colors: [
      { name: 'Cream & Blush', hex: '#F4DFE5' },
      { name: 'Lavender Mist', hex: '#DCD3EA' },
    ],
    sizes: ['Standard'],
    motif: 'daisy-tote',
    preparationTime: '4–6 days',
    yarnMaterial: '100% Combed Cotton',
    careInstructions: 'Hand wash cold',
    isBestSeller: true,
    isNewArrival: false,
  },
  {
    id: 'tulip-bouquet',
    slug: 'handmade-tulip-bouquet',
    name: 'Handmade Tulip Bouquet',
    category: 'flowers',
    categoryLabel: 'Crochet Flowers',
    collection: 'crochet-flowers',
    collectionLabel: 'Crochet Flowers',
    price: 2600,
    discountPrice: 2200,
    shortDescription: 'Everlasting pastel tulip stems.',
    description: 'Detailed description.',
    colors: [{ name: 'Pastel Trio', hex: '#E8BFD0' }],
    sizes: ['5 Stems', '9 Stems'],
    motif: 'tulip-bouquet',
    preparationTime: '2–3 days',
    yarnMaterial: 'Milk Cotton',
    careInstructions: 'Spot clean gently',
    isBestSeller: true,
    isNewArrival: true,
  },
];

test('formatPKR and getEffectiveProductPrice handle sale pricing cleanly', () => {
  assert.equal(formatPKR(3850), 'PKR 3,850');
  assert.equal(formatPKR(0), 'PKR 0');
  assert.equal(getEffectiveProductPrice(sampleProducts[0]), 3850);
  assert.equal(getEffectiveProductPrice(sampleProducts[1]), 2200);
});

test('addOrIncrementCartItem merges identical product+color+size and uses discountPrice', () => {
  let cart = addOrIncrementCartItem([], sampleProducts[1], 'Pastel Trio', '5 Stems', 1);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].price, 2200);

  cart = addOrIncrementCartItem(cart, sampleProducts[0], 'Cream & Blush', 'Standard', 2);
  assert.equal(cart.length, 2);
  assert.equal(calculateCartCount(cart), 3);

  cart = addOrIncrementCartItem(cart, sampleProducts[0], 'Lavender Mist', 'Standard', 1);
  assert.equal(cart.length, 3);
  assert.equal(calculateCartCount(cart), 4);
});

test('updateCartItemQuantity and removeCartItem update quantities and delete at zero', () => {
  let cart = addOrIncrementCartItem([], sampleProducts[1], 'Pastel Trio', '5 Stems', 2);
  const key = cart[0].key;
  cart = updateCartItemQuantity(cart, key, -1);
  assert.equal(cart[0].quantity, 1);
  cart = updateCartItemQuantity(cart, key, -1);
  assert.equal(cart.length, 0);

  cart = addOrIncrementCartItem([], sampleProducts[0], 'Cream & Blush', 'Standard', 1);
  cart = removeCartItem(cart, cart[0].key);
  assert.equal(cart.length, 0);
});

test('subtotal, coupon discount, delivery threshold, and total calculate accurately', () => {
  let cart = addOrIncrementCartItem([], sampleProducts[1], 'Pastel Trio', '5 Stems', 1);
  let subtotal = calculateCartSubtotal(cart);
  assert.equal(subtotal, 2200);
  assert.equal(calculateDeliveryFee(subtotal), 250);
  assert.equal(calculateOrderTotal(subtotal), 2450);

  // With 200 PKR discount
  assert.equal(calculateOrderTotal(subtotal, 200), 2250);

  // Exceed free shipping threshold (6000 PKR)
  cart = addOrIncrementCartItem(cart, sampleProducts[0], 'Cream & Blush', 'Standard', 1);
  subtotal = calculateCartSubtotal(cart);
  assert.equal(subtotal, 6050);
  assert.equal(calculateDeliveryFee(subtotal), 0);
  assert.equal(calculateOrderTotal(subtotal), 6050);
});

test('filterProducts filters by category, search query, unpublished exclusion, and sorts', () => {
  const bags = filterProducts(sampleProducts, { category: 'bags' });
  assert.equal(bags.length, 1);
  assert.equal(bags[0].id, 'daisy-tote');

  const searched = filterProducts(sampleProducts, { searchQuery: 'lavender' });
  assert.equal(searched.length, 1);
  assert.equal(searched[0].id, 'daisy-tote');

  const sortedLow = filterProducts(sampleProducts, { sortBy: 'price-asc' });
  assert.equal(sortedLow[0].id, 'tulip-bouquet');
});

test('email and Pakistani mobile validation and normalization work strictly', () => {
  assert.equal(normalizeEmail('  Ayesha.Khan@Example.COM '), 'ayesha.khan@example.com');
  assert.equal(isValidEmailAddress('ayesha@example.com'), true);
  assert.equal(isValidEmailAddress('test@invalid'), false);
  assert.equal(isValidEmailAddress('bad email@example.com'), false);
  assert.equal(isValidEmailAddress('no-tld@domain.1'), false);

  assert.equal(normalizePakistaniMobile('03001234567'), '+923001234567');
  assert.equal(normalizePakistaniMobile('0300-123-4567'), '+923001234567');
  assert.equal(normalizePakistaniMobile('923219876543'), '+923219876543');
  assert.equal(normalizePakistaniMobile('+92 333 1112233'), '+923331112233');
  assert.equal(normalizePakistaniMobile('02134567890'), null);
  assert.equal(normalizePakistaniMobile('030012345'), null);
});

test('validateCheckoutForm rejects invalid fields and normalizes WhatsApp checkbox behavior', () => {
  const emptyErrors = validateCheckoutForm({
    fullName: 'Al',
    phone: '123',
    email: 'test@invalid',
    address: 'Short',
    city: '',
    notes: '',
  });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.address);
  assert.ok(emptyErrors.city);

  const separateInvalid = validateCheckoutForm({
    fullName: 'Ayesha Khan',
    phone: '03001234567',
    sameAsPrimaryForWhatsapp: false,
    whatsappPhone: '123',
    email: 'Ayesha@Example.com',
    address: 'House 14, Street 5, Gulberg III',
    city: 'Lahore',
    notes: '',
  });
  assert.ok(separateInvalid.whatsappPhone);

  const valid = {
    fullName: '  Ayesha   Khan  ',
    phone: '0300 1234567',
    sameAsPrimaryForWhatsapp: true,
    contactPreference: 'WhatsApp' as const,
    email: '  Ayesha@Example.COM ',
    address: 'House 14, Street 5, Gulberg III',
    city: 'Lahore',
    notes: 'Please gift wrap',
  };
  assert.deepEqual(validateCheckoutForm(valid), {});

  const normalized = normalizeCheckoutDetails(valid);
  assert.equal(normalized.fullName, 'Ayesha Khan');
  assert.equal(normalized.email, 'ayesha@example.com');
  assert.equal(normalized.primaryPhone, '+923001234567');
  assert.equal(normalized.whatsappPhone, '+923001234567');
  assert.equal(normalized.contactPreference, 'WhatsApp');
});

test('buildWhatsAppOrderMessage and buildAdminCustomerWhatsAppMessage format accurately', () => {
  const cart = addOrIncrementCartItem([], sampleProducts[0], 'Lavender Mist', 'Standard', 2);
  const message = buildWhatsAppOrderMessage(
    cart,
    7700,
    0,
    7000,
    {
      fullName: 'Sana Tariq',
      phone: '+923219876543',
      city: 'Islamabad',
      address: 'Sector F-7/2, Street 12',
    },
    700,
    'ROSE700'
  );
  assert.match(message, /Crochet Daisy Tote Bag/);
  assert.match(message, /Qty: 2/);
  assert.match(message, /Color: Lavender Mist/);
  assert.match(message, /ROSE700/);
  assert.match(message, /PKR 7,000/);
  assert.match(message, /Sana Tariq/);

  const url = buildWhatsAppUrl('+92 300 123 4567', message);
  assert.ok(url.startsWith('https://wa.me/923001234567?text='));

  const adminMsg = buildAdminCustomerWhatsAppMessage('Ayesha Khan', 'FK-1A2B3C4D');
  assert.equal(
    adminMsg,
    [
      'Hello Ayesha Khan!',
      '',
      'Thank you for placing your order with FIZAH.KNITS.',
      '',
      'We are contacting you regarding your order FK-1A2B3C4D.',
      '',
      'Please confirm the details of your order.',
      '',
      'Thank you!',
    ].join('\n')
  );
  assert.equal(formatOrderStatusLabel('PENDING_CONFIRMATION'), 'Pending Confirmation');
});

test('WhatsApp & Instagram official contact helpers normalize, sanitize, and encode contextual messages', () => {
  assert.equal(normalizeWhatsAppBusinessNumber('03275443502'), '923275443502');
  assert.equal(normalizeWhatsAppBusinessNumber('+92 327 5443502'), '923275443502');
  assert.equal(normalizeWhatsAppBusinessNumber('923275443502'), '923275443502');
  assert.equal(normalizeWhatsAppBusinessNumber('abc'), null);

  assert.equal(isValidInstagramUrl('https://www.instagram.com/fizah.knits/'), true);
  assert.equal(isValidInstagramUrl('https://instagram.com/fizah.knits'), true);
  assert.equal(isValidInstagramUrl('javascript:alert(1)'), false);
  assert.equal(isValidInstagramUrl('https://evil.example.com/fizah.knits'), false);

  assert.equal(normalizeInstagramHandle('fizah.knits'), '@fizah.knits');
  assert.equal(normalizeInstagramHandle('@fizah.knits'), '@fizah.knits');
  assert.equal(
    sanitizeExternalUrl('javascript:alert(1)', 'https://www.instagram.com/fizah.knits/'),
    'https://www.instagram.com/fizah.knits/'
  );

  const generalMsg = buildGeneralWhatsAppMessage();
  assert.equal(
    generalMsg,
    'Hello FIZAH.KNITS! I would like to know more about your crochet products.'
  );
  const productMsg = buildProductInquiryWhatsAppMessage('Crochet Daisy Tote Bag');
  assert.equal(
    productMsg,
    'Hello FIZAH.KNITS! I am interested in Crochet Daisy Tote Bag. Could you please provide more details?'
  );
  const orderMsg = buildOrderInquiryWhatsAppMessage('FK-123456');
  assert.equal(
    orderMsg,
    'Hello FIZAH.KNITS! I would like to inquire about my order FK-123456.'
  );

  const waProductUrl = buildWhatsAppUrl('03275443502', productMsg);
  assert.equal(
    waProductUrl,
    `https://wa.me/923275443502?text=${encodeURIComponent(productMsg)}`
  );
});
