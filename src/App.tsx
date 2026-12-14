import { useCallback, useEffect, useState } from 'react';
import { PRODUCTS } from './catalog/products';
import type {
  AdminSection,
  AdminUserProfile,
  CartItem,
  CategoryId,
  CategoryRecord,
  CollectionId,
  CollectionRecord,
  PageRoute,
  Product,
  ReviewRecord,
  SortOption,
  WebsiteSettingsRecord,
} from './types/shop';
import {
  addOrIncrementCartItem,
  calculateCartCount,
  removeCartItem,
  updateCartItemQuantity,
} from './utils/shopLogic';
import { CartDrawer } from './components/CartDrawer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SearchOverlay } from './components/SearchOverlay';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopPage } from './pages/ShopPage';

const CART_STORAGE_KEY = 'fizah_knits_cart_v1';
const BUY_NOW_STORAGE_KEY = 'fizah_knits_buy_now_v1';
const WISHLIST_STORAGE_KEY = 'fizah_knits_wishlist_v1';

const VALID_ADMIN_SECTIONS: AdminSection[] = [
  'dashboard',
  'products',
  'categories',
  'collections',
  'orders',
  'customers',
  'inventory',
  'coupons',
  'reviews',
  'homepage',
  'media',
  'analytics',
  'settings',
  'profile',
];

function loadStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadStoredBuyNow(): CartItem | null {
  try {
    const raw = window.sessionStorage.getItem(BUY_NOW_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CartItem;
    return parsed && typeof parsed.productId === 'string' ? parsed : null;
  } catch {
    return null;
  }
}

function loadStoredWishlist(): string[] {
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function parseRouteFromLocation(): PageRoute {
  if (typeof window === 'undefined') return { page: 'home' };
  const rawPathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const pathname = rawPathname.toLowerCase();
  if (window.location.hash === '#admin' || pathname === '/admin') {
    return { page: 'admin', section: 'dashboard' };
  }
  if (pathname.startsWith('/admin/')) {
    const sub = pathname.slice('/admin/'.length) as AdminSection;
    const section = VALID_ADMIN_SECTIONS.includes(sub) ? sub : 'dashboard';
    return { page: 'admin', section };
  }
  if (pathname === '/shop') return { page: 'shop', category: 'all', collection: 'all' };
  if (pathname === '/collections') return { page: 'shop', category: 'all', collection: 'crochet-fashion' };
  if (pathname === '/new') return { page: 'shop', category: 'all', collection: 'all', newOnly: true };
  if (pathname === '/about') return { page: 'about' };
  if (pathname === '/contact') return { page: 'contact' };
  if (pathname === '/checkout') return { page: 'checkout' };
  if (pathname.startsWith('/product/')) {
    const id = decodeURIComponent(rawPathname.slice('/product/'.length));
    if (id) return { page: 'product', productId: id };
  }
  return { page: 'home' };
}

function routeToPath(route: PageRoute): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'shop':
      if (route.newOnly) return '/new';
      if (route.collection && route.collection !== 'all') return '/collections';
      return '/shop';
    case 'product':
      return `/product/${encodeURIComponent(route.productId)}`;
    case 'checkout':
      return '/checkout';
    case 'about':
      return '/about';
    case 'contact':
      return '/contact';
    case 'admin':
      if (route.section && route.section !== 'dashboard') {
        return `/admin/${route.section}`;
      }
      return '/admin';
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(parseRouteFromLocation);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [categories, setCategories] = useState<CategoryRecord[]>([]);
  const [collections, setCollections] = useState<CollectionRecord[]>([]);
  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [settings, setSettings] = useState<WebsiteSettingsRecord | null>(null);

  const [cart, setCart] = useState<CartItem[]>(loadStoredCart);
  const [buyNowItem, setBuyNowItem] = useState<CartItem | null>(loadStoredBuyNow);
  const [wishlistIds, setWishlistIds] = useState<string[]>(loadStoredWishlist);

  const [adminUser, setAdminUser] = useState<AdminUserProfile | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Shop filter state
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedCollection, setSelectedCollection] = useState<CollectionId | 'all'>('all');
  const [newOnly, setNewOnly] = useState(false);
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [shopSearch, setShopSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const refreshStorefront = useCallback(async () => {
    try {
      const response = await fetch('/api/storefront', { cache: 'no-store' });
      if (!response.ok) return;
      const payload = (await response.json()) as {
        products?: Product[];
        categories?: CategoryRecord[];
        collections?: CollectionRecord[];
        settings?: WebsiteSettingsRecord;
        reviews?: ReviewRecord[];
      };
      if (Array.isArray(payload.products) && payload.products.length > 0) {
        setProducts(payload.products);
      }
      if (Array.isArray(payload.categories)) setCategories(payload.categories);
      if (Array.isArray(payload.collections)) setCollections(payload.collections);
      if (payload.settings) setSettings(payload.settings);
      if (Array.isArray(payload.reviews)) setReviews(payload.reviews);
    } catch {
      // Retain seeded catalog fallback if network request fails
    }
  }, []);

  const checkAdminSession = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/auth/status', {
        credentials: 'include',
      });
      if (res.ok) {
        const data = (await res.json()) as {
          authenticated?: boolean;
          user?: AdminUserProfile | null;
        };
        setAdminUser(data.authenticated && data.user ? data.user : null);
      } else {
        setAdminUser(null);
      }
    } catch {
      setAdminUser(null);
    } finally {
      setAuthChecked(true);
    }
  }, []);

  useEffect(() => {
    void refreshStorefront();
  }, [refreshStorefront]);

  useEffect(() => {
    if (route.page === 'admin' && !authChecked) {
      void checkAdminSession();
    }
  }, [route.page, authChecked, checkAdminSession]);

  // Redirect unauthenticated users hitting /admin/* subpaths back to /admin
  useEffect(() => {
    if (!authChecked) return;
    if (
      route.page === 'admin' &&
      !adminUser &&
      window.location.pathname !== '/admin'
    ) {
      window.history.replaceState(null, '', '/admin');
      setRoute({ page: 'admin', section: 'dashboard' });
    }
  }, [authChecked, adminUser, route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRouteFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      if (buyNowItem) {
        window.sessionStorage.setItem(BUY_NOW_STORAGE_KEY, JSON.stringify(buyNowItem));
      } else {
        window.sessionStorage.removeItem(BUY_NOW_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [buyNowItem]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  const navigate = (nextRoute: PageRoute) => {
    if (nextRoute.page === 'shop') {
      if (nextRoute.category !== undefined) setSelectedCategory(nextRoute.category);
      if (nextRoute.collection !== undefined) setSelectedCollection(nextRoute.collection);
      setNewOnly(Boolean(nextRoute.newOnly));
      setWishlistOnly(Boolean(nextRoute.wishlistOnly));
    }

    const nextPath =
      nextRoute.page === 'admin' && !adminUser ? '/admin' : routeToPath(nextRoute);
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddToCart = (
    product: Product,
    colorName: string,
    size: string,
    quantity = 1
  ) => {
    setCart((prev) =>
      addOrIncrementCartItem(prev, product, colorName, size, quantity)
    );
    setCartDrawerOpen(true);
  };

  const handleBuyNow = (
    product: Product,
    colorName: string,
    size: string,
    quantity = 1
  ) => {
    const [isolated] = addOrIncrementCartItem([], product, colorName, size, quantity);
    setBuyNowItem(isolated || null);
    setCartDrawerOpen(false);
    navigate({ page: 'checkout' });
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) => updateCartItemQuantity(prev, key, delta));
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => removeCartItem(prev, key));
  };

  const activeProduct =
    route.page === 'product'
      ? products.find((p) => p.id === route.productId) || products[0]
      : null;

  const isAdminRoute = route.page === 'admin';

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF9F3] text-[#30262B]">
      {!isAdminRoute && (
        <Navbar
          currentRoute={route}
          cartCount={calculateCartCount(cart)}
          wishlistCount={wishlistIds.length}
          settings={settings}
          onNavigate={navigate}
          onOpenCart={() => setCartDrawerOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
        />
      )}

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage
            products={products}
            categories={categories}
            reviews={reviews}
            settings={settings}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
          />
        )}

        {route.page === 'shop' && (
          <ShopPage
            products={products}
            categories={categories}
            collections={collections}
            selectedCategory={selectedCategory}
            selectedCollection={selectedCollection}
            newOnly={newOnly}
            wishlistOnly={wishlistOnly}
            searchQuery={shopSearch}
            sortBy={sortBy}
            wishlistIds={wishlistIds}
            onCategoryChange={setSelectedCategory}
            onCollectionChange={setSelectedCollection}
            onNewOnlyChange={setNewOnly}
            onWishlistOnlyChange={setWishlistOnly}
            onSearchChange={setShopSearch}
            onSortChange={setSortBy}
            onToggleWishlist={handleToggleWishlist}
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
          />
        )}

        {route.page === 'product' && activeProduct && (
          <ProductDetailPage
            product={activeProduct}
            allProducts={products}
            settings={settings}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onNavigate={navigate}
          />
        )}

        {route.page === 'checkout' && (
          <CheckoutPage
            items={buyNowItem ? [buyNowItem] : cart}
            isBuyNow={Boolean(buyNowItem)}
            bagItemCount={cart.length}
            settings={settings}
            onClearCart={() => {
              if (buyNowItem) {
                setBuyNowItem(null);
              } else {
                setCart([]);
              }
            }}
            onSwitchToCart={() => setBuyNowItem(null)}
            onOrderPlaced={refreshStorefront}
            onNavigate={navigate}
          />
        )}

        {route.page === 'about' && <AboutPage settings={settings} onNavigate={navigate} />}

        {route.page === 'contact' && <ContactPage settings={settings} />}

        {route.page === 'admin' && (
          <AdminPage
            section={route.section || 'dashboard'}
            adminUser={adminUser}
            authChecked={authChecked}
            onAdminUserChange={setAdminUser}
            onNavigate={navigate}
            onCatalogUpdated={refreshStorefront}
          />
        )}
      </main>

      {!isAdminRoute && (
        <Footer categories={categories} settings={settings} onNavigate={navigate} />
      )}

      {!isAdminRoute && <FloatingWhatsAppButton settings={settings} />}

      <CartDrawer
        open={cartDrawerOpen}
        items={cart}
        settings={settings}
        onClose={() => setCartDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setBuyNowItem(null);
          setCartDrawerOpen(false);
          navigate({ page: 'checkout' });
        }}
        onNavigate={navigate}
      />

      <SearchOverlay
        open={searchOpen}
        products={products}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}
