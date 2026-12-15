export type CategoryId = string;

export type CollectionId = string;

export type CrochetMotif =
  | 'daisy-tote'
  | 'granny-bag'
  | 'shoulder-bag'
  | 'clutch-bag'
  | 'market-bag'
  | 'coquette-bag'
  | 'heart-bag'
  | 'cardigan'
  | 'sweater'
  | 'crop-top'
  | 'halter-top'
  | 'shrug'
  | 'skirt'
  | 'bucket-hat'
  | 'leg-warmers'
  | 'gloves'
  | 'headband'
  | 'hair-bow'
  | 'scrunchie'
  | 'flower-clip'
  | 'phone-charm'
  | 'butterfly'
  | 'tulip-bouquet'
  | 'sunflower'
  | 'rose'
  | 'daisy-flower'
  | 'lavender-sprig'
  | 'mixed-bouquet'
  | 'teddy-bear'
  | 'bunny'
  | 'cat'
  | 'duck'
  | 'strawberry'
  | 'custom-amigurumi'
  | 'cushion'
  | 'coaster'
  | 'plant-pot'
  | 'blanket'
  | 'table-decor'
  | 'hanging-flowers';

export interface YarnColor {
  name: string;
  hex: string;
  accentHex?: string;
}

export interface ProductGalleryImage {
  url: string;
  publicId?: string;
  width?: number;
  height?: number;
  format?: string;
}

export interface Product {
  id: string;
  slug: string;
  sku?: string;
  name: string;
  category: CategoryId;
  categoryLabel: string;
  collection: CollectionId;
  collectionLabel: string;
  price: number; // regular price in PKR
  discountPrice?: number; // optional sale price in PKR
  shortDescription: string;
  description: string;
  colors: YarnColor[];
  sizes?: string[];
  tags?: string[];
  motif: CrochetMotif;
  primaryImage?: string;
  secondaryLifestyleImage?: string;
  galleryImages?: ProductGalleryImage[];
  preparationTime: string;
  yarnMaterial: string;
  careInstructions: string;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  published?: boolean;
  stockQty?: number;
  lowStockThreshold?: number;
  dimensions?: string;
  inStock?: boolean;
  createdAt?: string;
}

export interface CategoryRecord {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description?: string;
  motif: CrochetMotif;
  accentHex: string;
  image?: string;
  cloudinaryPublicId?: string;
  visible: boolean;
  sortOrder: number;
}

export interface CollectionRecord {
  id: string;
  slug: string;
  name: string;
  description: string;
  accentHex: string;
  coverImage?: string;
  cloudinaryPublicId?: string;
  visible: boolean;
  sortOrder: number;
}

export interface CartItem {
  key: string; // `${product.id}__${selectedColor}__${selectedSize}`
  productId: string;
  name: string;
  price: number;
  unitPrice?: number;
  lineTotal?: number;
  selectedColor: string;
  selectedColorHex: string;
  selectedSize: string;
  quantity: number;
  motif: CrochetMotif;
  primaryImage?: string;
}

export type ContactPreference = 'WhatsApp' | 'Phone Call' | 'Email';

export type ContactVerificationStatus =
  | 'UNVERIFIED'
  | 'EMAIL_VERIFIED'
  | 'PHONE_VERIFIED';

export type PaymentMethodType =
  | 'Cash on Delivery'
  | 'Bank Transfer'
  | 'WhatsApp Order';

export type PaymentStatus =
  | 'UNPAID'
  | 'PENDING_VERIFICATION'
  | 'PAID'
  | 'REFUNDED';

export interface CheckoutDetails {
  fullName: string;
  phone: string;
  primaryPhone?: string;
  whatsappPhone?: string;
  sameAsPrimaryForWhatsapp?: boolean;
  contactPreference?: ContactPreference;
  email: string;
  address: string;
  deliveryAddress?: string;
  city: string;
  notes: string;
  additionalInstructions?: string;
}

export type OrderStatus =
  | 'PENDING_CONFIRMATION'
  | 'PENDING'
  | 'CONFIRMED'
  | 'PROCESSING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'REFUNDED';

export interface OrderStatusHistoryEntry {
  status: OrderStatus;
  note?: string;
  updatedBy?: string;
  updatedAt: string;
}

