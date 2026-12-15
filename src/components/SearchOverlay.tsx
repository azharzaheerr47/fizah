import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { PageRoute, Product } from '../types/shop';
import { filterProducts, formatPKR } from '../utils/shopLogic';
import { ProductMedia } from './ProductMedia';

interface SearchOverlayProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
}

export function SearchOverlay({
  open,
  products,
  onClose,
  onNavigate,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const results = filterProducts(products, { searchQuery: query }).slice(0, 6);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#30262B]/40 px-4 pt-16 backdrop-blur-[2px] sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search handmade crochet catalog"
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#EBDCE1] bg-[#FFF9F3] shadow-xl">
        <div className="flex items-center gap-3 border-b border-[#EBDCE1] px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-[#5C4A54]" />
          <label htmlFor="boutique-search-input" className="sr-only">
            Search crochet bags, flowers, cardigans, plushies
          </label>
          <input
            id="boutique-search-input"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search daisy tote, tulip bouquet, cardigan, bow..."
            className="w-full bg-transparent text-base text-[#30262B] placeholder-[#8E7D86] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#5C4A54] hover:bg-[#F5E6EA] hover:text-[#30262B]"
            aria-label="Close search"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-5">
          {results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-display text-2xl text-[#30262B]">No matching pieces found</p>
              <p className="mt-1 text-sm text-[#5C4A54]">
                Try searching for &ldquo;daisy&rdquo;, &ldquo;tulip&rdquo;, &ldquo;lavender&rdquo;, or &ldquo;teddy&rdquo;.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between pb-2 text-xs text-[#5C4A54]">
                <span>{query.trim() ? 'Matching Designs' : 'Popular Handmade Pieces'}</span>
                <a
                  href="/shop"
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                      e.preventDefault();
                      onClose();
                      onNavigate({ page: 'shop', category: 'all', collection: 'all' });
                    }
                  }}
                  className="font-medium text-[#76546A] hover:underline"
                >
                  Browse full shop
                </a>
              </div>
              {results.map((product) => {
                const slug = product.slug || product.id;
                return (
                  <a
                    key={product.id}
                    href={`/product/${encodeURIComponent(slug)}`}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                        e.preventDefault();
                        onClose();
                        onNavigate({ page: 'product', productId: slug });
                      }
                    }}
                    className="flex w-full items-center gap-4 rounded-xl p-2.5 text-left transition-colors hover:bg-[#F5E6EA]"
                  >
                    <ProductMedia
                      src={product.primaryImage}
                      alt={`${product.name} — handmade ${product.categoryLabel}`}
                      motif={product.motif}
                      colorHex={product.colors[0]?.hex}
                      accentHex={product.colors[0]?.accentHex}
                      width={120}
                      height={100}
                      className="h-14 w-16 shrink-0 rounded-lg"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#30262B]">
                        {product.name}
                      </p>
                      <p className="truncate text-xs text-[#5C4A54]">
                        {product.categoryLabel} · {product.colors.length} yarn shades
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-semibold text-[#30262B] tabular-nums">
                      {formatPKR(product.price)}
                    </span>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
