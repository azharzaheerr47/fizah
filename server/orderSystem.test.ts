import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { AddressInfo } from 'node:net';
import { SqliteStore } from './stores/sqliteStore.ts';
import { createApiApp } from './createApp.ts';
import { mergeWebsiteSettingsWithDefaults } from './defaults.ts';

test('SqliteStore enforces authoritative pricing, idempotency, atomic stock, and status history', async () => {
  const store = new SqliteStore(':memory:');
  const products = await store.listProducts(false);
  assert.ok(products.length > 0);
  const target = products[0];
  const initialStock = target.stockQty ?? 12;

  const order1 = await store.createOrder({
    customer: {
      fullName: 'Ayesha Khan',
      phone: '03001234567',
      primaryPhone: '03001234567',
      sameAsPrimaryForWhatsapp: true,
      contactPreference: 'WhatsApp',
      email: 'Ayesha@Example.com',
      city: 'Lahore',
      address: 'House 12, Street 4, Model Town',
      notes: 'Pastel ribbon please',
    },
    items: [
      {
        productId: target.id,
        selectedColor: target.colors[0]?.name || 'Cream Ivory',
        selectedSize: target.sizes?.[0] || 'One Size',
        quantity: 2,
      },
    ],
    paymentMethod: 'Cash on Delivery',
    idempotencyKey: 'idem-order-1',
  });

  assert.equal(order1.status, 'PENDING_CONFIRMATION');
  assert.equal(order1.paymentStatus, 'UNPAID');
  assert.equal(order1.primaryPhone, '+923001234567');
  assert.equal(order1.whatsappPhone, '+923001234567');
  assert.equal(order1.email, 'ayesha@example.com');
  assert.equal(order1.contactVerificationStatus, 'UNVERIFIED');
  assert.ok(order1.orderNumber.startsWith('FK-'));
  assert.equal(order1.statusHistory?.length, 1);

  const afterOrder1 = await store.getProductById(target.id);
  assert.equal(afterOrder1?.stockQty, initialStock - 2);

  // Duplicate idempotencyKey returns existing order without double decrementing inventory
  const duplicate = await store.createOrder({
    customer: {
      fullName: 'Ayesha Khan',
      phone: '03001234567',
      email: 'ayesha@example.com',
      city: 'Lahore',
      address: 'House 12, Street 4, Model Town',
      notes: '',
    },
    items: [
      {
        productId: target.id,
        selectedColor: target.colors[0]?.name || 'Cream Ivory',
        selectedSize: target.sizes?.[0] || 'One Size',
        quantity: 2,
      },
    ],
    paymentMethod: 'Cash on Delivery',
    idempotencyKey: 'idem-order-1',
  });

  assert.equal(duplicate.orderNumber, order1.orderNumber);
  const afterDup = await store.getProductById(target.id);
  assert.equal(afterDup?.stockQty, initialStock - 2);

  // Over-stock request fails cleanly without negative stock
  await assert.rejects(
    () =>
      store.createOrder({
        customer: {
          fullName: 'Zara Ali',
          phone: '+923211112233',
          email: 'zara@example.com',
          city: 'Karachi',
          address: 'Apartment 4B, Clifton Block 2',
          notes: '',
        },
        items: [
          {
            productId: target.id,
            selectedColor: target.colors[0]?.name || 'Cream Ivory',
            selectedSize: target.sizes?.[0] || 'One Size',
            quantity: 999,
          },
        ],
        paymentMethod: 'Cash on Delivery',
      }),
    /Insufficient stock/i
  );

  const afterOver = await store.getProductById(target.id);
  assert.equal(afterOver?.stockQty, initialStock - 2);

  // Admin status update appends statusHistory, saves adminNote & paymentStatus, and restores stock on CANCELLED
  const confirmed = await store.updateOrderStatus(
    order1.orderNumber,
    { status: 'CONFIRMED', paymentStatus: 'PENDING_VERIFICATION', adminNote: 'Confirmed over WhatsApp' },
    'fizah14@gmail.com'
  );
  assert.equal(confirmed?.status, 'CONFIRMED');
  assert.equal(confirmed?.paymentStatus, 'PENDING_VERIFICATION');
  assert.equal(confirmed?.adminNote, 'Confirmed over WhatsApp');
  assert.equal(confirmed?.statusHistory?.length, 2);

  const cancelled = await store.updateOrderStatus(
    order1.orderNumber,
    { status: 'CANCELLED' },
    'fizah14@gmail.com'
  );
  assert.equal(cancelled?.status, 'CANCELLED');
  const afterCancel = await store.getProductById(target.id);
  assert.equal(afterCancel?.stockQty, initialStock);
});

