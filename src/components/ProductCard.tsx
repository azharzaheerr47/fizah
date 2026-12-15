import { useState, type MouseEvent } from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '../types/shop';
import { formatPKR, getEffectiveProductPrice } from '../utils/shopLogic';
import { ProductMedia } from './ProductMedia';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onViewDetails: (productId: string) => void;
  onAddToCart: (product: Product, colorName: string, size: string) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onViewDetails,
  onAddToCart,
}: ProductCardProps) {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const activeColor = product.colors[selectedColorIdx] || product.colors[0];
  const defaultSize = product.sizes?.[0] || 'One Size';
  const effectivePrice = getEffectiveProductPrice(product);
  const hasDiscount = effectivePrice < product.price;
  const outOfStock =
    product.inStock === false ||
    (typeof product.stockQty === 'number' && product.stockQty <= 0);
  const productSlug = product.slug || product.id;
  const productHref = `/product/${encodeURIComponent(productSlug)}`;

  const handleLinkNav = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      onViewDetails(productSlug);
    }
  };

  const handleQuickAdd = () => {
    if (outOfStock) return;
    onAddToCart(product, activeColor.name, defaultSize);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#EBDCE1] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Media Region */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5E6EA]/50">
        <a
          href={productHref}
          onClick={handleLinkNav}
          className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#76546A]"
          aria-label={`View ${product.name} — handmade ${product.categoryLabel}`}
        >
          <ProductMedia
            src={product.primaryImage}
            alt={`${product.name} — handmade ${product.categoryLabel} by FIZAH.KNITS`}
            motif={product.motif}
            colorHex={activeColor?.hex}
            accentHex={activeColor?.accentHex}
            className="h-full w-full"
            imgClassName="group-hover:scale-[1.03]"
          />
        </a>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={isWishlisted}
          className={`absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
            isWishlisted
              ? 'border-[#76546A] bg-[#76546A] text-white'
              : 'border-[#EBDCE1] bg-[#FFF9F3]/95 text-[#5C4A54] hover:bg-white hover:text-[#76546A]'
          }`}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
        <p className="text-[10px] font-medium uppercase tracking-wider text-[#76546A] sm:text-[11px]">
          {product.categoryLabel}
          {product.isNewArrival ? ' · New' : ''}
          {outOfStock ? ' · Sold Out' : ''}
        </p>

        <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-[#30262B] sm:text-xl">
          <a
            href={productHref}
            onClick={handleLinkNav}
            className="text-left hover:text-[#76546A]"
          >
            {product.name}
          </a>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5C4A54]">
          {product.shortDescription}
        </p>

        {/* Color Swatches */}
        <div className="mt-3 flex items-center gap-2">
          <div
            className="flex shrink-0 items-center gap-1.5"
            role="group"
            aria-label={`Available colors for ${product.name}`}
          >
            {product.colors.map((color, idx) => {
              const selected = idx === selectedColorIdx;
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setSelectedColorIdx(idx)}
                  title={color.name}
                  aria-label={`Select color ${color.name} for ${product.name}`}
                  aria-pressed={selected}
                  className={`h-4 w-4 rounded-full border transition-transform sm:h-4.5 sm:w-4.5 ${
                    selected
                      ? 'scale-110 border-[#30262B] ring-2 ring-[#30262B]/20'
                      : 'border-[#D9C4CC] hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              );
            })}
          </div>
          <span className="truncate text-[11px] text-[#76546A]">
            {activeColor.name}
          </span>
        </div>

        {/* Price + Actions */}
        <div className="mt-auto pt-3 sm:pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-1 border-t border-[#F5E6EA] pt-2.5 sm:pt-3">
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm font-semibold tabular-nums text-[#30262B] sm:text-base">
                {formatPKR(effectivePrice)}
              </span>
              {hasDiscount && (
                <span className="text-xs tabular-nums text-[#8A7580] line-through">
                  {formatPKR(product.price)}
                </span>
              )}
            </div>
            <a
              href={productHref}
              onClick={handleLinkNav}
              className="whitespace-nowrap text-xs font-medium text-[#76546A] hover:text-[#30262B] hover:underline"
            >
              View Details
            </a>
          </div>

          <button
            type="button"
            disabled={outOfStock}
            onClick={handleQuickAdd}
            className={`mt-2.5 inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full py-2.5 text-xs font-medium sm:mt-3 sm:gap-2 ${
              outOfStock
                ? 'cursor-not-allowed bg-[#F5E6EA]/70 text-[#8A7580]'
                : justAdded
                ? 'bg-[#76546A] text-white'
                : 'bg-[#F5E6EA] text-[#30262B] hover:bg-[#C58F9D] hover:text-white'
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>
              {outOfStock ? 'Sold Out' : justAdded ? 'Added to Bag' : 'Add to Cart'}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
