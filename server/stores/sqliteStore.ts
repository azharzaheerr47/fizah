import crypto from 'node:crypto';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import type { DatabaseSync as DatabaseSyncType } from 'node:sqlite';
import { PRODUCTS } from '../../src/catalog/products.ts';
import type {
  AdminActivityLogRecord,
  AnalyticsOverview,
  CartItem,
  CategoryRecord,
  CheckoutDetails,
  CollectionRecord,
  ContactPreference,
  ContactVerificationStatus,
  CouponRecord,
  CustomOrderRecord,
  CustomOrderStatus,
  CustomerRecord,
  InquiryRecord,
  InquiryStatus,
  InventoryTransactionRecord,
  MediaAssetRecord,
  OrderRecord,
  OrderStatus,
  OrderStatusHistoryEntry,
  PaymentMethodType,
  PaymentStatus,
  Product,
  ProductGalleryImage,
  ReviewRecord,
  ReviewStatus,
  WebsiteSettingsRecord,
  YarnColor,
} from '../../src/types/shop.ts';
import { normalizeCheckoutDetails } from '../../src/utils/shopLogic.ts';
import {
  buildDefaultCategories,
  buildDefaultCollections,
  buildDefaultWebsiteSettings,
} from '../defaults.ts';
import {
  buildAnalyticsOverview,
  calculateCouponDiscount,
  generateSecureOrderNumber,
  resolveDeliveryFee,
  type AdminRecordInternal,
  type RequestedOrderItem,
  type StoreRepository,
} from '../store.ts';

function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'crochet-item'
  );
}

export class SqliteStore implements StoreRepository {
  readonly engine = 'sqlite' as const;
  private db: DatabaseSyncType;

  constructor(dbPath?: string) {
    const defaultDir = process.env.VERCEL
      ? '/tmp'
      : path.resolve(process.cwd(), 'data');
    const resolvedPath =
      dbPath ||
      process.env.SQLITE_DB_PATH?.trim() ||
      path.join(defaultDir, 'fizah_knits.db');
    if (resolvedPath !== ':memory:') {
      fs.mkdirSync(path.dirname(resolvedPath), { recursive: true });
    }
    const require = createRequire(import.meta.url);
    const { DatabaseSync } = require('node:sqlite') as typeof import('node:sqlite');
    this.db = new DatabaseSync(resolvedPath);
    this.initSchema();
    this.seedDefaultsIfEmpty();
  }

