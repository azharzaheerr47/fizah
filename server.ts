import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';
import {
  hashPasscode,
  signSessionToken,
  verifyConstantTimeString,
  verifyPasscodeHash,
  verifySessionToken,
} from './server/auth.ts';
import {
  createInquiryRecord,
  createOrderRecord,
  createProductRecord,
  deleteProductRecord,
  getSetting,
  initDatabase,
  listInquiries,
  listOrders,
  listProducts,
  setSettingIfAbsent,
  updateInquiryStatus,
  updateOrderStatus,
  updateProductRecord,
  type RequestedOrderItem,
} from './server/db.ts';
import { validateCheckoutForm } from './src/utils/shopLogic.ts';
import type {
  CategoryId,
  CheckoutDetails,
  CollectionId,
  CrochetMotif,
  InquiryStatus,
  OrderStatus,
} from './src/types/shop.ts';

const PORT = 3000;
const ADMIN_HASH_KEY = 'admin_passcode_hash';
const VALID_ORDER_STATUSES: OrderStatus[] = [
  'Pending',
  'Crafting',
  'Shipped',
  'Delivered',
  'Cancelled',
];
const VALID_INQUIRY_STATUSES: InquiryStatus[] = ['New', 'Replied', 'Archived'];

const sessionSecret = process.env.SESSION_SECRET
  ? crypto.createHash('sha256').update(process.env.SESSION_SECRET).digest()
  : crypto.randomBytes(32);

const db = initDatabase();

