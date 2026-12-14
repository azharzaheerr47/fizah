import crypto from 'node:crypto';
import mongoose from 'mongoose';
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
  ReviewRecord,
  ReviewStatus,
  WebsiteSettingsRecord,
} from '../../src/types/shop.ts';
import { normalizeCheckoutDetails } from '../../src/utils/shopLogic.ts';
import {
  buildDefaultCategories,
  buildDefaultCollections,
  buildDefaultWebsiteSettings,
} from '../defaults.ts';
import {
  AdminActivityLogModel,
  AdminModel,
  CategoryModel,
  CollectionModel,
  CouponModel,
  CustomOrderModel,
  CustomerModel,
  InquiryModel,
  InventoryTransactionModel,
  OrderItemModel,
  OrderModel,
  ProductImageModel,
  ProductModel,
  ReviewModel,
  SessionModel,
  WebsiteSettingModel,
} from '../models/index.ts';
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

function mapAdminDoc(doc: Record<string, unknown>): AdminRecordInternal {
  return {
    id: String(doc._id),
    email: String(doc.email),
    name: String(doc.name || 'Studio Admin'),
    role: 'ADMIN',
    passwordHash: String(doc.passwordHash),
    mustChangePassword: Boolean(doc.mustChangePassword),
    failedLoginAttempts: Number(doc.failedLoginAttempts || 0),
    lockedUntil: doc.lockedUntil ? new Date(String(doc.lockedUntil)).toISOString() : null,
    resetTokenHash: doc.resetTokenHash ? String(doc.resetTokenHash) : null,
    resetTokenExpiresAt: doc.resetTokenExpiresAt
      ? new Date(String(doc.resetTokenExpiresAt)).toISOString()
      : null,
    lastLoginAt: doc.lastLoginAt ? new Date(String(doc.lastLoginAt)).toISOString() : undefined,
  };
}

function mapProductDoc(doc: Record<string, unknown>): Product {
  return {
    id: String(doc.id),
    slug: String(doc.slug),
    sku: doc.sku ? String(doc.sku) : undefined,
    name: String(doc.name),
    category: String(doc.category),
    categoryLabel: String(doc.categoryLabel),
    collection: String(doc.collectionSlug),
    collectionLabel: String(doc.collectionLabel),
    price: Number(doc.price),
    discountPrice: typeof doc.discountPrice === 'number' ? doc.discountPrice : undefined,
    shortDescription: String(doc.shortDescription),
    description: String(doc.description),
    colors: Array.isArray(doc.colors) ? doc.colors : [{ name: 'Warm Cream', hex: '#FFF9F3' }],
    sizes: Array.isArray(doc.sizes) ? doc.sizes : ['One Size'],
    tags: Array.isArray(doc.tags) ? doc.tags : [],
    motif: String(doc.motif) as Product['motif'],
    primaryImage: doc.primaryImage ? String(doc.primaryImage) : undefined,
    secondaryLifestyleImage: doc.secondaryLifestyleImage
      ? String(doc.secondaryLifestyleImage)
      : undefined,
    galleryImages: Array.isArray(doc.galleryImages) ? doc.galleryImages : [],
    preparationTime: String(doc.preparationTime || '3–5 business days'),
    yarnMaterial: String(doc.yarnMaterial || '100% Combed Milk Cotton'),
    careInstructions: String(doc.careInstructions || 'Hand wash cold; dry flat.'),
    isFeatured: Boolean(doc.isFeatured),
    isBestSeller: Boolean(doc.isBestSeller),
    isNewArrival: Boolean(doc.isNewArrival),
    published: doc.published !== false,
    stockQty: typeof doc.stockQty === 'number' ? doc.stockQty : 12,
    lowStockThreshold: typeof doc.lowStockThreshold === 'number' ? doc.lowStockThreshold : 3,
    dimensions: doc.dimensions ? String(doc.dimensions) : undefined,
    inStock: Boolean(doc.inStock) && (typeof doc.stockQty !== 'number' || doc.stockQty > 0),
    createdAt: doc.createdAt ? new Date(String(doc.createdAt)).toISOString() : undefined,
  };
}

function mapOrderDoc(doc: Record<string, unknown>): OrderRecord {
  const c = (doc.customer || {}) as Record<string, unknown>;
  const primaryPhone = String(doc.primaryPhone || c.primaryPhone || c.phone || '');
  const whatsappPhone = String(doc.whatsappPhone || c.whatsappPhone || primaryPhone);
  const contactPreference = (String(
    doc.contactPreference || c.contactPreference || 'WhatsApp'
  ) as ContactPreference);
  const deliveryAddress = String(doc.deliveryAddress || c.deliveryAddress || c.address || '');
  const additionalInstructions = String(
    doc.additionalInstructions ?? c.additionalInstructions ?? c.notes ?? ''
  );
  const fullName = String(doc.customerName || c.fullName || '');
  const email = String(doc.email || c.email || '');
  const city = String(doc.city || c.city || '');
  const status = String(doc.status || 'PENDING_CONFIRMATION') as OrderStatus;
  const paymentMethod: PaymentMethodType =
    doc.paymentMethod === 'Bank Transfer'
      ? 'Bank Transfer'
      : doc.paymentMethod === 'WhatsApp Order'
      ? 'WhatsApp Order'
      : 'Cash on Delivery';
  const paymentStatus: PaymentStatus = (String(
    doc.paymentStatus || (paymentMethod === 'Bank Transfer' ? 'PENDING_VERIFICATION' : 'UNPAID')
  ) as PaymentStatus);

  const rawItems = Array.isArray(doc.items) ? (doc.items as Record<string, unknown>[]) : [];
  const items: CartItem[] = rawItems.map((it) => {
    const unitPrice = Number(it.unitPrice ?? it.price ?? 0);
    const qty = Number(it.quantity ?? 1);
    return {
      key: String(it.key || ''),
      productId: String(it.productId || ''),
      name: String(it.productName || it.name || ''),
      price: unitPrice,
      unitPrice,
      lineTotal: Number(it.lineTotal ?? unitPrice * qty),
      selectedColor: String(it.selectedColor || ''),
      selectedColorHex: String(it.selectedColorHex || '#FFF9F3'),
      selectedSize: String(it.selectedSize || 'One Size'),
      quantity: qty,
      motif: String(it.motif || 'daisy-tote') as CartItem['motif'],
      primaryImage: it.primaryImage
        ? String(it.primaryImage)
        : it.productImage
        ? String(it.productImage)
        : undefined,
    };
  });

  const statusHistory: OrderStatusHistoryEntry[] = Array.isArray(doc.statusHistory)
    ? (doc.statusHistory as Record<string, unknown>[]).map((h) => ({
        status: String(h.status || status) as OrderStatus,
        note: h.note ? String(h.note) : undefined,
        updatedBy: h.updatedBy ? String(h.updatedBy) : undefined,
        updatedAt: String(h.updatedAt || new Date().toISOString()),
      }))
    : [];

  return {
    orderNumber: String(doc.orderNumber),
    orderId: String(doc.orderNumber),
    customer: {
      fullName,
      phone: primaryPhone,
      primaryPhone,
      whatsappPhone,
      sameAsPrimaryForWhatsapp:
        typeof c.sameAsPrimaryForWhatsapp === 'boolean'
          ? c.sameAsPrimaryForWhatsapp
          : whatsappPhone === primaryPhone,
      contactPreference,
      email,
      city,
      address: deliveryAddress,
      deliveryAddress,
      notes: additionalInstructions,
      additionalInstructions,
    },
    customerName: fullName,
    email,
    primaryPhone,
    whatsappPhone,
    contactPreference,
    contactVerificationStatus: (String(
      doc.contactVerificationStatus || 'UNVERIFIED'
    ) as ContactVerificationStatus),
    city,
    deliveryAddress,
    additionalInstructions,
    items,
    subtotal: Number(doc.subtotal || 0),
    discountAmount: Number(doc.discountAmount || 0),
    couponCode: doc.couponCode ? String(doc.couponCode) : undefined,
    deliveryFee: Number(doc.deliveryFee || 0),
    deliveryCharges: Number(doc.deliveryFee || 0),
    total: Number(doc.total || 0),
    totalAmount: Number(doc.total || 0),
    paymentMethod,
    paymentStatus,
    status,
    orderStatus: status,
    adminNote: doc.adminNote ? String(doc.adminNote) : '',
    statusHistory,
    trackingNumber: doc.trackingNumber ? String(doc.trackingNumber) : undefined,
    courierName: doc.courierName ? String(doc.courierName) : undefined,
    estimatedDelivery: doc.estimatedDelivery ? String(doc.estimatedDelivery) : undefined,
    createdAt: doc.createdAt
      ? new Date(String(doc.createdAt)).toISOString()
      : new Date().toISOString(),
    updatedAt: doc.updatedAt
      ? new Date(String(doc.updatedAt)).toISOString()
      : undefined,
  };
}

