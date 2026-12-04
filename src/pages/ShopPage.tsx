import { Heart, Search, X } from 'lucide-react';
import { FEATURED_CATEGORIES, TRENDING_COLLECTIONS } from '../catalog/products';
import type {
  CategoryId,
  CategoryRecord,
  CollectionId,
  CollectionRecord,
  PageRoute,
  Product,
  SortOption,
} from '../types/shop';
import { filterProducts } from '../utils/shopLogic';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  products: Product[];
  categories?: CategoryRecord[];
  collections?: CollectionRecord[];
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
  products,
  categories,
  collections,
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
  const publishedProducts = products.filter((p) => p.published !== false);

  const visibleCategories =
    categories && categories.length > 0
      ? categories.filter((c) => c.visible)
      : FEATURED_CATEGORIES.map((c) => ({ id: c.id, name: c.name }));

  const rawCollections =
    collections && collections.length > 0
      ? collections.filter((c) => c.visible)
      : TRENDING_COLLECTIONS.map((c) => ({
          id: c.id,
          name: c.name,
          description: c.description,
        }));

  // Filter out empty collections so zero-item tabs never render
  const activeCollections = rawCollections.filter((col) =>
    publishedProducts.some((p) => p.collection === col.id)
  );

  const filtered = filterProducts(publishedProducts, {
    category: selectedCategory,
    collection: selectedCollection,
    newOnly,
    wishlistOnly,
    wishlistIds,
    searchQuery,
    sortBy,
  });

  const activeCollectionInfo = rawCollections.find((c) => c.id === selectedCollection);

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
      <div className="border-b border-[#EBDCE1] pb-8">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#76546A]">
          Handcrafted Catalogue
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-4xl font-semibold text-[#30262B] sm:text-5xl">
              {wishlistOnly
                ? 'Saved Wishlist'
                : newOnly
                ? 'New Arrivals'
                : activeCollectionInfo
                ? activeCollectionInfo.name
                : 'Shop Handmade Crochet'}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#5C4A54]">
              {activeCollectionInfo
                ? activeCollectionInfo.description
                : 'Every crochet bag, cardigan, flower bouquet, accessory, plushie, and decor item is handcrafted individually to order.'}
            </p>
          </div>

          <p className="shrink-0 text-sm font-medium tabular-nums text-[#5C4A54]">
            Showing {filtered.length} {filtered.length === 1 ? 'design' : 'designs'}
          </p>
        </div>

        {/* Search + Sort Controls */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-md flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#76546A]" />
            <label htmlFor="shop-filter-search" className="sr-only">
              Filter products by name, color, or category
            </label>
            <input
              id="shop-filter-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search bags, tulips, cardigans, pastel colors..."
              className="w-full rounded-full border border-[#DFD2D7] bg-white py-2.5 pl-10 pr-4 text-sm text-[#30262B] placeholder-[#8A7580] focus:border-[#76546A] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNewOnlyChange(!newOnly)}
              aria-pressed={newOnly}
              className={`whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium ${
                newOnly
                  ? 'border-[#76546A] bg-[#76546A] text-white'
                  : 'border-[#DFD2D7] bg-white text-[#30262B] hover:bg-[#F5E6EA]'
              }`}
            >
              New Arrivals
            </button>

            <button
              type="button"
              onClick={() => onWishlistOnlyChange(!wishlistOnly)}
              aria-pressed={wishlistOnly}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium ${
                wishlistOnly
                  ? 'border-[#76546A] bg-[#76546A] text-white'
                  : 'border-[#DFD2D7] bg-white text-[#30262B] hover:bg-[#F5E6EA]'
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
              className="rounded-full border border-[#DFD2D7] bg-white px-4 py-2 text-xs font-medium text-[#30262B] focus:border-[#76546A] focus:outline-none"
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
        <p className="text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
          Trending Collections
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onCollectionChange('all')}
            className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium ${
              selectedCollection === 'all'
                ? 'bg-[#30262B] text-white'
                : 'bg-[#F5E6EA] text-[#30262B] hover:bg-[#EBD3DA]'
            }`}
          >
            All Collections
          </button>
          {activeCollections.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => {
                onCollectionChange(col.id);
                onCategoryChange('all');
              }}
              className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium ${
                selectedCollection === col.id
                  ? 'bg-[#76546A] text-white'
                  : 'bg-[#F5E6EA] text-[#30262B] hover:bg-[#EBD3DA]'
              }`}
            >
              {col.name}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
          Categories
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onCategoryChange('all')}
            className={`whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium ${
              selectedCategory === 'all'
                ? 'border-[#C58F9D] bg-[#C58F9D] text-white'
                : 'border-[#DFD2D7] bg-white text-[#30262B] hover:bg-[#F5E6EA]'
            }`}
          >
            All Categories
          </button>
          {visibleCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                onCategoryChange(cat.id);
                onCollectionChange('all');
              }}
              className={`whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                selectedCategory === cat.id
                  ? 'border-[#C58F9D] bg-[#C58F9D] text-white'
                  : 'border-[#DFD2D7] bg-white text-[#30262B] hover:bg-[#F5E6EA]'
              }`}
            >
              {cat.name}
            </button>
          ))}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-[#76546A] hover:bg-[#F5E6EA]"
            >
              <X className="h-3.5 w-3.5" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-[#EBDCE1] bg-white px-6 py-16 text-center">
          <p className="font-display text-3xl font-medium text-[#30262B]">
            No crochet pieces match these filters
          </p>
          <p className="mt-2 text-sm text-[#5C4A54]">
            {wishlistOnly
              ? 'Tap the heart icon on any product to save your favorites here.'
              : 'Try clearing one of your filters or exploring another collection.'}
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-6 rounded-full bg-[#76546A] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#5E4154]"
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
