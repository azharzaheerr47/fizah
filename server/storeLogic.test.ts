import crypto from 'node:crypto';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  hashOpaqueToken,
  hashPassword,
  signSessionToken,
  verifyConstantTimeString,
  verifyPassword,
  verifySessionToken,
} from './auth.ts';
import { validateImageBufferMagicBytes } from './cloudinary.ts';
import { sanitizeNoSqlPayload } from './defaults.ts';
import { SqliteStore } from './stores/sqliteStore.ts';

test('bcrypt password hashing, token hashing, and revocable signed sessions', async () => {
  const hash = await hashPassword('FizahStitch#2026');
  assert.equal(await verifyPassword('FizahStitch#2026', hash), true);
  assert.equal(await verifyPassword('wrong-pass', hash), false);

  assert.equal(verifyConstantTimeString('abc123', 'abc123'), true);
  assert.equal(verifyConstantTimeString('abc124', 'abc123'), false);

  const tokenDigest = hashOpaqueToken('reset-token-example');
  assert.equal(tokenDigest.length, 64);

  const secret = crypto.randomBytes(32);
  const { token, sessionId } = signSessionToken(
    secret,
    { id: 'adm-1', email: 'studio@fizah.example', role: 'ADMIN' },
    false
  );
  assert.ok(sessionId.length > 10);
  const decoded = verifySessionToken(token, secret);
  assert.equal(decoded?.email, 'studio@fizah.example');
  assert.equal(decoded?.role, 'ADMIN');
  assert.equal(verifySessionToken(`${token}tamper`, secret), null);
});

test('NoSQL sanitizer strips $ and dot keys and magic-byte detector validates image buffers', () => {
  const dirty = {
    email: 'user@example.com',
    $ne: '',
    nested: { '$gt': 0, 'a.b': 'bad', safe: 'ok' },
  };
  const clean = sanitizeNoSqlPayload(dirty) as Record<string, unknown>;
  assert.equal('$ne' in clean, false);
  assert.deepEqual(clean.nested, { safe: 'ok' });

  const pngHeader = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
  assert.equal(validateImageBufferMagicBytes(pngHeader), 'png');

  const fakeExe = Buffer.from('MZ00000000000000', 'utf8');
  assert.equal(validateImageBufferMagicBytes(fakeExe), null);
});

