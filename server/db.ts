import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { PRODUCTS } from '../src/data/products.ts';
import { STORE_CONFIG } from '../src/config/store.ts';
import type {
  CartItem,
  CategoryId,
  CheckoutDetails,
  CollectionId,
  CrochetMotif,
  OrderRecord,
  OrderStatus,
  Product,
  InquiryRecord,
  InquiryStatus,
  YarnColor,
} from '../src/types/shop.ts';

interface ProductRow {
  id: string;
  slug: string;
  name: string;
  category: string;
  category_label: string;
  collection: string;
  collection_label: string;
  price: number;
  short_description: string;
  description: string;
  colors_json: string;
  sizes_json: string;
  motif: string;
  primary_image: string | null;
  secondary_lifestyle_image: string | null;
  preparation_time: string;
  yarn_material: string;
  care_instructions: string;
  is_best_seller: number;
  is_new_arrival: number;
  dimensions: string | null;
  in_stock: number;
}

interface OrderRow {
  order_number: string;
  full_name: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  notes: string;
  items_json: string;
  subtotal: number;
  delivery_fee: number;
  total: number;
  payment_method: string;
  status: string;
  created_at: string;
}

interface InquiryRow {
  id: number;
  name: string;
  email: string;
  topic: string;
  message: string;
  status: string;
  created_at: string;
}

