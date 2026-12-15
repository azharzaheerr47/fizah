import crypto from 'node:crypto';
import cors from 'cors';
import express, { type Express, type NextFunction, type Request, type Response } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import multer from 'multer';
import {
  clearAuthCookie,
  extractSessionTokenFromRequest,
  hashOpaqueToken,
  hashPassword,
  setAuthCookie,
  signSessionToken,
  verifyConstantTimeString,
  verifyPassword,
  verifySessionToken,
} from './auth.ts';
import {
  createCloudinarySignedParams,
  deleteImageFromCloudinary,
  isCloudinaryConfigured,
  uploadImageBufferToCloudinary,
  validateImageBufferMagicBytes,
} from './cloudinary.ts';
import {
  escapeCsvCell,
  isValidImageUrl,
  sanitizeNoSqlPayload,
} from './defaults.ts';
import {
  isEmailNotificationConfigured,
  sendOrderEmailNotifications,
} from './mailer.ts';
import {
  resolveDeliveryFee,
  type RequestedOrderItem,
  type StoreRepository,
} from './store.ts';
import { MongoStore } from './stores/mongoStore.ts';
import type {
  AdminUserProfile,
  CheckoutDetails,
  CustomOrderStatus,
  InquiryStatus,
  OrderStatus,
  PaymentMethodType,
  PaymentStatus,
  ReviewStatus,
} from '../src/types/shop.ts';
import {
  getEffectiveProductPrice,
  isValidEmailAddress,
  isValidInstagramUrl,
  normalizeCheckoutDetails,
  normalizeEmail,
  normalizeInstagramHandle,
  normalizeWhatsAppBusinessNumber,
  validateCheckoutForm,
} from '../src/utils/shopLogic.ts';
import {
  generateRobotsTxt,
  generateSitemapXml,
  getCanonicalRedirectUrl,
  renderSeoPageHtml,
  resolveRequestOrigin,
} from './seo.ts';

const VALID_ORDER_STATUSES: OrderStatus[] = [
  'PENDING_CONFIRMATION',
  'PENDING',
  'CONFIRMED',
  'PROCESSING',
  'SHIPPED',
  'DELIVERED',
  'CANCELLED',
  'REFUNDED',
];
const VALID_PAYMENT_STATUSES: PaymentStatus[] = [
  'UNPAID',
  'PENDING_VERIFICATION',
  'PAID',
  'REFUNDED',
];
const VALID_INQUIRY_STATUSES: InquiryStatus[] = ['New', 'Replied', 'Archived'];
const VALID_REVIEW_STATUSES: ReviewStatus[] = ['PENDING', 'APPROVED', 'HIDDEN'];
const VALID_CUSTOM_ORDER_STATUSES: CustomOrderStatus[] = [
  'PENDING',
  'QUOTED',
  'ACCEPTED',
  'IN_CRAFTING',
  'COMPLETED',
  'REJECTED',
];

interface AuthenticatedRequest extends Request {
  adminUser?: AdminUserProfile;
  sessionId?: string;
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
    files: 5,
  },
});