  private initSchema() {
    this.db.exec(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS admins (
        id TEXT PRIMARY KEY,
        email TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'ADMIN',
        must_change_password INTEGER NOT NULL DEFAULT 0,
        failed_login_attempts INTEGER NOT NULL DEFAULT 0,
        locked_until TEXT,
        reset_token_hash TEXT,
        reset_token_expires_at TEXT,
        last_login_at TEXT,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS admin_sessions (
        session_id TEXT PRIMARY KEY,
        admin_id TEXT NOT NULL,
        expires_at TEXT NOT NULL,
        remember_me INTEGER NOT NULL DEFAULT 0,
        revoked_at TEXT
      );
      CREATE TABLE IF NOT EXISTS activity_logs (
        id TEXT PRIMARY KEY,
        admin_id TEXT NOT NULL,
        admin_email TEXT NOT NULL,
        action TEXT NOT NULL,
        record_id TEXT,
        metadata TEXT,
        ip_address TEXT,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS categories (
        id TEXT PRIMARY KEY,
        slug TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        subtitle TEXT NOT NULL DEFAULT '',
        description TEXT NOT NULL DEFAULT '',
        motif TEXT NOT NULL DEFAULT 'daisy-tote',
        accent_hex TEXT NOT NULL DEFAULT '#C58F9D',
        image TEXT,
        cloudinary_public_id TEXT,
        visible INTEGER NOT NULL DEFAULT 1,
        sort_order INTEGER NOT NULL DEFAULT 0
      );
      CREATE TABLE IF NOT EXISTS collections (
        id TEXT PRIMARY KEY,
        slug TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        description TEXT NOT NULL DEFAULT '',
        accent_hex TEXT NOT NULL DEFAULT '#DCD2F0',
        cover_image TEXT,
        cloudinary_public_id TEXT,
        visible INTEGER NOT NULL DEFAULT 1,
        sort_order INTEGER NOT NULL DEFAULT 0
      );
      CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY,
        slug TEXT NOT NULL,
        sku TEXT,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        category_label TEXT NOT NULL,
        collection TEXT NOT NULL,
        collection_label TEXT NOT NULL,
        price INTEGER NOT NULL,
        discount_price INTEGER,
        short_description TEXT NOT NULL,
        description TEXT NOT NULL,
        colors_json TEXT NOT NULL,
        sizes_json TEXT NOT NULL,
        tags_json TEXT NOT NULL DEFAULT '[]',
        motif TEXT NOT NULL,
        primary_image TEXT,
        secondary_lifestyle_image TEXT,
        gallery_images_json TEXT NOT NULL DEFAULT '[]',
        preparation_time TEXT NOT NULL,
        yarn_material TEXT NOT NULL,
        care_instructions TEXT NOT NULL,
        is_featured INTEGER NOT NULL DEFAULT 0,
        is_best_seller INTEGER NOT NULL DEFAULT 0,
        is_new_arrival INTEGER NOT NULL DEFAULT 0,
        published INTEGER NOT NULL DEFAULT 1,
        stock_qty INTEGER NOT NULL DEFAULT 12,
        low_stock_threshold INTEGER NOT NULL DEFAULT 3,
        dimensions TEXT,
        in_stock INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS customers (
        id TEXT PRIMARY KEY,
        email TEXT NOT NULL UNIQUE,
        full_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        city TEXT NOT NULL,
        address TEXT NOT NULL,
        orders_count INTEGER NOT NULL DEFAULT 0,
        total_spent INTEGER NOT NULL DEFAULT 0,
        last_order_at TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS orders (
        order_number TEXT PRIMARY KEY,
        customer_id TEXT,
        full_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        email TEXT NOT NULL,
        city TEXT NOT NULL,
        address TEXT NOT NULL,
        notes TEXT NOT NULL DEFAULT '',
        items_json TEXT NOT NULL,
        subtotal INTEGER NOT NULL,
        discount_amount INTEGER NOT NULL DEFAULT 0,
        coupon_code TEXT,
        delivery_fee INTEGER NOT NULL,
        total INTEGER NOT NULL,
        payment_method TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'PENDING',
        tracking_number TEXT,
        courier_name TEXT,
        estimated_delivery TEXT,
        stock_restored INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS coupons (
        id TEXT PRIMARY KEY,
        code TEXT NOT NULL UNIQUE,
        discount_type TEXT NOT NULL,
        discount_value INTEGER NOT NULL,
        min_order_amount INTEGER NOT NULL DEFAULT 0,
        max_discount_amount INTEGER,
        usage_limit INTEGER,
        used_count INTEGER NOT NULL DEFAULT 0,
        expires_at TEXT,
        enabled INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS reviews (
        id TEXT PRIMARY KEY,
        product_id TEXT NOT NULL,
        product_name TEXT NOT NULL,
        customer_name TEXT NOT NULL,
        city TEXT NOT NULL,
        rating INTEGER NOT NULL,
        comment TEXT NOT NULL,
        verified_purchase INTEGER NOT NULL DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'PENDING',
        admin_reply TEXT,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS inventory_transactions (
        id TEXT PRIMARY KEY,
        product_id TEXT NOT NULL,
        product_name TEXT NOT NULL,
        change INTEGER NOT NULL,
        previous_qty INTEGER NOT NULL,
        new_qty INTEGER NOT NULL,
        reason TEXT NOT NULL,
        order_number TEXT,
        admin_email TEXT,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS media_assets (
        public_id TEXT PRIMARY KEY,
        url TEXT NOT NULL,
        width INTEGER DEFAULT 0,
        height INTEGER DEFAULT 0,
        format TEXT DEFAULT 'webp',
        product_id TEXT,
        label TEXT,
        uploaded_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS custom_orders (
        id TEXT PRIMARY KEY,
        request_number TEXT NOT NULL UNIQUE,
        customer_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        email TEXT NOT NULL,
        product_idea TEXT NOT NULL,
        preferred_color TEXT NOT NULL DEFAULT '',
        preferred_size TEXT NOT NULL DEFAULT '',
        budget TEXT NOT NULL DEFAULT '',
        instructions TEXT NOT NULL DEFAULT '',
        reference_image_url TEXT,
        cloudinary_public_id TEXT,
        status TEXT NOT NULL DEFAULT 'PENDING',
        admin_notes TEXT,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS inquiries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        topic TEXT NOT NULL,
        message TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'New',
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
      );
    `);

    // Handle upgrading pre-existing products / orders / inquiries tables safely if present
    const productCols = (
      this.db.prepare(`PRAGMA table_info(products)`).all() as { name: string }[]
    ).map((c) => c.name);
    const missingProductCols: [string, string][] = [
      ['sku', 'TEXT'],
      ['discount_price', 'INTEGER'],
      ['tags_json', "TEXT NOT NULL DEFAULT '[]'"],
      ['gallery_images_json', "TEXT NOT NULL DEFAULT '[]'"],
      ['is_featured', 'INTEGER NOT NULL DEFAULT 0'],
      ['published', 'INTEGER NOT NULL DEFAULT 1'],
      ['stock_qty', 'INTEGER NOT NULL DEFAULT 12'],
      ['low_stock_threshold', 'INTEGER NOT NULL DEFAULT 3'],
    ];
    for (const [col, def] of missingProductCols) {
      if (!productCols.includes(col)) {
        this.db.exec(`ALTER TABLE products ADD COLUMN ${col} ${def}`);
      }
    }

    const custCols = (
      this.db.prepare(`PRAGMA table_info(customers)`).all() as { name: string }[]
    ).map((c) => c.name);
    if (!custCols.includes('whatsapp_phone')) {
      this.db.exec(`ALTER TABLE customers ADD COLUMN whatsapp_phone TEXT`);
    }

    const orderCols = (
      this.db.prepare(`PRAGMA table_info(orders)`).all() as { name: string }[]
    ).map((c) => c.name);
    const missingOrderCols: [string, string][] = [
      ['customer_id', 'TEXT'],
      ['primary_phone', 'TEXT'],
      ['whatsapp_phone', 'TEXT'],
      ['contact_preference', "TEXT NOT NULL DEFAULT 'WhatsApp'"],
      ['contact_verification_status', "TEXT NOT NULL DEFAULT 'UNVERIFIED'"],
      ['payment_status', "TEXT NOT NULL DEFAULT 'UNPAID'"],
      ['admin_note', "TEXT NOT NULL DEFAULT ''"],
      ['status_history_json', "TEXT NOT NULL DEFAULT '[]'"],
      ['idempotency_key', 'TEXT'],
      ['discount_amount', 'INTEGER NOT NULL DEFAULT 0'],
      ['coupon_code', 'TEXT'],
      ['tracking_number', 'TEXT'],
      ['courier_name', 'TEXT'],
      ['estimated_delivery', 'TEXT'],
      ['stock_restored', 'INTEGER NOT NULL DEFAULT 0'],
      ['updated_at', 'TEXT'],
    ];
    for (const [col, def] of missingOrderCols) {
      if (!orderCols.includes(col)) {
        this.db.exec(`ALTER TABLE orders ADD COLUMN ${col} ${def}`);
      }
    }
    this.db.exec(`
      CREATE UNIQUE INDEX IF NOT EXISTS idx_orders_idempotency_key
      ON orders(idempotency_key)
      WHERE idempotency_key IS NOT NULL
    `);
  }

  private seedDefaultsIfEmpty() {
    const catCount = (
      this.db.prepare('SELECT COUNT(*) AS c FROM categories').get() as { c: number }
    ).c;
    if (catCount === 0) {
      const stmt = this.db.prepare(`
        INSERT INTO categories (id, slug, name, subtitle, description, motif, accent_hex, image, visible, sort_order)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      for (const c of buildDefaultCategories()) {
        stmt.run(
          c.id,
          c.slug,
          c.name,
          c.subtitle,
          c.description || '',
          c.motif,
          c.accentHex,
          c.image || null,
          c.visible ? 1 : 0,
          c.sortOrder
        );
      }
    }

    const colCount = (
      this.db.prepare('SELECT COUNT(*) AS c FROM collections').get() as { c: number }
    ).c;
    if (colCount === 0) {
      const stmt = this.db.prepare(`
        INSERT INTO collections (id, slug, name, description, accent_hex, visible, sort_order)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `);
      for (const c of buildDefaultCollections()) {
        stmt.run(c.id, c.slug, c.name, c.description, c.accentHex, c.visible ? 1 : 0, c.sortOrder);
      }
    }

    const prodCount = (
      this.db.prepare('SELECT COUNT(*) AS c FROM products').get() as { c: number }
    ).c;
    if (prodCount === 0) {
      const stmt = this.db.prepare(`
        INSERT INTO products (
          id, slug, sku, name, category, category_label, collection, collection_label,
          price, short_description, description, colors_json, sizes_json, tags_json, motif,
          primary_image, secondary_lifestyle_image, gallery_images_json, preparation_time,
          yarn_material, care_instructions, is_featured, is_best_seller, is_new_arrival,
          published, stock_qty, low_stock_threshold, dimensions, in_stock
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 12, 3, ?, 1)
      `);
      this.db.exec('BEGIN');
      try {
        PRODUCTS.forEach((p, idx) => {
          stmt.run(
            p.id,
            p.slug,
            `FK-${1001 + idx}`,
            p.name,
            p.category,
            p.categoryLabel,
            p.collection,
            p.collectionLabel,
            p.price,
            p.shortDescription,
            p.description,
            JSON.stringify(p.colors),
            JSON.stringify(p.sizes || ['One Size']),
            JSON.stringify([p.categoryLabel, p.collectionLabel]),
            p.motif,
            p.primaryImage || null,
            p.secondaryLifestyleImage || null,
            JSON.stringify(p.primaryImage ? [{ url: p.primaryImage }] : []),
            p.preparationTime,
            p.yarnMaterial,
            p.careInstructions,
            p.isBestSeller ? 1 : 0,
            p.isBestSeller ? 1 : 0,
            p.isNewArrival ? 1 : 0,
            p.dimensions || null
          );
        });
        this.db.exec('COMMIT');
      } catch (err) {
        this.db.exec('ROLLBACK');
        throw err;
      }
    }

    const settingRow = this.db
      .prepare('SELECT value FROM settings WHERE key = ?')
      .get('store_config');
    if (!settingRow) {
      this.db
        .prepare('INSERT INTO settings (key, value) VALUES (?, ?)')
        .run('store_config', JSON.stringify(buildDefaultWebsiteSettings()));
    }
  }

  private mapAdmin(row: Record<string, unknown>): AdminRecordInternal {
    return {
      id: String(row.id),
      email: String(row.email),
      name: String(row.name),
      role: 'ADMIN',
      passwordHash: String(row.password_hash),
      mustChangePassword: Boolean(row.must_change_password),
      failedLoginAttempts: Number(row.failed_login_attempts || 0),
      lockedUntil: row.locked_until ? String(row.locked_until) : null,
      resetTokenHash: row.reset_token_hash ? String(row.reset_token_hash) : null,
      resetTokenExpiresAt: row.reset_token_expires_at
        ? String(row.reset_token_expires_at)
        : null,
      lastLoginAt: row.last_login_at ? String(row.last_login_at) : undefined,
    };
  }

  private mapProduct(row: Record<string, unknown>): Product {
    const stockQty = Number(row.stock_qty ?? 12);
    return {
      id: String(row.id),
      slug: String(row.slug),
      sku: row.sku ? String(row.sku) : undefined,
      name: String(row.name),
      category: String(row.category),
      categoryLabel: String(row.category_label),
      collection: String(row.collection),
      collectionLabel: String(row.collection_label),
      price: Number(row.price),
      discountPrice:
        typeof row.discount_price === 'number' && row.discount_price > 0
          ? row.discount_price
          : undefined,
      shortDescription: String(row.short_description),
      description: String(row.description),
      colors: JSON.parse(String(row.colors_json || '[]')) as YarnColor[],
      sizes: JSON.parse(String(row.sizes_json || '["One Size"]')) as string[],
      tags: JSON.parse(String(row.tags_json || '[]')) as string[],
      motif: String(row.motif) as Product['motif'],
      primaryImage: row.primary_image ? String(row.primary_image) : undefined,
      secondaryLifestyleImage: row.secondary_lifestyle_image
        ? String(row.secondary_lifestyle_image)
        : undefined,
      galleryImages: JSON.parse(
        String(row.gallery_images_json || '[]')
      ) as ProductGalleryImage[],
      preparationTime: String(row.preparation_time),
      yarnMaterial: String(row.yarn_material),
      careInstructions: String(row.care_instructions),
      isFeatured: Boolean(row.is_featured),
      isBestSeller: Boolean(row.is_best_seller),
      isNewArrival: Boolean(row.is_new_arrival),
      published: row.published !== 0,
      stockQty,
      lowStockThreshold: Number(row.low_stock_threshold ?? 3),
      dimensions: row.dimensions ? String(row.dimensions) : undefined,
      inStock: Boolean(row.in_stock) && stockQty > 0,
      createdAt: row.created_at ? String(row.created_at) : undefined,
    };
  }

  private mapOrder(row: Record<string, unknown>): OrderRecord {
    const primaryPhone = String(row.primary_phone || row.phone || '');
    const whatsappPhone = String(row.whatsapp_phone || primaryPhone);
    const contactPreference = String(row.contact_preference || 'WhatsApp') as ContactPreference;
    const status = String(row.status || 'PENDING_CONFIRMATION').toUpperCase() as OrderStatus;
    const paymentMethod: PaymentMethodType =
      row.payment_method === 'Bank Transfer'
        ? 'Bank Transfer'
        : row.payment_method === 'WhatsApp Order'
        ? 'WhatsApp Order'
        : 'Cash on Delivery';
    const paymentStatus: PaymentStatus = String(
      row.payment_status || (paymentMethod === 'Bank Transfer' ? 'PENDING_VERIFICATION' : 'UNPAID')
    ) as PaymentStatus;
    const fullName = String(row.full_name || '');
    const email = String(row.email || '');
    const city = String(row.city || '');
    const address = String(row.address || '');
    const notes = String(row.notes || '');
    const rawItems = JSON.parse(String(row.items_json || '[]')) as CartItem[];
    const items = rawItems.map((it) => ({
      ...it,
      unitPrice: it.unitPrice ?? it.price,
      lineTotal: it.lineTotal ?? it.price * it.quantity,
    }));
    const statusHistory = JSON.parse(
      String(row.status_history_json || '[]')
    ) as OrderStatusHistoryEntry[];

    return {
      orderNumber: String(row.order_number),
      orderId: String(row.order_number),
      customer: {
        fullName,
        phone: primaryPhone,
        primaryPhone,
        whatsappPhone,
        sameAsPrimaryForWhatsapp: whatsappPhone === primaryPhone,
        contactPreference,
        email,
        city,
        address,
        deliveryAddress: address,
        notes,
        additionalInstructions: notes,
      },
      customerName: fullName,
      email,
      primaryPhone,
      whatsappPhone,
      contactPreference,
      contactVerificationStatus: String(
        row.contact_verification_status || 'UNVERIFIED'
      ) as ContactVerificationStatus,
      city,
      deliveryAddress: address,
      additionalInstructions: notes,
      items,
      subtotal: Number(row.subtotal),
      discountAmount: Number(row.discount_amount || 0),
      couponCode: row.coupon_code ? String(row.coupon_code) : undefined,
      deliveryFee: Number(row.delivery_fee),
      deliveryCharges: Number(row.delivery_fee),
      total: Number(row.total),
      totalAmount: Number(row.total),
      paymentMethod,
      paymentStatus,
      status,
      orderStatus: status,
      adminNote: row.admin_note ? String(row.admin_note) : '',
      statusHistory,
      trackingNumber: row.tracking_number ? String(row.tracking_number) : undefined,
      courierName: row.courier_name ? String(row.courier_name) : undefined,
      estimatedDelivery: row.estimated_delivery ? String(row.estimated_delivery) : undefined,
      createdAt: String(row.created_at),
      updatedAt: row.updated_at ? String(row.updated_at) : String(row.created_at),
    };
  }

  async countAdmins(): Promise<number> {
    const row = this.db.prepare('SELECT COUNT(*) AS c FROM admins').get() as { c: number };
    return row.c;
  }

  async getAdminByEmail(email: string): Promise<AdminRecordInternal | null> {
    const row = this.db
      .prepare('SELECT * FROM admins WHERE email = ?')
      .get(email.trim().toLowerCase()) as Record<string, unknown> | undefined;
    return row ? this.mapAdmin(row) : null;
  }

  async getAdminById(id: string): Promise<AdminRecordInternal | null> {
    const row = this.db
      .prepare('SELECT * FROM admins WHERE id = ?')
      .get(id) as Record<string, unknown> | undefined;
    return row ? this.mapAdmin(row) : null;
  }

  async createInitialAdmin(input: {
    email: string;
    name: string;
    passwordHash: string;
    mustChangePassword: boolean;
  }): Promise<AdminRecordInternal> {
    const id = crypto.randomUUID();
    this.db
      .prepare(`
        INSERT INTO admins (id, email, name, password_hash, role, must_change_password)
        VALUES (?, ?, ?, ?, 'ADMIN', ?)
      `)
      .run(
        id,
        input.email.trim().toLowerCase(),
        input.name.trim() || 'FIZAH.KNITS Admin',
        input.passwordHash,
        input.mustChangePassword ? 1 : 0
      );
    return (await this.getAdminById(id))!;
  }

  async updateAdminLoginState(
    id: string,
    patch: Partial<{
      failedLoginAttempts: number;
      lockedUntil: string | null;
      lastLoginAt: string | null;
    }>
  ): Promise<void> {
    if (patch.failedLoginAttempts !== undefined) {
      this.db
        .prepare('UPDATE admins SET failed_login_attempts = ? WHERE id = ?')
        .run(patch.failedLoginAttempts, id);
    }
    if (patch.lockedUntil !== undefined) {
      this.db
        .prepare('UPDATE admins SET locked_until = ? WHERE id = ?')
        .run(patch.lockedUntil, id);
    }
    if (patch.lastLoginAt !== undefined) {
      this.db
        .prepare('UPDATE admins SET last_login_at = ? WHERE id = ?')
        .run(patch.lastLoginAt, id);
    }
  }

  async updateAdminPassword(
    id: string,
    passwordHash: string,
    mustChangePassword: boolean
  ): Promise<void> {
    this.db
      .prepare(`
        UPDATE admins
        SET password_hash = ?, must_change_password = ?, failed_login_attempts = 0, locked_until = NULL
        WHERE id = ?
      `)
      .run(passwordHash, mustChangePassword ? 1 : 0, id);
  }

  async setAdminResetToken(
    email: string,
    tokenHash: string,
    expiresAt: string
  ): Promise<boolean> {
    const info = this.db
      .prepare('UPDATE admins SET reset_token_hash = ?, reset_token_expires_at = ? WHERE email = ?')
      .run(tokenHash, expiresAt, email.trim().toLowerCase());
    return Number(info.changes) > 0;
  }

  async consumeAdminResetToken(
    email: string,
    tokenHash: string,
    newPasswordHash: string
  ): Promise<boolean> {
    const row = this.db
      .prepare('SELECT id, reset_token_expires_at FROM admins WHERE email = ? AND reset_token_hash = ?')
      .get(email.trim().toLowerCase(), tokenHash) as
      | { id: string; reset_token_expires_at: string | null }
      | undefined;
    if (!row || !row.reset_token_expires_at) return false;
    if (new Date(row.reset_token_expires_at).getTime() <= Date.now()) return false;

    this.db
      .prepare(`
        UPDATE admins
        SET password_hash = ?, must_change_password = 0, reset_token_hash = NULL,
            reset_token_expires_at = NULL, failed_login_attempts = 0, locked_until = NULL
        WHERE id = ?
      `)
      .run(newPasswordHash, row.id);
    return true;
  }

  async createSession(input: {
    sessionId: string;
    adminId: string;
    expiresAt: string;
    rememberMe: boolean;
  }): Promise<void> {
    this.db
      .prepare(`
        INSERT INTO admin_sessions (session_id, admin_id, expires_at, remember_me)
        VALUES (?, ?, ?, ?)
      `)
      .run(input.sessionId, input.adminId, input.expiresAt, input.rememberMe ? 1 : 0);
  }

  async isSessionActive(sessionId: string): Promise<boolean> {
    const row = this.db
      .prepare('SELECT expires_at, revoked_at FROM admin_sessions WHERE session_id = ?')
      .get(sessionId) as { expires_at: string; revoked_at: string | null } | undefined;
    if (!row || row.revoked_at) return false;
    return new Date(row.expires_at).getTime() > Date.now();
  }

  async revokeSession(sessionId: string): Promise<void> {
    this.db
      .prepare('UPDATE admin_sessions SET revoked_at = ? WHERE session_id = ?')
      .run(new Date().toISOString(), sessionId);
  }

  async revokeAllSessionsForAdmin(adminId: string): Promise<void> {
    this.db
      .prepare('UPDATE admin_sessions SET revoked_at = ? WHERE admin_id = ? AND revoked_at IS NULL')
      .run(new Date().toISOString(), adminId);
  }

  async logActivity(input: {
    adminId: string;
    adminEmail: string;
    action: string;
    recordId?: string;
    metadata?: string;
    ipAddress?: string;
  }): Promise<void> {
    this.db
      .prepare(`
        INSERT INTO activity_logs (id, admin_id, admin_email, action, record_id, metadata, ip_address, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .run(
        crypto.randomUUID(),
        input.adminId,
        input.adminEmail,
        input.action,
        input.recordId || null,
        input.metadata || null,
        input.ipAddress || null,
        new Date().toISOString()
      );
  }

  async listActivityLogs(limit = 60): Promise<AdminActivityLogRecord[]> {
    const rows = this.db
      .prepare('SELECT * FROM activity_logs ORDER BY created_at DESC LIMIT ?')
      .all(limit) as Record<string, unknown>[];
    return rows.map((r) => ({
      id: String(r.id),
      adminId: String(r.admin_id),
      adminEmail: String(r.admin_email),
      action: String(r.action),
      recordId: r.record_id ? String(r.record_id) : undefined,
      metadata: r.metadata ? String(r.metadata) : undefined,
      ipAddress: r.ip_address ? String(r.ip_address) : undefined,
      createdAt: String(r.created_at),
    }));
  }

  async listCategories(includeHidden = false): Promise<CategoryRecord[]> {
    const sql = includeHidden
      ? 'SELECT * FROM categories ORDER BY sort_order ASC, name ASC'
      : 'SELECT * FROM categories WHERE visible = 1 ORDER BY sort_order ASC, name ASC';
    const rows = this.db.prepare(sql).all() as Record<string, unknown>[];
    return rows.map((r) => ({
      id: String(r.id),
      slug: String(r.slug),
      name: String(r.name),
      subtitle: String(r.subtitle || ''),
      description: String(r.description || ''),
      motif: String(r.motif || 'daisy-tote') as CategoryRecord['motif'],
      accentHex: String(r.accent_hex || '#C58F9D'),
      image: r.image ? String(r.image) : undefined,
      cloudinaryPublicId: r.cloudinary_public_id ? String(r.cloudinary_public_id) : undefined,
      visible: Boolean(r.visible),
      sortOrder: Number(r.sort_order || 0),
    }));
  }

  async upsertCategory(
    input: Partial<CategoryRecord> & { name: string }
  ): Promise<CategoryRecord> {
    const id = (input.id || slugify(input.name)).trim();
    this.db
      .prepare(`
        INSERT INTO categories (id, slug, name, subtitle, description, motif, accent_hex, image, cloudinary_public_id, visible, sort_order)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          name = excluded.name,
          subtitle = excluded.subtitle,
          description = excluded.description,
          motif = excluded.motif,
          accent_hex = excluded.accent_hex,
          image = excluded.image,
          cloudinary_public_id = excluded.cloudinary_public_id,
          visible = excluded.visible,
          sort_order = excluded.sort_order
      `)
      .run(
        id,
        id,
        input.name.trim(),
        (input.subtitle || input.description || '').trim(),
        (input.description || input.subtitle || '').trim(),
        input.motif || 'daisy-tote',
        input.accentHex || '#C58F9D',
        input.image || null,
        input.cloudinaryPublicId || null,
        input.visible !== false ? 1 : 0,
        Number(input.sortOrder ?? 0)
      );
    const list = await this.listCategories(true);
    return list.find((c) => c.id === id)!;
  }

  async deleteCategory(id: string): Promise<boolean> {
    const info = this.db.prepare('DELETE FROM categories WHERE id = ?').run(id);
    return Number(info.changes) > 0;
  }

  async listCollections(includeHidden = false): Promise<CollectionRecord[]> {
    const sql = includeHidden
      ? 'SELECT * FROM collections ORDER BY sort_order ASC, name ASC'
      : 'SELECT * FROM collections WHERE visible = 1 ORDER BY sort_order ASC, name ASC';
    const rows = this.db.prepare(sql).all() as Record<string, unknown>[];
    return rows.map((r) => ({
      id: String(r.id),
      slug: String(r.slug),
      name: String(r.name),
      description: String(r.description || ''),
      accentHex: String(r.accent_hex || '#DCD2F0'),
      coverImage: r.cover_image ? String(r.cover_image) : undefined,
      cloudinaryPublicId: r.cloudinary_public_id ? String(r.cloudinary_public_id) : undefined,
      visible: Boolean(r.visible),
      sortOrder: Number(r.sort_order || 0),
    }));
  }

  async upsertCollection(
    input: Partial<CollectionRecord> & { name: string }
  ): Promise<CollectionRecord> {
    const id = (input.id || slugify(input.name)).trim();
    this.db
      .prepare(`
        INSERT INTO collections (id, slug, name, description, accent_hex, cover_image, cloudinary_public_id, visible, sort_order)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          name = excluded.name,
          description = excluded.description,
          accent_hex = excluded.accent_hex,
          cover_image = excluded.cover_image,
          cloudinary_public_id = excluded.cloudinary_public_id,
          visible = excluded.visible,
          sort_order = excluded.sort_order
      `)
      .run(
        id,
        id,
        input.name.trim(),
        (input.description || '').trim(),
        input.accentHex || '#DCD2F0',
        input.coverImage || null,
        input.cloudinaryPublicId || null,
        input.visible !== false ? 1 : 0,
        Number(input.sortOrder ?? 0)
      );
    const list = await this.listCollections(true);
    return list.find((c) => c.id === id)!;
  }

  async deleteCollection(id: string): Promise<boolean> {
    const info = this.db.prepare('DELETE FROM collections WHERE id = ?').run(id);
    return Number(info.changes) > 0;
  }

  async listProducts(includeDrafts = false): Promise<Product[]> {
    const sql = includeDrafts
      ? 'SELECT * FROM products ORDER BY is_best_seller DESC, rowid DESC'
      : 'SELECT * FROM products WHERE published != 0 ORDER BY is_best_seller DESC, rowid ASC';
    const rows = this.db.prepare(sql).all() as Record<string, unknown>[];
    return rows.map((r) => this.mapProduct(r));
  }

  async getProductById(id: string): Promise<Product | null> {
    const row = this.db
      .prepare('SELECT * FROM products WHERE id = ?')
      .get(id) as Record<string, unknown> | undefined;
    return row ? this.mapProduct(row) : null;
  }

  async createProduct(
    input: Partial<Product> & { name: string; price: number; shortDescription: string }
  ): Promise<Product> {
    const baseSlug = slugify(input.name);
    const id = input.id?.trim() || `${baseSlug}-${Date.now().toString(36)}`;
    const stockQty = Math.max(0, Math.round(Number(input.stockQty ?? 12)));
    const primaryImage = input.primaryImage || input.galleryImages?.[0]?.url || null;
    const gallery =
      input.galleryImages?.length
        ? input.galleryImages
        : primaryImage
        ? [{ url: primaryImage }]
        : [];

    this.db
      .prepare(`
        INSERT INTO products (
          id, slug, sku, name, category, category_label, collection, collection_label,
          price, discount_price, short_description, description, colors_json, sizes_json,
          tags_json, motif, primary_image, secondary_lifestyle_image, gallery_images_json,
          preparation_time, yarn_material, care_instructions, is_featured, is_best_seller,
          is_new_arrival, published, stock_qty, low_stock_threshold, dimensions, in_stock, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .run(
        id,
        baseSlug,
        input.sku?.trim() || `FK-${Date.now().toString().slice(-4)}`,
        input.name.trim(),
        input.category || 'accessories',
        input.categoryLabel || 'Crochet Accessories',
        input.collection || 'crochet-accessories',
        input.collectionLabel || 'Crochet Accessories',
        Math.max(100, Math.round(input.price)),
        typeof input.discountPrice === 'number' && input.discountPrice > 0
          ? Math.round(input.discountPrice)
          : null,
        input.shortDescription.trim(),
        (input.description || input.shortDescription).trim(),
        JSON.stringify(
          input.colors?.length ? input.colors : [{ name: 'Dusty Rose', hex: '#C58F9D' }]
        ),
        JSON.stringify(input.sizes?.length ? input.sizes : ['One Size']),
        JSON.stringify(input.tags || []),
        input.motif || 'hair-bow',
        primaryImage,
        input.secondaryLifestyleImage || null,
        JSON.stringify(gallery),
        input.preparationTime || '3–5 business days',
        input.yarnMaterial || '100% Combed Milk Cotton',
        input.careInstructions || 'Hand wash cold; dry flat.',
        input.isFeatured ? 1 : 0,
        input.isBestSeller ? 1 : 0,
        input.isNewArrival !== false ? 1 : 0,
        input.published !== false ? 1 : 0,
        stockQty,
        Math.max(0, Math.round(Number(input.lowStockThreshold ?? 3))),
        input.dimensions || null,
        stockQty > 0 && input.inStock !== false ? 1 : 0,
        new Date().toISOString()
      );
    return (await this.getProductById(id))!;
  }

  async updateProduct(id: string, patch: Partial<Product>): Promise<Product | null> {
    const existing = await this.getProductById(id);
    if (!existing) return null;

    const stockQty =
      patch.stockQty !== undefined
        ? Math.max(0, Math.round(patch.stockQty))
        : existing.stockQty ?? 12;
    const inStock =
      patch.stockQty !== undefined
        ? stockQty > 0
        : patch.inStock !== undefined
        ? patch.inStock
        : existing.inStock !== false;

    this.db
      .prepare(`
        UPDATE products SET
          sku = ?, name = ?, category = ?, category_label = ?, collection = ?, collection_label = ?,
          price = ?, discount_price = ?, short_description = ?, description = ?,
          colors_json = ?, sizes_json = ?, tags_json = ?, motif = ?, primary_image = ?,
          gallery_images_json = ?, preparation_time = ?, yarn_material = ?, care_instructions = ?,
          is_featured = ?, is_best_seller = ?, is_new_arrival = ?, published = ?,
          stock_qty = ?, low_stock_threshold = ?, dimensions = ?, in_stock = ?
        WHERE id = ?
      `)
      .run(
        patch.sku !== undefined ? patch.sku.trim() : existing.sku || null,
        patch.name !== undefined ? patch.name.trim() : existing.name,
        patch.category !== undefined ? patch.category : existing.category,
        patch.categoryLabel !== undefined ? patch.categoryLabel : existing.categoryLabel,
        patch.collection !== undefined ? patch.collection : existing.collection,
        patch.collectionLabel !== undefined ? patch.collectionLabel : existing.collectionLabel,
        patch.price !== undefined ? Math.max(100, Math.round(patch.price)) : existing.price,
        patch.discountPrice !== undefined
          ? patch.discountPrice && patch.discountPrice > 0
            ? Math.round(patch.discountPrice)
            : null
          : existing.discountPrice || null,
        patch.shortDescription !== undefined
          ? patch.shortDescription.trim()
          : existing.shortDescription,
        patch.description !== undefined ? patch.description.trim() : existing.description,
        JSON.stringify(patch.colors !== undefined ? patch.colors : existing.colors),
        JSON.stringify(patch.sizes !== undefined ? patch.sizes : existing.sizes || ['One Size']),
        JSON.stringify(patch.tags !== undefined ? patch.tags : existing.tags || []),
        patch.motif !== undefined ? patch.motif : existing.motif,
        patch.primaryImage !== undefined ? patch.primaryImage || null : existing.primaryImage || null,
        JSON.stringify(
          patch.galleryImages !== undefined ? patch.galleryImages : existing.galleryImages || []
        ),
        patch.preparationTime !== undefined ? patch.preparationTime : existing.preparationTime,
        patch.yarnMaterial !== undefined ? patch.yarnMaterial : existing.yarnMaterial,
        patch.careInstructions !== undefined ? patch.careInstructions : existing.careInstructions,
        (patch.isFeatured !== undefined ? patch.isFeatured : Boolean(existing.isFeatured)) ? 1 : 0,
        (patch.isBestSeller !== undefined ? patch.isBestSeller : Boolean(existing.isBestSeller))
          ? 1
          : 0,
        (patch.isNewArrival !== undefined ? patch.isNewArrival : Boolean(existing.isNewArrival))
          ? 1
          : 0,
        (patch.published !== undefined ? patch.published : existing.published !== false) ? 1 : 0,
        stockQty,
        patch.lowStockThreshold !== undefined
          ? Math.max(0, Math.round(patch.lowStockThreshold))
          : existing.lowStockThreshold ?? 3,
        patch.dimensions !== undefined ? patch.dimensions || null : existing.dimensions || null,
        inStock ? 1 : 0,
        id
      );

    return this.getProductById(id);
  }

  async deleteProduct(id: string): Promise<boolean> {
    const info = this.db.prepare('DELETE FROM products WHERE id = ?').run(id);
    return Number(info.changes) > 0;
  }

  async bulkDeleteProducts(ids: string[]): Promise<number> {
    let deleted = 0;
    this.db.exec('BEGIN');
    try {
      for (const id of ids) {
        const info = this.db.prepare('DELETE FROM products WHERE id = ?').run(id);
        deleted += Number(info.changes);
      }
      this.db.exec('COMMIT');
    } catch (err) {
      this.db.exec('ROLLBACK');
      throw err;
    }
    return deleted;
  }

  async adjustInventory(input: {
    productId: string;
    delta: number;
    reason: string;
    orderNumber?: string;
    adminEmail?: string;
  }): Promise<Product | null> {
    const prod = await this.getProductById(input.productId);
    if (!prod) return null;
    const prevQty = Number(prod.stockQty ?? 0);
    const nextQty = Math.max(0, prevQty + Math.round(input.delta));

    this.db
      .prepare('UPDATE products SET stock_qty = ?, in_stock = ? WHERE id = ?')
      .run(nextQty, nextQty > 0 ? 1 : 0, prod.id);

    this.db
      .prepare(`
        INSERT INTO inventory_transactions (id, product_id, product_name, change, previous_qty, new_qty, reason, order_number, admin_email, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `)
      .run(
        crypto.randomUUID(),
        prod.id,
        prod.name,
        nextQty - prevQty,
        prevQty,
        nextQty,
        input.reason,
        input.orderNumber || null,
        input.adminEmail || null,
        new Date().toISOString()
      );

    return this.getProductById(prod.id);
  }

  async listInventoryTransactions(limit = 80): Promise<InventoryTransactionRecord[]> {
    const rows = this.db
      .prepare('SELECT * FROM inventory_transactions ORDER BY created_at DESC LIMIT ?')
      .all(limit) as Record<string, unknown>[];
    return rows.map((r) => ({
      id: String(r.id),
      productId: String(r.product_id),
      productName: String(r.product_name),
      change: Number(r.change),
      previousQty: Number(r.previous_qty),
      newQty: Number(r.new_qty),
      reason: String(r.reason),
      orderNumber: r.order_number ? String(r.order_number) : undefined,
      adminEmail: r.admin_email ? String(r.admin_email) : undefined,
      createdAt: String(r.created_at),
    }));
  }

  async createOrder(input: {
    customer: CheckoutDetails;
    items: RequestedOrderItem[];
    paymentMethod: PaymentMethodType;
    couponCode?: string;
    idempotencyKey?: string;
  }): Promise<OrderRecord> {
    const cleanIdempotencyKey = input.idempotencyKey?.trim() || null;
    if (cleanIdempotencyKey) {
      const existingRow = this.db
        .prepare('SELECT * FROM orders WHERE idempotency_key = ?')
        .get(cleanIdempotencyKey) as Record<string, unknown> | undefined;
      if (existingRow) {
        return this.mapOrder(existingRow);
      }
    }

    const settings = await this.getSettings();
    if (!settings.storeAvailable) {
      throw new Error('Our boutique is temporarily paused for new orders.');
    }
    if (!input.items.length) {
      throw new Error('At least one product is required to place an order.');
    }

    const normalizedCustomer = normalizeCheckoutDetails(input.customer);
    const primaryPhone = normalizedCustomer.primaryPhone || normalizedCustomer.phone;
    const whatsappPhone = normalizedCustomer.whatsappPhone || primaryPhone;
    const deliveryAddress = normalizedCustomer.deliveryAddress || normalizedCustomer.address;
    const additionalInstructions =
      normalizedCustomer.additionalInstructions || normalizedCustomer.notes || '';
    const contactPreference = normalizedCustomer.contactPreference || 'WhatsApp';

    let orderNumber = '';
    this.db.exec('BEGIN IMMEDIATE');
    try {
      const resolvedItems: CartItem[] = [];
      let subtotal = 0;

      for (const reqItem of input.items) {
        const prod = await this.getProductById(String(reqItem.productId || ''));
        if (!prod || prod.published === false) {
          throw new Error(`Product unavailable: ${String(reqItem.productId || '')}`);
        }
        const qty = Math.max(1, Math.min(50, Math.floor(Number(reqItem.quantity) || 0)));
        const currentStock = Number(prod.stockQty ?? 0);

        const decInfo = this.db
          .prepare(
            `UPDATE products
             SET stock_qty = stock_qty - ?,
                 in_stock = CASE WHEN stock_qty - ? > 0 THEN 1 ELSE 0 END
             WHERE id = ? AND published != 0 AND in_stock = 1 AND stock_qty >= ?`
          )
          .run(qty, qty, prod.id, qty);

        if (Number(decInfo.changes) === 0) {
          throw new Error(`Insufficient stock for "${prod.name}". Only ${currentStock} left.`);
        }

        const unitPrice =
          typeof prod.discountPrice === 'number' &&
          prod.discountPrice > 0 &&
          prod.discountPrice < prod.price
            ? prod.discountPrice
            : prod.price;

        const colorObj =
          prod.colors.find((c) => c.name === reqItem.selectedColor) || prod.colors[0];
        const resolvedColor = colorObj ? colorObj.name : 'Warm Cream';
        const resolvedHex = colorObj ? colorObj.hex : '#FFF9F3';
        const resolvedSize =
          (reqItem.selectedSize && String(reqItem.selectedSize).trim()) ||
          prod.sizes?.[0] ||
          'One Size';
        const lineTotal = unitPrice * qty;

        subtotal += lineTotal;
        resolvedItems.push({
          key: `${prod.id}__${resolvedColor.toLowerCase()}__${resolvedSize.toLowerCase()}`,
          productId: prod.id,
          name: prod.name,
          price: unitPrice,
          unitPrice,
          lineTotal,
          selectedColor: resolvedColor,
          selectedColorHex: resolvedHex,
          selectedSize: resolvedSize,
          quantity: qty,
          motif: prod.motif,
          primaryImage: prod.primaryImage,
        });

        const nextQty = Math.max(0, currentStock - qty);
        this.db
          .prepare(`
            INSERT INTO inventory_transactions (id, product_id, product_name, change, previous_qty, new_qty, reason, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
          `)
          .run(
            crypto.randomUUID(),
            prod.id,
            prod.name,
            -qty,
            currentStock,
            nextQty,
            'Customer order placed',
            new Date().toISOString()
          );
      }

      let discountAmount = 0;
      let appliedCouponCode: string | undefined;
      if (input.couponCode && input.couponCode.trim()) {
        const couponCheck = await this.validateCoupon(input.couponCode.trim(), subtotal);
        if (!couponCheck.valid) {
          throw new Error(couponCheck.reason || 'Invalid coupon code.');
        }
        discountAmount = couponCheck.discountAmount;
        appliedCouponCode = couponCheck.coupon?.code;
        if (appliedCouponCode) {
          this.db
            .prepare('UPDATE coupons SET used_count = used_count + 1 WHERE code = ?')
            .run(appliedCouponCode);
        }
      }

      const subtotalAfterDiscount = Math.max(0, subtotal - discountAmount);
      const deliveryFee = resolveDeliveryFee(
        settings,
        subtotalAfterDiscount,
        normalizedCustomer.city
      );
      const total = subtotalAfterDiscount + deliveryFee;

      orderNumber = generateSecureOrderNumber();
      const exists = this.db
        .prepare('SELECT 1 FROM orders WHERE order_number = ?')
        .get(orderNumber);
      if (exists) {
        orderNumber = generateSecureOrderNumber();
      }

      const nowIso = new Date().toISOString();
      const paymentStatus: PaymentStatus =
        input.paymentMethod === 'Bank Transfer' ? 'PENDING_VERIFICATION' : 'UNPAID';
      const existingCust = this.db
        .prepare('SELECT id FROM customers WHERE email = ?')
        .get(normalizedCustomer.email) as { id: string } | undefined;
      const customerId = existingCust ? existingCust.id : crypto.randomUUID();

      this.db
        .prepare(`
          INSERT INTO customers (id, email, full_name, phone, whatsapp_phone, city, address, orders_count, total_spent, last_order_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
          ON CONFLICT(email) DO UPDATE SET
            full_name = excluded.full_name,
            phone = excluded.phone,
            whatsapp_phone = excluded.whatsapp_phone,
            city = excluded.city,
            address = excluded.address,
            orders_count = customers.orders_count + 1,
            total_spent = customers.total_spent + excluded.total_spent,
            last_order_at = excluded.last_order_at
        `)
        .run(
          customerId,
          normalizedCustomer.email,
          normalizedCustomer.fullName,
          primaryPhone,
          whatsappPhone,
          normalizedCustomer.city,
          deliveryAddress,
          total,
          nowIso
        );

      const initialHistory: OrderStatusHistoryEntry[] = [
        {
          status: 'PENDING_CONFIRMATION',
          note: 'Order received by FIZAH.KNITS',
          updatedBy: 'customer',
          updatedAt: nowIso,
        },
      ];

      this.db
        .prepare(`
          INSERT INTO orders (
            order_number, customer_id, full_name, phone, primary_phone, whatsapp_phone,
            contact_preference, contact_verification_status, email, city, address, notes,
            items_json, subtotal, discount_amount, coupon_code, delivery_fee, total,
            payment_method, payment_status, status, admin_note, status_history_json,
            idempotency_key, estimated_delivery, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, 'UNVERIFIED', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PENDING_CONFIRMATION', '', ?, ?, ?, ?, ?)
        `)
        .run(
          orderNumber,
          customerId,
          normalizedCustomer.fullName,
          primaryPhone,
          primaryPhone,
          whatsappPhone,
          contactPreference,
          normalizedCustomer.email,
          normalizedCustomer.city,
          deliveryAddress,
          additionalInstructions,
          JSON.stringify(resolvedItems),
          subtotal,
          discountAmount,
          appliedCouponCode || null,
          deliveryFee,
          total,
          input.paymentMethod,
          paymentStatus,
          JSON.stringify(initialHistory),
          cleanIdempotencyKey,
          settings.estimatedDeliveryText,
          nowIso,
          nowIso
        );

      this.db.exec('COMMIT');
    } catch (err) {
      this.db.exec('ROLLBACK');
      throw err;
    }

    return (await this.getOrderByNumber(orderNumber))!;
  }

  async listOrders(): Promise<OrderRecord[]> {
    const rows = this.db
      .prepare('SELECT * FROM orders ORDER BY created_at DESC, rowid DESC')
      .all() as Record<string, unknown>[];
    return rows.map((r) => this.mapOrder(r));
  }

  async getOrderByNumber(orderNumber: string): Promise<OrderRecord | null> {
    const row = this.db
      .prepare('SELECT * FROM orders WHERE order_number = ?')
      .get(orderNumber.trim().toUpperCase()) as Record<string, unknown> | undefined;
    return row ? this.mapOrder(row) : null;
  }

  async updateOrderStatus(
    orderNumber: string,
    patch: {
      status?: OrderStatus;
      paymentStatus?: PaymentStatus;
      adminNote?: string;
      trackingNumber?: string;
      courierName?: string;
      estimatedDelivery?: string;
    },
    adminEmail?: string
  ): Promise<OrderRecord | null> {
    const cleanOrderNum = orderNumber.trim().toUpperCase();
    const row = this.db
      .prepare('SELECT * FROM orders WHERE order_number = ?')
      .get(cleanOrderNum) as Record<string, unknown> | undefined;
    if (!row) return null;

    const nowIso = new Date().toISOString();
    const prevStatus = String(row.status || 'PENDING_CONFIRMATION') as OrderStatus;
    const history = JSON.parse(
      String(row.status_history_json || '[]')
    ) as OrderStatusHistoryEntry[];

    if (patch.status) {
      const stockRestored = Boolean(row.stock_restored);
      if (
        (patch.status === 'CANCELLED' || patch.status === 'REFUNDED') &&
        !stockRestored
      ) {
        const items = JSON.parse(String(row.items_json || '[]')) as CartItem[];
        for (const item of items) {
          await this.adjustInventory({
            productId: item.productId,
            delta: item.quantity,
            reason: `Order ${cleanOrderNum} ${patch.status.toLowerCase()}`,
            orderNumber: cleanOrderNum,
            adminEmail,
          });
        }
        this.db
          .prepare('UPDATE orders SET stock_restored = 1 WHERE order_number = ?')
          .run(cleanOrderNum);
      }
      this.db
        .prepare('UPDATE orders SET status = ?, updated_at = ? WHERE order_number = ?')
        .run(patch.status, nowIso, cleanOrderNum);

      if (patch.status !== prevStatus || patch.adminNote) {
        history.push({
          status: patch.status,
          note: patch.adminNote || `Status updated to ${patch.status}`,
          updatedBy: adminEmail || 'admin',
          updatedAt: nowIso,
        });
      }
    } else if (patch.adminNote !== undefined && patch.adminNote.trim()) {
      history.push({
        status: prevStatus,
        note: patch.adminNote.trim(),
        updatedBy: adminEmail || 'admin',
        updatedAt: nowIso,
      });
    }

    if (patch.paymentStatus) {
      this.db
        .prepare('UPDATE orders SET payment_status = ?, updated_at = ? WHERE order_number = ?')
        .run(patch.paymentStatus, nowIso, cleanOrderNum);
    }
    if (patch.adminNote !== undefined) {
      this.db
        .prepare('UPDATE orders SET admin_note = ?, updated_at = ? WHERE order_number = ?')
        .run(patch.adminNote, nowIso, cleanOrderNum);
    }
    if (patch.trackingNumber !== undefined) {
      this.db
        .prepare('UPDATE orders SET tracking_number = ?, updated_at = ? WHERE order_number = ?')
        .run(patch.trackingNumber, nowIso, cleanOrderNum);
    }
    if (patch.courierName !== undefined) {
      this.db
        .prepare('UPDATE orders SET courier_name = ?, updated_at = ? WHERE order_number = ?')
        .run(patch.courierName, nowIso, cleanOrderNum);
    }
    if (patch.estimatedDelivery !== undefined) {
      this.db
        .prepare('UPDATE orders SET estimated_delivery = ?, updated_at = ? WHERE order_number = ?')
        .run(patch.estimatedDelivery, nowIso, cleanOrderNum);
    }

    this.db
      .prepare('UPDATE orders SET status_history_json = ? WHERE order_number = ?')
      .run(JSON.stringify(history), cleanOrderNum);

    return this.getOrderByNumber(cleanOrderNum);
  }

  async listCustomers(): Promise<CustomerRecord[]> {
    const rows = this.db
      .prepare('SELECT * FROM customers ORDER BY last_order_at DESC')
      .all() as Record<string, unknown>[];
    return rows.map((r) => ({
      id: String(r.id),
      email: String(r.email),
      fullName: String(r.full_name),
      phone: String(r.phone),
      whatsappPhone: r.whatsapp_phone ? String(r.whatsapp_phone) : String(r.phone),
      city: String(r.city),
      address: String(r.address),
      ordersCount: Number(r.orders_count || 0),
      totalSpent: Number(r.total_spent || 0),
      lastOrderAt: String(r.last_order_at),
    }));
  }

  async getCustomerOrders(email: string): Promise<OrderRecord[]> {
    const rows = this.db
      .prepare('SELECT * FROM orders WHERE email = ? ORDER BY created_at DESC')
      .all(email.trim().toLowerCase()) as Record<string, unknown>[];
    return rows.map((r) => this.mapOrder(r));
  }

  async listCoupons(): Promise<CouponRecord[]> {
    const rows = this.db
      .prepare('SELECT * FROM coupons ORDER BY created_at DESC')
      .all() as Record<string, unknown>[];
    return rows.map((r) => ({
      id: String(r.id),
      code: String(r.code),
      discountType: r.discount_type === 'fixed' ? 'fixed' : 'percentage',
      discountValue: Number(r.discount_value),
      minOrderAmount: Number(r.min_order_amount || 0),
      maxDiscountAmount:
        typeof r.max_discount_amount === 'number' ? r.max_discount_amount : undefined,
      usageLimit: typeof r.usage_limit === 'number' ? r.usage_limit : undefined,
      usedCount: Number(r.used_count || 0),
      expiresAt: r.expires_at ? String(r.expires_at) : undefined,
      enabled: Boolean(r.enabled),
      createdAt: String(r.created_at),
    }));
  }

  async validateCoupon(
    code: string,
    subtotal: number
  ): Promise<{
    valid: boolean;
    coupon?: CouponRecord;
    discountAmount: number;
    reason?: string;
  }> {
    const row = this.db
      .prepare('SELECT * FROM coupons WHERE code = ?')
      .get(code.trim().toUpperCase()) as Record<string, unknown> | undefined;
    if (!row) {
      return { valid: false, discountAmount: 0, reason: 'Coupon code not found.' };
    }
    const coupon: CouponRecord = {
      id: String(row.id),
      code: String(row.code),
      discountType: row.discount_type === 'fixed' ? 'fixed' : 'percentage',
      discountValue: Number(row.discount_value),
      minOrderAmount: Number(row.min_order_amount || 0),
      maxDiscountAmount:
        typeof row.max_discount_amount === 'number' ? row.max_discount_amount : undefined,
      usageLimit: typeof row.usage_limit === 'number' ? row.usage_limit : undefined,
      usedCount: Number(row.used_count || 0),
      expiresAt: row.expires_at ? String(row.expires_at) : undefined,
      enabled: Boolean(row.enabled),
      createdAt: String(row.created_at),
    };
    const check = calculateCouponDiscount(coupon, subtotal);
    return {
      valid: check.valid,
      coupon,
      discountAmount: check.discountAmount,
      reason: check.reason,
    };
  }

  async upsertCoupon(
    input: Partial<CouponRecord> & {
      code: string;
      discountType: 'percentage' | 'fixed';
      discountValue: number;
    }
  ): Promise<CouponRecord> {
    const code = input.code.trim().toUpperCase();
    const id = input.id || crypto.randomUUID();
    this.db
      .prepare(`
        INSERT INTO coupons (id, code, discount_type, discount_value, min_order_amount, max_discount_amount, usage_limit, expires_at, enabled, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(code) DO UPDATE SET
          discount_type = excluded.discount_type,
          discount_value = excluded.discount_value,
          min_order_amount = excluded.min_order_amount,
          max_discount_amount = excluded.max_discount_amount,
          usage_limit = excluded.usage_limit,
          expires_at = excluded.expires_at,
          enabled = excluded.enabled
      `)
      .run(
        id,
        code,
        input.discountType,
        Math.max(1, Math.round(input.discountValue)),
        Math.max(0, Math.round(Number(input.minOrderAmount || 0))),
        input.maxDiscountAmount ? Math.round(input.maxDiscountAmount) : null,
        input.usageLimit ? Math.round(input.usageLimit) : null,
        input.expiresAt || null,
        input.enabled !== false ? 1 : 0,
        new Date().toISOString()
      );
    const list = await this.listCoupons();
    return list.find((c) => c.code === code)!;
  }

  async deleteCoupon(id: string): Promise<boolean> {
    const info = this.db.prepare('DELETE FROM coupons WHERE id = ?').run(id);
    return Number(info.changes) > 0;
  }

  async listReviews(statusFilter: 'APPROVED' | 'ALL' = 'ALL'): Promise<ReviewRecord[]> {
    const sql =
      statusFilter === 'APPROVED'
        ? "SELECT * FROM reviews WHERE status = 'APPROVED' ORDER BY created_at DESC"
        : 'SELECT * FROM reviews ORDER BY created_at DESC';
    const rows = this.db.prepare(sql).all() as Record<string, unknown>[];
    return rows.map((r) => ({
      id: String(r.id),
      productId: String(r.product_id),
      productName: String(r.product_name),
      customerName: String(r.customer_name),
      city: String(r.city),
      rating: Number(r.rating),
      comment: String(r.comment),
      verifiedPurchase: Boolean(r.verified_purchase),
      status: String(r.status) as ReviewStatus,
      adminReply: r.admin_reply ? String(r.admin_reply) : undefined,
      createdAt: String(r.created_at),
    }));
  }

  async listReviewsForProduct(productId: string): Promise<ReviewRecord[]> {
    const rows = this.db
      .prepare(
        "SELECT * FROM reviews WHERE product_id = ? AND status = 'APPROVED' ORDER BY created_at DESC"
      )
      .all(productId) as Record<string, unknown>[];
    return rows.map((r) => ({
      id: String(r.id),
      productId: String(r.product_id),
      productName: String(r.product_name),
      customerName: String(r.customer_name),
      city: String(r.city),
      rating: Number(r.rating),
      comment: String(r.comment),
      verifiedPurchase: Boolean(r.verified_purchase),
      status: String(r.status) as ReviewStatus,
      adminReply: r.admin_reply ? String(r.admin_reply) : undefined,
      createdAt: String(r.created_at),
    }));
  }

  async createReview(input: {
    productId: string;
    customerName: string;
    city: string;
    rating: number;
    comment: string;
    customerEmail?: string;
  }): Promise<ReviewRecord> {
    const prod = await this.getProductById(input.productId);
    if (!prod) throw new Error('Product not found.');

    let verifiedPurchase = false;
    if (input.customerEmail) {
      const orders = await this.getCustomerOrders(input.customerEmail);
      verifiedPurchase = orders.some(
        (o) =>
          o.status !== 'CANCELLED' &&
          o.status !== 'REFUNDED' &&
          o.items.some((i) => i.productId === input.productId)
      );
    }

    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    this.db
      .prepare(`
        INSERT INTO reviews (id, product_id, product_name, customer_name, city, rating, comment, verified_purchase, status, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'PENDING', ?)
      `)
      .run(
        id,
        prod.id,
        prod.name,
        input.customerName.trim(),
        input.city.trim() || 'Pakistan',
        Math.max(1, Math.min(5, Math.round(input.rating))),
        input.comment.trim(),
        verifiedPurchase ? 1 : 0,
        now
      );

    return {
      id,
      productId: prod.id,
      productName: prod.name,
      customerName: input.customerName.trim(),
      city: input.city.trim() || 'Pakistan',
      rating: Math.max(1, Math.min(5, Math.round(input.rating))),
      comment: input.comment.trim(),
      verifiedPurchase,
      status: 'PENDING',
      createdAt: now,
    };
  }

  async updateReview(
    id: string,
    patch: { status?: ReviewStatus; adminReply?: string }
  ): Promise<ReviewRecord | null> {
    const row = this.db
      .prepare('SELECT * FROM reviews WHERE id = ?')
      .get(id) as Record<string, unknown> | undefined;
    if (!row) return null;
    if (patch.status) {
      this.db.prepare('UPDATE reviews SET status = ? WHERE id = ?').run(patch.status, id);
    }
    if (patch.adminReply !== undefined) {
      this.db
        .prepare('UPDATE reviews SET admin_reply = ? WHERE id = ?')
        .run(patch.adminReply.trim(), id);
    }
    const all = await this.listReviews('ALL');
    return all.find((r) => r.id === id) || null;
  }

  async deleteReview(id: string): Promise<boolean> {
    const info = this.db.prepare('DELETE FROM reviews WHERE id = ?').run(id);
    return Number(info.changes) > 0;
  }

  async getSettings(): Promise<WebsiteSettingsRecord> {
    const row = this.db
      .prepare('SELECT value FROM settings WHERE key = ?')
      .get('store_config') as { value: string } | undefined;
    const defaults = buildDefaultWebsiteSettings();
    if (!row) return defaults;
    try {
      const parsed = JSON.parse(row.value) as Partial<WebsiteSettingsRecord>;
      return {
        ...defaults,
        ...parsed,
        homepageContent: {
          ...defaults.homepageContent,
          ...(parsed.homepageContent || {}),
        },
      };
    } catch {
      return defaults;
    }
  }

  async updateSettings(
    patch: Partial<WebsiteSettingsRecord>
  ): Promise<WebsiteSettingsRecord> {
    const current = await this.getSettings();
    const merged: WebsiteSettingsRecord = {
      ...current,
      ...patch,
      homepageContent: {
        ...current.homepageContent,
        ...(patch.homepageContent || {}),
      },
    };
    this.db
      .prepare(`
        INSERT INTO settings (key, value) VALUES ('store_config', ?)
        ON CONFLICT(key) DO UPDATE SET value = excluded.value
      `)
      .run(JSON.stringify(merged));
    return merged;
  }

  async listMediaAssets(): Promise<MediaAssetRecord[]> {
    const rows = this.db
      .prepare('SELECT * FROM media_assets ORDER BY uploaded_at DESC')
      .all() as Record<string, unknown>[];
    return rows.map((r) => ({
      publicId: String(r.public_id),
      url: String(r.url),
      width: Number(r.width || 0),
      height: Number(r.height || 0),
      format: r.format ? String(r.format) : undefined,
      productId: r.product_id ? String(r.product_id) : undefined,
      label: r.label ? String(r.label) : undefined,
      uploadedAt: String(r.uploaded_at),
    }));
  }

  async saveMediaAsset(input: MediaAssetRecord): Promise<MediaAssetRecord> {
    this.db
      .prepare(`
        INSERT INTO media_assets (public_id, url, width, height, format, product_id, label, uploaded_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(public_id) DO UPDATE SET
          url = excluded.url, width = excluded.width, height = excluded.height,
          format = excluded.format, product_id = excluded.product_id, label = excluded.label
      `)
      .run(
        input.publicId,
        input.url,
        input.width || 0,
        input.height || 0,
        input.format || 'webp',
        input.productId || null,
        input.label || null,
        input.uploadedAt
      );
    return input;
  }

  async deleteMediaAsset(publicId: string): Promise<boolean> {
    const info = this.db.prepare('DELETE FROM media_assets WHERE public_id = ?').run(publicId);
    return Number(info.changes) > 0;
  }

  async createCustomOrder(input: {
    customerName: string;
    phone: string;
    email: string;
    productIdea: string;
    preferredColor: string;
    preferredSize: string;
    budget: string;
    instructions: string;
    referenceImageUrl?: string;
    cloudinaryPublicId?: string;
  }): Promise<CustomOrderRecord> {
    const id = crypto.randomUUID();
    const requestNumber = `CR-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date().toISOString();
    this.db
      .prepare(`
        INSERT INTO custom_orders (
          id, request_number, customer_name, phone, email, product_idea,
          preferred_color, preferred_size, budget, instructions,
          reference_image_url, cloudinary_public_id, status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PENDING', ?)
      `)
      .run(
        id,
        requestNumber,
        input.customerName.trim(),
        input.phone.trim(),
        input.email.trim().toLowerCase(),
        input.productIdea.trim(),
        input.preferredColor.trim(),
        input.preferredSize.trim(),
        input.budget.trim(),
        input.instructions.trim(),
        input.referenceImageUrl || null,
        input.cloudinaryPublicId || null,
        now
      );
    return (await this.listCustomOrders()).find((c) => c.id === id)!;
  }

  async listCustomOrders(): Promise<CustomOrderRecord[]> {
    const rows = this.db
      .prepare('SELECT * FROM custom_orders ORDER BY created_at DESC')
      .all() as Record<string, unknown>[];
    return rows.map((r) => ({
      id: String(r.id),
      requestNumber: String(r.request_number),
      customerName: String(r.customer_name),
      phone: String(r.phone),
      email: String(r.email),
      productIdea: String(r.product_idea),
      preferredColor: String(r.preferred_color || ''),
      preferredSize: String(r.preferred_size || ''),
      budget: String(r.budget || ''),
      instructions: String(r.instructions || ''),
      referenceImageUrl: r.reference_image_url ? String(r.reference_image_url) : undefined,
      cloudinaryPublicId: r.cloudinary_public_id ? String(r.cloudinary_public_id) : undefined,
      status: String(r.status) as CustomOrderStatus,
      adminNotes: r.admin_notes ? String(r.admin_notes) : undefined,
      createdAt: String(r.created_at),
    }));
  }

  async updateCustomOrder(
    id: string,
    patch: { status?: CustomOrderStatus; adminNotes?: string }
  ): Promise<CustomOrderRecord | null> {
    const existing = this.db.prepare('SELECT id FROM custom_orders WHERE id = ?').get(id);
    if (!existing) return null;
    if (patch.status) {
      this.db.prepare('UPDATE custom_orders SET status = ? WHERE id = ?').run(patch.status, id);
    }
    if (patch.adminNotes !== undefined) {
      this.db
        .prepare('UPDATE custom_orders SET admin_notes = ? WHERE id = ?')
        .run(patch.adminNotes, id);
    }
    return (await this.listCustomOrders()).find((c) => c.id === id) || null;
  }

  async createInquiry(input: {
    name: string;
    email: string;
    topic: string;
    message: string;
  }): Promise<InquiryRecord> {
    const info = this.db
      .prepare(
        'INSERT INTO inquiries (name, email, topic, message, status, created_at) VALUES (?, ?, ?, ?, ?, ?)'
      )
      .run(
        input.name.trim(),
        input.email.trim().toLowerCase(),
        input.topic.trim() || 'General Inquiry',
        input.message.trim(),
        'New',
        new Date().toISOString()
      );
    const row = this.db
      .prepare('SELECT * FROM inquiries WHERE id = ?')
      .get(Number(info.lastInsertRowid)) as Record<string, unknown>;
    return {
      id: Number(row.id),
      name: String(row.name),
      email: String(row.email),
      topic: String(row.topic),
      message: String(row.message),
      status: String(row.status) as InquiryStatus,
      createdAt: String(row.created_at),
    };
  }

  async listInquiries(): Promise<InquiryRecord[]> {
    const rows = this.db
      .prepare('SELECT * FROM inquiries ORDER BY id DESC')
      .all() as Record<string, unknown>[];
    return rows.map((r) => ({
      id: Number(r.id),
      name: String(r.name),
      email: String(r.email),
      topic: String(r.topic),
      message: String(r.message),
      status: String(r.status) as InquiryStatus,
      createdAt: String(r.created_at),
    }));
  }

  async updateInquiryStatus(
    id: string | number,
    status: InquiryStatus
  ): Promise<InquiryRecord | null> {
    const numId = Number(id);
    if (!Number.isFinite(numId)) return null;
    const info = this.db
      .prepare('UPDATE inquiries SET status = ? WHERE id = ?')
      .run(status, numId);
    if (Number(info.changes) === 0) return null;
    const all = await this.listInquiries();
    return all.find((i) => Number(i.id) === numId) || null;
  }

  async getOrCreateSessionSecret(): Promise<string> {
    const generated = crypto.randomBytes(32).toString('hex');
    this.db
      .prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)')
      .run('__session_signing_key', JSON.stringify({ secret: generated }));
    const row = this.db
      .prepare('SELECT value FROM settings WHERE key = ?')
      .get('__session_signing_key') as { value?: string } | undefined;
    try {
      const parsed = row?.value ? (JSON.parse(row.value) as { secret?: string }) : null;
      if (parsed?.secret && parsed.secret.length >= 32) {
        return parsed.secret;
      }
    } catch {
      // Fallback to generated key
    }
    return generated;
  }

  async getAnalyticsOverview(fromDate?: Date, toDate?: Date): Promise<AnalyticsOverview> {
    const [products, orders, customers] = await Promise.all([
      this.listProducts(true),
      this.listOrders(),
      this.listCustomers(),
    ]);
    return buildAnalyticsOverview({ products, orders, customers, fromDate, toDate });
  }
}