export function initDatabase(dbPath?: string): DatabaseSync {
  const resolvedPath =
    dbPath || path.resolve(process.cwd(), 'data', 'fizah_knits.db');
  if (resolvedPath !== ':memory:') {
    fs.mkdirSync(path.dirname(resolvedPath), { recursive: true });
  }

  const db = new DatabaseSync(resolvedPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      category_label TEXT NOT NULL,
      collection TEXT NOT NULL,
      collection_label TEXT NOT NULL,
      price INTEGER NOT NULL,
      short_description TEXT NOT NULL,
      description TEXT NOT NULL,
      colors_json TEXT NOT NULL,
      sizes_json TEXT NOT NULL,
      motif TEXT NOT NULL,
      primary_image TEXT,
      secondary_lifestyle_image TEXT,
      preparation_time TEXT NOT NULL,
      yarn_material TEXT NOT NULL,
      care_instructions TEXT NOT NULL,
      is_best_seller INTEGER NOT NULL DEFAULT 0,
      is_new_arrival INTEGER NOT NULL DEFAULT 0,
      dimensions TEXT,
      in_stock INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS orders (
      order_number TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      city TEXT NOT NULL,
      address TEXT NOT NULL,
      notes TEXT NOT NULL DEFAULT '',
      items_json TEXT NOT NULL,
      subtotal INTEGER NOT NULL,
      delivery_fee INTEGER NOT NULL,
      total INTEGER NOT NULL,
      payment_method TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Pending',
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

  seedProductsIfEmpty(db);
  return db;
}

function seedProductsIfEmpty(db: DatabaseSync): void {
  const row = db.prepare('SELECT COUNT(*) AS count FROM products').get() as {
    count: number;
  };
  if (row && row.count > 0) return;

  const insert = db.prepare(`
    INSERT INTO products (
      id, slug, name, category, category_label, collection, collection_label,
      price, short_description, description, colors_json, sizes_json, motif,
      primary_image, secondary_lifestyle_image, preparation_time, yarn_material,
      care_instructions, is_best_seller, is_new_arrival, dimensions, in_stock
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
  `);

  db.exec('BEGIN');
  try {
    for (const p of PRODUCTS) {
      insert.run(
        p.id,
        p.slug,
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
        p.motif,
        p.primaryImage || null,
        p.secondaryLifestyleImage || null,
        p.preparationTime,
        p.yarnMaterial,
        p.careInstructions,
        p.isBestSeller ? 1 : 0,
        p.isNewArrival ? 1 : 0,
        p.dimensions || null
      );
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

function mapProductRow(row: ProductRow): Product {
  let colors: YarnColor[] = [];
  let sizes: string[] = [];
  try {
    colors = JSON.parse(row.colors_json) as YarnColor[];
  } catch {
    colors = [{ name: 'Warm Cream', hex: '#FFF9F3' }];
  }
  try {
    sizes = JSON.parse(row.sizes_json) as string[];
  } catch {
    sizes = ['One Size'];
  }

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category as CategoryId,
    categoryLabel: row.category_label,
    collection: row.collection as CollectionId,
    collectionLabel: row.collection_label,
    price: row.price,
    shortDescription: row.short_description,
    description: row.description,
    colors,
    sizes,
    motif: row.motif as CrochetMotif,
    primaryImage: row.primary_image || undefined,
    secondaryLifestyleImage: row.secondary_lifestyle_image || undefined,
    preparationTime: row.preparation_time,
    yarnMaterial: row.yarn_material,
    careInstructions: row.care_instructions,
    isBestSeller: Boolean(row.is_best_seller),
    isNewArrival: Boolean(row.is_new_arrival),
    dimensions: row.dimensions || undefined,
    inStock: Boolean(row.in_stock),
  };
}

export function listProducts(db: DatabaseSync): Product[] {
  const rows = db
    .prepare('SELECT * FROM products ORDER BY is_best_seller DESC, rowid ASC')
    .all() as unknown as ProductRow[];
  return rows.map(mapProductRow);
}

export function getProductById(db: DatabaseSync, id: string): Product | null {
  const row = db
    .prepare('SELECT * FROM products WHERE id = ?')
    .get(id) as unknown as ProductRow | undefined;
  return row ? mapProductRow(row) : null;
}

export interface CreateProductInput {
  id?: string;
  name: string;
  category: CategoryId;
  categoryLabel: string;
  collection: CollectionId;
  collectionLabel: string;
  price: number;
  shortDescription: string;
  description: string;
  colors: YarnColor[];
  sizes: string[];
  motif: CrochetMotif;
  primaryImage?: string;
  preparationTime: string;
  yarnMaterial: string;
  careInstructions: string;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  dimensions?: string;
  inStock?: boolean;
}

export function createProductRecord(
  db: DatabaseSync,
  input: CreateProductInput
): Product {
  const baseSlug = input.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'crochet-piece';
  const id = input.id?.trim() || `${baseSlug}-${Date.now().toString(36)}`;
  const slug = baseSlug;

  db.prepare(`
    INSERT INTO products (
      id, slug, name, category, category_label, collection, collection_label,
      price, short_description, description, colors_json, sizes_json, motif,
      primary_image, secondary_lifestyle_image, preparation_time, yarn_material,
      care_instructions, is_best_seller, is_new_arrival, dimensions, in_stock
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    slug,
    input.name.trim(),
    input.category,
    input.categoryLabel,
    input.collection,
    input.collectionLabel,
    Math.max(100, Math.round(input.price)),
    input.shortDescription.trim(),
    input.description.trim(),
    JSON.stringify(input.colors.length ? input.colors : [{ name: 'Warm Cream', hex: '#FFF9F3' }]),
    JSON.stringify(input.sizes.length ? input.sizes : ['One Size']),
    input.motif,
    input.primaryImage || null,
    null,
    input.preparationTime.trim() || '3–5 business days',
    input.yarnMaterial.trim() || '100% Combed Milk Cotton',
    input.careInstructions.trim() || 'Hand wash cold; dry flat.',
    input.isBestSeller ? 1 : 0,
    input.isNewArrival ? 1 : 0,
    input.dimensions?.trim() || null,
    input.inStock === false ? 0 : 1
  );

  return getProductById(db, id)!;
}

export function updateProductRecord(
  db: DatabaseSync,
  id: string,
  patch: Partial<CreateProductInput>
): Product | null {
  const existing = getProductById(db, id);
  if (!existing) return null;

  const updated = {
    name: patch.name !== undefined ? patch.name.trim() : existing.name,
    category: patch.category !== undefined ? patch.category : existing.category,
    categoryLabel:
      patch.categoryLabel !== undefined ? patch.categoryLabel : existing.categoryLabel,
    collection:
      patch.collection !== undefined ? patch.collection : existing.collection,
    collectionLabel:
      patch.collectionLabel !== undefined
        ? patch.collectionLabel
        : existing.collectionLabel,
    price:
      patch.price !== undefined
        ? Math.max(100, Math.round(patch.price))
        : existing.price,
    shortDescription:
      patch.shortDescription !== undefined
        ? patch.shortDescription.trim()
        : existing.shortDescription,
    description:
      patch.description !== undefined
        ? patch.description.trim()
        : existing.description,
    preparationTime:
      patch.preparationTime !== undefined
        ? patch.preparationTime.trim()
        : existing.preparationTime,
    isBestSeller:
      patch.isBestSeller !== undefined
        ? patch.isBestSeller
        : Boolean(existing.isBestSeller),
    isNewArrival:
      patch.isNewArrival !== undefined
        ? patch.isNewArrival
        : Boolean(existing.isNewArrival),
    inStock:
      patch.inStock !== undefined
        ? patch.inStock
        : existing.inStock !== false,
  };

  db.prepare(`
    UPDATE products SET
      name = ?, category = ?, category_label = ?, collection = ?, collection_label = ?,
      price = ?, short_description = ?, description = ?, preparation_time = ?,
      is_best_seller = ?, is_new_arrival = ?, in_stock = ?
    WHERE id = ?
  `).run(
    updated.name,
    updated.category,
    updated.categoryLabel,
    updated.collection,
    updated.collectionLabel,
    updated.price,
    updated.shortDescription,
    updated.description,
    updated.preparationTime,
    updated.isBestSeller ? 1 : 0,
    updated.isNewArrival ? 1 : 0,
    updated.inStock ? 1 : 0,
    id
  );

  return getProductById(db, id);
}

export function deleteProductRecord(db: DatabaseSync, id: string): boolean {
  const info = db.prepare('DELETE FROM products WHERE id = ?').run(id);
  return Number(info.changes) > 0;
}

export interface RequestedOrderItem {
  productId: string;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

export function computeAuthoritativeOrder(
  db: DatabaseSync,
  requestedItems: RequestedOrderItem[]
): {
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
} {
  if (!Array.isArray(requestedItems) || requestedItems.length === 0) {
    throw new Error('At least one product is required to place an order.');
  }

  const resolvedItems: CartItem[] = [];
  let subtotal = 0;

  for (const reqItem of requestedItems) {
    const product = getProductById(db, String(reqItem.productId || ''));
    if (!product) {
      throw new Error(`Product not found: ${String(reqItem.productId || '')}`);
    }
    const qty = Math.max(1, Math.min(50, Math.floor(Number(reqItem.quantity) || 0)));
    if (!Number.isFinite(qty) || qty < 1) {
      throw new Error('Invalid item quantity.');
    }

    const colorObj =
      product.colors.find((c) => c.name === reqItem.selectedColor) ||
      product.colors[0];
    const resolvedColor = colorObj ? colorObj.name : 'Warm Cream';
    const resolvedHex = colorObj ? colorObj.hex : '#FFF9F3';
    const resolvedSize =
      (reqItem.selectedSize && String(reqItem.selectedSize).trim()) ||
      product.sizes?.[0] ||
      'One Size';

    subtotal += product.price * qty;
    resolvedItems.push({
      key: `${product.id}__${resolvedColor.toLowerCase()}__${resolvedSize.toLowerCase()}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      selectedColor: resolvedColor,
      selectedColorHex: resolvedHex,
      selectedSize: resolvedSize,
      quantity: qty,
      motif: product.motif,
      primaryImage: product.primaryImage,
    });
  }

  const deliveryFee =
    subtotal >= STORE_CONFIG.freeShippingThreshold
      ? 0
      : STORE_CONFIG.standardDeliveryFee;
  const total = subtotal + deliveryFee;

  return { items: resolvedItems, subtotal, deliveryFee, total };
}

export function createOrderRecord(
  db: DatabaseSync,
  customer: CheckoutDetails,
  requestedItems: RequestedOrderItem[],
  paymentMethod: 'Cash on Delivery' | 'WhatsApp Order' = 'Cash on Delivery'
): OrderRecord {
  const { items, subtotal, deliveryFee, total } = computeAuthoritativeOrder(
    db,
    requestedItems
  );

  let orderNumber = '';
  for (let i = 0; i < 6; i++) {
    const candidate = `FK-${Math.floor(1000 + Math.random() * 9000)}`;
    const exists = db
      .prepare('SELECT 1 FROM orders WHERE order_number = ?')
      .get(candidate);
    if (!exists) {
      orderNumber = candidate;
      break;
    }
  }
  if (!orderNumber) {
    orderNumber = `FK-${Date.now().toString().slice(-6)}`;
  }

  db.prepare(`
    INSERT INTO orders (
      order_number, full_name, phone, email, city, address, notes,
      items_json, subtotal, delivery_fee, total, payment_method, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending')
  `).run(
    orderNumber,
    customer.fullName.trim(),
    customer.phone.trim(),
    customer.email.trim(),
    customer.city.trim(),
    customer.address.trim(),
    (customer.notes || '').trim(),
    JSON.stringify(items),
    subtotal,
    deliveryFee,
    total,
    paymentMethod
  );

  return getOrderByNumber(db, orderNumber)!;
}

function mapOrderRow(row: OrderRow): OrderRecord {
  let items: CartItem[] = [];
  try {
    items = JSON.parse(row.items_json) as CartItem[];
  } catch {
    items = [];
  }
  return {
    orderNumber: row.order_number,
    customer: {
      fullName: row.full_name,
      phone: row.phone,
      email: row.email,
      city: row.city,
      address: row.address,
      notes: row.notes,
    },
    items,
    subtotal: row.subtotal,
    deliveryFee: row.delivery_fee,
    total: row.total,
    paymentMethod: row.payment_method as 'Cash on Delivery' | 'WhatsApp Order',
    status: row.status as OrderStatus,
    createdAt: row.created_at,
  };
}

export function getOrderByNumber(
  db: DatabaseSync,
  orderNumber: string
): OrderRecord | null {
  const row = db
    .prepare('SELECT * FROM orders WHERE order_number = ?')
    .get(orderNumber) as unknown as OrderRow | undefined;
  return row ? mapOrderRow(row) : null;
}

export function listOrders(db: DatabaseSync): OrderRecord[] {
  const rows = db
    .prepare('SELECT * FROM orders ORDER BY created_at DESC, rowid DESC')
    .all() as unknown as OrderRow[];
  return rows.map(mapOrderRow);
}

export function updateOrderStatus(
  db: DatabaseSync,
  orderNumber: string,
  status: OrderStatus
): OrderRecord | null {
  const info = db
    .prepare('UPDATE orders SET status = ? WHERE order_number = ?')
    .run(status, orderNumber);
  if (Number(info.changes) === 0) return null;
  return getOrderByNumber(db, orderNumber);
}

export function createInquiryRecord(
  db: DatabaseSync,
  input: { name: string; email: string; topic: string; message: string }
): InquiryRecord {
  const info = db
    .prepare(
      'INSERT INTO inquiries (name, email, topic, message, status) VALUES (?, ?, ?, ?, ?)'
    )
    .run(
      input.name.trim(),
      input.email.trim(),
      input.topic.trim() || 'General Inquiry',
      input.message.trim(),
      'New'
    );
  const row = db
    .prepare('SELECT * FROM inquiries WHERE id = ?')
    .get(Number(info.lastInsertRowid)) as unknown as InquiryRow;
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    topic: row.topic,
    message: row.message,
    status: row.status as InquiryStatus,
    createdAt: row.created_at,
  };
}

export function listInquiries(db: DatabaseSync): InquiryRecord[] {
  const rows = db
    .prepare('SELECT * FROM inquiries ORDER BY id DESC')
    .all() as unknown as InquiryRow[];
  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    topic: row.topic,
    message: row.message,
    status: row.status as InquiryStatus,
    createdAt: row.created_at,
  }));
}

export function updateInquiryStatus(
  db: DatabaseSync,
  id: number,
  status: InquiryStatus
): InquiryRecord | null {
  const info = db
    .prepare('UPDATE inquiries SET status = ? WHERE id = ?')
    .run(status, id);
  if (Number(info.changes) === 0) return null;
  const row = db
    .prepare('SELECT * FROM inquiries WHERE id = ?')
    .get(id) as unknown as InquiryRow;
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    topic: row.topic,
    message: row.message,
    status: row.status as InquiryStatus,
    createdAt: row.created_at,
  };
}

export function getSetting(db: DatabaseSync, key: string): string | null {
  const row = db
    .prepare('SELECT value FROM settings WHERE key = ?')
    .get(key) as unknown as { value: string } | undefined;
  return row ? row.value : null;
}

export function setSettingIfAbsent(
  db: DatabaseSync,
  key: string,
  value: string
): boolean {
  const info = db
    .prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)')
    .run(key, value);
  return Number(info.changes) > 0;
}
