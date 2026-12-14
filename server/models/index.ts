import mongoose, { Schema } from 'mongoose';

const YarnColorSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    hex: { type: String, required: true, trim: true },
    accentHex: { type: String, trim: true },
  },
  { _id: false }
);

const ProductGalleryImageSchema = new Schema(
  {
    url: { type: String, required: true, trim: true },
    publicId: { type: String, trim: true },
    width: { type: Number },
    height: { type: Number },
    format: { type: String },
  },
  { _id: false }
);

const AdminSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    name: { type: String, required: true, trim: true, default: 'Studio Admin' },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['ADMIN'], default: 'ADMIN', required: true },
    mustChangePassword: { type: Boolean, default: false },
    failedLoginAttempts: { type: Number, default: 0 },
    lockedUntil: { type: Date, default: null },
    resetTokenHash: { type: String, default: null },
    resetTokenExpiresAt: { type: Date, default: null },
    lastLoginAt: { type: Date, default: null },
  },
  { timestamps: true }
);

const SessionSchema = new Schema(
  {
    sessionId: { type: String, required: true, unique: true, index: true },
    adminId: { type: String, required: true, index: true },
    expiresAt: { type: Date, required: true, index: true },
    rememberMe: { type: Boolean, default: false },
    revokedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

const CategorySchema = new Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    subtitle: { type: String, default: '' },
    description: { type: String, default: '' },
    motif: { type: String, default: 'daisy-tote' },
    accentHex: { type: String, default: '#C58F9D' },
    image: { type: String },
    cloudinaryPublicId: { type: String },
    visible: { type: Boolean, default: true, index: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const CollectionSchema = new Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    accentHex: { type: String, default: '#DCD2F0' },
    coverImage: { type: String },
    cloudinaryPublicId: { type: String },
    visible: { type: Boolean, default: true, index: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const ProductSchema = new Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    slug: { type: String, required: true, index: true },
    sku: { type: String, trim: true, index: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, index: true },
    categoryLabel: { type: String, required: true },
    collectionSlug: { type: String, required: true, index: true },
    collectionLabel: { type: String, required: true },
    price: { type: Number, required: true, min: 100 },
    discountPrice: { type: Number, min: 50 },
    shortDescription: { type: String, required: true },
    description: { type: String, required: true },
    colors: { type: [YarnColorSchema], default: [] },
    sizes: { type: [String], default: ['One Size'] },
    tags: { type: [String], default: [] },
    motif: { type: String, default: 'daisy-tote' },
    primaryImage: { type: String },
    secondaryLifestyleImage: { type: String },
    galleryImages: { type: [ProductGalleryImageSchema], default: [] },
    preparationTime: { type: String, default: '3–5 business days' },
    yarnMaterial: { type: String, default: '100% Combed Milk Cotton' },
    careInstructions: { type: String, default: 'Hand wash cold; dry flat.' },
    isFeatured: { type: Boolean, default: false },
    isBestSeller: { type: Boolean, default: false, index: true },
    isNewArrival: { type: Boolean, default: false, index: true },
    published: { type: Boolean, default: true, index: true },
    stockQty: { type: Number, default: 12, min: 0 },
    lowStockThreshold: { type: Number, default: 3, min: 0 },
    dimensions: { type: String },
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true }
);
ProductSchema.index({ name: 'text', shortDescription: 'text', tags: 'text' });

const ProductImageSchema = new Schema(
  {
    publicId: { type: String, required: true, unique: true, index: true },
    url: { type: String, required: true },
    width: { type: Number, default: 0 },
    height: { type: Number, default: 0 },
    format: { type: String, default: 'webp' },
    productId: { type: String, index: true },
    label: { type: String },
    uploadedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const CustomerSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    whatsappPhone: { type: String, trim: true },
    city: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    ordersCount: { type: Number, default: 0, min: 0 },
    totalSpent: { type: Number, default: 0, min: 0 },
    lastOrderAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const OrderItemEmbeddedSchema = new Schema(
  {
    key: { type: String, required: true },
    productId: { type: String, required: true },
    name: { type: String, required: true },
    productName: { type: String },
    price: { type: Number, required: true },
    unitPrice: { type: Number },
    lineTotal: { type: Number },
    selectedColor: { type: String, required: true },
    selectedColorHex: { type: String, required: true },
    selectedSize: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    motif: { type: String, required: true },
    primaryImage: { type: String },
    productImage: { type: String },
  },
  { _id: false }
);

const OrderStatusHistorySchema = new Schema(
  {
    status: { type: String, required: true },
    note: { type: String, default: '' },
    updatedBy: { type: String, default: '' },
    updatedAt: { type: String, required: true },
  },
  { _id: false }
);

const OrderSchema = new Schema(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    customerId: { type: String, index: true },
    customerName: { type: String, trim: true },
    email: { type: String, lowercase: true, trim: true, index: true },
    primaryPhone: { type: String, trim: true, index: true },
    whatsappPhone: { type: String, trim: true },
    contactPreference: {
      type: String,
      enum: ['WhatsApp', 'Phone Call', 'Email'],
      default: 'WhatsApp',
    },
    contactVerificationStatus: {
      type: String,
      enum: ['UNVERIFIED', 'EMAIL_VERIFIED', 'PHONE_VERIFIED'],
      default: 'UNVERIFIED',
    },
    city: { type: String, trim: true },
    deliveryAddress: { type: String, trim: true },
    additionalInstructions: { type: String, default: '' },
    customer: {
      fullName: { type: String, required: true },
      phone: { type: String, required: true },
      primaryPhone: { type: String },
      whatsappPhone: { type: String },
      sameAsPrimaryForWhatsapp: { type: Boolean, default: true },
      contactPreference: { type: String, default: 'WhatsApp' },
      email: { type: String, required: true, index: true },
      city: { type: String, required: true },
      address: { type: String, required: true },
      deliveryAddress: { type: String },
      notes: { type: String, default: '' },
      additionalInstructions: { type: String, default: '' },
    },
    items: { type: [OrderItemEmbeddedSchema], default: [] },
    subtotal: { type: Number, required: true, min: 0 },
    discountAmount: { type: Number, default: 0, min: 0 },
    couponCode: { type: String },
    deliveryFee: { type: Number, required: true, min: 0 },
    total: { type: Number, required: true, min: 0 },
    paymentMethod: {
      type: String,
      enum: ['Cash on Delivery', 'Bank Transfer', 'WhatsApp Order'],
      default: 'Cash on Delivery',
    },
    paymentStatus: {
      type: String,
      enum: ['UNPAID', 'PENDING_VERIFICATION', 'PAID', 'REFUNDED'],
      default: 'UNPAID',
    },
    status: {
      type: String,
      enum: [
        'PENDING_CONFIRMATION',
        'PENDING',
        'CONFIRMED',
        'PROCESSING',
        'SHIPPED',
        'DELIVERED',
        'CANCELLED',
        'REFUNDED',
      ],
      default: 'PENDING_CONFIRMATION',
      index: true,
    },
    adminNote: { type: String, default: '' },
    statusHistory: { type: [OrderStatusHistorySchema], default: [] },
    idempotencyKey: { type: String, unique: true, sparse: true },
    trackingNumber: { type: String },
    courierName: { type: String },
    estimatedDelivery: { type: String },
    stockRestored: { type: Boolean, default: false },
  },
  { timestamps: true }
);
OrderSchema.index({ createdAt: -1 });

const OrderItemSchema = new Schema(
  {
    orderNumber: { type: String, required: true, index: true },
    productId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    selectedColor: { type: String, required: true },
    selectedSize: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
  },
  { timestamps: true }
);

const CouponSchema = new Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true, index: true },
    discountType: { type: String, enum: ['percentage', 'fixed'], required: true },
    discountValue: { type: Number, required: true, min: 1 },
    minOrderAmount: { type: Number, default: 0, min: 0 },
    maxDiscountAmount: { type: Number },
    usageLimit: { type: Number },
    usedCount: { type: Number, default: 0, min: 0 },
    expiresAt: { type: Date },
    enabled: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

const ReviewSchema = new Schema(
  {
    productId: { type: String, required: true, index: true },
    productName: { type: String, required: true },
    customerName: { type: String, required: true, trim: true },
    city: { type: String, default: 'Pakistan', trim: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true },
    verifiedPurchase: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ['PENDING', 'APPROVED', 'HIDDEN'],
      default: 'PENDING',
      index: true,
    },
    adminReply: { type: String },
  },
  { timestamps: true }
);

const InventoryTransactionSchema = new Schema(
  {
    productId: { type: String, required: true, index: true },
    productName: { type: String, required: true },
    change: { type: Number, required: true },
    previousQty: { type: Number, required: true },
    newQty: { type: Number, required: true },
    reason: { type: String, required: true },
    orderNumber: { type: String },
    adminEmail: { type: String },
  },
  { timestamps: true }
);

const WebsiteSettingSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: 'store_config' },
    data: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

