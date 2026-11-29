import { useEffect, useState } from 'react';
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
import { CheckoutPage } from './pages/CheckoutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopPage } from './pages/ShopPage';

const CART_STORAGE_KEY = 'loom_petal_cart_v1';
const WISHLIST_STORAGE_KEY = 'loom_petal_wishlist_v1';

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

export default function App() {
  const [route, setRoute] = useState<PageRoute>({ page: 'home' });
  const [cart, setCart] = useState<CartItem[]>(loadStoredCart);
  const [wishlistIds, setWishlistIds] = useState<string[]>(loadStoredWishlist);

  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Shop filter state
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedCollection, setSelectedCollection] = useState<CollectionId | 'all'>('all');
  const [newOnly, setNewOnly] = useState(false);
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [shopSearch, setShopSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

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
      ? PRODUCTS.find((p) => p.id === route.productId) || PRODUCTS[0]
      : null;

  return (
    <div className="flex min-h-screen flex-col bg-[#FCF9F7] text-[#2D2228]">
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
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
          />
        )}

        {route.page === 'shop' && (
          <ShopPage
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
        products={PRODUCTS}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}
