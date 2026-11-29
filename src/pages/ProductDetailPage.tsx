import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import type { PageRoute, Product } from '../types/shop';
import { formatPKR } from '../utils/shopLogic';
import { CrochetArtwork } from '../components/CrochetArtwork';
import { ProductCard } from '../components/ProductCard';
import { ProductMedia } from '../components/ProductMedia';

interface ProductDetailPageProps {
  product: Product;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (
    product: Product,
    colorName: string,
    size: string,
    quantity?: number
  ) => void;
  onBuyNow: (
    product: Product,
    colorName: string,
    size: string,
    quantity?: number
  ) => void;
  onNavigate: (route: PageRoute) => void;
}

export function ProductDetailPage({
  product,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onNavigate,
}: ProductDetailPageProps) {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes?.[0] || 'One Size'
  );
  const [quantity, setQuantity] = useState(1);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedColorIdx(0);
    setSelectedSize(product.sizes?.[0] || 'One Size');
    setQuantity(1);
    setActiveGalleryIdx(0);
    setAddedFeedback(false);
  }, [product]);

  const activeColor = product.colors[selectedColorIdx] || product.colors[0];
  const isWishlisted = wishlistIds.includes(product.id);

  // Build multi-view gallery items cleanly
  const galleryViews: { id: string; label: string; type: 'photo' | 'artwork'; src?: string }[] = [];
  if (product.primaryImage) {
    galleryViews.push({
      id: 'studio',
      label: 'Studio View',
      type: 'photo',
      src: product.primaryImage,
    });
  }
  galleryViews.push({
    id: 'color-preview',
    label: `${activeColor.name} Pattern View`,
    type: 'artwork',
  });
  if (product.secondaryLifestyleImage) {
    galleryViews.push({
      id: 'lifestyle',
      label: 'Boutique Styling View',
      type: 'photo',
      src: product.secondaryLifestyleImage,
    });
  }

  const currentView = galleryViews[activeGalleryIdx] || galleryViews[0];

  const relatedProducts = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.category === product.category || p.collection === product.collection)
  ).slice(0, 4);

  const handleAdd = () => {
    onAddToCart(product, activeColor.name, selectedSize, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8">
      {/* Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#6E5D66]">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'shop', category: 'all', collection: 'all' })}
          className="inline-flex items-center gap-1.5 font-medium text-[#2D2228] hover:text-[#9E556B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Shop</span>
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() =>
            onNavigate({ page: 'shop', category: product.category, collection: 'all' })
          }
          className="hover:text-[#9E556B]"
        >
          {product.categoryLabel}
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#2D2228]">{product.name}</span>
      </div>

      {/* Contiguous Purchase Module */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Multi-image gallery */}
        <div className="lg:col-span-7">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#EAE0E3] bg-[#F5EEF0]">
            {currentView.type === 'photo' && currentView.src ? (
              <ProductMedia
                src={currentView.src}
                alt={`${product.name} — ${currentView.label}`}
                motif={product.motif}
                colorHex={activeColor.hex}
                accentHex={activeColor.accentHex}
                className="h-full w-full"
              />
            ) : (
              <CrochetArtwork
                motif={product.motif}
                colorHex={activeColor.hex}
                accentHex={activeColor.accentHex}
                label={`${product.name} in ${activeColor.name}`}
                className="h-full w-full"
              />
            )}
          </div>

          {/* Thumbnails */}
          <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
            {galleryViews.map((view, idx) => (
              <button
                key={view.id}
                type="button"
                onClick={() => setActiveGalleryIdx(idx)}
                aria-label={`View ${view.label}`}
                aria-pressed={activeGalleryIdx === idx}
                className={`overflow-hidden rounded-xl border text-left transition-all ${
                  activeGalleryIdx === idx
                    ? 'border-[#9E556B] ring-2 ring-[#9E556B]/25'
                    : 'border-[#EAE0E3] opacity-80 hover:opacity-100'
                }`}
              >
                <div className="aspect-[4/3] w-full">
                  {view.type === 'photo' && view.src ? (
                    <ProductMedia
                      src={view.src}
                      alt={view.label}
                      motif={product.motif}
                      colorHex={activeColor.hex}
                      className="h-full w-full"
                    />
                  ) : (
                    <CrochetArtwork
                      motif={product.motif}
                      colorHex={activeColor.hex}
                      accentHex={activeColor.accentHex}
                      label={view.label}
                      className="h-full w-full"
                    />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Sticky Purchase Details */}
        <div className="rounded-2xl border border-[#EAE0E3] bg-white p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#7A6394]">
                {product.collectionLabel} · Handmade to Order
              </p>
              <h1 className="mt-1.5 font-display text-3xl font-semibold text-[#2D2228] sm:text-4xl">
                {product.name}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                isWishlisted
                  ? 'border-[#9E556B] bg-[#9E556B] text-white'
                  : 'border-[#EAE0E3] bg-[#FCF9F7] text-[#5A4952] hover:text-[#9E556B]'
              }`}
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          <p className="mt-4 text-2xl font-semibold tabular-nums text-[#2D2228]">
            {formatPKR(product.price)}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#5A4952]">
            {product.description}
          </p>

          {/* Color Selector */}
          <div className="mt-6 border-t border-[#F1E8EB] pt-5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold uppercase tracking-wider text-[#6E5D66]">
                Yarn Color
              </span>
              <span className="font-medium text-[#2D2228]">{activeColor.name}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {product.colors.map((color, idx) => {
                const selected = idx === selectedColorIdx;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    aria-pressed={selected}
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                      selected
                        ? 'border-[#2D2228] bg-[#FCF9F7] text-[#2D2228]'
                        : 'border-[#DFD2D7] bg-white text-[#5A4952] hover:border-[#9E556B]'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-[#D4C3C9]"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span>{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mt-5">
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#6E5D66]">
                Size / Option
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const selected = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={selected}
                      className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                        selected
                          ? 'border-[#9E556B] bg-[#F8F1F4] text-[#9E556B]'
                          : 'border-[#DFD2D7] bg-white text-[#4B3B43] hover:bg-[#FCF9F7]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity + Buttons */}
          <div className="mt-6 flex flex-col gap-3">
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6E5D66]">
                Quantity
              </span>
              <div className="inline-flex items-center rounded-full border border-[#DFD2D7] bg-[#FCF9F7]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-l-full text-[#2D2228] hover:bg-[#F5EEF0]"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-semibold tabular-nums text-[#2D2228]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-r-full text-[#2D2228] hover:bg-[#F5EEF0]"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleAdd}
                className={`inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-medium text-white transition-colors ${
                  addedFeedback
                    ? 'bg-[#7A6394]'
                    : 'bg-[#9E556B] hover:bg-[#864357]'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() =>
                  onBuyNow(product, activeColor.name, selectedSize, quantity)
                }
                className="inline-flex items-center justify-center rounded-full border border-[#2D2228] bg-white py-3.5 text-sm font-medium text-[#2D2228] transition-colors hover:bg-[#2D2228] hover:text-white"
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* Preparation & Handmade Info */}
          <div className="mt-6 space-y-3 border-t border-[#F1E8EB] pt-5 text-xs text-[#5A4952]">
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9E556B]" />
              <div>
                <span className="font-semibold text-[#2D2228]">
                  Estimated Preparation Time:
                </span>{' '}
                {product.preparationTime} (hand-stitched to order)
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#7A6394]" />
              <div>
                <span className="font-semibold text-[#2D2228]">Yarn &amp; Craft:</span>{' '}
                {product.yarnMaterial}. {product.careInstructions}
              </div>
            </div>
            {product.dimensions && (
              <p className="pl-6 text-[#6E5D66]">
                Approximate sizing: {product.dimensions}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-[#EAE0E3] pt-12">
          <h2 className="font-display text-3xl font-semibold text-[#2D2228]">
            You May Also Adore
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                isWishlisted={wishlistIds.includes(rel.id)}
                onToggleWishlist={onToggleWishlist}
                onViewDetails={(id) => onNavigate({ page: 'product', productId: id })}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
