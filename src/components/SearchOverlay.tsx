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
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#2D2228]/40 px-4 pt-16 backdrop-blur-[2px] sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search handmade crochet catalog"
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#EAE0E3] bg-[#FCF9F7] shadow-xl">
        <div className="flex items-center gap-3 border-b border-[#EAE0E3] px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-[#6E5D66]" />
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
            className="w-full bg-transparent text-base text-[#2D2228] placeholder-[#8E7D86] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#6E5D66] hover:bg-[#F5EEF0] hover:text-[#2D2228]"
            aria-label="Close search"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-5">
          {results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-display text-2xl text-[#2D2228]">No matching pieces found</p>
              <p className="mt-1 text-sm text-[#6E5D66]">
                Try searching for &ldquo;daisy&rdquo;, &ldquo;tulip&rdquo;, &ldquo;lavender&rdquo;, or &ldquo;teddy&rdquo;.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between pb-2 text-xs text-[#6E5D66]">
                <span>{query.trim() ? 'Matching Designs' : 'Popular Handmade Pieces'}</span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate({ page: 'shop', category: 'all', collection: 'all' });
                  }}
                  className="font-medium text-[#9E556B] hover:underline"
                >
                  Browse full shop
                </button>
              </div>
              {results.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate({ page: 'product', productId: product.id });
                  }}
                  className="flex w-full items-center gap-4 rounded-xl p-2.5 text-left transition-colors hover:bg-[#F5EEF0]"
                >
                  <ProductMedia
                    src={product.primaryImage}
                    alt={product.name}
                    motif={product.motif}
                    colorHex={product.colors[0]?.hex}
                    accentHex={product.colors[0]?.accentHex}
                    className="h-14 w-16 shrink-0 rounded-lg"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#2D2228]">
                      {product.name}
                    </p>
                    <p className="truncate text-xs text-[#6E5D66]">
                      {product.categoryLabel} · {product.colors.length} yarn shades
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-[#2D2228] tabular-nums">
                    {formatPKR(product.price)}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