export class MongoStore implements StoreRepository {
  readonly engine = 'mongodb' as const;

  static async connectAndInit(mongoUri: string): Promise<MongoStore> {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
    });
    const store = new MongoStore();
    await store.seedDefaultsIfEmpty();
    return store;
  }

  private async seedDefaultsIfEmpty(): Promise<void> {
    const catCount = await CategoryModel.countDocuments();
    if (catCount === 0) {
      await CategoryModel.insertMany(buildDefaultCategories());
    }

    const colCount = await CollectionModel.countDocuments();
    if (colCount === 0) {
      await CollectionModel.insertMany(buildDefaultCollections());
    }

    const prodCount = await ProductModel.countDocuments();
    if (prodCount === 0) {
      await ProductModel.insertMany(
        PRODUCTS.map((p, idx) => ({
          id: p.id,
          slug: p.slug,
          sku: `FK-${String(1001 + idx)}`,
          name: p.name,
          category: p.category,
          categoryLabel: p.categoryLabel,
          collectionSlug: p.collection,
          collectionLabel: p.collectionLabel,
          price: p.price,
          shortDescription: p.shortDescription,
          description: p.description,
          colors: p.colors,
          sizes: p.sizes || ['One Size'],
          tags: [p.categoryLabel, p.collectionLabel],
          motif: p.motif,
          primaryImage: p.primaryImage,
          secondaryLifestyleImage: p.secondaryLifestyleImage,
          galleryImages: p.primaryImage ? [{ url: p.primaryImage }] : [],
          preparationTime: p.preparationTime,
          yarnMaterial: p.yarnMaterial,
          careInstructions: p.careInstructions,
          isFeatured: Boolean(p.isBestSeller),
          isBestSeller: Boolean(p.isBestSeller),
          isNewArrival: Boolean(p.isNewArrival),
          published: true,
          stockQty: 12,
          lowStockThreshold: 3,
          dimensions: p.dimensions,
          inStock: true,
        }))
      );
    }

    const settingDoc = await WebsiteSettingModel.findOne({ key: 'store_config' }).lean();
    if (!settingDoc) {
      await WebsiteSettingModel.create({
        key: 'store_config',
        data: buildDefaultWebsiteSettings(),
      });
    }
  }

  async countAdmins(): Promise<number> {
    return AdminModel.countDocuments();
  }

  async getAdminByEmail(email: string): Promise<AdminRecordInternal | null> {
    const doc = await AdminModel.findOne({ email: email.trim().toLowerCase() }).lean();
    return doc ? mapAdminDoc(doc as unknown as Record<string, unknown>) : null;
  }

  async getAdminById(id: string): Promise<AdminRecordInternal | null> {
    if (!mongoose.isValidObjectId(id)) return null;
    const doc = await AdminModel.findById(id).lean();
    return doc ? mapAdminDoc(doc as unknown as Record<string, unknown>) : null;
  }

  async createInitialAdmin(input: {
    email: string;
    name: string;
    passwordHash: string;
    mustChangePassword: boolean;
  }): Promise<AdminRecordInternal> {
    const created = await AdminModel.create({
      email: input.email.trim().toLowerCase(),
      name: input.name.trim() || 'FIZAH.KNITS Admin',
      passwordHash: input.passwordHash,
      role: 'ADMIN',
      mustChangePassword: input.mustChangePassword,
    });
    return mapAdminDoc(created.toObject() as unknown as Record<string, unknown>);
  }

  async updateAdminLoginState(
    id: string,
    patch: Partial<{
      failedLoginAttempts: number;
      lockedUntil: string | null;
      lastLoginAt: string | null;
    }>
  ): Promise<void> {
    const update: Record<string, unknown> = {};
    if (patch.failedLoginAttempts !== undefined) {
      update.failedLoginAttempts = patch.failedLoginAttempts;
    }
    if (patch.lockedUntil !== undefined) {
      update.lockedUntil = patch.lockedUntil ? new Date(patch.lockedUntil) : null;
    }
    if (patch.lastLoginAt !== undefined) {
      update.lastLoginAt = patch.lastLoginAt ? new Date(patch.lastLoginAt) : null;
    }
    await AdminModel.updateOne({ _id: id }, { $set: update });
  }

  async updateAdminPassword(
    id: string,
    passwordHash: string,
    mustChangePassword: boolean
  ): Promise<void> {
    await AdminModel.updateOne(
      { _id: id },
      {
        $set: {
          passwordHash,
          mustChangePassword,
          failedLoginAttempts: 0,
          lockedUntil: null,
        },
      }
    );
  }

  async setAdminResetToken(
    email: string,
    tokenHash: string,
    expiresAt: string
  ): Promise<boolean> {
    const res = await AdminModel.updateOne(
      { email: email.trim().toLowerCase() },
      { $set: { resetTokenHash: tokenHash, resetTokenExpiresAt: new Date(expiresAt) } }
    );
    return res.matchedCount > 0;
  }

  async consumeAdminResetToken(
    email: string,
    tokenHash: string,
    newPasswordHash: string
  ): Promise<boolean> {
    const res = await AdminModel.updateOne(
      {
        email: email.trim().toLowerCase(),
        resetTokenHash: tokenHash,
        resetTokenExpiresAt: { $gt: new Date() },
      },
      {
        $set: {
          passwordHash: newPasswordHash,
          mustChangePassword: false,
          resetTokenHash: null,
          resetTokenExpiresAt: null,
          failedLoginAttempts: 0,
          lockedUntil: null,
        },
      }
    );
    return res.modifiedCount > 0;
  }

  async createSession(input: {
    sessionId: string;
    adminId: string;
    expiresAt: string;
    rememberMe: boolean;
  }): Promise<void> {
    await SessionModel.create({
      sessionId: input.sessionId,
      adminId: input.adminId,
      expiresAt: new Date(input.expiresAt),
      rememberMe: input.rememberMe,
      revokedAt: null,
    });
  }

  async isSessionActive(sessionId: string): Promise<boolean> {
    const doc = await SessionModel.findOne({
      sessionId,
      revokedAt: null,
      expiresAt: { $gt: new Date() },
    }).lean();
    return Boolean(doc);
  }

  async revokeSession(sessionId: string): Promise<void> {
    await SessionModel.updateOne(
      { sessionId },
      { $set: { revokedAt: new Date() } }
    );
  }

  async revokeAllSessionsForAdmin(adminId: string): Promise<void> {
    await SessionModel.updateMany(
      { adminId, revokedAt: null },
      { $set: { revokedAt: new Date() } }
    );
  }

  async logActivity(input: {
    adminId: string;
    adminEmail: string;
    action: string;
    recordId?: string;
    metadata?: string;
    ipAddress?: string;
  }): Promise<void> {
    await AdminActivityLogModel.create({
      adminId: input.adminId,
      adminEmail: input.adminEmail,
      action: input.action,
      recordId: input.recordId,
      metadata: input.metadata,
      ipAddress: input.ipAddress,
    });
  }

  async listActivityLogs(limit = 60): Promise<AdminActivityLogRecord[]> {
    const docs = await AdminActivityLogModel.find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();
    return docs.map((d) => ({
      id: String(d._id),
      adminId: String(d.adminId),
      adminEmail: String(d.adminEmail),
      action: String(d.action),
      recordId: d.recordId ? String(d.recordId) : undefined,
      metadata: d.metadata ? String(d.metadata) : undefined,
      ipAddress: d.ipAddress ? String(d.ipAddress) : undefined,
      createdAt: new Date(String(d.createdAt)).toISOString(),
    }));
  }

  async listCategories(includeHidden = false): Promise<CategoryRecord[]> {
    const query = includeHidden ? {} : { visible: true };
    const docs = await CategoryModel.find(query).sort({ sortOrder: 1, name: 1 }).lean();
    return docs.map((d) => ({
      id: String(d.id),
      slug: String(d.slug),
      name: String(d.name),
      subtitle: String(d.subtitle || ''),
      description: String(d.description || ''),
      motif: String(d.motif || 'daisy-tote') as CategoryRecord['motif'],
      accentHex: String(d.accentHex || '#C58F9D'),
      image: d.image ? String(d.image) : undefined,
      cloudinaryPublicId: d.cloudinaryPublicId ? String(d.cloudinaryPublicId) : undefined,
      visible: d.visible !== false,
      sortOrder: Number(d.sortOrder || 0),
    }));
  }

  async upsertCategory(
    input: Partial<CategoryRecord> & { name: string }
  ): Promise<CategoryRecord> {
    const id = (input.id || slugify(input.name)).trim();
    const doc = await CategoryModel.findOneAndUpdate(
      { id },
      {
        $set: {
          id,
          slug: id,
          name: input.name.trim(),
          subtitle: (input.subtitle || input.description || '').trim(),
          description: (input.description || input.subtitle || '').trim(),
          motif: input.motif || 'daisy-tote',
          accentHex: input.accentHex || '#C58F9D',
          image: input.image || undefined,
          cloudinaryPublicId: input.cloudinaryPublicId || undefined,
          visible: input.visible !== false,
          sortOrder: Number(input.sortOrder ?? 0),
        },
      },
      { new: true, upsert: true }
    ).lean();
    const d = doc as unknown as Record<string, unknown>;
    return {
      id: String(d.id),
      slug: String(d.slug),
      name: String(d.name),
      subtitle: String(d.subtitle || ''),
      description: String(d.description || ''),
      motif: String(d.motif) as CategoryRecord['motif'],
      accentHex: String(d.accentHex),
      image: d.image ? String(d.image) : undefined,
      cloudinaryPublicId: d.cloudinaryPublicId ? String(d.cloudinaryPublicId) : undefined,
      visible: d.visible !== false,
      sortOrder: Number(d.sortOrder || 0),
    };
  }

  async deleteCategory(id: string): Promise<boolean> {
    const res = await CategoryModel.deleteOne({ id });
    return res.deletedCount > 0;
  }

  async listCollections(includeHidden = false): Promise<CollectionRecord[]> {
    const query = includeHidden ? {} : { visible: true };
    const docs = await CollectionModel.find(query).sort({ sortOrder: 1, name: 1 }).lean();
    return docs.map((d) => ({
      id: String(d.id),
      slug: String(d.slug),
      name: String(d.name),
      description: String(d.description || ''),
      accentHex: String(d.accentHex || '#DCD2F0'),
      coverImage: d.coverImage ? String(d.coverImage) : undefined,
      cloudinaryPublicId: d.cloudinaryPublicId ? String(d.cloudinaryPublicId) : undefined,
      visible: d.visible !== false,
      sortOrder: Number(d.sortOrder || 0),
    }));
  }

  async upsertCollection(
    input: Partial<CollectionRecord> & { name: string }
  ): Promise<CollectionRecord> {
    const id = (input.id || slugify(input.name)).trim();
    const doc = await CollectionModel.findOneAndUpdate(
      { id },
      {
        $set: {
          id,
          slug: id,
          name: input.name.trim(),
          description: (input.description || '').trim(),
          accentHex: input.accentHex || '#DCD2F0',
          coverImage: input.coverImage || undefined,
          cloudinaryPublicId: input.cloudinaryPublicId || undefined,
          visible: input.visible !== false,
          sortOrder: Number(input.sortOrder ?? 0),
        },
      },
      { new: true, upsert: true }
    ).lean();
    const d = doc as unknown as Record<string, unknown>;
    return {
      id: String(d.id),
      slug: String(d.slug),
      name: String(d.name),
      description: String(d.description || ''),
      accentHex: String(d.accentHex),
      coverImage: d.coverImage ? String(d.coverImage) : undefined,
      cloudinaryPublicId: d.cloudinaryPublicId ? String(d.cloudinaryPublicId) : undefined,
      visible: d.visible !== false,
      sortOrder: Number(d.sortOrder || 0),
    };
  }

  async deleteCollection(id: string): Promise<boolean> {
    const res = await CollectionModel.deleteOne({ id });
    return res.deletedCount > 0;
  }

  async listProducts(includeDrafts = false): Promise<Product[]> {
    const query = includeDrafts ? {} : { published: { $ne: false } };
    const docs = await ProductModel.find(query)
      .sort({ isBestSeller: -1, createdAt: -1 })
      .lean();
    return docs.map((d) => mapProductDoc(d as unknown as Record<string, unknown>));
  }

  async getProductById(id: string): Promise<Product | null> {
    const doc = await ProductModel.findOne({ id }).lean();
    return doc ? mapProductDoc(doc as unknown as Record<string, unknown>) : null;
  }

  async createProduct(
    input: Partial<Product> & { name: string; price: number; shortDescription: string }
  ): Promise<Product> {
    const baseSlug = slugify(input.name);
    const id = input.id?.trim() || `${baseSlug}-${Date.now().toString(36)}`;
    const stockQty = Math.max(0, Math.round(Number(input.stockQty ?? 12)));
    const created = await ProductModel.create({
      id,
      slug: baseSlug,
      sku: input.sku?.trim() || `FK-${Date.now().toString().slice(-4)}`,
      name: input.name.trim(),
      category: input.category || 'accessories',
      categoryLabel: input.categoryLabel || 'Crochet Accessories',
      collectionSlug: input.collection || 'crochet-accessories',
      collectionLabel: input.collectionLabel || 'Crochet Accessories',
      price: Math.max(100, Math.round(input.price)),
      discountPrice:
        typeof input.discountPrice === 'number' && input.discountPrice > 0
          ? Math.round(input.discountPrice)
          : undefined,
      shortDescription: input.shortDescription.trim(),
      description: (input.description || input.shortDescription).trim(),
      colors: input.colors?.length ? input.colors : [{ name: 'Dusty Rose', hex: '#C58F9D' }],
      sizes: input.sizes?.length ? input.sizes : ['One Size'],
      tags: input.tags || [],
      motif: input.motif || 'hair-bow',
      primaryImage: input.primaryImage || input.galleryImages?.[0]?.url,
      secondaryLifestyleImage: input.secondaryLifestyleImage,
      galleryImages:
        input.galleryImages?.length
          ? input.galleryImages
          : input.primaryImage
          ? [{ url: input.primaryImage }]
          : [],
      preparationTime: input.preparationTime || '3–5 business days',
      yarnMaterial: input.yarnMaterial || '100% Combed Milk Cotton',
      careInstructions: input.careInstructions || 'Hand wash cold; dry flat.',
      isFeatured: Boolean(input.isFeatured),
      isBestSeller: Boolean(input.isBestSeller),
      isNewArrival: input.isNewArrival !== false,
      published: input.published !== false,
      stockQty,
      lowStockThreshold: Math.max(0, Math.round(Number(input.lowStockThreshold ?? 3))),
      dimensions: input.dimensions,
      inStock: stockQty > 0 && input.inStock !== false,
    });
    return mapProductDoc(created.toObject() as unknown as Record<string, unknown>);
  }

  async updateProduct(id: string, patch: Partial<Product>): Promise<Product | null> {
    const update: Record<string, unknown> = {};
    if (patch.name !== undefined) update.name = patch.name.trim();
    if (patch.sku !== undefined) update.sku = patch.sku.trim();
    if (patch.category !== undefined) update.category = patch.category;
    if (patch.categoryLabel !== undefined) update.categoryLabel = patch.categoryLabel;
    if (patch.collection !== undefined) update.collectionSlug = patch.collection;
    if (patch.collectionLabel !== undefined) update.collectionLabel = patch.collectionLabel;
    if (patch.price !== undefined) update.price = Math.max(100, Math.round(patch.price));
    if (patch.discountPrice !== undefined) {
      update.discountPrice =
        patch.discountPrice && patch.discountPrice > 0
          ? Math.round(patch.discountPrice)
          : null;
    }
    if (patch.shortDescription !== undefined) {
      update.shortDescription = patch.shortDescription.trim();
    }
    if (patch.description !== undefined) update.description = patch.description.trim();
    if (patch.colors !== undefined) update.colors = patch.colors;
    if (patch.sizes !== undefined) update.sizes = patch.sizes;
    if (patch.tags !== undefined) update.tags = patch.tags;
    if (patch.primaryImage !== undefined) update.primaryImage = patch.primaryImage;
    if (patch.galleryImages !== undefined) update.galleryImages = patch.galleryImages;
    if (patch.preparationTime !== undefined) update.preparationTime = patch.preparationTime;
    if (patch.yarnMaterial !== undefined) update.yarnMaterial = patch.yarnMaterial;
    if (patch.careInstructions !== undefined) update.careInstructions = patch.careInstructions;
    if (patch.isFeatured !== undefined) update.isFeatured = patch.isFeatured;
    if (patch.isBestSeller !== undefined) update.isBestSeller = patch.isBestSeller;
    if (patch.isNewArrival !== undefined) update.isNewArrival = patch.isNewArrival;
    if (patch.published !== undefined) update.published = patch.published;
    if (patch.lowStockThreshold !== undefined) {
      update.lowStockThreshold = Math.max(0, Math.round(patch.lowStockThreshold));
    }
    if (patch.stockQty !== undefined) {
      const qty = Math.max(0, Math.round(patch.stockQty));
      update.stockQty = qty;
      update.inStock = qty > 0;
    } else if (patch.inStock !== undefined) {
      update.inStock = patch.inStock;
    }

    const doc = await ProductModel.findOneAndUpdate(
      { id },
      { $set: update },
      { new: true }
    ).lean();
    return doc ? mapProductDoc(doc as unknown as Record<string, unknown>) : null;
  }

  async deleteProduct(id: string): Promise<boolean> {
    const res = await ProductModel.deleteOne({ id });
    return res.deletedCount > 0;
  }

  async bulkDeleteProducts(ids: string[]): Promise<number> {
    if (!ids.length) return 0;
    const res = await ProductModel.deleteMany({ id: { $in: ids } });
    return res.deletedCount || 0;
  }

  async adjustInventory(input: {
    productId: string;
    delta: number;
    reason: string;
    orderNumber?: string;
    adminEmail?: string;
  }): Promise<Product | null> {
    const prod = await ProductModel.findOne({ id: input.productId });
    if (!prod) return null;
    const prevQty = Number(prod.stockQty ?? 0);
    const nextQty = Math.max(0, prevQty + Math.round(input.delta));
    prod.stockQty = nextQty;
    prod.inStock = nextQty > 0;
    await prod.save();

    await InventoryTransactionModel.create({
      productId: prod.id,
      productName: prod.name,
      change: nextQty - prevQty,
      previousQty: prevQty,
      newQty: nextQty,
      reason: input.reason,
      orderNumber: input.orderNumber,
      adminEmail: input.adminEmail,
    });
    return mapProductDoc(prod.toObject() as unknown as Record<string, unknown>);
  }

  async listInventoryTransactions(limit = 80): Promise<InventoryTransactionRecord[]> {
    const docs = await InventoryTransactionModel.find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();
    return docs.map((d) => ({
      id: String(d._id),
      productId: String(d.productId),
      productName: String(d.productName),
      change: Number(d.change),
      previousQty: Number(d.previousQty),
      newQty: Number(d.newQty),
      reason: String(d.reason),
      orderNumber: d.orderNumber ? String(d.orderNumber) : undefined,
      adminEmail: d.adminEmail ? String(d.adminEmail) : undefined,
      createdAt: new Date(String(d.createdAt)).toISOString(),
    }));
  }

  async createOrder(input: {
    customer: CheckoutDetails;
    items: RequestedOrderItem[];
    paymentMethod: PaymentMethodType;
    couponCode?: string;
    idempotencyKey?: string;
  }): Promise<OrderRecord> {
    const cleanIdempotencyKey = input.idempotencyKey?.trim() || undefined;
    if (cleanIdempotencyKey) {
      const existingOrder = await OrderModel.findOne({
        idempotencyKey: cleanIdempotencyKey,
      }).lean();
      if (existingOrder) {
        return mapOrderDoc(existingOrder as unknown as Record<string, unknown>);
      }
    }

    const settings = await this.getSettings();
    if (!settings.storeAvailable) {
      throw new Error('Our boutique is temporarily paused for new orders. Please check back shortly.');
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

    const session = await mongoose.startSession();
    let createdOrderDoc: Record<string, unknown> | null = null;

    const executeOrder = async (useSession: mongoose.ClientSession | null) => {
      const resolvedItems: CartItem[] = [];
      const decremented: { productId: string; qty: number }[] = [];
      let subtotal = 0;

      try {
        for (const reqItem of input.items) {
          const qty = Math.max(1, Math.min(50, Math.floor(Number(reqItem.quantity) || 0)));
          const productId = String(reqItem.productId || '').trim();
          const currentProd = await ProductModel.findOne({ id: productId }).session(useSession).lean();
          if (!currentProd || (currentProd as Record<string, unknown>).published === false) {
            throw new Error(`Product unavailable: ${productId}`);
          }

          // Atomic conditional decrement to guarantee stock never drops below zero
          const prevProdDoc = await ProductModel.findOneAndUpdate(
            {
              id: productId,
              published: { $ne: false },
              inStock: true,
              stockQty: { $gte: qty },
            },
            { $inc: { stockQty: -qty } },
            { new: false, ...(useSession ? { session: useSession } : {}) }
          );

          if (!prevProdDoc) {
            const latestStock = Number((currentProd as Record<string, unknown>).stockQty ?? 0);
            throw new Error(
              `Insufficient stock for "${String((currentProd as Record<string, unknown>).name)}". Only ${latestStock} remaining.`
            );
          }

          decremented.push({ productId, qty });
          const currentStock = Number(prevProdDoc.stockQty ?? 0);
          const nextQty = Math.max(0, currentStock - qty);
          if (nextQty <= 0) {
            await ProductModel.updateOne(
              { id: productId, stockQty: { $lte: 0 } },
              { $set: { inStock: false, stockQty: 0 } },
              useSession ? { session: useSession } : undefined
            );
          }

          const unitPrice =
            typeof prevProdDoc.discountPrice === 'number' &&
            prevProdDoc.discountPrice > 0 &&
            prevProdDoc.discountPrice < prevProdDoc.price
              ? prevProdDoc.discountPrice
              : prevProdDoc.price;

          const colorObj =
            (prevProdDoc.colors as { name: string; hex: string }[]).find(
              (c) => c.name === reqItem.selectedColor
            ) || (prevProdDoc.colors as { name: string; hex: string }[])[0];

          const resolvedColor = colorObj ? colorObj.name : 'Warm Cream';
          const resolvedHex = colorObj ? colorObj.hex : '#FFF9F3';
          const resolvedSize =
            (reqItem.selectedSize && String(reqItem.selectedSize).trim()) ||
            prevProdDoc.sizes?.[0] ||
            'One Size';
          const lineTotal = unitPrice * qty;

          subtotal += lineTotal;
          resolvedItems.push({
            key: `${prevProdDoc.id}__${resolvedColor.toLowerCase()}__${resolvedSize.toLowerCase()}`,
            productId: prevProdDoc.id,
            name: prevProdDoc.name,
            price: unitPrice,
            unitPrice,
            lineTotal,
            selectedColor: resolvedColor,
            selectedColorHex: resolvedHex,
            selectedSize: resolvedSize,
            quantity: qty,
            motif: prevProdDoc.motif as CartItem['motif'],
            primaryImage: prevProdDoc.primaryImage || undefined,
          });

          await InventoryTransactionModel.create(
            [
              {
                productId: prevProdDoc.id,
                productName: prevProdDoc.name,
                change: -qty,
                previousQty: currentStock,
                newQty: nextQty,
                reason: 'Customer order placed',
              },
            ],
            useSession ? { session: useSession } : undefined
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
            await CouponModel.updateOne(
              { code: appliedCouponCode },
              { $inc: { usedCount: 1 } },
              useSession ? { session: useSession } : undefined
            );
          }
        }

        const subtotalAfterDiscount = Math.max(0, subtotal - discountAmount);
        const deliveryFee = resolveDeliveryFee(
          settings,
          subtotalAfterDiscount,
          normalizedCustomer.city
        );
        const total = subtotalAfterDiscount + deliveryFee;

        let orderNumber = generateSecureOrderNumber();
        const clash = await OrderModel.findOne({ orderNumber }).session(useSession).lean();
        if (clash) {
          orderNumber = generateSecureOrderNumber();
        }

        const nowIso = new Date().toISOString();
        const paymentStatus: PaymentStatus =
          input.paymentMethod === 'Bank Transfer' ? 'PENDING_VERIFICATION' : 'UNPAID';

        const customerDoc = await CustomerModel.findOneAndUpdate(
          { email: normalizedCustomer.email },
          {
            $set: {
              email: normalizedCustomer.email,
              fullName: normalizedCustomer.fullName,
              phone: primaryPhone,
              whatsappPhone,
              city: normalizedCustomer.city,
              address: deliveryAddress,
              lastOrderAt: new Date(),
            },
            $inc: { ordersCount: 1, totalSpent: total },
          },
          {
            upsert: true,
            new: true,
            ...(useSession ? { session: useSession } : {}),
          }
        );

        const [orderDoc] = await OrderModel.create(
          [
            {
              orderNumber,
              customerId: String(customerDoc._id),
              customerName: normalizedCustomer.fullName,
              email: normalizedCustomer.email,
              primaryPhone,
              whatsappPhone,
              contactPreference,
              contactVerificationStatus: 'UNVERIFIED',
              city: normalizedCustomer.city,
              deliveryAddress,
              additionalInstructions,
              customer: {
                fullName: normalizedCustomer.fullName,
                phone: primaryPhone,
                primaryPhone,
                whatsappPhone,
                sameAsPrimaryForWhatsapp:
                  normalizedCustomer.sameAsPrimaryForWhatsapp !== false,
                contactPreference,
                email: normalizedCustomer.email,
                city: normalizedCustomer.city,
                address: deliveryAddress,
                deliveryAddress,
                notes: additionalInstructions,
                additionalInstructions,
              },
              items: resolvedItems.map((it) => ({
                ...it,
                productName: it.name,
                productImage: it.primaryImage,
                unitPrice: it.unitPrice ?? it.price,
                lineTotal: it.lineTotal ?? it.price * it.quantity,
              })),
              subtotal,
              discountAmount,
              couponCode: appliedCouponCode,
              deliveryFee,
              total,
              paymentMethod: input.paymentMethod,
              paymentStatus,
              status: 'PENDING_CONFIRMATION',
              adminNote: '',
              statusHistory: [
                {
                  status: 'PENDING_CONFIRMATION',
                  note: 'Order received by FIZAH.KNITS',
                  updatedBy: 'customer',
                  updatedAt: nowIso,
                },
              ],
              ...(cleanIdempotencyKey ? { idempotencyKey: cleanIdempotencyKey } : {}),
              estimatedDelivery: settings.estimatedDeliveryText,
            },
          ],
          useSession ? { session: useSession } : undefined
        );

        await OrderItemModel.insertMany(
          resolvedItems.map((it) => ({
            orderNumber,
            productId: it.productId,
            name: it.name,
            price: it.price,
            selectedColor: it.selectedColor,
            selectedSize: it.selectedSize,
            quantity: it.quantity,
          })),
          useSession ? { session: useSession } : {}
        );

        createdOrderDoc = orderDoc.toObject() as unknown as Record<string, unknown>;
      } catch (err) {
        if (!useSession && decremented.length > 0) {
          for (const d of decremented) {
            await ProductModel.updateOne(
              { id: d.productId },
              { $inc: { stockQty: d.qty }, $set: { inStock: true } }
            ).catch(() => undefined);
          }
        }
        throw err;
      }
    };

    try {
      await session.withTransaction(async () => {
        await executeOrder(session);
      });
    } catch (txErr: unknown) {
      const errCode = (txErr as { code?: number })?.code;
      if (errCode === 11000 && cleanIdempotencyKey) {
        const existingOrder = await OrderModel.findOne({
          idempotencyKey: cleanIdempotencyKey,
        }).lean();
        if (existingOrder) {
          await session.endSession();
          return mapOrderDoc(existingOrder as unknown as Record<string, unknown>);
        }
      }
      const msg = txErr instanceof Error ? txErr.message : '';
      // Standalone MongoDB deployments do not support replica-set transactions
      if (msg.includes('Transaction numbers are only allowed') || msg.includes('replica set')) {
        await executeOrder(null);
      } else {
        throw txErr;
      }
    } finally {
      await session.endSession();
    }

    return mapOrderDoc(createdOrderDoc!);
  }

  async listOrders(): Promise<OrderRecord[]> {
    const docs = await OrderModel.find().sort({ createdAt: -1 }).lean();
    return docs.map((d) => mapOrderDoc(d as unknown as Record<string, unknown>));
  }

  async getOrderByNumber(orderNumber: string): Promise<OrderRecord | null> {
    const doc = await OrderModel.findOne({ orderNumber: orderNumber.trim().toUpperCase() }).lean();
    return doc ? mapOrderDoc(doc as unknown as Record<string, unknown>) : null;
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
    const order = await OrderModel.findOne({ orderNumber: orderNumber.trim().toUpperCase() });
    if (!order) return null;

    const nowIso = new Date().toISOString();
    const prevStatus = String(order.status || 'PENDING_CONFIRMATION') as OrderStatus;

    if (patch.status) {
      const cancellingOrRefunding =
        (patch.status === 'CANCELLED' || patch.status === 'REFUNDED') &&
        !order.stockRestored;

      if (cancellingOrRefunding) {
        for (const item of order.items as CartItem[]) {
          await this.adjustInventory({
            productId: item.productId,
            delta: item.quantity,
            reason: `Order ${orderNumber} ${patch.status.toLowerCase()}`,
            orderNumber,
            adminEmail,
          });
        }
        order.stockRestored = true;
      }
      order.status = patch.status;
    }

    if (patch.paymentStatus) order.paymentStatus = patch.paymentStatus;
    if (patch.adminNote !== undefined) order.adminNote = patch.adminNote;
    if (patch.trackingNumber !== undefined) order.trackingNumber = patch.trackingNumber;
    if (patch.courierName !== undefined) order.courierName = patch.courierName;
    if (patch.estimatedDelivery !== undefined) order.estimatedDelivery = patch.estimatedDelivery;

    if (patch.status && (patch.status !== prevStatus || patch.adminNote)) {
      const history = Array.isArray(order.statusHistory) ? order.statusHistory : [];
      history.push({
        status: patch.status,
        note: patch.adminNote || `Status updated to ${patch.status}`,
        updatedBy: adminEmail || 'admin',
        updatedAt: nowIso,
      });
      order.statusHistory = history;
    } else if (patch.adminNote !== undefined && !patch.status && patch.adminNote.trim()) {
      const history = Array.isArray(order.statusHistory) ? order.statusHistory : [];
      history.push({
        status: prevStatus,
        note: patch.adminNote.trim(),
        updatedBy: adminEmail || 'admin',
        updatedAt: nowIso,
      });
      order.statusHistory = history;
    }

    await order.save();
    return mapOrderDoc(order.toObject() as unknown as Record<string, unknown>);
  }

  async listCustomers(): Promise<CustomerRecord[]> {
    const docs = await CustomerModel.find().sort({ lastOrderAt: -1 }).lean();
    return docs.map((d) => ({
      id: String(d._id),
      email: String(d.email),
      fullName: String(d.fullName),
      phone: String(d.phone),
      whatsappPhone: d.whatsappPhone ? String(d.whatsappPhone) : String(d.phone),
      city: String(d.city),
      address: String(d.address),
      ordersCount: Number(d.ordersCount || 0),
      totalSpent: Number(d.totalSpent || 0),
      lastOrderAt: new Date(String(d.lastOrderAt)).toISOString(),
    }));
  }

  async getCustomerOrders(email: string): Promise<OrderRecord[]> {
    const docs = await OrderModel.find({
      'customer.email': email.trim().toLowerCase(),
    })
      .sort({ createdAt: -1 })
      .lean();
    return docs.map((d) => mapOrderDoc(d as unknown as Record<string, unknown>));
  }

  async listCoupons(): Promise<CouponRecord[]> {
    const docs = await CouponModel.find().sort({ createdAt: -1 }).lean();
    return docs.map((d) => ({
      id: String(d._id),
      code: String(d.code),
      discountType: d.discountType === 'fixed' ? 'fixed' : 'percentage',
      discountValue: Number(d.discountValue),
      minOrderAmount: Number(d.minOrderAmount || 0),
      maxDiscountAmount:
        typeof d.maxDiscountAmount === 'number' ? d.maxDiscountAmount : undefined,
      usageLimit: typeof d.usageLimit === 'number' ? d.usageLimit : undefined,
      usedCount: Number(d.usedCount || 0),
      expiresAt: d.expiresAt ? new Date(String(d.expiresAt)).toISOString() : undefined,
      enabled: d.enabled !== false,
      createdAt: new Date(String(d.createdAt)).toISOString(),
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
    const doc = await CouponModel.findOne({ code: code.trim().toUpperCase() }).lean();
    if (!doc) {
      return { valid: false, discountAmount: 0, reason: 'Coupon code not found.' };
    }
    const d = doc as unknown as Record<string, unknown>;
    const coupon: CouponRecord = {
      id: String(d._id),
      code: String(d.code),
      discountType: d.discountType === 'fixed' ? 'fixed' : 'percentage',
      discountValue: Number(d.discountValue),
      minOrderAmount: Number(d.minOrderAmount || 0),
      maxDiscountAmount:
        typeof d.maxDiscountAmount === 'number' ? d.maxDiscountAmount : undefined,
      usageLimit: typeof d.usageLimit === 'number' ? d.usageLimit : undefined,
      usedCount: Number(d.usedCount || 0),
      expiresAt: d.expiresAt ? new Date(String(d.expiresAt)).toISOString() : undefined,
      enabled: d.enabled !== false,
      createdAt: new Date(String(d.createdAt)).toISOString(),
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
    const doc = await CouponModel.findOneAndUpdate(
      { code },
      {
        $set: {
          code,
          discountType: input.discountType,
          discountValue: Math.max(1, Math.round(input.discountValue)),
          minOrderAmount: Math.max(0, Math.round(Number(input.minOrderAmount || 0))),
          maxDiscountAmount: input.maxDiscountAmount
            ? Math.round(input.maxDiscountAmount)
            : undefined,
          usageLimit: input.usageLimit ? Math.round(input.usageLimit) : undefined,
          expiresAt: input.expiresAt ? new Date(input.expiresAt) : undefined,
          enabled: input.enabled !== false,
        },
      },
      { new: true, upsert: true }
    ).lean();
    const d = doc as unknown as Record<string, unknown>;
    return {
      id: String(d._id),
      code: String(d.code),
      discountType: d.discountType === 'fixed' ? 'fixed' : 'percentage',
      discountValue: Number(d.discountValue),
      minOrderAmount: Number(d.minOrderAmount || 0),
      maxDiscountAmount:
        typeof d.maxDiscountAmount === 'number' ? d.maxDiscountAmount : undefined,
      usageLimit: typeof d.usageLimit === 'number' ? d.usageLimit : undefined,
      usedCount: Number(d.usedCount || 0),
      expiresAt: d.expiresAt ? new Date(String(d.expiresAt)).toISOString() : undefined,
      enabled: d.enabled !== false,
      createdAt: new Date(String(d.createdAt)).toISOString(),
    };
  }

  async deleteCoupon(id: string): Promise<boolean> {
    if (!mongoose.isValidObjectId(id)) return false;
    const res = await CouponModel.deleteOne({ _id: id });
    return res.deletedCount > 0;
  }

  async listReviews(statusFilter: 'APPROVED' | 'ALL' = 'ALL'): Promise<ReviewRecord[]> {
    const query = statusFilter === 'APPROVED' ? { status: 'APPROVED' } : {};
    const docs = await ReviewModel.find(query).sort({ createdAt: -1 }).lean();
    return docs.map((d) => ({
      id: String(d._id),
      productId: String(d.productId),
      productName: String(d.productName),
      customerName: String(d.customerName),
      city: String(d.city || 'Pakistan'),
      rating: Number(d.rating),
      comment: String(d.comment),
      verifiedPurchase: Boolean(d.verifiedPurchase),
      status: String(d.status) as ReviewStatus,
      adminReply: d.adminReply ? String(d.adminReply) : undefined,
      createdAt: new Date(String(d.createdAt)).toISOString(),
    }));
  }

  async listReviewsForProduct(productId: string): Promise<ReviewRecord[]> {
    const docs = await ReviewModel.find({ productId, status: 'APPROVED' })
      .sort({ createdAt: -1 })
      .lean();
    return docs.map((d) => ({
      id: String(d._id),
      productId: String(d.productId),
      productName: String(d.productName),
      customerName: String(d.customerName),
      city: String(d.city || 'Pakistan'),
      rating: Number(d.rating),
      comment: String(d.comment),
      verifiedPurchase: Boolean(d.verifiedPurchase),
      status: String(d.status) as ReviewStatus,
      adminReply: d.adminReply ? String(d.adminReply) : undefined,
      createdAt: new Date(String(d.createdAt)).toISOString(),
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
    const prod = await ProductModel.findOne({ id: input.productId }).lean();
    if (!prod) {
      throw new Error('Product not found.');
    }
    let verifiedPurchase = false;
    if (input.customerEmail) {
      const priorOrder = await OrderModel.findOne({
        'customer.email': input.customerEmail.trim().toLowerCase(),
        'items.productId': input.productId,
        status: { $nin: ['CANCELLED', 'REFUNDED'] },
      }).lean();
      verifiedPurchase = Boolean(priorOrder);
    }

    const created = await ReviewModel.create({
      productId: input.productId,
      productName: String((prod as Record<string, unknown>).name),
      customerName: input.customerName.trim(),
      city: input.city.trim() || 'Pakistan',
      rating: Math.max(1, Math.min(5, Math.round(input.rating))),
      comment: input.comment.trim(),
      verifiedPurchase,
      status: 'PENDING',
    });

    return {
      id: String(created._id),
      productId: created.productId,
      productName: created.productName,
      customerName: created.customerName,
      city: created.city,
      rating: created.rating,
      comment: created.comment,
      verifiedPurchase: created.verifiedPurchase,
      status: created.status as ReviewStatus,
      createdAt: new Date(String(created.createdAt)).toISOString(),
    };
  }

  async updateReview(
    id: string,
    patch: { status?: ReviewStatus; adminReply?: string }
  ): Promise<ReviewRecord | null> {
    if (!mongoose.isValidObjectId(id)) return null;
    const update: Record<string, unknown> = {};
    if (patch.status) update.status = patch.status;
    if (patch.adminReply !== undefined) update.adminReply = patch.adminReply.trim();
    const doc = await ReviewModel.findByIdAndUpdate(
      id,
      { $set: update },
      { new: true }
    ).lean();
    if (!doc) return null;
    const d = doc as unknown as Record<string, unknown>;
    return {
      id: String(d._id),
      productId: String(d.productId),
      productName: String(d.productName),
      customerName: String(d.customerName),
      city: String(d.city),
      rating: Number(d.rating),
      comment: String(d.comment),
      verifiedPurchase: Boolean(d.verifiedPurchase),
      status: String(d.status) as ReviewStatus,
      adminReply: d.adminReply ? String(d.adminReply) : undefined,
      createdAt: new Date(String(d.createdAt)).toISOString(),
    };
  }

  async deleteReview(id: string): Promise<boolean> {
    if (!mongoose.isValidObjectId(id)) return false;
    const res = await ReviewModel.deleteOne({ _id: id });
    return res.deletedCount > 0;
  }

  async getSettings(): Promise<WebsiteSettingsRecord> {
    const doc = await WebsiteSettingModel.findOne({ key: 'store_config' }).lean();
    if (!doc) {
      return buildDefaultWebsiteSettings();
    }
    const defaults = buildDefaultWebsiteSettings();
    const stored = ((doc as unknown as Record<string, unknown>).data || {}) as Partial<WebsiteSettingsRecord>;
    return {
      ...defaults,
      ...stored,
      homepageContent: {
        ...defaults.homepageContent,
        ...(stored.homepageContent || {}),
      },
    };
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
    await WebsiteSettingModel.findOneAndUpdate(
      { key: 'store_config' },
      { $set: { key: 'store_config', data: merged } },
      { upsert: true, new: true }
    );
    return merged;
  }

  async listMediaAssets(): Promise<MediaAssetRecord[]> {
    const docs = await ProductImageModel.find().sort({ uploadedAt: -1 }).lean();
    return docs.map((d) => ({
      publicId: String(d.publicId),
      url: String(d.url),
      width: Number(d.width || 0),
      height: Number(d.height || 0),
      format: d.format ? String(d.format) : undefined,
      productId: d.productId ? String(d.productId) : undefined,
      label: d.label ? String(d.label) : undefined,
      uploadedAt: new Date(String(d.uploadedAt || d.createdAt)).toISOString(),
    }));
  }

  async saveMediaAsset(input: MediaAssetRecord): Promise<MediaAssetRecord> {
    await ProductImageModel.findOneAndUpdate(
      { publicId: input.publicId },
      { $set: input },
      { upsert: true, new: true }
    );
    return input;
  }

  async deleteMediaAsset(publicId: string): Promise<boolean> {
    const res = await ProductImageModel.deleteOne({ publicId });
    return res.deletedCount > 0;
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
    const requestNumber = `CR-${Math.floor(1000 + Math.random() * 9000)}`;
    const doc = await CustomOrderModel.create({
      requestNumber,
      ...input,
      status: 'PENDING',
    });
    return {
      id: String(doc._id),
      requestNumber: doc.requestNumber,
      customerName: doc.customerName,
      phone: doc.phone,
      email: doc.email,
      productIdea: doc.productIdea,
      preferredColor: doc.preferredColor,
      preferredSize: doc.preferredSize,
      budget: doc.budget,
      instructions: doc.instructions,
      referenceImageUrl: doc.referenceImageUrl || undefined,
      cloudinaryPublicId: doc.cloudinaryPublicId || undefined,
      status: doc.status as CustomOrderStatus,
      createdAt: new Date(String(doc.createdAt)).toISOString(),
    };
  }

  async listCustomOrders(): Promise<CustomOrderRecord[]> {
    const docs = await CustomOrderModel.find().sort({ createdAt: -1 }).lean();
    return docs.map((d) => ({
      id: String(d._id),
      requestNumber: String(d.requestNumber),
      customerName: String(d.customerName),
      phone: String(d.phone),
      email: String(d.email),
      productIdea: String(d.productIdea),
      preferredColor: String(d.preferredColor || ''),
      preferredSize: String(d.preferredSize || ''),
      budget: String(d.budget || ''),
      instructions: String(d.instructions || ''),
      referenceImageUrl: d.referenceImageUrl ? String(d.referenceImageUrl) : undefined,
      cloudinaryPublicId: d.cloudinaryPublicId ? String(d.cloudinaryPublicId) : undefined,
      status: String(d.status) as CustomOrderStatus,
      adminNotes: d.adminNotes ? String(d.adminNotes) : undefined,
      createdAt: new Date(String(d.createdAt)).toISOString(),
    }));
  }

  async updateCustomOrder(
    id: string,
    patch: { status?: CustomOrderStatus; adminNotes?: string }
  ): Promise<CustomOrderRecord | null> {
    if (!mongoose.isValidObjectId(id)) return null;
    const doc = await CustomOrderModel.findByIdAndUpdate(
      id,
      { $set: patch },
      { new: true }
    ).lean();
    if (!doc) return null;
    const d = doc as unknown as Record<string, unknown>;
    return {
      id: String(d._id),
      requestNumber: String(d.requestNumber),
      customerName: String(d.customerName),
      phone: String(d.phone),
      email: String(d.email),
      productIdea: String(d.productIdea),
      preferredColor: String(d.preferredColor || ''),
      preferredSize: String(d.preferredSize || ''),
      budget: String(d.budget || ''),
      instructions: String(d.instructions || ''),
      referenceImageUrl: d.referenceImageUrl ? String(d.referenceImageUrl) : undefined,
      cloudinaryPublicId: d.cloudinaryPublicId ? String(d.cloudinaryPublicId) : undefined,
      status: String(d.status) as CustomOrderStatus,
      adminNotes: d.adminNotes ? String(d.adminNotes) : undefined,
      createdAt: new Date(String(d.createdAt)).toISOString(),
    };
  }

  async createInquiry(input: {
    name: string;
    email: string;
    topic: string;
    message: string;
  }): Promise<InquiryRecord> {
    const doc = await InquiryModel.create({
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      topic: input.topic.trim() || 'General Inquiry',
      message: input.message.trim(),
      status: 'New',
    });
    return {
      id: String(doc._id),
      name: doc.name,
      email: doc.email,
      topic: doc.topic,
      message: doc.message,
      status: doc.status as InquiryStatus,
      createdAt: new Date(String(doc.createdAt)).toISOString(),
    };
  }

  async listInquiries(): Promise<InquiryRecord[]> {
    const docs = await InquiryModel.find().sort({ createdAt: -1 }).lean();
    return docs.map((d) => ({
      id: String(d._id),
      name: String(d.name),
      email: String(d.email),
      topic: String(d.topic),
      message: String(d.message),
      status: String(d.status) as InquiryStatus,
      createdAt: new Date(String(d.createdAt)).toISOString(),
    }));
  }

  async updateInquiryStatus(
    id: string | number,
    status: InquiryStatus
  ): Promise<InquiryRecord | null> {
    if (!mongoose.isValidObjectId(String(id))) return null;
    const doc = await InquiryModel.findByIdAndUpdate(
      String(id),
      { $set: { status } },
      { new: true }
    ).lean();
    if (!doc) return null;
    const d = doc as unknown as Record<string, unknown>;
    return {
      id: String(d._id),
      name: String(d.name),
      email: String(d.email),
      topic: String(d.topic),
      message: String(d.message),
      status: String(d.status) as InquiryStatus,
      createdAt: new Date(String(d.createdAt)).toISOString(),
    };
  }

  async getOrCreateSessionSecret(): Promise<string> {
    const generated = crypto.randomBytes(32).toString('hex');
    const doc = await WebsiteSettingModel.findOneAndUpdate(
      { key: '__session_signing_key' },
      {
        $setOnInsert: {
          key: '__session_signing_key',
          data: { secret: generated },
        },
      },
      { upsert: true, returnDocument: 'after' }
    ).lean();
    const data = (doc?.data || {}) as { secret?: string };
    return typeof data.secret === 'string' && data.secret.length >= 32
      ? data.secret
      : generated;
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
