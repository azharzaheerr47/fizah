import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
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
import { applyDocumentSeo } from './utils/clientSeo';
import {
  buildRouteCanonicalPath,
  buildSeoDescriptor,
  findCollectionLandingMeta,
  normalizeCanonicalOrigin,
} from './utils/seo';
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
import { HomePage } from './pages/HomePage';

const ShopPage = lazy(() =>
  import('./pages/ShopPage').then((m) => ({ default: m.ShopPage }))
);
const CollectionsPage = lazy(() =>
  import('./pages/CollectionsPage').then((m) => ({ default: m.CollectionsPage }))
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const CheckoutPage = lazy(() =>
  import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((m) => ({ default: m.AdminPage }))
);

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

interface ParsedLocationState {
  route: PageRoute;
  category: CategoryId | 'all';
  collection: CollectionId | 'all';
  newOnly: boolean;
  wishlistOnly: boolean;
  searchQuery: string;
}

function parseRouteFromLocation(): ParsedLocationState {
  if (typeof window === 'undefined') {
    return {
      route: { page: 'home' },
      category: 'all',
      collection: 'all',
      newOnly: false,
      wishlistOnly: false,
      searchQuery: '',
    };
  }
  const rawPathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const pathname = rawPathname.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  const querySearch = params.get('q') || '';
  const queryWishlist = params.get('wishlist') === '1' || params.get('wishlist') === 'true';

  if (window.location.hash === '#admin' || pathname === '/admin') {
    return {
      route: { page: 'admin', section: 'dashboard' },
      category: 'all',
      collection: 'all',
      newOnly: false,
      wishlistOnly: false,
      searchQuery: '',
    };
  }
  if (pathname.startsWith('/admin/')) {
    const sub = pathname.slice('/admin/'.length) as AdminSection;
    const section = VALID_ADMIN_SECTIONS.includes(sub) ? sub : 'dashboard';
    return {
      route: { page: 'admin', section },
      category: 'all',
      collection: 'all',
      newOnly: false,
      wishlistOnly: false,
      searchQuery: '',
    };
  }
  if (pathname === '/' || pathname === '/home') {
    return {
      route: { page: 'home' },
      category: 'all',
      collection: 'all',
      newOnly: false,
      wishlistOnly: false,
      searchQuery: '',
    };
  }
  if (pathname === '/shop') {
    return {
      route: { page: 'shop', category: 'all', collection: 'all', wishlistOnly: queryWishlist },
      category: 'all',
      collection: 'all',
      newOnly: false,
      wishlistOnly: queryWishlist,
      searchQuery: querySearch,
    };
  }
  if (pathname === '/collections') {
    return {
      route: { page: 'collections' },
      category: 'all',
      collection: 'all',
      newOnly: false,
      wishlistOnly: false,
      searchQuery: '',
    };
  }
  if (pathname.startsWith('/collections/')) {
    const slug = decodeURIComponent(rawPathname.slice('/collections/'.length)).toLowerCase();
    const meta = findCollectionLandingMeta(slug);
    if (meta) {
      const cat = meta.filterType === 'category' ? meta.filterId : 'all';
      const col = meta.filterType === 'collection' ? meta.filterId : 'all';
      return {
        route: { page: 'shop', category: cat, collection: col },
        category: cat,
        collection: col,
        newOnly: false,
        wishlistOnly: false,
        searchQuery: querySearch,
      };
    }
    return {
      route: { page: 'shop', category: 'all', collection: slug },
      category: 'all',
      collection: slug,
      newOnly: false,
      wishlistOnly: false,
      searchQuery: querySearch,
    };
  }
  if (pathname === '/new') {
    return {
      route: { page: 'shop', category: 'all', collection: 'all', newOnly: true },
      category: 'all',
      collection: 'all',
      newOnly: true,
      wishlistOnly: false,
      searchQuery: querySearch,
    };
  }
  if (pathname === '/about') {
    return {
      route: { page: 'about' },
      category: 'all',
      collection: 'all',
      newOnly: false,
      wishlistOnly: false,
      searchQuery: '',
    };
  }
  if (pathname === '/contact') {
    return {
      route: { page: 'contact' },
      category: 'all',
      collection: 'all',
      newOnly: false,
      wishlistOnly: false,
      searchQuery: '',
    };
  }
  if (pathname === '/checkout') {
    return {
      route: { page: 'checkout' },
      category: 'all',
      collection: 'all',
      newOnly: false,
      wishlistOnly: false,
      searchQuery: '',
    };
  }
  if (pathname.startsWith('/product/')) {
    const id = decodeURIComponent(rawPathname.slice('/product/'.length));
    if (id) {
      return {
        route: { page: 'product', productId: id },
        category: 'all',
        collection: 'all',
        newOnly: false,
        wishlistOnly: false,
        searchQuery: '',
      };
    }
  }
  if (pathname.startsWith('/products/')) {
    const id = decodeURIComponent(rawPathname.slice('/products/'.length));
    if (id) {
      return {
        route: { page: 'product', productId: id },
        category: 'all',
        collection: 'all',
        newOnly: false,
        wishlistOnly: false,
        searchQuery: '',
      };
    }
  }
  return {
    route: { page: 'not-found', attemptedPath: rawPathname },
    category: 'all',
    collection: 'all',
    newOnly: false,
    wishlistOnly: false,
    searchQuery: '',
  };
}

function PageFallbackLoader() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-7xl items-center justify-center px-4 py-16">
      <div className="text-center">
        <div className="mx-auto h-7 w-7 animate-spin rounded-full border-2 border-[#EBDCE1] border-t-[#76546A]" />
        <p className="mt-3 text-xs font-medium uppercase tracking-[0.16em] text-[#76546A]">
          Loading FIZAH.KNITS…
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [initialParsed] = useState<ParsedLocationState>(parseRouteFromLocation);
  const [route, setRoute] = useState<PageRoute>(initialParsed.route);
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
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(
    initialParsed.category
  );
  const [selectedCollection, setSelectedCollection] = useState<CollectionId | 'all'>(
    initialParsed.collection
  );
  const [newOnly, setNewOnly] = useState(initialParsed.newOnly);
  const [wishlistOnly, setWishlistOnly] = useState(initialParsed.wishlistOnly);
  const [shopSearch, setShopSearch] = useState(initialParsed.searchQuery);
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
      const parsed = parseRouteFromLocation();
      setRoute(parsed.route);
      setSelectedCategory(parsed.category);
      setSelectedCollection(parsed.collection);
      setNewOnly(parsed.newOnly);
      setWishlistOnly(parsed.wishlistOnly);
      setShopSearch(parsed.searchQuery);
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  // Synchronize client-side SEO title, meta description, canonical, robots, OG, Twitter & JSON-LD
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const configuredOrigin =
      (import.meta.env.VITE_SITE_URL as string | undefined) || window.location.origin;
    const origin = normalizeCanonicalOrigin(configuredOrigin);

    const activeProduct =
      route.page === 'product'
        ? products.find(
            (p) =>
              p.published !== false &&
              (p.slug === route.productId || p.id === route.productId)
          )
        : undefined;

    const productReviews = activeProduct
      ? reviews.filter(
          (r) => r.productId === activeProduct.id && r.status === 'APPROVED'
        )
      : [];

    const hasNonIndexableQuery =
      Boolean(shopSearch.trim()) ||
      wishlistOnly ||
      window.location.search.includes('q=') ||
      window.location.search.includes('wishlist=');

    const effectiveRoute: PageRoute =
      route.page === 'shop'
        ? {
            page: 'shop',
            category: selectedCategory,
            collection: selectedCollection,
            newOnly,
            wishlistOnly,
          }
        : route;

    const descriptor = buildSeoDescriptor({
      origin,
      route: effectiveRoute,
      products,
      categories,
      collections,
      settings,
      productReviews,
      hasNonIndexableQuery,
    });
    applyDocumentSeo(descriptor);
  }, [
    route,
    products,
    categories,
    collections,
    settings,
    reviews,
    selectedCategory,
    selectedCollection,
    newOnly,
    wishlistOnly,
    shopSearch,
  ]);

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
      if (!nextRoute.wishlistOnly) {
        setShopSearch('');
      }
    }

    const nextPath =
      nextRoute.page === 'admin' && !adminUser
        ? '/admin'
        : nextRoute.page === 'shop' && nextRoute.wishlistOnly
          ? '/shop?wishlist=1'
          : buildRouteCanonicalPath(nextRoute);
    if (`${window.location.pathname}${window.location.search}` !== nextPath || window.location.hash) {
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
      ? products.find(
          (p) =>
            p.published !== false &&
            (p.slug === route.productId || p.id === route.productId)
        ) || null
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

        {route.page !== 'home' && (
          <Suspense fallback={<PageFallbackLoader />}>
            {route.page === 'collections' && (
              <CollectionsPage
                products={products}
                categories={categories}
                collections={collections}
                onNavigate={navigate}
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
                onCategoryChange={(cat) => {
                  setSelectedCategory(cat);
                  if (cat !== 'all') {
                    navigate({ page: 'shop', category: cat, collection: 'all' });
                  } else if (selectedCollection === 'all') {
                    navigate({ page: 'shop', category: 'all', collection: 'all' });
                  }
                }}
                onCollectionChange={(col) => {
                  setSelectedCollection(col);
                  if (col !== 'all') {
                    navigate({ page: 'shop', category: 'all', collection: col });
                  } else if (selectedCategory === 'all') {
                    navigate({ page: 'shop', category: 'all', collection: 'all' });
                  }
                }}
                onNewOnlyChange={(val) =>
                  navigate({ page: 'shop', category: 'all', collection: 'all', newOnly: val })
                }
                onWishlistOnlyChange={(val) =>
                  navigate({
                    page: 'shop',
                    category: 'all',
                    collection: 'all',
                    wishlistOnly: val,
                  })
                }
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

            {((route.page === 'product' && !activeProduct) ||
              route.page === 'not-found') && (
              <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#76546A]">
                  404 · Page Not Found
                </p>
                <h1 className="mt-3 font-display text-4xl font-semibold text-[#30262B] sm:text-5xl">
                  We Couldn&apos;t Find That Stitch
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-[#5C4A54] sm:text-base">
                  The crochet piece or page you requested is unavailable or may have moved. Browse our handmade crochet collections or return to the homepage.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                  <a
                    href="/shop"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate({ page: 'shop', category: 'all', collection: 'all' });
                    }}
                    className="rounded-full bg-[#76546A] px-6 py-3 text-sm font-medium text-white hover:bg-[#5E4154]"
                  >
                    Shop All Handmade Pieces
                  </a>
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate({ page: 'home' });
                    }}
                    className="rounded-full border border-[#C58F9D] bg-white px-6 py-3 text-sm font-medium text-[#30262B] hover:bg-[#F5E6EA]"
                  >
                    Return Home
                  </a>
                </div>
              </div>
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

            {route.page === 'about' && (
              <AboutPage settings={settings} onNavigate={navigate} />
            )}

            {route.page === 'contact' && (
              <ContactPage settings={settings} onNavigate={navigate} />
            )}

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
          </Suspense>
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
