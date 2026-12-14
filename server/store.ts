import crypto from 'node:crypto';
import type {
  AdminActivityLogRecord,
  AdminUserProfile,
  AnalyticsOverview,
  CartItem,
  CategoryRecord,
  CheckoutDetails,
  CollectionRecord,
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
  PaymentMethodType,
  PaymentStatus,
  Product,
  ReviewRecord,
  ReviewStatus,
  WebsiteSettingsRecord,
} from '../src/types/shop.ts';

export interface AdminRecordInternal extends AdminUserProfile {
  passwordHash: string;
  failedLoginAttempts: number;
  lockedUntil: string | null;
  resetTokenHash: string | null;
  resetTokenExpiresAt: string | null;
}

export interface RequestedOrderItem {
  productId: string;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

export interface StoreRepository {
  readonly engine: 'mongodb' | 'sqlite';

  // Admin auth & profile
  countAdmins(): Promise<number>;
  getAdminByEmail(email: string): Promise<AdminRecordInternal | null>;
  getAdminById(id: string): Promise<AdminRecordInternal | null>;
  createInitialAdmin(input: {
    email: string;
    name: string;
    passwordHash: string;
    mustChangePassword: boolean;
  }): Promise<AdminRecordInternal>;
  updateAdminLoginState(
    id: string,
    patch: Partial<{
      failedLoginAttempts: number;
      lockedUntil: string | null;
      lastLoginAt: string | null;
    }>
  ): Promise<void>;
  updateAdminPassword(
    id: string,
    passwordHash: string,
    mustChangePassword: boolean
  ): Promise<void>;
  setAdminResetToken(
    email: string,
    tokenHash: string,
    expiresAt: string
  ): Promise<boolean>;
  consumeAdminResetToken(
    email: string,
    tokenHash: string,
    newPasswordHash: string
  ): Promise<boolean>;

  // Revocable sessions
  getOrCreateSessionSecret(): Promise<string>;
  createSession(input: {
    sessionId: string;
    adminId: string;
    expiresAt: string;
    rememberMe: boolean;
  }): Promise<void>;
  isSessionActive(sessionId: string): Promise<boolean>;
  revokeSession(sessionId: string): Promise<void>;
  revokeAllSessionsForAdmin(adminId: string): Promise<void>;

  // Audit logs
  logActivity(input: {
    adminId: string;
    adminEmail: string;
    action: string;
    recordId?: string;
    metadata?: string;
    ipAddress?: string;
  }): Promise<void>;
  listActivityLogs(limit?: number): Promise<AdminActivityLogRecord[]>;

  // Categories & Collections
  listCategories(includeHidden?: boolean): Promise<CategoryRecord[]>;
  upsertCategory(input: Partial<CategoryRecord> & { name: string }): Promise<CategoryRecord>;
  deleteCategory(id: string): Promise<boolean>;

  listCollections(includeHidden?: boolean): Promise<CollectionRecord[]>;
  upsertCollection(input: Partial<CollectionRecord> & { name: string }): Promise<CollectionRecord>;
  deleteCollection(id: string): Promise<boolean>;

  // Products & Inventory
  listProducts(includeDrafts?: boolean): Promise<Product[]>;
  getProductById(id: string): Promise<Product | null>;
  createProduct(input: Partial<Product> & { name: string; price: number; shortDescription: string }): Promise<Product>;
  updateProduct(id: string, patch: Partial<Product>): Promise<Product | null>;
  deleteProduct(id: string): Promise<boolean>;
  bulkDeleteProducts(ids: string[]): Promise<number>;
  adjustInventory(input: {
    productId: string;
    delta: number;
    reason: string;
    orderNumber?: string;
    adminEmail?: string;
  }): Promise<Product | null>;
  listInventoryTransactions(limit?: number): Promise<InventoryTransactionRecord[]>;

  // Orders & Customers
  createOrder(input: {
    customer: CheckoutDetails;
    items: RequestedOrderItem[];
    paymentMethod: PaymentMethodType;
    couponCode?: string;
    idempotencyKey?: string;
  }): Promise<OrderRecord>;
  listOrders(): Promise<OrderRecord[]>;
  getOrderByNumber(orderNumber: string): Promise<OrderRecord | null>;
  updateOrderStatus(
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
  ): Promise<OrderRecord | null>;
  listCustomers(): Promise<CustomerRecord[]>;
  getCustomerOrders(email: string): Promise<OrderRecord[]>;

  // Coupons
  listCoupons(): Promise<CouponRecord[]>;
  validateCoupon(code: string, subtotal: number): Promise<{
    valid: boolean;
    coupon?: CouponRecord;
    discountAmount: number;
    reason?: string;
  }>;
  upsertCoupon(input: Partial<CouponRecord> & { code: string; discountType: 'percentage' | 'fixed'; discountValue: number }): Promise<CouponRecord>;
  deleteCoupon(id: string): Promise<boolean>;

