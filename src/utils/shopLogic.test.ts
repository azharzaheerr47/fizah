import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addOrIncrementCartItem,
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  calculateCartCount,
  calculateCartSubtotal,
  calculateDeliveryFee,
  calculateOrderTotal,
  filterProducts,
  formatPKR,
  removeCartItem,
  updateCartItemQuantity,
  validateCheckoutForm,
} from './shopLogic';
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

test('formatPKR formats currency cleanly', () => {
  assert.equal(formatPKR(3850), 'PKR 3,850');
  assert.equal(formatPKR(0), 'PKR 0');
});

test('addOrIncrementCartItem merges identical product+color+size and separates distinct variations', () => {
  let cart = addOrIncrementCartItem([], sampleProducts[0], 'Cream & Blush', 'Standard', 1);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  cart = addOrIncrementCartItem(cart, sampleProducts[0], 'Cream & Blush', 'Standard', 2);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 3);

  cart = addOrIncrementCartItem(cart, sampleProducts[0], 'Lavender Mist', 'Standard', 1);
  assert.equal(cart.length, 2);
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

test('subtotal, delivery threshold, and total calculate accurately', () => {
  let cart = addOrIncrementCartItem([], sampleProducts[1], 'Pastel Trio', '5 Stems', 1);
  let subtotal = calculateCartSubtotal(cart);
  assert.equal(subtotal, 2600);
  assert.equal(calculateDeliveryFee(subtotal), 250);
  assert.equal(calculateOrderTotal(subtotal), 2850);

  // Exceed free shipping threshold (6000 PKR)
  cart = addOrIncrementCartItem(cart, sampleProducts[0], 'Cream & Blush', 'Standard', 1);
  subtotal = calculateCartSubtotal(cart);
  assert.equal(subtotal, 6450);
  assert.equal(calculateDeliveryFee(subtotal), 0);
  assert.equal(calculateOrderTotal(subtotal), 6450);
});

test('filterProducts filters by category, search query, wishlist, and sorts', () => {
  const bags = filterProducts(sampleProducts, { category: 'bags' });
  assert.equal(bags.length, 1);
  assert.equal(bags[0].id, 'daisy-tote');

  const searched = filterProducts(sampleProducts, { searchQuery: 'lavender' });
  assert.equal(searched.length, 1);
  assert.equal(searched[0].id, 'daisy-tote');

  const sortedLow = filterProducts(sampleProducts, { sortBy: 'price-asc' });
  assert.equal(sortedLow[0].id, 'tulip-bouquet');
});

test('validateCheckoutForm rejects empty fields and accepts valid customer input', () => {
  const emptyErrors = validateCheckoutForm({
    fullName: '',
    phone: '123',
    email: 'invalid',
    address: '',
    city: '',
    notes: '',
  });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.address);
  assert.ok(emptyErrors.city);

  const validErrors = validateCheckoutForm({
    fullName: 'Ayesha Khan',
    phone: '03001234567',
    email: 'ayesha@example.com',
    address: 'House 14, Street 5, Gulberg III',
    city: 'Lahore',
    notes: '',
  });
  assert.deepEqual(validErrors, {});
});

test('buildWhatsAppOrderMessage includes items, variations, total, and customer info', () => {
  const cart = addOrIncrementCartItem([], sampleProducts[0], 'Lavender Mist', 'Standard', 2);
  const message = buildWhatsAppOrderMessage(cart, 7700, 0, 7700, {
    fullName: 'Sana Tariq',
    phone: '03219876543',
    city: 'Islamabad',
    address: 'Sector F-7/2, Street 12',
  });
  assert.match(message, /Crochet Daisy Tote Bag/);
  assert.match(message, /Qty: 2/);
  assert.match(message, /Color: Lavender Mist/);
  assert.match(message, /PKR 7,700/);
  assert.match(message, /Sana Tariq/);

  const url = buildWhatsAppUrl('+92 300 123 4567', message);
  assert.ok(url.startsWith('https://wa.me/923001234567?text='));
});