const CustomOrderSchema = new Schema(
  {
    requestNumber: { type: String, required: true, unique: true, index: true },
    customerName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    productIdea: { type: String, required: true, trim: true },
    preferredColor: { type: String, default: '' },
    preferredSize: { type: String, default: '' },
    budget: { type: String, default: '' },
    instructions: { type: String, default: '' },
    referenceImageUrl: { type: String },
    cloudinaryPublicId: { type: String },
    status: {
      type: String,
      enum: ['PENDING', 'QUOTED', 'ACCEPTED', 'IN_CRAFTING', 'COMPLETED', 'REJECTED'],
      default: 'PENDING',
      index: true,
    },
    adminNotes: { type: String },
  },
  { timestamps: true }
);

const AdminActivityLogSchema = new Schema(
  {
    adminId: { type: String, required: true, index: true },
    adminEmail: { type: String, required: true },
    action: { type: String, required: true, index: true },
    recordId: { type: String },
    metadata: { type: String },
    ipAddress: { type: String },
  },
  { timestamps: true }
);

const InquirySchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    topic: { type: String, default: 'General Inquiry' },
    message: { type: String, required: true, trim: true },
    status: { type: String, enum: ['New', 'Replied', 'Archived'], default: 'New' },
  },
  { timestamps: true }
);