test('SqliteStore seeds 40 products, handles coupons, stock deduction/restoration, and real analytics', async () => {
  const store = new SqliteStore(':memory:');
  const secret1 = await store.getOrCreateSessionSecret();
  const secret2 = await store.getOrCreateSessionSecret();
  assert.ok(secret1.length >= 32);
  assert.equal(secret1, secret2);
  const seeded = await store.listProducts(true);
  assert.equal(seeded.length, 40);

  const firstProduct = seeded[0];
  const initialStock = firstProduct.stockQty ?? 12;

  // Create coupon and validate discount
  const coupon = await store.upsertCoupon({
    code: 'PASTEL10',
    discountType: 'percentage',
    discountValue: 10,
    minOrderAmount: 1000,
    enabled: true,
  });
  assert.equal(coupon.code, 'PASTEL10');

  // Create order with coupon and verify authoritative calculation & stock decrement
  const order = await store.createOrder({
    customer: {
      fullName: 'Fizah Customer',
      phone: '03001234567',
      email: 'customer@example.com',
      city: 'Lahore',
      address: 'House 22, Block C, Model Town',
      notes: 'Pastel gift wrap',
    },
    items: [
      {
        productId: firstProduct.id,
        selectedColor: firstProduct.colors[0].name,
        selectedSize: firstProduct.sizes?.[0] || 'Standard',
        quantity: 2,
      },
    ],
    paymentMethod: 'Cash on Delivery',
    couponCode: 'PASTEL10',
  });

  assert.ok(order.orderNumber.startsWith('FK-'));
  assert.equal(order.status, 'PENDING');
  const unitPrice = firstProduct.discountPrice && firstProduct.discountPrice < firstProduct.price
    ? firstProduct.discountPrice
    : firstProduct.price;
  assert.equal(order.subtotal, unitPrice * 2);
  assert.equal(order.discountAmount, Math.round(unitPrice * 2 * 0.1));

  const afterOrderProduct = await store.getProductById(firstProduct.id);
  assert.equal(afterOrderProduct?.stockQty, initialStock - 2);

  // Analytics reflects created order
  const analyticsBeforeCancel = await store.getAnalyticsOverview();
  assert.equal(analyticsBeforeCancel.totalOrders, 1);
  assert.equal(analyticsBeforeCancel.totalRevenue, order.total);

  // Cancel order restores stock and removes from active revenue
  const cancelled = await store.updateOrderStatus(order.orderNumber, { status: 'CANCELLED' }, 'admin@test');
  assert.equal(cancelled?.status, 'CANCELLED');
  const restoredProduct = await store.getProductById(firstProduct.id);
  assert.equal(restoredProduct?.stockQty, initialStock);

  const analyticsAfterCancel = await store.getAnalyticsOverview();
  assert.equal(analyticsAfterCancel.cancelledOrders, 1);
  assert.equal(analyticsAfterCancel.totalRevenue, 0);

  // Product CRUD + bulk delete
  const newProd = await store.createProduct({
    name: 'Rosewater Crochet Scrunchie',
    category: 'accessories',
    categoryLabel: 'Crochet Accessories',
    collection: 'crochet-accessories',
    collectionLabel: 'Crochet Accessories',
    price: 650,
    shortDescription: 'Soft rosewater yarn scrunchie.',
    description: 'Hand-stitched scrunchie.',
    colors: [{ name: 'Dusty Rose', hex: '#C58F9D' }],
    sizes: ['Standard'],
    motif: 'scrunchie',
    preparationTime: '1–2 days',
    yarnMaterial: 'Milk Cotton',
    careInstructions: 'Cold hand wash.',
    isNewArrival: true,
    stockQty: 5,
  });
  assert.equal((await store.listProducts(true)).length, 41);

  const patched = await store.updateProduct(newProd.id, { price: 700, discountPrice: 550 });
  assert.equal(patched?.price, 700);
  assert.equal(patched?.discountPrice, 550);

  assert.equal(await store.deleteProduct(newProd.id), true);
  assert.equal((await store.listProducts(true)).length, 40);

  // Custom order + Review + Inquiries
  const customOrder = await store.createCustomOrder({
    customerName: 'Amina',
    phone: '03009876543',
    email: 'amina@example.com',
    productIdea: 'Lavender Crochet Shawl',
    preferredColor: 'Lavender Mist',
    preferredSize: 'Large',
    budget: 'PKR 5,000',
    instructions: 'Lightweight breathable stitch for spring.',
  });
  assert.ok(customOrder.requestNumber.startsWith('CR-'));
  const updatedCustom = await store.updateCustomOrder(customOrder.id, { status: 'QUOTED', adminNotes: 'PKR 4,800' });
  assert.equal(updatedCustom?.status, 'QUOTED');

  const review = await store.createReview({
    productId: firstProduct.id,
    customerName: 'Sana',
    city: 'Karachi',
    rating: 5,
    comment: 'Super soft yarn and neat stitchwork!',
  });
  assert.equal(review.status, 'PENDING');
  await store.updateReview(review.id, { status: 'APPROVED', adminReply: 'Thank you so much!' });
  const approved = await store.listReviewsForProduct(firstProduct.id);
  assert.equal(approved.length, 1);

  const inq = await store.createInquiry({
    name: 'Hina',
    email: 'hina@example.com',
    topic: 'Custom Bouquet',
    message: 'Could you craft 15 lavender crochet tulips?',
  });
  assert.equal(inq.status, 'New');
  const replied = await store.updateInquiryStatus(inq.id, 'Replied');
  assert.equal(replied?.status, 'Replied');
});
