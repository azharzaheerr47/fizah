import { useCallback, useEffect, useState } from 'react';
import { PRODUCTS } from './data/products';
import type {
  CartItem,
  CategoryId,
  CollectionId,
  PageRoute,
  Product,
  SortOption,
} from './types/shop';
import {
  addOrIncrementCartItem,
  calculateCartCount,
  removeCartItem,
  updateCartItemQuantity,
} from './utils/shopLogic';
import { CartDrawer } from './components/CartDrawer';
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
const WISHLIST_STORAGE_KEY = 'fizah_knits_wishlist_v1';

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

function getInitialRoute(): PageRoute {
  if (typeof window !== 'undefined' && window.location.hash === '#admin') {
    return { page: 'admin' };
  }
  return { page: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(getInitialRoute);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>(loadStoredCart);
  const [wishlistIds, setWishlistIds] = useState<string[]>(loadStoredWishlist);
  const [adminToken, setAdminToken] = useState<string | null>(null);

  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Shop filter state
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedCollection, setSelectedCollection] = useState<CollectionId | 'all'>('all');
  const [newOnly, setNewOnly] = useState(false);
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [shopSearch, setShopSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const refreshProducts = useCallback(async () => {
    try {
      const response = await fetch('/api/products');
      if (!response.ok) return;
      const payload = (await response.json()) as { products?: Product[] };
      if (Array.isArray(payload.products) && payload.products.length > 0) {
        setProducts(payload.products);
      }
    } catch {
      // Retain seeded catalog fallback if network request fails
    }
  }, []);

  useEffect(() => {
    void refreshProducts();
  }, [refreshProducts]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#admin') {
        setRoute({ page: 'admin' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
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
    if (nextRoute.page === 'admin') {
      if (window.location.hash !== '#admin') {
        window.history.replaceState(null, '', '#admin');
      }
    } else if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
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
    setCart((prev) =>
      addOrIncrementCartItem(prev, product, colorName, size, quantity)
    );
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

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF9F3] text-[#30262B]">
      <Navbar
        currentRoute={route}
        cartCount={calculateCartCount(cart)}
        wishlistCount={wishlistIds.length}
        onNavigate={navigate}
        onOpenCart={() => setCartDrawerOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage
            products={products}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
          />
        )}

        {route.page === 'shop' && (
          <ShopPage
            products={products}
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
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onNavigate={navigate}
          />
        )}

        {route.page === 'checkout' && (
          <CheckoutPage
            items={cart}
            onClearCart={() => setCart([])}
            onNavigate={navigate}
          />
        )}

        {route.page === 'about' && <AboutPage onNavigate={navigate} />}

        {route.page === 'contact' && <ContactPage />}

        {route.page === 'admin' && (
          <AdminPage
            authToken={adminToken}
            onAuthTokenChange={setAdminToken}
            onCatalogUpdated={refreshProducts}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <CartDrawer
        open={cartDrawerOpen}
        items={cart}
        onClose={() => setCartDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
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