export const AdminModel = mongoose.models.Admin || mongoose.model('Admin', AdminSchema);
export const SessionModel = mongoose.models.Session || mongoose.model('Session', SessionSchema);
export const CategoryModel = mongoose.models.Category || mongoose.model('Category', CategorySchema);
export const CollectionModel =
  mongoose.models.Collection || mongoose.model('Collection', CollectionSchema);
export const ProductModel = mongoose.models.Product || mongoose.model('Product', ProductSchema);
export const ProductImageModel =
  mongoose.models.ProductImage || mongoose.model('ProductImage', ProductImageSchema);
export const CustomerModel = mongoose.models.Customer || mongoose.model('Customer', CustomerSchema);
export const OrderModel = mongoose.models.Order || mongoose.model('Order', OrderSchema);
export const OrderItemModel =
  mongoose.models.OrderItem || mongoose.model('OrderItem', OrderItemSchema);
export const CouponModel = mongoose.models.Coupon || mongoose.model('Coupon', CouponSchema);
export const ReviewModel = mongoose.models.Review || mongoose.model('Review', ReviewSchema);
export const InventoryTransactionModel =
  mongoose.models.InventoryTransaction ||
  mongoose.model('InventoryTransaction', InventoryTransactionSchema);
export const WebsiteSettingModel =
  mongoose.models.WebsiteSetting || mongoose.model('WebsiteSetting', WebsiteSettingSchema);
export const CustomOrderModel =
  mongoose.models.CustomOrder || mongoose.model('CustomOrder', CustomOrderSchema);
export const AdminActivityLogModel =
  mongoose.models.AdminActivityLog || mongoose.model('AdminActivityLog', AdminActivityLogSchema);
export const InquiryModel = mongoose.models.Inquiry || mongoose.model('Inquiry', InquirySchema);