export interface OrderRecord {
  orderNumber: string;
  orderId?: string;
  customer: CheckoutDetails;
  customerName?: string;
  email?: string;
  primaryPhone?: string;
  whatsappPhone?: string;
  contactPreference?: ContactPreference;
  contactVerificationStatus?: ContactVerificationStatus;
  city?: string;
  deliveryAddress?: string;
  additionalInstructions?: string;
  items: CartItem[];
  subtotal: number;
  discountAmount: number;
  couponCode?: string;
  deliveryFee: number;
  deliveryCharges?: number;
  total: number;
  totalAmount?: number;
  paymentMethod: PaymentMethodType;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  orderStatus?: OrderStatus;
  adminNote?: string;
  statusHistory?: OrderStatusHistoryEntry[];
  trackingNumber?: string;
  courierName?: string;
  estimatedDelivery?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CustomerRecord {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  whatsappPhone?: string;
  city: string;
  address: string;
  ordersCount: number;
  totalSpent: number;
  lastOrderAt: string;
}

export interface CouponRecord {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderAmount: number;
  maxDiscountAmount?: number;
  usageLimit?: number;
  usedCount: number;
  expiresAt?: string;
  enabled: boolean;
  createdAt: string;
}

export type ReviewStatus = 'PENDING' | 'APPROVED' | 'HIDDEN';

export interface ReviewRecord {
  id: string;
  productId: string;
  productName: string;
  customerName: string;
  city: string;
  rating: number;
  comment: string;
  verifiedPurchase: boolean;
  status: ReviewStatus;
  adminReply?: string;
  createdAt: string;
}

export interface InventoryTransactionRecord {
  id: string;
  productId: string;
  productName: string;
  change: number;
  previousQty: number;
  newQty: number;
  reason: string;
  orderNumber?: string;
  adminEmail?: string;
  createdAt: string;
}

export type CustomOrderStatus =
  | 'PENDING'
  | 'QUOTED'
  | 'ACCEPTED'
  | 'IN_CRAFTING'
  | 'COMPLETED'
  | 'REJECTED';

export interface CustomOrderRecord {
  id: string;
  requestNumber: string;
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
  status: CustomOrderStatus;
  adminNotes?: string;
  createdAt: string;
}

export interface MediaAssetRecord {
  publicId: string;
  url: string;
  width?: number;
  height?: number;
  format?: string;
  productId?: string;
  label?: string;
  uploadedAt: string;
}

export interface AdminActivityLogRecord {
  id: string;
  adminId: string;
  adminEmail: string;
  action: string;
  recordId?: string;
  metadata?: string;
  ipAddress?: string;
  createdAt: string;
}

export interface CityDeliveryRate {
  city: string;
  fee: number;
}

export interface InstagramGalleryTileConfig {
  id: string;
  title: string;
  categoryHint: string;
  linkedProductId: string;
  motif: CrochetMotif;
  colorHex: string;
  accentHex?: string;
  image?: string;
}

export interface HomepageContentConfig {
  heroEyebrow: string;
  heroHeading: string;
  heroDescription: string;
  heroImage: string;
  heroBannerText: string;
  brandStoryEyebrow: string;
  brandStoryHeading: string;
  brandStoryBody1: string;
  brandStoryBody2: string;
  brandStoryImage: string;
  aboutHeading: string;
  aboutBody1: string;
  aboutBody2: string;
  instagramGallery: InstagramGalleryTileConfig[];
}

export interface WebsiteSettingsRecord {
  brandName: string;
  tagline: string;
  logoUrl: string;
  faviconUrl: string;
  contactEmail: string;
  whatsappBusinessNumber: string;
  whatsappDisplayNumber: string;
  whatsappDefaultMessage?: string;
  instagramHandle: string;
  instagramUrl: string;
  facebookUrl: string;
  studioLocation: string;
  currencyCode: string;
  standardDeliveryFee: number;
  freeShippingThreshold: number;
  cityDeliveryRates: CityDeliveryRate[];
  estimatedDeliveryText: string;
  storeAnnouncement: string;
  storeAvailable: boolean;
  privacyPolicy: string;
  termsConditions: string;
  refundPolicy: string;
  bankTransferEnabled?: boolean;
  bankName?: string;
  bankAccountTitle?: string;
  bankAccountNumber?: string;
  bankIban?: string;
  bankInstructions?: string;
  homepageContent: HomepageContentConfig;
}

export interface AnalyticsOverview {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  pendingOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  lowStockProducts: number;
  outOfStockProducts: number;
  averageOrderValue: number;
  revenueOverTime: { date: string; revenue: number; orders: number }[];
  salesByCategory: { category: string; revenue: number; units: number }[];
  orderStatusDistribution: { status: OrderStatus; count: number }[];
  monthlyComparison: { month: string; revenue: number; orders: number }[];
  topSellingProducts: { productId: string; name: string; units: number; revenue: number }[];
  recentOrders: OrderRecord[];
}

export type InquiryStatus = 'New' | 'Replied' | 'Archived';

export interface InquiryRecord {
  id: number | string;
  name: string;
  email: string;
  topic: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
}

export interface OrderConfirmation {
  orderNumber: string;
  placedAt: string;
  paymentMethod: PaymentMethodType;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  estimatedDelivery?: string;
  emailNotificationSent?: boolean;
  customer: CheckoutDetails;
  items: CartItem[];
  subtotal: number;
  discountAmount: number;
  couponCode?: string;
  deliveryFee: number;
  total: number;
  whatsappUrl?: string;
}

export interface AdminUserProfile {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN';
  mustChangePassword: boolean;
  lastLoginAt?: string;
}

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc';

export type AdminSection =
  | 'dashboard'
  | 'products'
  | 'categories'
  | 'collections'
  | 'orders'
  | 'customers'
  | 'inventory'
  | 'coupons'
  | 'reviews'
  | 'homepage'
  | 'media'
  | 'analytics'
  | 'settings'
  | 'profile';

export type PageRoute =
  | { page: 'home' }
  | { page: 'shop'; category?: CategoryId | 'all'; collection?: CollectionId | 'all'; newOnly?: boolean; wishlistOnly?: boolean }
  | { page: 'collections' }
  | { page: 'product'; productId: string }
  | { page: 'checkout' }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'admin'; section?: AdminSection }
  | { page: 'not-found'; attemptedPath?: string };