test('Order API enforces validation, preview pricing, tracking privacy, and 5/15m rate limit', async () => {
  const tempDb = path.join(os.tmpdir(), `fizah_test_${Date.now()}.db`);
  const prevDbEnv = process.env.SQLITE_DB_PATH;
  const prevMongo = process.env.MONGODB_URI;
  delete process.env.MONGODB_URI;
  process.env.SQLITE_DB_PATH = tempDb;

  const app = await createApiApp();
  const server = app.listen(0);
  const { port } = server.address() as AddressInfo;
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    // 1. Live preview pricing
    const prodRes = await fetch(`${baseUrl}/api/products`);
    const prodJson = (await prodRes.json()) as { products: { id: string; price: number; discountPrice?: number }[] };
    const firstProduct = prodJson.products[0];

    const previewRes = await fetch(`${baseUrl}/api/orders/preview`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        city: 'Lahore',
        items: [{ productId: firstProduct.id, selectedColor: 'Cream', selectedSize: 'One Size', quantity: 1 }],
      }),
    });
    assert.equal(previewRes.status, 200);
    const previewData = (await previewRes.json()) as { subtotal: number; total: number; bankTransferAvailable: boolean };
    assert.ok(previewData.subtotal > 0);
    assert.equal(previewData.bankTransferAvailable, false);

    // 2. Reject invalid email / phone / disabled bank transfer
    const badRes = await fetch(`${baseUrl}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer: {
          fullName: 'A',
          email: 'bad@email',
          primaryPhone: '12345',
          city: 'Lahore',
          deliveryAddress: 'short',
        },
        items: [{ productId: firstProduct.id, selectedColor: 'Cream', selectedSize: 'One Size', quantity: 1 }],
      }),
    });
    assert.equal(badRes.status, 400);

    // 3. Successful order #2..#5 and 6th request returns 429 rate limited!
    let createdOrderNumber = '';
    for (let i = 0; i < 4; i++) {
      const okRes = await fetch(`${baseUrl}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idempotencyKey: `http-test-order-${i}`,
          customer: {
            fullName: 'Sana Tariq',
            email: 'Sana@Example.com',
            primaryPhone: '03001234567',
            sameAsPrimaryForWhatsapp: true,
            contactPreference: 'WhatsApp',
            city: 'Lahore',
            deliveryAddress: 'House 22, Street 7, DHA Phase 5',
          },
          paymentMethod: 'Cash on Delivery',
          items: [{ productId: firstProduct.id, selectedColor: 'Cream', selectedSize: 'One Size', quantity: 1 }],
        }),
      });
      assert.equal(okRes.status, 201);
      const okBody = (await okRes.json()) as { order: { orderNumber: string }; emailNotificationSent: boolean };
      assert.equal(okBody.emailNotificationSent, false);
      createdOrderNumber = okBody.order.orderNumber;
    }

    // 6th request within 15 minutes (1 bad + 4 good = 5 prior requests) triggers 429
    const limitedRes = await fetch(`${baseUrl}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer: {
          fullName: 'Sana Tariq',
          email: 'sana@example.com',
          primaryPhone: '03001234567',
          city: 'Lahore',
          deliveryAddress: 'House 22, Street 7, DHA Phase 5',
        },
        items: [{ productId: firstProduct.id, selectedColor: 'Cream', selectedSize: 'One Size', quantity: 1 }],
      }),
    });
    assert.equal(limitedRes.status, 429);

    // 4. Tracking endpoint hides phone/address PII
    const trackRes = await fetch(
      `${baseUrl}/api/orders/track?orderNumber=${encodeURIComponent(createdOrderNumber)}&email=sana%40example.com`
    );
    assert.equal(trackRes.status, 200);
    const trackBody = (await trackRes.json()) as { order: Record<string, unknown> };
    assert.equal(trackBody.order.orderNumber, createdOrderNumber);
    assert.equal(trackBody.order.status, 'PENDING_CONFIRMATION');
    assert.equal(trackBody.order.customer, undefined);
    assert.equal(trackBody.order.primaryPhone, undefined);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    if (prevDbEnv !== undefined) process.env.SQLITE_DB_PATH = prevDbEnv;
    else delete process.env.SQLITE_DB_PATH;
    if (prevMongo !== undefined) process.env.MONGODB_URI = prevMongo;
    for (const suffix of ['', '-wal', '-shm']) {
      try {
        fs.unlinkSync(`${tempDb}${suffix}`);
      } catch {
        // Ignore cleanup errors
      }
    }
  }
});

test('Storefront exposes official WhatsApp & Instagram defaults and Admin settings enforces validation and persistence', async () => {
  // Legacy seeded placeholder values automatically upgrade to official FIZAH.KNITS contacts
  const upgraded = mergeWebsiteSettingsWithDefaults({
    whatsappBusinessNumber: '923001234567',
    whatsappDisplayNumber: '+92 300 123 4567',
    instagramUrl: 'https://instagram.com/fizah.knits',
  });
  assert.equal(upgraded.whatsappBusinessNumber, '923275443502');
  assert.equal(upgraded.whatsappDisplayNumber, '03275443502');
  assert.equal(upgraded.instagramUrl, 'https://www.instagram.com/fizah.knits/');

  const tempDb = path.join(os.tmpdir(), `fizah_social_test_${Date.now()}.db`);
  const prevDbEnv = process.env.SQLITE_DB_PATH;
  const prevMongo = process.env.MONGODB_URI;
  delete process.env.MONGODB_URI;
  process.env.SQLITE_DB_PATH = tempDb;

  const app = await createApiApp();
  const server = app.listen(0);
  const { port } = server.address() as AddressInfo;
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    // 1. Default storefront includes official WhatsApp & Instagram contact settings
    const sfRes = await fetch(`${baseUrl}/api/storefront`);
    assert.equal(sfRes.status, 200);
    const sfData = (await sfRes.json()) as { settings: Record<string, string> };
    assert.equal(sfData.settings.whatsappBusinessNumber, '923275443502');
    assert.equal(sfData.settings.whatsappDisplayNumber, '03275443502');
    assert.equal(sfData.settings.instagramUrl, 'https://www.instagram.com/fizah.knits/');
    assert.equal(sfData.settings.instagramHandle, '@fizah.knits');
    assert.equal(
      sfData.settings.whatsappDefaultMessage,
      'Hello FIZAH.KNITS! I would like to know more about your crochet products.'
    );

    // 2. Unauthenticated PUT /api/admin/settings is rejected with 401
    const unauthRes = await fetch(`${baseUrl}/api/admin/settings`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ whatsappBusinessNumber: '03001234567' }),
    });
    assert.equal(unauthRes.status, 401);

    // 3. Setup admin and obtain session cookie
    const setupRes = await fetch(`${baseUrl}/api/admin/setup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'fizah14@gmail.com',
        name: 'Fizah Admin',
        password: 'StrongTestPassword123',
      }),
    });
    assert.equal(setupRes.status, 201);
    const rawCookie = setupRes.headers.get('set-cookie') || '';
    const sessionCookie = rawCookie.split(';')[0];
    assert.ok(sessionCookie.includes('fk_admin_sid='));

    // 4. Reject invalid Instagram URL (non-Instagram or javascript: scheme) and invalid WhatsApp number
    const badIgRes = await fetch(`${baseUrl}/api/admin/settings`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Cookie: sessionCookie,
      },
      body: JSON.stringify({ instagramUrl: 'https://evil.example.com/fake' }),
    });
    assert.equal(badIgRes.status, 400);

    const badWaRes = await fetch(`${baseUrl}/api/admin/settings`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Cookie: sessionCookie,
      },
      body: JSON.stringify({ whatsappBusinessNumber: 'not-a-phone' }),
    });
    assert.equal(badWaRes.status, 400);

    // 5. Valid update normalizes local WhatsApp format (03275443502 -> 923275443502) and persists to storefront
    const updateRes = await fetch(`${baseUrl}/api/admin/settings`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Cookie: sessionCookie,
      },
      body: JSON.stringify({
        whatsappBusinessNumber: '03219876543',
        whatsappDisplayNumber: '03219876543',
        instagramUrl: 'https://www.instagram.com/fizah.knits/',
        instagramHandle: 'fizah.knits.studio',
        whatsappDefaultMessage: 'Hello! Custom inquiry from test.',
      }),
    });
    assert.equal(updateRes.status, 200);
    const updatedBody = (await updateRes.json()) as { settings: Record<string, string> };
    assert.equal(updatedBody.settings.whatsappBusinessNumber, '923219876543');
    assert.equal(updatedBody.settings.instagramHandle, '@fizah.knits.studio');
    assert.equal(
      updatedBody.settings.whatsappDefaultMessage,
      'Hello! Custom inquiry from test.'
    );

    const sfAfter = await fetch(`${baseUrl}/api/storefront`);
    const sfAfterJson = (await sfAfter.json()) as { settings: Record<string, string> };
    assert.equal(sfAfterJson.settings.whatsappBusinessNumber, '923219876543');
    assert.equal(sfAfterJson.settings.whatsappDisplayNumber, '03219876543');
    assert.equal(sfAfterJson.settings.instagramHandle, '@fizah.knits.studio');
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    if (prevDbEnv !== undefined) process.env.SQLITE_DB_PATH = prevDbEnv;
    else delete process.env.SQLITE_DB_PATH;
    if (prevMongo !== undefined) process.env.MONGODB_URI = prevMongo;
    for (const suffix of ['', '-wal', '-shm']) {
      try {
        fs.unlinkSync(`${tempDb}${suffix}`);
      } catch {
        // Ignore cleanup errors
      }
    }
  }
});

