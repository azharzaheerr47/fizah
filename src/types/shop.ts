export type CategoryId =
  | 'bags'
  | 'flowers'
  | 'clothing'
  | 'sweaters'
  | 'gloves'
  | 'accessories'
  | 'plushies'
  | 'home-decor';

export type CollectionId =
  | 'crochet-fashion'
  | 'crochet-bags'
  | 'crochet-accessories'
  | 'crochet-flowers'
  | 'crochet-plushies'
  | 'crochet-home-decor';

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

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  categoryLabel: string;
  collection: CollectionId;
  collectionLabel: string;
  price: number; // in PKR
  shortDescription: string;
  description: string;
  colors: YarnColor[];
  sizes?: string[];
  motif: CrochetMotif;
  primaryImage?: string;
  secondaryLifestyleImage?: string;
  preparationTime: string;
  yarnMaterial: string;
  careInstructions: string;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  dimensions?: string;
  inStock?: boolean;
}

export interface CartItem {
  key: string; // `${product.id}__${selectedColor}__${selectedSize}`
  productId: string;
  name: string;
  price: number;
  selectedColor: string;
  selectedColorHex: string;
  selectedSize: string;
  quantity: number;
  motif: CrochetMotif;
  primaryImage?: string;
}

export interface CheckoutDetails {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  notes: string;
}

export type OrderStatus =
  | 'Pending'
  | 'Crafting'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

export interface OrderRecord {
  orderNumber: string;
  customer: CheckoutDetails;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentMethod: 'Cash on Delivery' | 'WhatsApp Order';
  status: OrderStatus;
  createdAt: string;
}

export type InquiryStatus = 'New' | 'Replied' | 'Archived';

export interface InquiryRecord {
  id: number;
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
  paymentMethod: 'Cash on Delivery' | 'WhatsApp Order';
  customer: CheckoutDetails;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  whatsappUrl?: string;
}

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc';

export type PageRoute =
  | { page: 'home' }
  | { page: 'shop'; category?: CategoryId | 'all'; collection?: CollectionId | 'all'; newOnly?: boolean; wishlistOnly?: boolean }
  | { page: 'product'; productId: string }
  | { page: 'checkout' }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'admin' };