  // Reviews
  listReviews(statusFilter?: 'APPROVED' | 'ALL'): Promise<ReviewRecord[]>;
  listReviewsForProduct(productId: string): Promise<ReviewRecord[]>;
  createReview(input: {
    productId: string;
    customerName: string;
    city: string;
    rating: number;
    comment: string;
    customerEmail?: string;
  }): Promise<ReviewRecord>;
  updateReview(
    id: string,
    patch: { status?: ReviewStatus; adminReply?: string }
  ): Promise<ReviewRecord | null>;
  deleteReview(id: string): Promise<boolean>;

  // Website Settings & Homepage CMS
  getSettings(): Promise<WebsiteSettingsRecord>;
  updateSettings(patch: Partial<WebsiteSettingsRecord>): Promise<WebsiteSettingsRecord>;

  // Media Library
  listMediaAssets(): Promise<MediaAssetRecord[]>;
  saveMediaAsset(input: MediaAssetRecord): Promise<MediaAssetRecord>;
  deleteMediaAsset(publicId: string): Promise<boolean>;

  // Custom Orders & Inquiries
  createCustomOrder(input: {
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
  }): Promise<CustomOrderRecord>;
  listCustomOrders(): Promise<CustomOrderRecord[]>;
  updateCustomOrder(
    id: string,
    patch: { status?: CustomOrderStatus; adminNotes?: string }
  ): Promise<CustomOrderRecord | null>;

  createInquiry(input: {
    name: string;
    email: string;
    topic: string;
    message: string;
  }): Promise<InquiryRecord>;
  listInquiries(): Promise<InquiryRecord[]>;
  updateInquiryStatus(id: string | number, status: InquiryStatus): Promise<InquiryRecord | null>;