function getEnvAdminPasscode(): string {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

function getAuthMode(): {
  configured: boolean;
  mode: 'setup' | 'login';
  source: 'env' | 'db' | 'none';
} {
  if (getEnvAdminPasscode().length > 0) {
    return { configured: true, mode: 'login', source: 'env' };
  }
  const storedHash = getSetting(db, ADMIN_HASH_KEY);
  if (storedHash) {
    return { configured: true, mode: 'login', source: 'db' };
  }
  return { configured: false, mode: 'setup', source: 'none' };
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization || '';
  const match = /^Bearer\s+(.+)$/i.exec(authHeader);
  if (!match || !verifySessionToken(match[1], sessionSecret)) {
    res.status(401).json({ error: 'Admin authentication required.' });
    return;
  }
  next();
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // --- Public Storefront API ---
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, brand: 'FIZAH.KNITS' });
  });

  app.get('/api/products', (_req, res) => {
    res.json({ products: listProducts(db) });
  });

  app.post('/api/orders', (req, res) => {
    try {
      const body = req.body as {
        customer?: Partial<CheckoutDetails>;
        items?: RequestedOrderItem[];
        paymentMethod?: string;
      };

      const customer: CheckoutDetails = {
        fullName: String(body.customer?.fullName || ''),
        phone: String(body.customer?.phone || ''),
        email: String(body.customer?.email || ''),
        city: String(body.customer?.city || ''),
        address: String(body.customer?.address || ''),
        notes: String(body.customer?.notes || ''),
      };

      const errors = validateCheckoutForm(customer);
      if (Object.keys(errors).length > 0) {
        res.status(400).json({ error: 'Please complete all required delivery details.', errors });
        return;
      }

      const paymentMethod =
        body.paymentMethod === 'WhatsApp Order'
          ? 'WhatsApp Order'
          : 'Cash on Delivery';

      const order = createOrderRecord(
        db,
        customer,
        Array.isArray(body.items) ? body.items : [],
        paymentMethod
      );
      res.status(201).json({ order });
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Unable to place order.',
      });
    }
  });

  app.post('/api/inquiries', (req, res) => {
    const body = req.body as {
      name?: string;
      email?: string;
      topic?: string;
      message?: string;
    };
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const topic = String(body.topic || 'Custom Crochet Order').trim();
    const message = String(body.message || '').trim();

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
      res.status(400).json({
        error: 'Please provide your name, a valid email address, and at least 10 characters in your message.',
      });
      return;
    }

    const inquiry = createInquiryRecord(db, { name, email, topic, message });
    res.status(201).json({ inquiry });
  });

  // --- Admin Authentication API ---
  app.get('/api/admin/auth/status', (_req, res) => {
    res.json(getAuthMode());
  });

  app.post('/api/admin/auth/setup', (req, res) => {
    const envPass = getEnvAdminPasscode();
    if (envPass.length > 0) {
      res.status(409).json({
        error: 'Admin passcode is configured via environment secret.',
      });
      return;
    }

    const passcode = String((req.body as { passcode?: string })?.passcode || '').trim();
    if (passcode.length < 6) {
      res.status(400).json({
        error: 'Please choose an admin password of at least 6 characters.',
      });
      return;
    }

    const hashed = hashPasscode(passcode);
    const inserted = setSettingIfAbsent(db, ADMIN_HASH_KEY, hashed);
    if (!inserted) {
      res.status(409).json({
        error: 'Admin password has already been claimed. Please sign in.',
      });
      return;
    }

    const session = signSessionToken(sessionSecret);
    res.status(201).json(session);
  });

  app.post('/api/admin/auth/login', (req, res) => {
    const passcode = String((req.body as { passcode?: string })?.passcode || '').trim();
    if (!passcode) {
      res.status(400).json({ error: 'Password is required.' });
      return;
    }

    const envPass = getEnvAdminPasscode();
    if (envPass.length > 0) {
      if (!verifyConstantTimeString(passcode, envPass)) {
        res.status(401).json({ error: 'Incorrect admin password.' });
        return;
      }
      res.json(signSessionToken(sessionSecret));
      return;
    }

    const storedHash = getSetting(db, ADMIN_HASH_KEY);
    if (!storedHash) {
      res.status(409).json({
        error: 'Admin password has not been set up yet.',
      });
      return;
    }

    if (!verifyPasscodeHash(passcode, storedHash)) {
      res.status(401).json({ error: 'Incorrect admin password.' });
      return;
    }

    res.json(signSessionToken(sessionSecret));
  });

  app.post('/api/admin/auth/verify', requireAdminAuth, (_req, res) => {
    res.json({ valid: true });
  });

  // --- Protected Admin Operations ---
  app.get('/api/admin/dashboard', requireAdminAuth, (_req, res) => {
    const products = listProducts(db);
    const orders = listOrders(db);
    const inquiries = listInquiries(db);

    const totalRevenue = orders
      .filter((o) => o.status !== 'Cancelled')
      .reduce((sum, o) => sum + o.total, 0);
    const activeOrdersCount = orders.filter(
      (o) => o.status === 'Pending' || o.status === 'Crafting' || o.status === 'Shipped'
    ).length;
    const openInquiriesCount = inquiries.filter((i) => i.status === 'New').length;

    res.json({
      metrics: {
        totalRevenue,
        totalOrders: orders.length,
        activeOrdersCount,
        totalProducts: products.length,
        openInquiriesCount,
      },
      products,
      orders,
      inquiries,
    });
  });

  app.post('/api/admin/products', requireAdminAuth, (req, res) => {
    const b = req.body as Record<string, unknown>;
    const name = String(b.name || '').trim();
    const price = Number(b.price);
    const shortDescription = String(b.shortDescription || '').trim();
    const description = String(b.description || shortDescription).trim();

    if (!name || !Number.isFinite(price) || price < 100 || !shortDescription) {
      res.status(400).json({
        error: 'Product name, valid PKR price (>= 100), and short description are required.',
      });
      return;
    }

    const created = createProductRecord(db, {
      name,
      category: (String(b.category || 'accessories') as CategoryId),
      categoryLabel: String(b.categoryLabel || 'Crochet Accessories'),
      collection: (String(b.collection || 'crochet-accessories') as CollectionId),
      collectionLabel: String(b.collectionLabel || 'Crochet Accessories'),
      price,
      shortDescription,
      description,
      colors: Array.isArray(b.colors)
        ? (b.colors as { name: string; hex: string }[])
        : [{ name: 'Dusty Rose', hex: '#C58F9D' }],
      sizes: Array.isArray(b.sizes)
        ? (b.sizes as string[])
        : ['One Size'],
      motif: (String(b.motif || 'hair-bow') as CrochetMotif),
      primaryImage: typeof b.primaryImage === 'string' && b.primaryImage.startsWith('/src/assets/')
        ? b.primaryImage
        : undefined,
      preparationTime: String(b.preparationTime || '3–5 business days'),
      yarnMaterial: String(b.yarnMaterial || '100% Combed Milk Cotton'),
      careInstructions: String(b.careInstructions || 'Hand wash cold; dry flat.'),
      isBestSeller: Boolean(b.isBestSeller),
      isNewArrival: Boolean(b.isNewArrival),
      inStock: b.inStock === false ? false : true,
    });

    res.status(201).json({ product: created });
  });

  app.patch('/api/admin/products/:id', requireAdminAuth, (req, res) => {
    const id = String(req.params.id || '');
    const b = req.body as Record<string, unknown>;
    const updated = updateProductRecord(db, id, {
      name: typeof b.name === 'string' ? b.name : undefined,
      price: b.price !== undefined ? Number(b.price) : undefined,
      shortDescription:
        typeof b.shortDescription === 'string' ? b.shortDescription : undefined,
      description: typeof b.description === 'string' ? b.description : undefined,
      preparationTime:
        typeof b.preparationTime === 'string' ? b.preparationTime : undefined,
      isBestSeller:
        typeof b.isBestSeller === 'boolean' ? b.isBestSeller : undefined,
      isNewArrival:
        typeof b.isNewArrival === 'boolean' ? b.isNewArrival : undefined,
      inStock: typeof b.inStock === 'boolean' ? b.inStock : undefined,
    });

    if (!updated) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    res.json({ product: updated });
  });

  app.delete('/api/admin/products/:id', requireAdminAuth, (req, res) => {
    const id = String(req.params.id || '');
    const removed = deleteProductRecord(db, id);
    if (!removed) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    res.json({ deleted: true, id });
  });

  app.patch('/api/admin/orders/:orderNumber', requireAdminAuth, (req, res) => {
    const orderNumber = String(req.params.orderNumber || '');
    const status = String((req.body as { status?: string })?.status || '') as OrderStatus;
    if (!VALID_ORDER_STATUSES.includes(status)) {
      res.status(400).json({ error: 'Invalid order status.' });
      return;
    }
    const updated = updateOrderStatus(db, orderNumber, status);
    if (!updated) {
      res.status(404).json({ error: 'Order not found.' });
      return;
    }
    res.json({ order: updated });
  });

  app.patch('/api/admin/inquiries/:id', requireAdminAuth, (req, res) => {
    const id = Number(req.params.id);
    const status = String((req.body as { status?: string })?.status || '') as InquiryStatus;
    if (!Number.isFinite(id) || !VALID_INQUIRY_STATUSES.includes(status)) {
      res.status(400).json({ error: 'Invalid inquiry status.' });
      return;
    }
    const updated = updateInquiryStatus(db, id, status);
    if (!updated) {
      res.status(404).json({ error: 'Inquiry not found.' });
      return;
    }
    res.json({ inquiry: updated });
  });

  // --- Vite / Production Static Middleware ---
  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*splat', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    // Ensure favicon / static public assets also serve cleanly
    const publicDir = path.resolve(process.cwd(), 'public');
    if (fs.existsSync(publicDir)) {
      app.use(express.static(publicDir));
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FIZAH.KNITS server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
