import crypto from 'node:crypto';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  hashPasscode,
  signSessionToken,
  verifyConstantTimeString,
  verifyPasscodeHash,
  verifySessionToken,
} from './auth.ts';
import {
  computeAuthoritativeOrder,
  createInquiryRecord,
  createOrderRecord,
  createProductRecord,
  deleteProductRecord,
  initDatabase,
  listInquiries,
  listOrders,
  listProducts,
  updateInquiryStatus,
  updateOrderStatus,
  updateProductRecord,
} from './db.ts';

test('scrypt passcode hashing and constant-time session token verification', () => {
  const hash = hashPasscode('fizah-secret-2026');
  assert.equal(verifyPasscodeHash('fizah-secret-2026', hash), true);
  assert.equal(verifyPasscodeHash('wrong-pass', hash), false);

  assert.equal(verifyConstantTimeString('abc123', 'abc123'), true);
  assert.equal(verifyConstantTimeString('abc124', 'abc123'), false);

  const secret = crypto.randomBytes(32);
  const { token } = signSessionToken(secret, 60_000);
  assert.equal(verifySessionToken(token, secret), true);
  assert.equal(verifySessionToken(`${token}tamper`, secret), false);

  const expired = signSessionToken(secret, -1000);
  assert.equal(verifySessionToken(expired.token, secret), false);
});

test('SQLite database seeds 40 products and supports Admin CRUD + authoritative order pricing', () => {
  const db = initDatabase(':memory:');
  const seeded = listProducts(db);
  assert.equal(seeded.length, 40);

  // Authoritative order pricing computes exact server total regardless of client input
  const firstProduct = seeded[0];
  const calc = computeAuthoritativeOrder(db, [
    {
      productId: firstProduct.id,
      selectedColor: firstProduct.colors[0].name,
      selectedSize: firstProduct.sizes?.[0] || 'Standard',
      quantity: 1,
    },
  ]);
  assert.equal(calc.subtotal, firstProduct.price);

  const createdOrder = createOrderRecord(
    db,
    {
      fullName: 'Fizah Customer',
      phone: '03001234567',
      email: 'customer@example.com',
      city: 'Lahore',
      address: 'House 22, Block C, Model Town',
      notes: 'Pastel gift wrap',
    },
    [
      {
        productId: firstProduct.id,
        selectedColor: firstProduct.colors[0].name,
        selectedSize: firstProduct.sizes?.[0] || 'Standard',
        quantity: 2,
      },
    ],
    'Cash on Delivery'
  );
  assert.ok(createdOrder.orderNumber.startsWith('FK-'));
  assert.equal(createdOrder.status, 'Pending');
  assert.equal(createdOrder.subtotal, firstProduct.price * 2);

  const updatedOrder = updateOrderStatus(db, createdOrder.orderNumber, 'Crafting');
  assert.equal(updatedOrder?.status, 'Crafting');
  assert.equal(listOrders(db).length, 1);

  // Product CRUD
  const newProd = createProductRecord(db, {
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
  });
  assert.equal(listProducts(db).length, 41);

  const patched = updateProductRecord(db, newProd.id, { price: 700, isBestSeller: true });
  assert.equal(patched?.price, 700);
  assert.equal(patched?.isBestSeller, true);

  assert.equal(deleteProductRecord(db, newProd.id), true);
  assert.equal(listProducts(db).length, 40);

  // Inquiries
  const inq = createInquiryRecord(db, {
    name: 'Hina',
    email: 'hina@example.com',
    topic: 'Custom Bouquet',
    message: 'Could you craft 15 lavender crochet tulips?',
  });
  assert.equal(inq.status, 'New');
  const replied = updateInquiryStatus(db, inq.id, 'Replied');
  assert.equal(replied?.status, 'Replied');
  assert.equal(listInquiries(db).length, 1);
});