  // Real database-backed analytics
  getAnalyticsOverview(fromDate?: Date, toDate?: Date): Promise<AnalyticsOverview>;
}

export function calculateCouponDiscount(
  coupon: CouponRecord,
  subtotal: number
): { valid: boolean; discountAmount: number; reason?: string } {
  if (!coupon.enabled) {
    return { valid: false, discountAmount: 0, reason: 'This coupon code is currently disabled.' };
  }
  if (coupon.expiresAt && new Date(coupon.expiresAt).getTime() < Date.now()) {
    return { valid: false, discountAmount: 0, reason: 'This coupon code has expired.' };
  }
  if (
    typeof coupon.usageLimit === 'number' &&
    coupon.usageLimit > 0 &&
    coupon.usedCount >= coupon.usageLimit
  ) {
    return { valid: false, discountAmount: 0, reason: 'This coupon code has reached its usage limit.' };
  }
  if (subtotal < (coupon.minOrderAmount || 0)) {
    return {
      valid: false,
      discountAmount: 0,
      reason: `Minimum order of PKR ${coupon.minOrderAmount.toLocaleString()} required for this coupon.`,
    };
  }

  let discount =
    coupon.discountType === 'percentage'
      ? Math.round((subtotal * coupon.discountValue) / 100)
      : Math.round(coupon.discountValue);

  if (
    typeof coupon.maxDiscountAmount === 'number' &&
    coupon.maxDiscountAmount > 0
  ) {
    discount = Math.min(discount, coupon.maxDiscountAmount);
  }
  discount = Math.max(0, Math.min(subtotal, discount));
  return { valid: true, discountAmount: discount };
}

export function resolveDeliveryFee(
  settings: WebsiteSettingsRecord,
  subtotalAfterDiscount: number,
  city: string
): number {
  if (subtotalAfterDiscount >= settings.freeShippingThreshold) {
    return 0;
  }
  const normalizedCity = city.trim().toLowerCase();
  const matched = settings.cityDeliveryRates.find(
    (c) => c.city.trim().toLowerCase() === normalizedCity
  );
  return matched ? matched.fee : settings.standardDeliveryFee;
}

export function generateSecureOrderNumber(): string {
  const randomHex = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `FK-${randomHex}`;
}

export function buildAnalyticsOverview(params: {
  products: Product[];
  orders: OrderRecord[];
  customers: CustomerRecord[];
  fromDate?: Date;
  toDate?: Date;
}): AnalyticsOverview {
  const { products, orders, customers, fromDate, toDate } = params;
  const filteredOrders = orders.filter((o) => {
    const ts = new Date(o.createdAt).getTime();
    if (Number.isNaN(ts)) return true;
    if (fromDate && ts < fromDate.getTime()) return false;
    if (toDate && ts > toDate.getTime()) return false;
    return true;
  });

  const activeRevenueOrders = filteredOrders.filter(
    (o) => o.status !== 'CANCELLED' && o.status !== 'REFUNDED'
  );
  const totalRevenue = activeRevenueOrders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = filteredOrders.length;
  const pendingOrders = filteredOrders.filter(
    (o) =>
      o.status === 'PENDING_CONFIRMATION' ||
      o.status === 'PENDING' ||
      o.status === 'CONFIRMED' ||
      o.status === 'PROCESSING'
  ).length;
  const completedOrders = filteredOrders.filter((o) => o.status === 'DELIVERED').length;
  const cancelledOrders = filteredOrders.filter(
    (o) => o.status === 'CANCELLED' || o.status === 'REFUNDED'
  ).length;

  const lowStockProducts = products.filter((p) => {
    const qty = p.stockQty ?? 10;
    const thresh = p.lowStockThreshold ?? 3;
    return qty > 0 && qty <= thresh;
  }).length;
  const outOfStockProducts = products.filter((p) => (p.stockQty ?? 10) <= 0 || p.inStock === false).length;

  const averageOrderValue =
    activeRevenueOrders.length > 0
      ? Math.round(totalRevenue / activeRevenueOrders.length)
      : 0;

  // Revenue over time grouped by YYYY-MM-DD
  const dayMap = new Map<string, { revenue: number; orders: number }>();
  for (const order of activeRevenueOrders) {
    const day = (order.createdAt || '').slice(0, 10) || new Date().toISOString().slice(0, 10);
    const prev = dayMap.get(day) || { revenue: 0, orders: 0 };
    dayMap.set(day, { revenue: prev.revenue + order.total, orders: prev.orders + 1 });
  }
  const revenueOverTime = Array.from(dayMap.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([date, val]) => ({ date, revenue: val.revenue, orders: val.orders }));

  // Monthly comparison
  const monthMap = new Map<string, { revenue: number; orders: number }>();
  for (const order of activeRevenueOrders) {
    const month = (order.createdAt || '').slice(0, 7) || new Date().toISOString().slice(0, 7);
    const prev = monthMap.get(month) || { revenue: 0, orders: 0 };
    monthMap.set(month, { revenue: prev.revenue + order.total, orders: prev.orders + 1 });
  }
  const monthlyComparison = Array.from(monthMap.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([month, val]) => ({ month, revenue: val.revenue, orders: val.orders }));

  // Sales by category & top-selling products
  const productMap = new Map(products.map((p) => [p.id, p]));
  const catMap = new Map<string, { revenue: number; units: number }>();
  const topProdMap = new Map<string, { productId: string; name: string; units: number; revenue: number }>();

  for (const order of activeRevenueOrders) {
    for (const item of order.items) {
      const prod = productMap.get(item.productId);
      const catLabel = prod?.categoryLabel || 'Crochet Pieces';
      const itemRev = item.price * item.quantity;

      const catPrev = catMap.get(catLabel) || { revenue: 0, units: 0 };
      catMap.set(catLabel, {
        revenue: catPrev.revenue + itemRev,
        units: catPrev.units + item.quantity,
      });

      const prodPrev = topProdMap.get(item.productId) || {
        productId: item.productId,
        name: item.name,
        units: 0,
        revenue: 0,
      };
      topProdMap.set(item.productId, {
        productId: item.productId,
        name: item.name,
        units: prodPrev.units + item.quantity,
        revenue: prodPrev.revenue + itemRev,
      });
    }
  }

  const salesByCategory = Array.from(catMap.entries())
    .map(([category, val]) => ({ category, revenue: val.revenue, units: val.units }))
    .sort((a, b) => b.revenue - a.revenue);

  const topSellingProducts = Array.from(topProdMap.values())
    .sort((a, b) => b.units - a.units || b.revenue - a.revenue)
    .slice(0, 8);

  const statuses: OrderStatus[] = [
    'PENDING_CONFIRMATION',
    'CONFIRMED',
    'PROCESSING',
    'SHIPPED',
    'DELIVERED',
    'CANCELLED',
    'REFUNDED',
  ];
  const orderStatusDistribution = statuses.map((status) => ({
    status,
    count: filteredOrders.filter((o) =>
      status === 'PENDING_CONFIRMATION'
        ? o.status === 'PENDING_CONFIRMATION' || o.status === 'PENDING'
        : o.status === status
    ).length,
  }));

  return {
    totalRevenue,
    totalOrders,
    totalProducts: products.length,
    totalCustomers: customers.length,
    pendingOrders,
    completedOrders,
    cancelledOrders,
    lowStockProducts,
    outOfStockProducts,
    averageOrderValue,
    revenueOverTime,
    salesByCategory,
    orderStatusDistribution,
    monthlyComparison,
    topSellingProducts,
    recentOrders: filteredOrders.slice(0, 8),
  };
}
