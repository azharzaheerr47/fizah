import { useEffect, useState, type MouseEvent } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import type {
  PageRoute,
  Product,
  ReviewRecord,
  WebsiteSettingsRecord,
} from '../types/shop';
import { resolveCollectionSlugFromCategory } from '../utils/seo';
import {
  buildProductInquiryWhatsAppMessage,
  buildWhatsAppUrl,
  formatPKR,
  getEffectiveProductPrice,
  sanitizeExternalUrl,
} from '../utils/shopLogic';
import { CrochetArtwork } from '../components/CrochetArtwork';
import { ProductCard } from '../components/ProductCard';
import { ProductMedia } from '../components/ProductMedia';
import { InstagramIcon, WhatsAppIcon } from '../components/SocialIcons';

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  settings?: WebsiteSettingsRecord | null;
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
  allProducts,
  settings,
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

  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerCity, setReviewerCity] = useState('');
  const [reviewerEmail, setReviewerEmail] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewStatusMsg, setReviewStatusMsg] = useState<string | null>(null);
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    setSelectedColorIdx(0);
    setSelectedSize(product.sizes?.[0] || 'One Size');
    setQuantity(1);
    setActiveGalleryIdx(0);
    setAddedFeedback(false);
    setReviewStatusMsg(null);

    let active = true;
    fetch(`/api/reviews?productId=${encodeURIComponent(product.id)}`)
      .then((res) => (res.ok ? res.json() : { reviews: [] }))
      .then((data: { reviews?: ReviewRecord[] }) => {
        if (active && Array.isArray(data.reviews)) {
          setReviews(data.reviews);
        }
      })
      .catch(() => {
        // Ignore network errors
      });
    return () => {
      active = false;
    };
  }, [product]);

  const handleLinkNav = (e: MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      onNavigate(route);
    }
  };

  const activeColor = product.colors[selectedColorIdx] || product.colors[0];
  const isWishlisted = wishlistIds.includes(product.id);
  const effectivePrice = getEffectiveProductPrice(product);
  const hasDiscount = effectivePrice < product.price;
  const stockQty = product.stockQty ?? 12;
  const outOfStock = product.inStock === false || stockQty <= 0;
  const waNumber =
    settings?.whatsappBusinessNumber || STORE_CONFIG.whatsappBusinessNumber;
  const productWaUrl = buildWhatsAppUrl(
    waNumber,
    buildProductInquiryWhatsAppMessage(product.name)
  );
  const igUrl = sanitizeExternalUrl(
    settings?.instagramUrl,
    STORE_CONFIG.instagramUrl
  );
  const collectionSlug =
    product.collection || resolveCollectionSlugFromCategory(product.category);

  const galleryViews: { id: string; label: string; type: 'photo' | 'artwork'; src?: string }[] = [];
  if (product.primaryImage) {
    galleryViews.push({
      id: 'studio',
      label: 'Studio View',
      type: 'photo',
      src: product.primaryImage,
    });
  }
  if (Array.isArray(product.galleryImages)) {
    product.galleryImages.forEach((img, idx) => {
      if (img.url && img.url !== product.primaryImage && img.url !== product.secondaryLifestyleImage) {
        galleryViews.push({
          id: `extra-${idx}`,
          label: `Gallery View ${idx + 1}`,
          type: 'photo',
          src: img.url,
        });
      }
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

  const relatedProducts = allProducts
    .filter(
      (p) =>
        p.published !== false &&
        p.id !== product.id &&
        (p.category === product.category || p.collection === product.collection)
    )
    .slice(0, 4);

  const handleAdd = () => {
    if (outOfStock) return;
    onAddToCart(product, activeColor.name, selectedSize, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setReviewStatusMsg(null);
    if (!reviewerName.trim() || reviewComment.trim().length < 8) {
      setReviewStatusMsg('Please provide your name and at least 8 characters in your review.');
      return;
    }
    setSubmittingReview(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          customerName: reviewerName.trim(),
          customerEmail: reviewerEmail.trim(),
          city: reviewerCity.trim() || 'Pakistan',
          rating: reviewRating,
          comment: reviewComment.trim(),
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setReviewStatusMsg(data.error || 'Could not submit review.');
        return;
      }
      setReviewerName('');
      setReviewerCity('');
      setReviewerEmail('');
      setReviewRating(5);
      setReviewComment('');
      setReviewStatusMsg('Thank you! Your review has been sent to our studio for approval.');
    } catch {
      setReviewStatusMsg('Network error submitting your review.');
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#5C4A54]"
      >
        <a
          href="/shop"
          onClick={(e) =>
            handleLinkNav(e, { page: 'shop', category: 'all', collection: 'all' })
          }
          className="inline-flex items-center gap-1.5 font-medium text-[#30262B] hover:text-[#76546A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Shop</span>
        </a>
        <span aria-hidden="true">/</span>
        <a
          href={`/collections/${encodeURIComponent(collectionSlug)}`}
          onClick={(e) =>
            handleLinkNav(e, {
              page: 'shop',
              category: product.category,
              collection: 'all',
            })
          }
          className="hover:text-[#76546A]"
        >
          {product.categoryLabel}
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[#30262B]">{product.name}</span>
      </nav>

      {/* Contiguous Purchase Module */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#EBDCE1] bg-[#F5E6EA]">
            {currentView.type === 'photo' && currentView.src ? (
              <ProductMedia
                src={currentView.src}
                alt={`${product.name} — ${currentView.label} (${product.categoryLabel})`}
                motif={product.motif}
                colorHex={activeColor.hex}
                accentHex={activeColor.accentHex}
                loading="eager"
                fetchPriority="high"
                width={1200}
                height={900}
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
                    ? 'border-[#76546A] ring-2 ring-[#76546A]/25'
                    : 'border-[#EBDCE1] opacity-80 hover:opacity-100'
                }`}
              >
                <div className="aspect-[4/3] w-full">
                  {view.type === 'photo' && view.src ? (
                    <ProductMedia
                      src={view.src}
                      alt={`${product.name} — ${view.label}`}
                      motif={product.motif}
                      colorHex={activeColor.hex}
                      width={300}
                      height={225}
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

        {/* Sticky Purchase Details */}
        <div className="rounded-2xl border border-[#EBDCE1] bg-white p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-[#76546A]">
                <a
                  href={`/collections/${encodeURIComponent(collectionSlug)}`}
                  onClick={(e) =>
                    handleLinkNav(e, {
                      page: 'shop',
                      category: 'all',
                      collection: product.collection,
                    })
                  }
                  className="hover:underline"
                >
                  {product.collectionLabel}
                </a>{' '}
                · {outOfStock ? 'Currently Sold Out' : 'Handmade to Order'}
              </p>
              <h1 className="mt-1.5 font-display text-3xl font-semibold text-[#30262B] sm:text-4xl">
                {product.name}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                isWishlisted
                  ? 'border-[#76546A] bg-[#76546A] text-white'
                  : 'border-[#EBDCE1] bg-[#FFF9F3] text-[#5C4A54] hover:text-[#76546A]'
              }`}
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          <div className="mt-4 flex items-baseline gap-2.5">
            <p className="text-2xl font-semibold tabular-nums text-[#30262B]">
              {formatPKR(effectivePrice)}
            </p>
            {hasDiscount && (
              <p className="text-base tabular-nums text-[#8A7580] line-through">
                {formatPKR(product.price)}
              </p>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#5C4A54]">
            {product.description}
          </p>

          {/* Color Selector */}
          <div className="mt-6 border-t border-[#F5E6EA] pt-5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold uppercase tracking-wider text-[#5C4A54]">
                Yarn Color
              </span>
              <span className="font-medium text-[#30262B]">{activeColor.name}</span>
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
                        ? 'border-[#30262B] bg-[#FFF9F3] text-[#30262B]'
                        : 'border-[#DFD2D7] bg-white text-[#5C4A54] hover:border-[#76546A]'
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
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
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
                          ? 'border-[#76546A] bg-[#F5E6EA] text-[#76546A]'
                          : 'border-[#DFD2D7] bg-white text-[#30262B] hover:bg-[#FFF9F3]'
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
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                  Quantity
                </span>
                <div className="inline-flex items-center rounded-full border border-[#DFD2D7] bg-[#FFF9F3]">
                  <button
                    type="button"
                    disabled={outOfStock}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-l-full text-[#30262B] hover:bg-[#F5E6EA] disabled:opacity-50"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold tabular-nums text-[#30262B]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    disabled={outOfStock || quantity >= stockQty}
                    onClick={() => setQuantity((q) => Math.min(stockQty, q + 1))}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-r-full text-[#30262B] hover:bg-[#F5E6EA] disabled:opacity-50"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              {!outOfStock && stockQty <= 5 && (
                <span className="text-xs font-medium text-[#76546A] tabular-nums">
                  Only {stockQty} ready
                </span>
              )}
            </div>

            <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                disabled={outOfStock}
                onClick={handleAdd}
                className={`inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-medium text-white transition-colors ${
                  outOfStock
                    ? 'cursor-not-allowed bg-[#B8A5AD]'
                    : addedFeedback
                    ? 'bg-[#C58F9D]'
                    : 'bg-[#76546A] hover:bg-[#5E4154]'
                }`}
              >
                {outOfStock ? (
                  <span>Out of Stock</span>
                ) : addedFeedback ? (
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
                disabled={outOfStock}
                onClick={() =>
                  onBuyNow(product, activeColor.name, selectedSize, quantity)
                }
                className="inline-flex items-center justify-center rounded-full border border-[#30262B] bg-white py-3.5 text-sm font-medium text-[#30262B] transition-colors hover:bg-[#30262B] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                Buy Now
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={productWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#128C7E]/30 bg-[#FFF9F3] px-4 py-2.5 text-xs font-medium text-[#0F766A] transition-colors hover:bg-[#128C7E]/10"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#128C7E]" />
                <span>Ask on WhatsApp</span>
              </a>
              <a
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#EBDCE1] bg-[#FFF9F3] px-4 py-2.5 text-xs font-medium text-[#76546A] transition-colors hover:bg-[#F5E6EA]"
              >
                <InstagramIcon className="h-4 w-4 shrink-0 text-[#76546A]" />
                <span>DM Us on Instagram</span>
              </a>
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-[#F5E6EA] pt-5 text-xs text-[#5C4A54]">
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C58F9D]" />
              <div>
                <span className="font-semibold text-[#30262B]">
                  Estimated Preparation Time:
                </span>{' '}
                {product.preparationTime} (hand-stitched to order)
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#76546A]" />
              <div>
                <span className="font-semibold text-[#30262B]">Yarn &amp; Craft:</span>{' '}
                {product.yarnMaterial}. {product.careInstructions}{' '}
                <a
                  href="/contact"
                  onClick={(e) => handleLinkNav(e, { page: 'contact' })}
                  className="font-medium text-[#76546A] hover:underline"
                >
                  Request custom sizing or colorway →
                </a>
              </div>
            </div>
            {product.dimensions && (
              <p className="pl-6 text-[#5C4A54]">
                Approximate sizing: {product.dimensions}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Product Reviews & Write a Review */}
      <section className="mt-16 border-t border-[#EBDCE1] pt-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-semibold text-[#30262B]">
              Customer Reviews ({reviews.length})
            </h2>
            {reviews.length === 0 ? (
              <p className="mt-3 text-sm text-[#5C4A54]">
                No published reviews for this piece yet. Share your experience if you have ordered it.
              </p>
            ) : (
              <div className="mt-5 space-y-4">
                {reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-xl border border-[#EBDCE1] bg-white p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#30262B]">
                          {rev.customerName} · <span className="font-normal text-[#5C4A54]">{rev.city}</span>
                        </p>
                        {rev.verifiedPurchase && (
                          <p className="text-[11px] font-medium text-[#76546A]">Verified Customer</p>
                        )}
                      </div>
                      <div className="flex items-center gap-0.5 text-[#C58F9D]">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#30262B]">{rev.comment}</p>
                    {rev.adminReply && (
                      <p className="mt-3 rounded-lg bg-[#FFF9F3] p-3 text-xs text-[#76546A]">
                        FIZAH.KNITS Reply: {rev.adminReply}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[#EBDCE1] bg-white p-6 lg:col-span-5">
            <h3 className="font-display text-2xl font-semibold text-[#30262B]">
              Leave a Review
            </h3>
            <form onSubmit={handleReviewSubmit} className="mt-4 space-y-3.5">
              {reviewStatusMsg && (
                <div className="rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-3.5 py-2.5 text-xs text-[#30262B]">
                  {reviewStatusMsg}
                </div>
              )}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="rev-name" className="block text-xs font-medium text-[#5C4A54]">
                    Your Name *
                  </label>
                  <input
                    id="rev-name"
                    type="text"
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    required
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm text-[#30262B]"
                  />
                </div>
                <div>
                  <label htmlFor="rev-city" className="block text-xs font-medium text-[#5C4A54]">
                    City
                  </label>
                  <input
                    id="rev-city"
                    type="text"
                    value={reviewerCity}
                    onChange={(e) => setReviewerCity(e.target.value)}
                    placeholder="Lahore"
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm text-[#30262B]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="rev-email" className="block text-xs font-medium text-[#5C4A54]">
                    Email (optional)
                  </label>
                  <input
                    id="rev-email"
                    type="email"
                    value={reviewerEmail}
                    onChange={(e) => setReviewerEmail(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm text-[#30262B]"
                  />
                </div>
                <div>
                  <label htmlFor="rev-rating" className="block text-xs font-medium text-[#5C4A54]">
                    Rating
                  </label>
                  <select
                    id="rev-rating"
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm text-[#30262B]"
                  >
                    <option value={5}>5 Stars — Loved it</option>
                    <option value={4}>4 Stars — Lovely</option>
                    <option value={3}>3 Stars — Good</option>
                    <option value={2}>2 Stars — Fair</option>
                    <option value={1}>1 Star — Needs improvement</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="rev-comment" className="block text-xs font-medium text-[#5C4A54]">
                  Review *
                </label>
                <textarea
                  id="rev-comment"
                  rows={3}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  required
                  placeholder="Share stitch quality, softness, or sizing notes..."
                  className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm text-[#30262B]"
                />
              </div>
              <button
                type="submit"
                disabled={submittingReview}
                className="w-full rounded-full bg-[#76546A] py-2.5 text-xs font-medium text-white hover:bg-[#5E4154] disabled:opacity-60"
              >
                {submittingReview ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-[#EBDCE1] pt-12">
          <h2 className="font-display text-3xl font-semibold text-[#30262B]">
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
