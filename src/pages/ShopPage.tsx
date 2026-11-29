import { Heart, Search, X } from 'lucide-react';
import {
  FEATURED_CATEGORIES,
  PRODUCTS,
  TRENDING_COLLECTIONS,
} from '../data/products';
import type {
  CategoryId,
  CollectionId,
  PageRoute,
  Product,
  SortOption,
} from '../types/shop';
import { filterProducts } from '../utils/shopLogic';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  selectedCategory: CategoryId | 'all';
  selectedCollection: CollectionId | 'all';
  newOnly: boolean;
  wishlistOnly: boolean;
  searchQuery: string;
  sortBy: SortOption;
  wishlistIds: string[];
  onCategoryChange: (cat: CategoryId | 'all') => void;
  onCollectionChange: (col: CollectionId | 'all') => void;
  onNewOnlyChange: (val: boolean) => void;
  onWishlistOnlyChange: (val: boolean) => void;
  onSearchChange: (q: string) => void;
  onSortChange: (sort: SortOption) => void;
  onToggleWishlist: (productId: string) => void;
  onNavigate: (route: PageRoute) => void;
  onAddToCart: (product: Product, colorName: string, size: string) => void;
}

export function ShopPage({
  selectedCategory,
  selectedCollection,
  newOnly,
  wishlistOnly,
  searchQuery,
  sortBy,
  wishlistIds,
  onCategoryChange,
  onCollectionChange,
  onNewOnlyChange,
  onWishlistOnlyChange,
  onSearchChange,
  onSortChange,
  onToggleWishlist,
  onNavigate,
  onAddToCart,
}: ShopPageProps) {
  const filtered = filterProducts(PRODUCTS, {
    category: selectedCategory,
    collection: selectedCollection,
    newOnly,
    wishlistOnly,
    wishlistIds,
    searchQuery,
    sortBy,
  });

  const activeCollectionInfo = TRENDING_COLLECTIONS.find(
    (c) => c.id === selectedCollection
  );

  const resetAllFilters = () => {
    onCategoryChange('all');
    onCollectionChange('all');
    onNewOnlyChange(false);
    onWishlistOnlyChange(false);
    onSearchChange('');
    onSortChange('featured');
  };

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedCollection !== 'all' ||
    newOnly ||
    wishlistOnly ||
    searchQuery.trim().length > 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
      {/* Page Header */}
      <div className="border-b border-[#EAE0E3] pb-8">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7A6394]">
          Handcrafted Catalogue
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-4xl font-semibold text-[#2D2228] sm:text-5xl">
              {wishlistOnly
                ? 'Saved Wishlist'
                : newOnly
                ? 'New Arrivals'
                : activeCollectionInfo
                ? activeCollectionInfo.name
                : 'Shop Handmade Crochet'}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#6E5D66]">
              {activeCollectionInfo
                ? activeCollectionInfo.description
                : 'Every crochet bag, cardigan, flower bouquet, accessory, plushie, and decor item is handcrafted individually to order.'}
            </p>
          </div>

          <p className="text-sm font-medium text-[#6E5D66] tabular-nums shrink-0">
            Showing {filtered.length} {filtered.length === 1 ? 'design' : 'designs'}
          </p>
        </div>

        {/* Search + Sort Controls */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7D6B74]" />
            <label htmlFor="shop-filter-search" className="sr-only">
              Filter products by name, color, or category
            </label>
            <input
              id="shop-filter-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search bags, tulips, cardigans, pastel colors..."
              className="w-full rounded-full border border-[#DFD2D7] bg-white py-2.5 pl-10 pr-4 text-sm text-[#2D2228] placeholder-[#8E7D86] focus:border-[#9E556B] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNewOnlyChange(!newOnly)}
              aria-pressed={newOnly}
              className={`rounded-full border px-4 py-2 text-xs font-medium whitespace-nowrap ${
                newOnly
                  ? 'border-[#9E556B] bg-[#9E556B] text-white'
                  : 'border-[#DFD2D7] bg-white text-[#4B3B43] hover:bg-[#F5EEF0]'
              }`}
            >
              New Arrivals
            </button>

            <button
              type="button"
              onClick={() => onWishlistOnlyChange(!wishlistOnly)}
              aria-pressed={wishlistOnly}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium whitespace-nowrap ${
                wishlistOnly
                  ? 'border-[#7A6394] bg-[#7A6394] text-white'
                  : 'border-[#DFD2D7] bg-white text-[#4B3B43] hover:bg-[#F5EEF0]'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${wishlistOnly ? 'fill-current' : ''}`} />
              <span>Wishlist ({wishlistIds.length})</span>
            </button>

            <label htmlFor="shop-sort-select" className="sr-only">
              Sort products
            </label>
            <select
              id="shop-sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="rounded-full border border-[#DFD2D7] bg-white px-4 py-2 text-xs font-medium text-[#2D2228] focus:border-[#9E556B] focus:outline-none"
            >
              <option value="featured">Sort: Best Sellers First</option>
              <option value="newest">Sort: Newest Designs</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Trending Collections Tabs */}
      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#6E5D66]">
          Trending Collections
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onCollectionChange('all')}
            className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap ${
              selectedCollection === 'all'
                ? 'bg-[#2D2228] text-white'
                : 'bg-[#F5EEF0] text-[#4B3B43] hover:bg-[#EADCE1]'
            }`}
          >
            All Collections
          </button>
          {TRENDING_COLLECTIONS.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => {
                onCollectionChange(col.id);
                onCategoryChange('all');
              }}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap ${
                selectedCollection === col.id
                  ? 'bg-[#7A6394] text-white'
                  : 'bg-[#F5EEF0] text-[#4B3B43] hover:bg-[#EADCE1]'
              }`}
            >
              {col.name}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#6E5D66]">
          Categories
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onCategoryChange('all')}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'border-[#9E556B] bg-[#9E556B] text-white'
                : 'border-[#DFD2D7] bg-white text-[#4B3B43] hover:bg-[#F5EEF0]'
            }`}
          >
            All Categories
          </button>
          {FEATURED_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                onCategoryChange(cat.id);
                onCollectionChange('all');
              }}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap ${
                selectedCategory === cat.id
                  ? 'border-[#9E556B] bg-[#9E556B] text-white'
                  : 'border-[#DFD2D7] bg-white text-[#4B3B43] hover:bg-[#F5EEF0]'
              }`}
            >
              {cat.name}
            </button>
          ))}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-[#9E556B] hover:bg-[#F8F1F4]"
            >
              <X className="h-3.5 w-3.5" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-[#EAE0E3] bg-white px-6 py-16 text-center">
          <p className="font-display text-3xl font-medium text-[#2D2228]">
            No crochet pieces match these filters
          </p>
          <p className="mt-2 text-sm text-[#6E5D66]">
            {wishlistOnly
              ? 'Tap the heart icon on any product to save your favorites here.'
              : 'Try clearing one of your filters or exploring another collection.'}
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-6 rounded-full bg-[#9E556B] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#864357]"
          >
            View All Handmade Pieces
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onViewDetails={(id) => onNavigate({ page: 'product', productId: id })}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}