async function initializeStore(): Promise<StoreRepository> {
  const mongoUri = process.env.MONGODB_URI?.trim().replace(/^["']+|["']+$/g, '');
  if (mongoUri) {
    try {
      const mongoStore = await MongoStore.connectAndInit(mongoUri);
      console.log('FIZAH.KNITS database connected: MongoDB Atlas (Mongoose)');
      return mongoStore;
    } catch (err) {
      console.error('MongoDB connection error:', err instanceof Error ? err.message : err);
      throw err;
    }
  }
  const { SqliteStore } = await import('./stores/sqliteStore.ts');
  const sqliteStore = new SqliteStore();
  console.log('FIZAH.KNITS database active: Local SQLite fallback (set MONGODB_URI for MongoDB Atlas)');
  return sqliteStore;
}

const DEFAULT_ADMIN_EMAIL = 'fizah14@gmail.com';

function normalizeEnvEmail(raw: string | undefined): string {
  return (raw || DEFAULT_ADMIN_EMAIL)
    .trim()
    .replace(/^["']+|["']+$/g, '')
    .toLowerCase();
}

function getEnvAdminConfig(): { email: string; password: string } | null {
  const rawPassword = process.env.ADMIN_INITIAL_PASSWORD ?? process.env.ADMIN_PASSWORD;
  if (!rawPassword || !rawPassword.trim()) return null;
  const cleanEmail = normalizeEnvEmail(process.env.ADMIN_EMAIL);
  const cleanPassword = rawPassword.trim().replace(/^["'](.*)["']$/, '$1');
  if (!cleanEmail || !cleanPassword) return null;
  return { email: cleanEmail, password: cleanPassword };
}

async function seedInitialAdminFromEnv(store: StoreRepository): Promise<void> {
  const envAdmin = getEnvAdminConfig();
  if (!envAdmin) return;

  const existingAdmin = await store.getAdminByEmail(envAdmin.email);
  if (existingAdmin) {
    const matchesEnvPassword = await verifyPassword(envAdmin.password, existingAdmin.passwordHash);
    if (!matchesEnvPassword || existingAdmin.mustChangePassword || existingAdmin.lockedUntil) {
      const passwordHash = await hashPassword(envAdmin.password);
      await store.updateAdminPassword(existingAdmin.id, passwordHash, false);
      console.log(`Studio admin credentials synchronized from environment (${envAdmin.email}).`);
    }
    return;
  }

  const passwordHash = await hashPassword(envAdmin.password);
  await store.createInitialAdmin({
    email: envAdmin.email,
    name: 'Fizah Studio Admin',
    passwordHash,
    mustChangePassword: false,
  });
  console.log(`Studio admin provisioned from environment (${envAdmin.email}).`);
}

function getAllowedHostSet(req: Request): Set<string> {
  const allowed = new Set<string>();
  const host = req.get('host');
  const forwardedHost = req.get('x-forwarded-host');
  if (host) allowed.add(host.toLowerCase());
  if (forwardedHost) {
    forwardedHost.split(',').forEach((h) => allowed.add(h.trim().toLowerCase()));
  }
  const vercelHosts = [
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
  ].filter(Boolean) as string[];
  for (const vh of vercelHosts) {
    allowed.add(vh.trim().toLowerCase());
  }
  const envUrls = [process.env.APP_URL, process.env.CLIENT_ORIGIN].filter(Boolean) as string[];
  for (const raw of envUrls) {
    try {
      allowed.add(new URL(raw).host.toLowerCase());
    } catch {
      // Ignore invalid origin URLs
    }
  }
  return allowed;
}

function verifyMutationOrigin(req: Request): boolean {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method.toUpperCase())) return true;
  if (req.headers['x-requested-with'] === 'XMLHttpRequest') return true;
  const origin = req.get('origin');
  const allowedHosts = getAllowedHostSet(req);
  if (origin) {
    try {
      return allowedHosts.has(new URL(origin).host.toLowerCase());
    } catch {
      return false;
    }
  }
  const referer = req.get('referer');
  if (referer) {
    try {
      return allowedHosts.has(new URL(referer).host.toLowerCase());
    } catch {
      return false;
    }
  }
  return true;
}

function parseDateParam(raw: unknown, endOfDay = false): Date | undefined {
  if (typeof raw !== 'string' || !raw.trim()) return undefined;
  const d = new Date(raw.trim());
  if (Number.isNaN(d.getTime())) return undefined;
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw.trim()) && endOfDay) {
    d.setUTCHours(23, 59, 59, 999);
  }
  return d;
}

export interface CreateApiAppOptions {
  enableSsrPageFallback?: boolean;
}

export async function createApiApp(
  options: CreateApiAppOptions = {}
): Promise<Express> {
  const store = await initializeStore();
  await seedInitialAdminFromEnv(store);
  const sessionSecretSource =
    process.env.SESSION_SECRET?.trim() || (await store.getOrCreateSessionSecret());
  const sessionSecret = crypto
    .createHash('sha256')
    .update(sessionSecretSource)
    .digest();

  const app = express();
  app.locals.store = store;
  app.locals.renderSeoPage = (req: Request, templateOverride?: string) =>
    renderSeoPageHtml(req, store, templateOverride);

  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use(
    helmet({
      contentSecurityPolicy: false,
      xFrameOptions: false,
      crossOriginResourcePolicy: false,
      crossOriginEmbedderPolicy: false,
    })
  );

  app.use((req, res, next) => {
    const allowedHosts = getAllowedHostSet(req);
    cors({
      origin(origin, callback) {
        if (!origin) {
          callback(null, true);
          return;
        }
        try {
          const parsedHost = new URL(origin).host.toLowerCase();
          if (
            allowedHosts.has(parsedHost) ||
            parsedHost.startsWith('localhost:') ||
            parsedHost.startsWith('127.0.0.1:')
          ) {
            callback(null, true);
            return;
          }
        } catch {
          // Reject malformed origin
        }
        callback(new Error('Origin not allowed by CORS policy.'));
      },
      credentials: true,
    })(req, res, next);
  });

  app.use(express.json({ limit: '2mb' }));

  app.use((req, _res, next) => {
    if (req.body && typeof req.body === 'object') {
      req.body = sanitizeNoSqlPayload(req.body);
    }
    if (req.query && typeof req.query === 'object') {
      const cleaned = sanitizeNoSqlPayload(req.query as Record<string, unknown>);
      for (const k of Object.keys(req.query)) {
        if (!(k in cleaned)) {
          delete (req.query as Record<string, unknown>)[k];
        }
      }
    }
    next();
  });

  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 500,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many requests. Please slow down and try again shortly.' },
  });

  const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    skipSuccessfulRequests: true,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      error: 'Too many failed sign-in attempts. Please wait 15 minutes before trying again.',
    },
  });

  const resetLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    max: 3,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many password reset requests. Please try again in an hour.' },
  });

  const formLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 25,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many submissions. Please wait a few minutes.' },
  });

  const strictSubmissionLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      error: 'Too many order or contact submissions from your network. Please wait 15 minutes before trying again.',
    },
  });

  app.use('/api', (_req, res, next) => {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    next();
  });

  app.use('/api', apiLimiter);

  // ==========================================================
  // TECHNICAL SEO: ROBOTS, SITEMAP & PERMANENT CANONICAL REDIRECTS
  // ==========================================================

  app.get(['/robots.txt', '/api/robots.txt'], (req, res) => {
    const origin = resolveRequestOrigin(req);
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    res.removeHeader('X-Robots-Tag');
    res.send(generateRobotsTxt(origin));
  });

  app.get(['/sitemap.xml', '/api/sitemap.xml'], async (req, res, next) => {
    try {
      const origin = resolveRequestOrigin(req);
      const xml = await generateSitemapXml(origin, store);
      res.setHeader('Content-Type', 'application/xml; charset=utf-8');
      res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
      res.removeHeader('X-Robots-Tag');
      res.send(xml);
    } catch (err) {
      next(err);
    }
  });

  app.use((req, res, next) => {
    const redirectTarget = getCanonicalRedirectUrl(req);
    if (redirectTarget) {
      res.redirect(301, redirectTarget);
      return;
    }
    next();
  });

  async function requireAdminAuth(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ) {
    if (!verifyMutationOrigin(req)) {
      res.status(403).json({ error: 'Cross-origin mutation blocked.' });
      return;
    }

    const token = extractSessionTokenFromRequest(req);
    if (!token) {
      res.status(401).json({ error: 'Authentication required. Please sign in.' });
      return;
    }

    const payload = verifySessionToken(token, sessionSecret);
    if (!payload) {
      clearAuthCookie(res);
      res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
      return;
    }

    if (payload.role !== 'ADMIN') {
      res.status(403).json({ error: 'Insufficient permissions.' });
      return;
    }

    const sessionActive = await store.isSessionActive(payload.sid);
    if (!sessionActive) {
      clearAuthCookie(res);
      res.status(401).json({ error: 'Session has been revoked. Please sign in again.' });
      return;
    }

    const admin = await store.getAdminById(payload.sub);
    if (!admin) {
      clearAuthCookie(res);
      res.status(401).json({ error: 'Admin account not found.' });
      return;
    }

    req.sessionId = payload.sid;
    req.adminUser = {
      id: admin.id,
      email: admin.email,
      name: admin.name,
      role: 'ADMIN',
      mustChangePassword: admin.mustChangePassword,
      lastLoginAt: admin.lastLoginAt,
    };
    next();
  }

  function requirePasswordUpdated(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ) {
    if (req.adminUser?.mustChangePassword) {
      res.status(403).json({
        error: 'Please update your temporary initial password before managing the store.',
        mustChangePassword: true,
      });
      return;
    }
    next();
  }

  // ==========================================================
  // PUBLIC STOREFRONT API
  // ==========================================================

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      brand: 'FIZAH.KNITS',
      databaseEngine: store.engine,
      cloudinaryConfigured: isCloudinaryConfigured(),
    });
  });

  app.get('/api/storefront', async (_req, res, next) => {
    try {
      const [products, categories, collections, settings, reviews] = await Promise.all([
        store.listProducts(false),
        store.listCategories(false),
        store.listCollections(false),
        store.getSettings(),
        store.listReviews('APPROVED'),
      ]);
      res.setHeader('Cache-Control', 'no-store');
      res.json({ products, categories, collections, settings, reviews });
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/products', async (_req, res, next) => {
    try {
      const products = await store.listProducts(false);
      res.json({ products });
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/products/:id', async (req, res, next) => {
    try {
      const product = await store.getProductById(String(req.params.id || ''));
      if (!product || product.published === false) {
        res.status(404).json({ error: 'Product not found.' });
        return;
      }
      const reviews = await store.listReviewsForProduct(product.id);
      res.json({ product, reviews });
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/categories', async (_req, res, next) => {
    try {
      const categories = await store.listCategories(false);
      res.json({ categories });
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/collections', async (_req, res, next) => {
    try {
      const collections = await store.listCollections(false);
      res.json({ collections });
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/reviews', async (req, res, next) => {
    try {
      const productId = typeof req.query.productId === 'string' ? req.query.productId.trim() : '';
      const reviews = productId
        ? await store.listReviewsForProduct(productId)
        : await store.listReviews('APPROVED');
      res.json({ reviews });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/reviews', formLimiter, async (req, res, next) => {
    try {
      const b = req.body as Record<string, unknown>;
      const productId = String(b.productId || '').trim();
      const customerName = String(b.customerName || '').trim();
      const customerEmail = String(b.customerEmail || '').trim();
      const city = String(b.city || '').trim() || 'Pakistan';
      const rating = Number(b.rating);
      const comment = String(b.comment || '').trim();

      if (!productId || !customerName || !Number.isFinite(rating) || rating < 1 || rating > 5 || comment.length < 8) {
        res.status(400).json({
          error: 'Please enter your name, a 1–5 star rating, and at least 8 characters in your review.',
        });
        return;
      }

      const review = await store.createReview({
        productId,
        customerName,
        customerEmail,
        city,
        rating,
        comment,
      });
      res.status(201).json({ review });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : 'Unable to submit review.' });
      void next;
    }
  });

  app.post('/api/coupons/validate', async (req, res, next) => {
    try {
      const b = req.body as { code?: string; subtotal?: number };
      const code = String(b.code || '').trim();
      const subtotal = Math.max(0, Number(b.subtotal) || 0);
      if (!code) {
        res.status(400).json({ valid: false, discountAmount: 0, reason: 'Please enter a coupon code.' });
        return;
      }
      const result = await store.validateCoupon(code, subtotal);
      res.json(result);
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/orders/preview', async (req, res, next) => {
    try {
      const settings = await store.getSettings();
      const body = req.body as {
        items?: RequestedOrderItem[];
        city?: string;
        couponCode?: string;
      };
      const rawItems = Array.isArray(body.items) ? body.items : [];
      const resolvedItems: {
        productId: string;
        name: string;
        selectedColor: string;
        selectedSize: string;
        quantity: number;
        unitPrice: number;
        lineTotal: number;
        inStock: boolean;
        availableStock: number;
      }[] = [];
      const stockWarnings: string[] = [];

      let subtotal = 0;
      for (const reqItem of rawItems) {
        const product = await store.getProductById(String(reqItem.productId || '').trim());
        const quantity = Math.max(1, Math.min(20, Math.round(Number(reqItem.quantity) || 1)));
        if (!product || product.published === false) {
          stockWarnings.push(`"${String(reqItem.productId)}" is no longer available.`);
          continue;
        }
        const availableStock = product.stockQty ?? 12;
        const inStock = product.inStock !== false && availableStock >= quantity;
        if (!inStock) {
          stockWarnings.push(
            availableStock <= 0
              ? `"${product.name}" is currently out of stock.`
              : `"${product.name}" only has ${availableStock} piece(s) remaining.`
          );
        }
        const unitPrice = getEffectiveProductPrice(product);
        const lineTotal = unitPrice * quantity;
        subtotal += lineTotal;
        resolvedItems.push({
          productId: product.id,
          name: product.name,
          selectedColor: String(reqItem.selectedColor || product.colors[0]?.name || 'Pastel Pink'),
          selectedSize: String(reqItem.selectedSize || product.sizes?.[0] || 'One Size'),
          quantity,
          unitPrice,
          lineTotal,
          inStock,
          availableStock,
        });
      }

      let discountAmount = 0;
      let appliedCouponCode: string | undefined;
      if (typeof body.couponCode === 'string' && body.couponCode.trim()) {
        const couponRes = await store.validateCoupon(body.couponCode.trim(), subtotal);
        if (couponRes.valid) {
          discountAmount = couponRes.discountAmount;
          appliedCouponCode = couponRes.coupon?.code;
        }
      }

      const afterDiscount = Math.max(0, subtotal - discountAmount);
      const city = String(body.city || '').trim();
      const deliveryFee = afterDiscount > 0 ? resolveDeliveryFee(settings, afterDiscount, city) : 0;
      const total = afterDiscount + deliveryFee;

      res.json({
        items: resolvedItems,
        subtotal,
        discountAmount,
        couponCode: appliedCouponCode,
        deliveryFee,
        total,
        stockWarnings,
        bankTransferAvailable: Boolean(
          settings.bankTransferEnabled && settings.bankAccountNumber?.trim()
        ),
      });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/orders', strictSubmissionLimiter, async (req, res) => {
    try {
      const settings = await store.getSettings();
      if (!settings.storeAvailable) {
        res.status(503).json({
          error: 'Our crochet studio is temporarily paused for new orders. Please reach us via WhatsApp.',
        });
        return;
      }

      const body = req.body as {
        customer?: Partial<CheckoutDetails>;
        items?: RequestedOrderItem[];
        paymentMethod?: string;
        couponCode?: string;
        idempotencyKey?: string;
      };

      const rawCustomer = body.customer || {};
      const customerInput: CheckoutDetails = {
        fullName: String(rawCustomer.fullName || ''),
        phone: String(rawCustomer.primaryPhone ?? rawCustomer.phone ?? ''),
        primaryPhone: String(rawCustomer.primaryPhone ?? rawCustomer.phone ?? ''),
        whatsappPhone: String(rawCustomer.whatsappPhone || ''),
        sameAsPrimaryForWhatsapp: rawCustomer.sameAsPrimaryForWhatsapp !== false,
        contactPreference:
          rawCustomer.contactPreference === 'Phone Call' ||
          rawCustomer.contactPreference === 'Email' ||
          rawCustomer.contactPreference === 'WhatsApp'
            ? rawCustomer.contactPreference
            : 'WhatsApp',
        email: String(rawCustomer.email || ''),
        city: String(rawCustomer.city || ''),
        address: String(rawCustomer.deliveryAddress ?? rawCustomer.address ?? ''),
        deliveryAddress: String(rawCustomer.deliveryAddress ?? rawCustomer.address ?? ''),
        notes: String(rawCustomer.additionalInstructions ?? rawCustomer.notes ?? ''),
        additionalInstructions: String(rawCustomer.additionalInstructions ?? rawCustomer.notes ?? ''),
      };

      const errors = validateCheckoutForm(customerInput);
      if (Object.keys(errors).length > 0) {
        res.status(400).json({
          error: 'Please review the highlighted customer and delivery fields.',
          errors,
        });
        return;
      }

      const customer = normalizeCheckoutDetails(customerInput);

      let paymentMethod: PaymentMethodType = 'Cash on Delivery';
      if (body.paymentMethod === 'Bank Transfer') {
        if (!settings.bankTransferEnabled || !settings.bankAccountNumber?.trim()) {
          res.status(400).json({
            error: 'Bank Transfer is not currently available. Please choose Cash on Delivery.',
          });
          return;
        }
        paymentMethod = 'Bank Transfer';
      } else if (body.paymentMethod === 'WhatsApp Order') {
        paymentMethod = 'WhatsApp Order';
      } else if (body.paymentMethod && body.paymentMethod !== 'Cash on Delivery') {
        res.status(400).json({ error: 'Selected payment method is not supported.' });
        return;
      }

      const idempotencyKey =
        typeof body.idempotencyKey === 'string' && body.idempotencyKey.trim()
          ? body.idempotencyKey.trim().slice(0, 128)
          : req.get('Idempotency-Key')?.trim().slice(0, 128) || undefined;

      const order = await store.createOrder({
        customer,
        items: Array.isArray(body.items) ? body.items : [],
        paymentMethod,
        couponCode: typeof body.couponCode === 'string' ? body.couponCode.trim() : undefined,
        idempotencyKey,
      });

      const emailResult = await sendOrderEmailNotifications(order, settings);

      res.status(201).json({
        order,
        emailNotificationSent: emailResult.customerEmailSent,
        adminEmailNotificationSent: emailResult.adminEmailSent,
        emailNotificationsConfigured: isEmailNotificationConfigured(),
      });
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Unable to place order.',
      });
    }
  });

  app.get('/api/orders/track', async (req, res, next) => {
    try {
      const orderNumber = String(req.query.orderNumber || '').trim().toUpperCase();
      const email = normalizeEmail(String(req.query.email || ''));
      if (!orderNumber || !email) {
        res.status(400).json({ error: 'Order number and email address are required.' });
        return;
      }
      const order = await store.getOrderByNumber(orderNumber);
      if (!order || normalizeEmail(order.customer.email) !== email) {
        res.status(404).json({ error: 'No matching order was found for that order number and email.' });
        return;
      }
      res.json({
        order: {
          orderNumber: order.orderNumber,
          status: order.status,
          paymentMethod: order.paymentMethod,
          paymentStatus: order.paymentStatus,
          trackingNumber: order.trackingNumber,
          courierName: order.courierName,
          estimatedDelivery: order.estimatedDelivery,
          createdAt: order.createdAt,
          subtotal: order.subtotal,
          discountAmount: order.discountAmount,
          deliveryFee: order.deliveryFee,
          total: order.total,
          items: order.items,
        },
      });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/custom-orders', strictSubmissionLimiter, async (req, res) => {
    try {
      const b = req.body as Record<string, unknown>;
      const customerName = String(b.customerName || '').trim();
      const phone = String(b.phone || '').trim();
      const email = normalizeEmail(String(b.email || ''));
      const productIdea = String(b.productIdea || '').trim();
      const preferredColor = String(b.preferredColor || '').trim();
      const preferredSize = String(b.preferredSize || '').trim();
      const budget = String(b.budget || '').trim();
      const instructions = String(b.instructions || '').trim();
      const referenceImageUrl = isValidImageUrl(b.referenceImageUrl)
        ? String(b.referenceImageUrl).trim()
        : undefined;

      if (!customerName || phone.length < 7 || !isValidEmailAddress(email) || !productIdea || instructions.length < 10) {
        res.status(400).json({
          error: 'Please enter your name, contact phone, valid email, design idea, and at least 10 characters of notes.',
        });
        return;
      }

      const created = await store.createCustomOrder({
        customerName,
        phone,
        email,
        productIdea,
        preferredColor: preferredColor || 'Custom Pastel',
        preferredSize: preferredSize || 'Standard',
        budget: budget || 'Open',
        instructions,
        referenceImageUrl,
      });
      res.status(201).json({ customOrder: created });
    } catch (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : 'Unable to submit custom order.' });
    }
  });

  app.post('/api/inquiries', strictSubmissionLimiter, async (req, res, next) => {
    try {
      const body = req.body as {
        name?: string;
        email?: string;
        topic?: string;
        message?: string;
      };
      const name = String(body.name || '').trim();
      const email = normalizeEmail(String(body.email || ''));
      const topic = String(body.topic || 'Custom Crochet Order').trim();
      const message = String(body.message || '').trim();

      if (!name || !isValidEmailAddress(email) || message.length < 10) {
        res.status(400).json({
          error: 'Please provide your name, a valid email address, and at least 10 characters in your message.',
        });
        return;
      }

      const inquiry = await store.createInquiry({ name, email, topic, message });
      res.status(201).json({ inquiry });
    } catch (err) {
      next(err);
    }
  });

  // ==========================================================
  // ADMIN AUTHENTICATION API
  // ==========================================================

  app.get('/api/admin/auth/status', async (req, res, next) => {
    try {
      const count = await store.countAdmins();
      let authenticatedUser: AdminUserProfile | null = null;

      const token = extractSessionTokenFromRequest(req);
      if (token) {
        const payload = verifySessionToken(token, sessionSecret);
        if (payload && payload.role === 'ADMIN') {
          const active = await store.isSessionActive(payload.sid);
          if (active) {
            const admin = await store.getAdminById(payload.sub);
            if (admin) {
              authenticatedUser = {
                id: admin.id,
                email: admin.email,
                name: admin.name,
                role: 'ADMIN',
                mustChangePassword: admin.mustChangePassword,
                lastLoginAt: admin.lastLoginAt,
              };
            }
          }
        }
      }

      res.json({
        configured: count > 0,
        mode: count > 0 ? 'login' : 'setup',
        suggestedEmail: normalizeEnvEmail(process.env.ADMIN_EMAIL),
        authenticated: Boolean(authenticatedUser),
        user: authenticatedUser,
        databaseEngine: store.engine,
        cloudinaryConfigured: isCloudinaryConfigured(),
        redisConfigured: Boolean(process.env.REDIS_URL?.trim()),
      });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/admin/setup', loginLimiter, async (req, res, next) => {
    try {
      if (!verifyMutationOrigin(req)) {
        res.status(403).json({ error: 'Cross-origin request blocked.' });
        return;
      }
      const existing = await store.countAdmins();
      if (existing > 0) {
        res.status(409).json({ error: 'Admin account is already configured. Please sign in.' });
        return;
      }
      const b = req.body as { email?: string; name?: string; password?: string };
      const email = String(b.email || '').trim().toLowerCase();
      const name = String(b.name || 'Fizah Studio Admin').trim();
      const password = String(b.password || '');

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        res.status(400).json({ error: 'Please provide a valid admin email address.' });
        return;
      }
      if (password.length < 8) {
        res.status(400).json({ error: 'Please choose a password of at least 8 characters.' });
        return;
      }

      const passwordHash = await hashPassword(password);
      const admin = await store.createInitialAdmin({
        email,
        name: name || 'Fizah Studio Admin',
        passwordHash,
        mustChangePassword: false,
      });

      const signed = signSessionToken(sessionSecret, {
        id: admin.id,
        email: admin.email,
        role: 'ADMIN',
      }, false);

      await store.createSession({
        sessionId: signed.sessionId,
        adminId: admin.id,
        expiresAt: new Date(signed.expiresAt).toISOString(),
        rememberMe: false,
      });
      await store.updateAdminLoginState(admin.id, {
        failedLoginAttempts: 0,
        lockedUntil: null,
        lastLoginAt: new Date().toISOString(),
      });
      await store.logActivity({
        adminId: admin.id,
        adminEmail: admin.email,
        action: 'ADMIN_INITIAL_SETUP',
        ipAddress: req.ip,
      });

      setAuthCookie(res, signed.token, signed.expiresAt);
      res.status(201).json({
        user: {
          id: admin.id,
          email: admin.email,
          name: admin.name,
          role: 'ADMIN',
          mustChangePassword: false,
          lastLoginAt: new Date().toISOString(),
        },
      });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/admin/login', loginLimiter, async (req, res, next) => {
    try {
      if (!verifyMutationOrigin(req)) {
        res.status(403).json({ error: 'Cross-origin request blocked.' });
        return;
      }
      const b = req.body as { email?: string; password?: string; rememberMe?: boolean };
      const email = String(b.email || '').trim().toLowerCase();
      const password = String(b.password || '');
      const rememberMe = Boolean(b.rememberMe);

      if (!email || !password) {
        res.status(400).json({ error: 'Email address and password are required.' });
        return;
      }

      const envAdmin = getEnvAdminConfig();
      let admin = await store.getAdminByEmail(email);

      if (
        envAdmin &&
        email === envAdmin.email &&
        verifyConstantTimeString(password, envAdmin.password)
      ) {
        if (!admin) {
          const passwordHash = await hashPassword(envAdmin.password);
          admin = await store.createInitialAdmin({
            email: envAdmin.email,
            name: 'Fizah Studio Admin',
            passwordHash,
            mustChangePassword: false,
          });
        } else {
          const matchesStored = await verifyPassword(password, admin.passwordHash);
          if (!matchesStored || admin.mustChangePassword || admin.lockedUntil) {
            const passwordHash = await hashPassword(envAdmin.password);
            await store.updateAdminPassword(admin.id, passwordHash, false);
            admin = (await store.getAdminById(admin.id)) || admin;
          }
        }
      } else {
        if (!admin) {
          res.status(401).json({ error: 'Invalid email or password.' });
          return;
        }

        if (admin.lockedUntil && new Date(admin.lockedUntil).getTime() > Date.now()) {
          res.status(423).json({
            error: 'Account temporarily locked after repeated failed attempts. Please wait 15 minutes or reset your password.',
          });
          return;
        }

        const valid = await verifyPassword(password, admin.passwordHash);
        if (!valid) {
          const nextAttempts = admin.failedLoginAttempts + 1;
          const lockTime =
            nextAttempts >= 5 ? new Date(Date.now() + 15 * 60 * 1000).toISOString() : null;
          await store.updateAdminLoginState(admin.id, {
            failedLoginAttempts: nextAttempts,
            lockedUntil: lockTime,
          });
          res.status(401).json({ error: 'Invalid email or password.' });
          return;
        }
      }

      const signed = signSessionToken(
        sessionSecret,
        { id: admin.id, email: admin.email, role: 'ADMIN' },
        rememberMe
      );
      const nowIso = new Date().toISOString();

      await store.createSession({
        sessionId: signed.sessionId,
        adminId: admin.id,
        expiresAt: new Date(signed.expiresAt).toISOString(),
        rememberMe,
      });
      await store.updateAdminLoginState(admin.id, {
        failedLoginAttempts: 0,
        lockedUntil: null,
        lastLoginAt: nowIso,
      });
      await store.logActivity({
        adminId: admin.id,
        adminEmail: admin.email,
        action: 'ADMIN_LOGIN',
        ipAddress: req.ip,
      });

      setAuthCookie(res, signed.token, signed.expiresAt);
      res.json({
        user: {
          id: admin.id,
          email: admin.email,
          name: admin.name,
          role: 'ADMIN',
          mustChangePassword: admin.mustChangePassword,
          lastLoginAt: nowIso,
        },
      });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/admin/logout', async (req: AuthenticatedRequest, res, next) => {
    try {
      const token = extractSessionTokenFromRequest(req);
      if (token) {
        const payload = verifySessionToken(token, sessionSecret);
        if (payload) {
          await store.revokeSession(payload.sid);
          await store.logActivity({
            adminId: payload.sub,
            adminEmail: payload.email,
            action: 'ADMIN_LOGOUT',
            ipAddress: req.ip,
          });
        }
      }
      clearAuthCookie(res);
      res.json({ ok: true });
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/admin/me', requireAdminAuth, (req: AuthenticatedRequest, res) => {
    res.json({ user: req.adminUser });
  });

  app.post('/api/admin/change-password', requireAdminAuth, async (req: AuthenticatedRequest, res, next) => {
    try {
      const b = req.body as { currentPassword?: string; newPassword?: string };
      const currentPassword = String(b.currentPassword || '');
      const newPassword = String(b.newPassword || '');

      if (newPassword.length < 8) {
        res.status(400).json({ error: 'New password must be at least 8 characters long.' });
        return;
      }

      const admin = await store.getAdminById(req.adminUser!.id);
      if (!admin) {
        res.status(404).json({ error: 'Admin account not found.' });
        return;
      }

      const validCurrent = await verifyPassword(currentPassword, admin.passwordHash);
      if (!validCurrent) {
        res.status(401).json({ error: 'Current password is incorrect.' });
        return;
      }
      if (currentPassword === newPassword) {
        res.status(400).json({ error: 'New password must be different from the current password.' });
        return;
      }

      const newHash = await hashPassword(newPassword);
      await store.updateAdminPassword(admin.id, newHash, false);
      await store.revokeAllSessionsForAdmin(admin.id);

      const signed = signSessionToken(
        sessionSecret,
        { id: admin.id, email: admin.email, role: 'ADMIN' },
        false
      );
      await store.createSession({
        sessionId: signed.sessionId,
        adminId: admin.id,
        expiresAt: new Date(signed.expiresAt).toISOString(),
        rememberMe: false,
      });
      await store.logActivity({
        adminId: admin.id,
        adminEmail: admin.email,
        action: 'CHANGE_PASSWORD',
        ipAddress: req.ip,
      });

      setAuthCookie(res, signed.token, signed.expiresAt);
      res.json({
        ok: true,
        user: {
          ...req.adminUser!,
          mustChangePassword: false,
        },
      });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/admin/forgot-password', resetLimiter, async (req, res, next) => {
    try {
      const email = String((req.body as { email?: string })?.email || '').trim().toLowerCase();
      if (!email) {
        res.status(400).json({ error: 'Please enter your admin email address.' });
        return;
      }
      const rawToken = crypto.randomBytes(24).toString('hex');
      const tokenHash = hashOpaqueToken(rawToken);
      const expiresAt = new Date(Date.now() + 30 * 60 * 1000).toISOString();
      const exists = await store.setAdminResetToken(email, tokenHash, expiresAt);
      if (exists) {
        console.log(`Password reset requested for ${email} (token issued, expires at ${expiresAt}).`);
      }
      res.json({
        ok: true,
        message:
          'If that email belongs to an active studio admin account, a password reset token has been generated.',
      });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/admin/reset-password', resetLimiter, async (req, res, next) => {
    try {
      const b = req.body as { email?: string; token?: string; newPassword?: string };
      const email = String(b.email || '').trim().toLowerCase();
      const token = String(b.token || '').trim();
      const newPassword = String(b.newPassword || '');

      if (!email || !token || newPassword.length < 8) {
        res.status(400).json({
          error: 'Email, valid reset token, and a new password (min 8 chars) are required.',
        });
        return;
      }

      const tokenHash = hashOpaqueToken(token);
      const newHash = await hashPassword(newPassword);
      const consumed = await store.consumeAdminResetToken(email, tokenHash, newHash);
      if (!consumed) {
        res.status(400).json({ error: 'Invalid or expired reset token.' });
        return;
      }

      res.json({ ok: true, message: 'Password updated. Please sign in with your new password.' });
    } catch (err) {
      next(err);
    }
  });

  // ==========================================================
  // PROTECTED ADMIN OPERATIONS
  // ==========================================================

  app.get('/api/admin/dashboard', requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const fromDate = parseDateParam(req.query.from);
      const toDate = parseDateParam(req.query.to, true);
      const [analytics, products, categories, collections, orders, customers, coupons, reviews, customOrders, inquiries, inventoryLogs, mediaAssets, settings, activityLogs] =
        await Promise.all([
          store.getAnalyticsOverview(fromDate, toDate),
          store.listProducts(true),
          store.listCategories(true),
          store.listCollections(true),
          store.listOrders(),
          store.listCustomers(),
          store.listCoupons(),
          store.listReviews('ALL'),
          store.listCustomOrders(),
          store.listInquiries(),
          store.listInventoryTransactions(80),
          store.listMediaAssets(),
          store.getSettings(),
          store.listActivityLogs(80),
        ]);

      res.json({
        analytics,
        products,
        categories,
        collections,
        orders,
        customers,
        coupons,
        reviews,
        customOrders,
        inquiries,
        inventoryLogs,
        mediaAssets,
        settings,
        activityLogs,
        systemStatus: {
          databaseEngine: store.engine,
          cloudinaryConfigured: isCloudinaryConfigured(),
          redisConfigured: Boolean(process.env.REDIS_URL?.trim()),
        },
      });
    } catch (err) {
      next(err);
    }
  });

  // Analytics endpoints
  app.get('/api/admin/analytics/overview', requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const analytics = await store.getAnalyticsOverview(
        parseDateParam(req.query.from),
        parseDateParam(req.query.to, true)
      );
      res.json(analytics);
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/admin/analytics/revenue', requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const analytics = await store.getAnalyticsOverview(
        parseDateParam(req.query.from),
        parseDateParam(req.query.to, true)
      );
      res.json({
        totalRevenue: analytics.totalRevenue,
        averageOrderValue: analytics.averageOrderValue,
        revenueOverTime: analytics.revenueOverTime,
        monthlyComparison: analytics.monthlyComparison,
      });
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/admin/analytics/products', requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const analytics = await store.getAnalyticsOverview(
        parseDateParam(req.query.from),
        parseDateParam(req.query.to, true)
      );
      res.json({
        totalProducts: analytics.totalProducts,
        lowStockProducts: analytics.lowStockProducts,
        outOfStockProducts: analytics.outOfStockProducts,
        salesByCategory: analytics.salesByCategory,
        topSellingProducts: analytics.topSellingProducts,
      });
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/admin/analytics/orders', requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const analytics = await store.getAnalyticsOverview(
        parseDateParam(req.query.from),
        parseDateParam(req.query.to, true)
      );
      res.json({
        totalOrders: analytics.totalOrders,
        pendingOrders: analytics.pendingOrders,
        completedOrders: analytics.completedOrders,
        cancelledOrders: analytics.cancelledOrders,
        orderStatusDistribution: analytics.orderStatusDistribution,
        recentOrders: analytics.recentOrders,
      });
    } catch (err) {
      next(err);
    }
  });

  // Products CRUD
  app.get('/api/admin/products', requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const products = await store.listProducts(true);
      res.json({ products });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/admin/products', requireAdminAuth, requirePasswordUpdated, async (req: AuthenticatedRequest, res, next) => {
    try {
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

      const discountPriceRaw =
        b.discountPrice !== undefined && b.discountPrice !== '' && b.discountPrice !== null
          ? Number(b.discountPrice)
          : undefined;
      if (discountPriceRaw !== undefined && (!Number.isFinite(discountPriceRaw) || discountPriceRaw <= 0 || discountPriceRaw >= price)) {
        res.status(400).json({
          error: 'Discount price must be greater than 0 and lower than the regular price.',
        });
        return;
      }

      const primaryImage = isValidImageUrl(b.primaryImage) ? String(b.primaryImage).trim() : undefined;
      const secondaryLifestyleImage = isValidImageUrl(b.secondaryLifestyleImage)
        ? String(b.secondaryLifestyleImage).trim()
        : undefined;
      const galleryImages = Array.isArray(b.galleryImages)
        ? b.galleryImages
            .filter((img): img is { url: string; publicId?: string } => Boolean(img && isValidImageUrl((img as { url?: unknown }).url)))
        : [];

      const created = await store.createProduct({
        name,
        sku: typeof b.sku === 'string' && b.sku.trim() ? b.sku.trim().toUpperCase() : undefined,
        category: String(b.category || 'accessories'),
        categoryLabel: String(b.categoryLabel || 'Crochet Accessories'),
        collection: String(b.collection || 'crochet-accessories'),
        collectionLabel: String(b.collectionLabel || 'Crochet Accessories'),
        price: Math.round(price),
        discountPrice: discountPriceRaw ? Math.round(discountPriceRaw) : undefined,
        shortDescription,
        description,
        colors: Array.isArray(b.colors) && b.colors.length > 0
          ? (b.colors as { name: string; hex: string }[])
          : [{ name: 'Dusty Rose', hex: '#C58F9D' }],
        sizes: Array.isArray(b.sizes) && b.sizes.length > 0
          ? (b.sizes as string[])
          : ['One Size'],
        tags: Array.isArray(b.tags) ? (b.tags as string[]) : [],
        motif: String(b.motif || 'hair-bow') as never,
        primaryImage,
        secondaryLifestyleImage,
        galleryImages,
        preparationTime: String(b.preparationTime || '3–5 business days'),
        yarnMaterial: String(b.yarnMaterial || '100% Combed Milk Cotton'),
        careInstructions: String(b.careInstructions || 'Hand wash cold; dry flat.'),
        dimensions: typeof b.dimensions === 'string' ? b.dimensions.trim() : undefined,
        isFeatured: Boolean(b.isFeatured),
        isBestSeller: Boolean(b.isBestSeller),
        isNewArrival: Boolean(b.isNewArrival),
        published: b.published === false ? false : true,
        stockQty: b.stockQty !== undefined ? Math.max(0, Math.round(Number(b.stockQty))) : 12,
        lowStockThreshold: b.lowStockThreshold !== undefined ? Math.max(0, Math.round(Number(b.lowStockThreshold))) : 3,
        inStock: b.inStock === false ? false : true,
      });

      await store.logActivity({
        adminId: req.adminUser!.id,
        adminEmail: req.adminUser!.email,
        action: 'CREATE_PRODUCT',
        recordId: created.id,
        metadata: created.name,
        ipAddress: req.ip,
      });

      res.status(201).json({ product: created });
    } catch (err) {
      next(err);
    }
  });

  async function handleUpdateProduct(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const id = String(req.params.id || '');
      const b = req.body as Record<string, unknown>;
      const patch: Record<string, unknown> = {};

      if (typeof b.name === 'string' && b.name.trim()) patch.name = b.name.trim();
      if (typeof b.sku === 'string') patch.sku = b.sku.trim().toUpperCase();
      if (typeof b.category === 'string') patch.category = b.category.trim();
      if (typeof b.categoryLabel === 'string') patch.categoryLabel = b.categoryLabel.trim();
      if (typeof b.collection === 'string') patch.collection = b.collection.trim();
      if (typeof b.collectionLabel === 'string') patch.collectionLabel = b.collectionLabel.trim();
      if (b.price !== undefined) {
        const numericPrice = Number(b.price);
        if (!Number.isFinite(numericPrice) || numericPrice < 100) {
          res.status(400).json({ error: 'Price must be at least PKR 100.' });
          return;
        }
        patch.price = Math.round(numericPrice);
      }
      if (b.discountPrice === null || b.discountPrice === '') {
        patch.discountPrice = undefined;
      } else if (b.discountPrice !== undefined) {
        const dp = Number(b.discountPrice);
        if (Number.isFinite(dp) && dp > 0) patch.discountPrice = Math.round(dp);
      }
      if (typeof b.shortDescription === 'string') patch.shortDescription = b.shortDescription.trim();
      if (typeof b.description === 'string') patch.description = b.description.trim();
      if (typeof b.preparationTime === 'string') patch.preparationTime = b.preparationTime.trim();
      if (typeof b.yarnMaterial === 'string') patch.yarnMaterial = b.yarnMaterial.trim();
      if (typeof b.careInstructions === 'string') patch.careInstructions = b.careInstructions.trim();
      if (typeof b.dimensions === 'string') patch.dimensions = b.dimensions.trim();
      if (typeof b.motif === 'string') patch.motif = b.motif.trim();
      if (Array.isArray(b.colors)) patch.colors = b.colors;
      if (Array.isArray(b.sizes)) patch.sizes = b.sizes;
      if (Array.isArray(b.tags)) patch.tags = b.tags;
      if (isValidImageUrl(b.primaryImage)) patch.primaryImage = String(b.primaryImage).trim();
      if (isValidImageUrl(b.secondaryLifestyleImage)) {
        patch.secondaryLifestyleImage = String(b.secondaryLifestyleImage).trim();
      }
      if (Array.isArray(b.galleryImages)) {
        patch.galleryImages = b.galleryImages.filter(
          (img): img is { url: string; publicId?: string } =>
            Boolean(img && isValidImageUrl((img as { url?: unknown }).url))
        );
      }
      if (typeof b.isFeatured === 'boolean') patch.isFeatured = b.isFeatured;
      if (typeof b.isBestSeller === 'boolean') patch.isBestSeller = b.isBestSeller;
      if (typeof b.isNewArrival === 'boolean') patch.isNewArrival = b.isNewArrival;
      if (typeof b.published === 'boolean') patch.published = b.published;
      if (typeof b.inStock === 'boolean') patch.inStock = b.inStock;
      if (b.stockQty !== undefined) patch.stockQty = Math.max(0, Math.round(Number(b.stockQty)));
      if (b.lowStockThreshold !== undefined) {
        patch.lowStockThreshold = Math.max(0, Math.round(Number(b.lowStockThreshold)));
      }

      const updated = await store.updateProduct(id, patch);
      if (!updated) {
        res.status(404).json({ error: 'Product not found.' });
        return;
      }

      await store.logActivity({
        adminId: req.adminUser!.id,
        adminEmail: req.adminUser!.email,
        action: 'UPDATE_PRODUCT',
        recordId: updated.id,
        metadata: updated.name,
        ipAddress: req.ip,
      });

      res.json({ product: updated });
    } catch (err) {
      next(err);
    }
  }

  app.patch('/api/admin/products/:id', requireAdminAuth, requirePasswordUpdated, handleUpdateProduct);
  app.put('/api/admin/products/:id', requireAdminAuth, requirePasswordUpdated, handleUpdateProduct);

  app.post('/api/admin/products/bulk-delete', requireAdminAuth, requirePasswordUpdated, async (req: AuthenticatedRequest, res, next) => {
    try {
      const ids = Array.isArray((req.body as { ids?: unknown })?.ids)
        ? ((req.body as { ids: unknown[] }).ids.map(String))
        : [];
      const deletedCount = await store.bulkDeleteProducts(ids);
      await store.logActivity({
        adminId: req.adminUser!.id,
        adminEmail: req.adminUser!.email,
        action: 'BULK_DELETE_PRODUCTS',
        metadata: `${deletedCount} products removed`,
        ipAddress: req.ip,
      });
      res.json({ deletedCount });
    } catch (err) {
      next(err);
    }
  });

  app.delete('/api/admin/products/:id', requireAdminAuth, requirePasswordUpdated, async (req: AuthenticatedRequest, res, next) => {
    try {
      const id = String(req.params.id || '');
      const removed = await store.deleteProduct(id);
      if (!removed) {
        res.status(404).json({ error: 'Product not found.' });
        return;
      }
      await store.logActivity({
        adminId: req.adminUser!.id,
        adminEmail: req.adminUser!.email,
        action: 'DELETE_PRODUCT',
        recordId: id,
        ipAddress: req.ip,
      });
      res.json({ deleted: true, id });
    } catch (err) {
      next(err);
    }
  });

  // Inventory adjustment
  app.get('/api/admin/inventory', requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const [products, transactions] = await Promise.all([
        store.listProducts(true),
        store.listInventoryTransactions(100),
      ]);
      res.json({ products, transactions });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/admin/inventory/adjust', requireAdminAuth, requirePasswordUpdated, async (req: AuthenticatedRequest, res, next) => {
    try {
      const b = req.body as { productId?: string; delta?: number; reason?: string };
      const productId = String(b.productId || '').trim();
      const delta = Math.round(Number(b.delta));
      const reason = String(b.reason || 'Manual stock adjustment').trim();
      if (!productId || !Number.isFinite(delta) || delta === 0) {
        res.status(400).json({ error: 'Product ID and non-zero quantity change are required.' });
        return;
      }
      const product = await store.adjustInventory({
        productId,
        delta,
        reason,
        adminEmail: req.adminUser!.email,
      });
      if (!product) {
        res.status(404).json({ error: 'Product not found.' });
        return;
      }
      await store.logActivity({
        adminId: req.adminUser!.id,
        adminEmail: req.adminUser!.email,
        action: 'ADJUST_INVENTORY',
        recordId: product.id,
        metadata: `${delta > 0 ? `+${delta}` : delta} (${reason})`,
        ipAddress: req.ip,
      });
      res.json({ product });
    } catch (err) {
      next(err);
    }
  });

  // Categories CRUD
  app.get('/api/admin/categories', requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const categories = await store.listCategories(true);
      res.json({ categories });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/admin/categories', requireAdminAuth, requirePasswordUpdated, async (req: AuthenticatedRequest, res, next) => {
    try {
      const b = req.body as Record<string, unknown>;
      const name = String(b.name || '').trim();
      if (!name) {
        res.status(400).json({ error: 'Category name is required.' });
        return;
      }
      const category = await store.upsertCategory({
        id: typeof b.id === 'string' && b.id.trim() ? b.id.trim() : undefined,
        slug: typeof b.slug === 'string' ? b.slug.trim() : undefined,
        name,
        subtitle: String(b.subtitle || ''),
        description: String(b.description || b.subtitle || ''),
        motif: String(b.motif || 'daisy-tote') as never,
        accentHex: String(b.accentHex || '#C58F9D'),
        image: isValidImageUrl(b.image) ? String(b.image).trim() : undefined,
        cloudinaryPublicId: typeof b.cloudinaryPublicId === 'string' ? b.cloudinaryPublicId : undefined,
        visible: b.visible !== false,
        sortOrder: Number.isFinite(Number(b.sortOrder)) ? Number(b.sortOrder) : 10,
      });
      await store.logActivity({
        adminId: req.adminUser!.id,
        adminEmail: req.adminUser!.email,
        action: 'SAVE_CATEGORY',
        recordId: category.id,
        metadata: category.name,
        ipAddress: req.ip,
      });
      res.status(201).json({ category });
    } catch (err) {
      next(err);
    }
  });

  app.patch('/api/admin/categories/:id', requireAdminAuth, requirePasswordUpdated, async (req: AuthenticatedRequest, res, next) => {
    try {
      const id = String(req.params.id || '');
      const b = req.body as Record<string, unknown>;
      const category = await store.upsertCategory({
        id,
        slug: typeof b.slug === 'string' ? b.slug.trim() : id,
        name: String(b.name || 'Category').trim(),
        subtitle: typeof b.subtitle === 'string' ? b.subtitle : undefined,
        description: typeof b.description === 'string' ? b.description : undefined,
        motif: typeof b.motif === 'string' ? (b.motif as never) : undefined,
        accentHex: typeof b.accentHex === 'string' ? b.accentHex : undefined,
        image: isValidImageUrl(b.image) ? String(b.image).trim() : undefined,
        visible: typeof b.visible === 'boolean' ? b.visible : undefined,
        sortOrder: b.sortOrder !== undefined ? Number(b.sortOrder) : undefined,
      });
      await store.logActivity({
        adminId: req.adminUser!.id,
        adminEmail: req.adminUser!.email,
        action: 'UPDATE_CATEGORY',
        recordId: category.id,
        metadata: category.name,
        ipAddress: req.ip,
      });
      res.json({ category });
    } catch (err) {
      next(err);
    }
  });

  app.delete('/api/admin/categories/:id', requireAdminAuth, requirePasswordUpdated, async (req: AuthenticatedRequest, res, next) => {
    try {
      const id = String(req.params.id || '');
      const deleted = await store.deleteCategory(id);
      if (!deleted) {
        res.status(404).json({ error: 'Category not found.' });
        return;
      }
      await store.logActivity({
        adminId: req.adminUser!.id,
        adminEmail: req.adminUser!.email,
        action: 'DELETE_CATEGORY',
        recordId: id,
        ipAddress: req.ip,
      });
      res.json({ deleted: true });
    } catch (err) {
      next(err);
    }
  });

  // Collections CRUD
  app.get('/api/admin/collections', requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const collections = await store.listCollections(true);
      res.json({ collections });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/admin/collections', requireAdminAuth, requirePasswordUpdated, async (req: AuthenticatedRequest, res, next) => {
    try {
      const b = req.body as Record<string, unknown>;
      const name = String(b.name || '').trim();
      if (!name) {
        res.status(400).json({ error: 'Collection name is required.' });
        return;
      }
      const collection = await store.upsertCollection({
        id: typeof b.id === 'string' && b.id.trim() ? b.id.trim() : undefined,
        slug: typeof b.slug === 'string' ? b.slug.trim() : undefined,
        name,
        description: String(b.description || ''),
        accentHex: String(b.accentHex || '#DCD2F0'),
        coverImage: isValidImageUrl(b.coverImage) ? String(b.coverImage).trim() : undefined,
        visible: b.visible !== false,
        sortOrder: Number.isFinite(Number(b.sortOrder)) ? Number(b.sortOrder) : 10,
      });
      await store.logActivity({
        adminId: req.adminUser!.id,
        adminEmail: req.adminUser!.email,
        action: 'SAVE_COLLECTION',
        recordId: collection.id,
        metadata: collection.name,
        ipAddress: req.ip,
      });
      res.status(201).json({ collection });
    } catch (err) {
      next(err);
    }
  });

  app.delete('/api/admin/collections/:id', requireAdminAuth, requirePasswordUpdated, async (req: AuthenticatedRequest, res, next) => {
    try {
      const id = String(req.params.id || '');
      const deleted = await store.deleteCollection(id);
      if (!deleted) {
        res.status(404).json({ error: 'Collection not found.' });
        return;
      }
      res.json({ deleted: true });
    } catch (err) {
      next(err);
    }
  });

  // Orders management & CSV export
  app.get('/api/admin/orders', requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const orders = await store.listOrders();
      res.json({ orders });
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/admin/orders/export/csv', requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const orders = await store.listOrders();
      const headers = [
        'Order Number',
        'Date',
        'Customer Name',
        'Primary Phone',
        'WhatsApp Phone',
        'Preferred Contact',
        'Email',
        'City',
        'Address',
        'Payment Method',
        'Payment Status',
        'Order Status',
        'Subtotal',
        'Discount',
        'Delivery',
        'Total',
        'Tracking Number',
        'Admin Note',
      ];
      const rows = orders.map((o) => [
        o.orderNumber,
        o.createdAt,
        o.customer.fullName,
        o.primaryPhone || o.customer.primaryPhone || o.customer.phone,
        o.whatsappPhone || o.customer.whatsappPhone || o.customer.phone,
        o.contactPreference || o.customer.contactPreference || 'WhatsApp',
        o.email || o.customer.email,
        o.customer.city,
        o.deliveryAddress || o.customer.deliveryAddress || o.customer.address,
        o.paymentMethod,
        o.paymentStatus,
        o.status,
        o.subtotal,
        o.discountAmount,
        o.deliveryFee,
        o.total,
        o.trackingNumber || '',
        o.adminNote || '',
      ]);
      const csv = [headers, ...rows].map((r) => r.map(escapeCsvCell).join(',')).join('\n');
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="fizah-knits-orders.csv"');
      res.send(csv);
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/admin/orders/:id', requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const order = await store.getOrderByNumber(String(req.params.id || ''));
      if (!order) {
        res.status(404).json({ error: 'Order not found.' });
        return;
      }
      res.json({ order });
    } catch (err) {
      next(err);
    }
  });

  async function handleOrderStatusPatch(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ) {
    try {
      const orderNumber = String(req.params.id || req.params.orderNumber || '');
      const b = req.body as {
        status?: string;
        paymentStatus?: string;
        adminNote?: string;
        trackingNumber?: string;
        courierName?: string;
        estimatedDelivery?: string;
      };
      if (b.status && !VALID_ORDER_STATUSES.includes(b.status as OrderStatus)) {
        res.status(400).json({ error: 'Invalid order status.' });
        return;
      }
      if (b.paymentStatus && !VALID_PAYMENT_STATUSES.includes(b.paymentStatus as PaymentStatus)) {
        res.status(400).json({ error: 'Invalid payment status.' });
        return;
      }

      const updated = await store.updateOrderStatus(
        orderNumber,
        {
          status: b.status as OrderStatus | undefined,
          paymentStatus: b.paymentStatus as PaymentStatus | undefined,
          adminNote: typeof b.adminNote === 'string' ? b.adminNote.trim().slice(0, 1000) : undefined,
          trackingNumber: typeof b.trackingNumber === 'string' ? b.trackingNumber.trim() : undefined,
          courierName: typeof b.courierName === 'string' ? b.courierName.trim() : undefined,
          estimatedDelivery: typeof b.estimatedDelivery === 'string' ? b.estimatedDelivery.trim() : undefined,
        },
        req.adminUser!.email
      );
      if (!updated) {
        res.status(404).json({ error: 'Order not found.' });
        return;
      }

      await store.logActivity({
        adminId: req.adminUser!.id,
        adminEmail: req.adminUser!.email,
        action: 'UPDATE_ORDER_STATUS',
        recordId: updated.orderNumber,
        metadata: `${updated.status} · ${updated.paymentStatus}${updated.trackingNumber ? ` · ${updated.trackingNumber}` : ''}`,
        ipAddress: req.ip,
      });

      res.json({ order: updated });
    } catch (err) {
      next(err);
    }
  }

  app.patch('/api/admin/orders/:id/status', requireAdminAuth, requirePasswordUpdated, handleOrderStatusPatch);
  app.patch('/api/admin/orders/:orderNumber', requireAdminAuth, requirePasswordUpdated, handleOrderStatusPatch);

  // Customers & CSV export
  app.get('/api/admin/customers', requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const customers = await store.listCustomers();
      res.json({ customers });
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/admin/customers/:email/orders', requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const orders = await store.getCustomerOrders(String(req.params.email || ''));
      res.json({ orders });
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/admin/customers/export/csv', requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const customers = await store.listCustomers();
      const headers = ['Full Name', 'Email', 'Phone', 'City', 'Address', 'Orders Count', 'Total Spent (PKR)', 'Last Order'];
      const rows = customers.map((c) => [
        c.fullName,
        c.email,
        c.phone,
        c.city,
        c.address,
        c.ordersCount,
        c.totalSpent,
        c.lastOrderAt,
      ]);
      const csv = [headers, ...rows].map((r) => r.map(escapeCsvCell).join(',')).join('\n');
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="fizah-knits-customers.csv"');
      res.send(csv);
    } catch (err) {
      next(err);
    }
  });

  // Coupons CRUD
  app.get('/api/admin/coupons', requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const coupons = await store.listCoupons();
      res.json({ coupons });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/admin/coupons', requireAdminAuth, requirePasswordUpdated, async (req: AuthenticatedRequest, res, next) => {
    try {
      const b = req.body as Record<string, unknown>;
      const code = String(b.code || '').trim().toUpperCase();
      const discountType = b.discountType === 'fixed' ? 'fixed' : 'percentage';
      const discountValue = Number(b.discountValue);
      if (!code || !Number.isFinite(discountValue) || discountValue <= 0) {
        res.status(400).json({ error: 'Valid coupon code and positive discount value are required.' });
        return;
      }
      if (discountType === 'percentage' && discountValue > 90) {
        res.status(400).json({ error: 'Percentage discount cannot exceed 90%.' });
        return;
      }
      const coupon = await store.upsertCoupon({
        id: typeof b.id === 'string' && b.id.trim() ? b.id.trim() : undefined,
        code,
        discountType,
        discountValue: Math.round(discountValue),
        minOrderAmount: Math.max(0, Number(b.minOrderAmount) || 0),
        maxDiscountAmount: b.maxDiscountAmount ? Math.max(0, Number(b.maxDiscountAmount)) : undefined,
        usageLimit: b.usageLimit ? Math.max(1, Math.round(Number(b.usageLimit))) : undefined,
        expiresAt: typeof b.expiresAt === 'string' && b.expiresAt.trim() ? b.expiresAt.trim() : undefined,
        enabled: b.enabled !== false,
      });
      await store.logActivity({
        adminId: req.adminUser!.id,
        adminEmail: req.adminUser!.email,
        action: 'SAVE_COUPON',
        recordId: coupon.id,
        metadata: coupon.code,
        ipAddress: req.ip,
      });
      res.status(201).json({ coupon });
    } catch (err) {
      next(err);
    }
  });

  app.delete('/api/admin/coupons/:id', requireAdminAuth, requirePasswordUpdated, async (req: AuthenticatedRequest, res, next) => {
    try {
      const id = String(req.params.id || '');
      const deleted = await store.deleteCoupon(id);
      if (!deleted) {
        res.status(404).json({ error: 'Coupon not found.' });
        return;
      }
      res.json({ deleted: true });
    } catch (err) {
      next(err);
    }
  });

  // Reviews moderation
  app.get('/api/admin/reviews', requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const reviews = await store.listReviews('ALL');
      res.json({ reviews });
    } catch (err) {
      next(err);
    }
  });

  app.patch('/api/admin/reviews/:id', requireAdminAuth, requirePasswordUpdated, async (req: AuthenticatedRequest, res, next) => {
    try {
      const id = String(req.params.id || '');
      const b = req.body as { status?: string; adminReply?: string };
      if (b.status && !VALID_REVIEW_STATUSES.includes(b.status as ReviewStatus)) {
        res.status(400).json({ error: 'Invalid review status.' });
        return;
      }
      const review = await store.updateReview(id, {
        status: b.status as ReviewStatus | undefined,
        adminReply: typeof b.adminReply === 'string' ? b.adminReply.trim() : undefined,
      });
      if (!review) {
        res.status(404).json({ error: 'Review not found.' });
        return;
      }
      await store.logActivity({
        adminId: req.adminUser!.id,
        adminEmail: req.adminUser!.email,
        action: 'MODERATE_REVIEW',
        recordId: review.id,
        metadata: `${review.status}`,
        ipAddress: req.ip,
      });
      res.json({ review });
    } catch (err) {
      next(err);
    }
  });

  app.delete('/api/admin/reviews/:id', requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const deleted = await store.deleteReview(String(req.params.id || ''));
      if (!deleted) {
        res.status(404).json({ error: 'Review not found.' });
        return;
      }
      res.json({ deleted: true });
    } catch (err) {
      next(err);
    }
  });

  // Custom Orders & Inquiries
  app.get('/api/admin/custom-orders', requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const customOrders = await store.listCustomOrders();
      res.json({ customOrders });
    } catch (err) {
      next(err);
    }
  });

  app.patch('/api/admin/custom-orders/:id', requireAdminAuth, requirePasswordUpdated, async (req: AuthenticatedRequest, res, next) => {
    try {
      const b = req.body as { status?: string; adminNotes?: string };
      if (b.status && !VALID_CUSTOM_ORDER_STATUSES.includes(b.status as CustomOrderStatus)) {
        res.status(400).json({ error: 'Invalid custom order status.' });
        return;
      }
      const updated = await store.updateCustomOrder(String(req.params.id || ''), {
        status: b.status as CustomOrderStatus | undefined,
        adminNotes: typeof b.adminNotes === 'string' ? b.adminNotes.trim() : undefined,
      });
      if (!updated) {
        res.status(404).json({ error: 'Custom order request not found.' });
        return;
      }
      await store.logActivity({
        adminId: req.adminUser!.id,
        adminEmail: req.adminUser!.email,
        action: 'UPDATE_CUSTOM_ORDER',
        recordId: updated.requestNumber,
        metadata: updated.status,
        ipAddress: req.ip,
      });
      res.json({ customOrder: updated });
    } catch (err) {
      next(err);
    }
  });

  app.patch('/api/admin/inquiries/:id', requireAdminAuth, requirePasswordUpdated, async (req, res, next) => {
    try {
      const id = String(req.params.id || '');
      const status = String((req.body as { status?: string })?.status || '') as InquiryStatus;
      if (!id || !VALID_INQUIRY_STATUSES.includes(status)) {
        res.status(400).json({ error: 'Invalid inquiry status.' });
        return;
      }
      const updated = await store.updateInquiryStatus(id, status);
      if (!updated) {
        res.status(404).json({ error: 'Inquiry not found.' });
        return;
      }
      res.json({ inquiry: updated });
    } catch (err) {
      next(err);
    }
  });

  // Cloudinary Media Library
  app.get('/api/admin/media', requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const assets = await store.listMediaAssets();
      res.json({
        assets,
        cloudinaryConfigured: isCloudinaryConfigured(),
      });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/admin/media/sign', requireAdminAuth, requirePasswordUpdated, (_req, res) => {
    if (!isCloudinaryConfigured()) {
      res.status(503).json({
        error:
          'Cloudinary is not configured yet. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in Secrets.',
      });
      return;
    }
    res.json(createCloudinarySignedParams('fizah-knits'));
  });

  app.post(
    '/api/admin/media/upload',
    requireAdminAuth,
    requirePasswordUpdated,
    upload.single('file'),
    async (req: AuthenticatedRequest, res, next) => {
      try {
        if (!isCloudinaryConfigured()) {
          res.status(503).json({
            error:
              'Cloudinary credentials are not configured yet. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in AI Studio Settings → Secrets to upload images to Cloudinary, or link a valid HTTPS image URL directly.',
          });
          return;
        }
        if (!req.file || !req.file.buffer) {
          res.status(400).json({ error: 'Please select an image file to upload.' });
          return;
        }
        const detectedType = validateImageBufferMagicBytes(req.file.buffer);
        if (!detectedType) {
          res.status(400).json({
            error: 'Unsupported image format. Allowed types: JPEG, PNG, WebP, GIF, AVIF.',
          });
          return;
        }

        const folder =
          typeof req.body?.folder === 'string' && req.body.folder.trim()
            ? `fizah-knits/${req.body.folder.trim().replace(/[^a-z0-9_-]/gi, '')}`
            : 'fizah-knits';

        const uploaded = await uploadImageBufferToCloudinary(req.file.buffer, folder);
        const asset = await store.saveMediaAsset({
          publicId: uploaded.publicId,
          url: uploaded.optimizedUrl,
          width: uploaded.width,
          height: uploaded.height,
          format: uploaded.format,
          productId: typeof req.body?.productId === 'string' ? req.body.productId : undefined,
          label: typeof req.body?.label === 'string' ? req.body.label : req.file.originalname,
          uploadedAt: new Date().toISOString(),
        });

        await store.logActivity({
          adminId: req.adminUser!.id,
          adminEmail: req.adminUser!.email,
          action: 'UPLOAD_CLOUDINARY_MEDIA',
          recordId: asset.publicId,
          metadata: asset.url,
          ipAddress: req.ip,
        });

        res.status(201).json({ asset });
      } catch (err) {
        next(err);
      }
    }
  );

  app.delete('/api/admin/media/:publicId', requireAdminAuth, requirePasswordUpdated, async (req: AuthenticatedRequest, res, next) => {
    try {
      const publicId = decodeURIComponent(String(req.params.publicId || ''));
      if (!publicId) {
        res.status(400).json({ error: 'Missing media public ID.' });
        return;
      }
      await deleteImageFromCloudinary(publicId);
      const deleted = await store.deleteMediaAsset(publicId);
      await store.logActivity({
        adminId: req.adminUser!.id,
        adminEmail: req.adminUser!.email,
        action: 'DELETE_MEDIA',
        recordId: publicId,
        ipAddress: req.ip,
      });
      res.json({ deleted, publicId });
    } catch (err) {
      next(err);
    }
  });

  // Website Settings & Homepage CMS
  app.get('/api/admin/settings', requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const settings = await store.getSettings();
      res.json({ settings });
    } catch (err) {
      next(err);
    }
  });

  app.put('/api/admin/settings', requireAdminAuth, requirePasswordUpdated, async (req: AuthenticatedRequest, res, next) => {
    try {
      if (!verifyMutationOrigin(req)) {
        res.status(403).json({ error: 'Cross-origin request blocked.' });
        return;
      }
      const rawPatch = sanitizeNoSqlPayload(
        (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>
      );
      const cleanPatch: Record<string, unknown> = { ...rawPatch };

      if (rawPatch.whatsappBusinessNumber !== undefined) {
        const normalizedWa = normalizeWhatsAppBusinessNumber(
          String(rawPatch.whatsappBusinessNumber || '')
        );
        if (!normalizedWa) {
          res.status(400).json({
            error:
              'Please provide a valid WhatsApp phone number (e.g. 03275443502 or 923275443502).',
          });
          return;
        }
        cleanPatch.whatsappBusinessNumber = normalizedWa;
      }

      if (rawPatch.whatsappDisplayNumber !== undefined) {
        const displayWa = String(rawPatch.whatsappDisplayNumber || '').trim();
        if (!/^[\d+\s\-()]{7,25}$/.test(displayWa)) {
          res.status(400).json({
            error: 'Please provide a valid WhatsApp display phone number (e.g. 03275443502).',
          });
          return;
        }
        cleanPatch.whatsappDisplayNumber = displayWa;
      }

      if (rawPatch.whatsappDefaultMessage !== undefined) {
        const msg = String(rawPatch.whatsappDefaultMessage || '').trim();
        if (msg.length > 300) {
          res.status(400).json({
            error: 'WhatsApp prefilled message must be 300 characters or fewer.',
          });
          return;
        }
        cleanPatch.whatsappDefaultMessage = msg;
      }

      if (rawPatch.instagramUrl !== undefined) {
        const igUrl = String(rawPatch.instagramUrl || '').trim();
        if (!isValidInstagramUrl(igUrl)) {
          res.status(400).json({
            error:
              'Please provide a valid Instagram profile URL (e.g. https://www.instagram.com/fizah.knits/).',
          });
          return;
        }
        cleanPatch.instagramUrl = new URL(igUrl).toString();
      }

      if (rawPatch.instagramHandle !== undefined) {
        const igHandle = normalizeInstagramHandle(String(rawPatch.instagramHandle || ''));
        if (!/^@[a-zA-Z0-9._]{2,40}$/.test(igHandle)) {
          res.status(400).json({
            error: 'Please provide a valid Instagram display username (e.g. @fizah.knits).',
          });
          return;
        }
        cleanPatch.instagramHandle = igHandle;
      }

      if (rawPatch.contactEmail !== undefined) {
        const email = normalizeEmail(String(rawPatch.contactEmail || ''));
        if (!isValidEmailAddress(email)) {
          res.status(400).json({ error: 'Please provide a valid studio contact email address.' });
          return;
        }
        cleanPatch.contactEmail = email;
      }

      if (rawPatch.facebookUrl !== undefined && String(rawPatch.facebookUrl || '').trim()) {
        const fbRaw = String(rawPatch.facebookUrl).trim();
        try {
          const parsed = new URL(fbRaw);
          if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
            throw new Error('Invalid scheme');
          }
          cleanPatch.facebookUrl = parsed.toString();
        } catch {
          res.status(400).json({ error: 'Please provide a valid Facebook URL.' });
          return;
        }
      }

      const updated = await store.updateSettings(cleanPatch);
      await store.logActivity({
        adminId: req.adminUser!.id,
        adminEmail: req.adminUser!.email,
        action: 'UPDATE_WEBSITE_SETTINGS',
        ipAddress: req.ip,
      });
      res.json({ settings: updated });
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/admin/logs', requireAdminAuth, requirePasswordUpdated, async (_req, res, next) => {
    try {
      const logs = await store.listActivityLogs(100);
      res.json({ logs });
    } catch (err) {
      next(err);
    }
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  if (options.enableSsrPageFallback !== false) {
    app.get('*', async (req, res, next) => {
      if (req.path.startsWith('/api')) {
        next();
        return;
      }
      try {
        const { html, descriptor } = await renderSeoPageHtml(req, store);
        if (descriptor.robots.includes('noindex')) {
          res.setHeader('X-Robots-Tag', 'noindex, nofollow');
          res.setHeader('Cache-Control', 'no-store');
        } else {
          res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
        }
        res.status(descriptor.statusCode).type('text/html; charset=utf-8').send(html);
      } catch (err) {
        next(err);
      }
    });
  }

  // Safe error handler (never leak stack traces)
  app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (res.headersSent) {
      next(err);
      return;
    }
    if (req.path.startsWith('/api')) {
      console.error(`API error on ${req.method} ${req.path}:`, err instanceof Error ? err.message : err);
      res.status(500).json({ error: 'An unexpected server error occurred. Please try again.' });
      return;
    }
    next(err);
  });

  return app;
}