test('Technical SEO endpoints serve dynamic robots.txt, sitemap.xml, 301 redirects, per-route SSR metadata/JSON-LD, and private noindex headers', async () => {
  const tempDb = path.join(os.tmpdir(), `fizah_seo_test_${Date.now()}.db`);
  const prevDbEnv = process.env.SQLITE_DB_PATH;
  const prevMongo = process.env.MONGODB_URI;
  const prevSiteUrl = process.env.SITE_URL;
  delete process.env.MONGODB_URI;
  process.env.SQLITE_DB_PATH = tempDb;
  process.env.SITE_URL = 'https://fizahknits.com';

  const app = await createApiApp();
  const server = app.listen(0);
  const { port } = server.address() as AddressInfo;
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    // 1. /robots.txt
    const robotsRes = await fetch(`${baseUrl}/robots.txt`);
    assert.equal(robotsRes.status, 200);
    assert.match(robotsRes.headers.get('content-type') || '', /text\/plain/);
    const robotsBody = await robotsRes.text();
    assert.match(robotsBody, /Disallow: \/admin\//);
    assert.match(robotsBody, /Disallow: \/api\//);
    assert.match(robotsBody, /Disallow: \/checkout/);
    assert.match(robotsBody, /Sitemap: https:\/\/fizahknits\.com\/sitemap\.xml/);

    // 2. /sitemap.xml
    const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
    assert.equal(sitemapRes.status, 200);
    assert.match(sitemapRes.headers.get('content-type') || '', /xml/);
    const sitemapBody = await sitemapRes.text();
    assert.match(sitemapBody, /<loc>https:\/\/fizahknits\.com\/<\/loc>/);
    assert.match(sitemapBody, /<loc>https:\/\/fizahknits\.com\/shop<\/loc>/);
    assert.match(sitemapBody, /<loc>https:\/\/fizahknits\.com\/collections<\/loc>/);
    assert.match(sitemapBody, /<loc>https:\/\/fizahknits\.com\/collections\/crochet-bags<\/loc>/);
    assert.match(sitemapBody, /<loc>https:\/\/fizahknits\.com\/collections\/crochet-gloves<\/loc>/);
    assert.match(sitemapBody, /<loc>https:\/\/fizahknits\.com\/product\/crochet-daisy-tote-bag<\/loc>/);
    assert.doesNotMatch(sitemapBody, /\/admin/);
    assert.doesNotMatch(sitemapBody, /\/checkout/);

    // 3. /api/* emits X-Robots-Tag: noindex, nofollow
    const apiHealth = await fetch(`${baseUrl}/api/health`);
    assert.equal(apiHealth.headers.get('x-robots-tag'), 'noindex, nofollow');

    // 4. Permanent 301 canonical redirects
    const productsRedirect = await fetch(`${baseUrl}/products/crochet-daisy-tote-bag`, {
      redirect: 'manual',
    });
    assert.equal(productsRedirect.status, 301);
    assert.equal(
      productsRedirect.headers.get('location'),
      'https://fizahknits.com/product/crochet-daisy-tote-bag'
    );

    const catAliasRedirect = await fetch(`${baseUrl}/collections/bags`, {
      redirect: 'manual',
    });
    assert.equal(catAliasRedirect.status, 301);
    assert.equal(
      catAliasRedirect.headers.get('location'),
      'https://fizahknits.com/collections/crochet-bags'
    );

    // 5. Dynamic SSR HTML metadata + JSON-LD for product page
    const productHtmlRes = await fetch(`${baseUrl}/product/crochet-daisy-tote-bag`);
    assert.equal(productHtmlRes.status, 200);
    const productHtml = await productHtmlRes.text();
    assert.match(productHtml, /<title>Crochet Daisy Tote Bag[^<]*FIZAH\.KNITS<\/title>/);
    assert.match(
      productHtml,
      /<link rel="canonical" href="https:\/\/fizahknits\.com\/product\/crochet-daisy-tote-bag" \/>/
    );
    assert.match(productHtml, /"@type":"Product"/);
    assert.match(productHtml, /"@type":"BreadcrumbList"/);
    assert.match(productHtml, /"priceCurrency":"PKR"/);
    assert.doesNotMatch(productHtml, /aggregateRating/);

    // 6. Collection page SSR metadata
    const colHtmlRes = await fetch(`${baseUrl}/collections/crochet-sweaters`);
    assert.equal(colHtmlRes.status, 200);
    const colHtml = await colHtmlRes.text();
    assert.match(colHtml, /<link rel="canonical" href="https:\/\/fizahknits\.com\/collections\/crochet-sweaters" \/>/);
    assert.match(colHtml, /"@type":"CollectionPage"/);

    // 7. Admin & Checkout SSR noindex + X-Robots-Tag
    const adminHtmlRes = await fetch(`${baseUrl}/admin`);
    assert.equal(adminHtmlRes.status, 200);
    assert.equal(adminHtmlRes.headers.get('x-robots-tag'), 'noindex, nofollow');
    const adminHtml = await adminHtmlRes.text();
    assert.match(adminHtml, /<meta name="robots" content="noindex, nofollow" \/>/);

    const checkoutHtmlRes = await fetch(`${baseUrl}/checkout`);
    assert.equal(checkoutHtmlRes.status, 200);
    assert.equal(checkoutHtmlRes.headers.get('x-robots-tag'), 'noindex, nofollow');

    // 8. Unknown path returns HTTP 404 + noindex (prevents soft-404)
    const missingRes = await fetch(`${baseUrl}/totally-nonexistent-page-xyz`);
    assert.equal(missingRes.status, 404);
    assert.equal(missingRes.headers.get('x-robots-tag'), 'noindex, nofollow');
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    if (prevDbEnv !== undefined) process.env.SQLITE_DB_PATH = prevDbEnv;
    else delete process.env.SQLITE_DB_PATH;
    if (prevSiteUrl !== undefined) process.env.SITE_URL = prevSiteUrl;
    else delete process.env.SITE_URL;
    if (prevMongo !== undefined) process.env.MONGODB_URI = prevMongo;
    for (const suffix of ['', '-wal', '-shm']) {
      try {
        fs.unlinkSync(`${tempDb}${suffix}`);
      } catch {
        // Ignore cleanup errors
      }
    }
  }
});

