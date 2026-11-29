import { ArrowRight, Instagram, Star } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import {
  FEATURED_CATEGORIES,
  HERO_IMAGE,
  INSTAGRAM_GALLERY,
  LAVENDER_CARDIGAN_IMAGE,
  PRODUCTS,
  SAMPLE_REVIEWS,
} from '../data/products';
import type { PageRoute, Product } from '../types/shop';
import { ProductCard } from '../components/ProductCard';
import { ProductMedia } from '../components/ProductMedia';

interface HomePageProps {
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onNavigate: (route: PageRoute) => void;
  onAddToCart: (product: Product, colorName: string, size: string) => void;
}

export function HomePage({
  wishlistIds,
  onToggleWishlist,
  onNavigate,
  onAddToCart,
}: HomePageProps) {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="border-b border-[#EAE0E3] bg-[#FCF9F7]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-4 py-12 sm:px-6 md:py-16 lg:col-span-5 lg:py-20 lg:pr-10 lg:pl-8">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#7A6394]">
              Small-Batch Crochet Boutique
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#2D2228] [text-wrap:balance] sm:text-5xl lg:text-[3.4rem]">
              Made with Love, Stitched to Perfection.
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#5E4E56]">
              Handcrafted pieces that bring warmth, charm, and a little magic to everyday life.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'shop', category: 'all', collection: 'all' })}
                className="inline-flex items-center gap-2 rounded-full bg-[#9E556B] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#864357] whitespace-nowrap"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onNavigate({ page: 'shop', category: 'all', collection: 'all', newOnly: true })
                }
                className="inline-flex items-center rounded-full border border-[#D4C3C9] bg-white px-6 py-3 text-sm font-medium text-[#2D2228] transition-colors hover:border-[#9E556B] hover:bg-[#F8F1F4] whitespace-nowrap"
              >
                Shop New Arrivals
              </button>
            </div>
          </div>

          <div className="relative min-h-[280px] bg-[#F5EEF0] sm:min-h-[380px] lg:col-span-7 lg:min-h-[540px]">
            <img
              src={HERO_IMAGE}
              alt="Handmade crochet daisy tote bag, pastel tulip bouquet, and lavender granny square cardigan on a sunlit linen table"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. FEATURED CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7A6394]">
              Curated Categories
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#2D2228] sm:text-4xl">
              Explore by Craft &amp; Form
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'shop', category: 'all', collection: 'all' })}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9E556B] hover:underline self-start sm:self-auto"
          >
            <span>Browse Full Catalogue</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {FEATURED_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: cat.id, collection: 'all' })}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#EAE0E3] bg-white text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5EEF0]">
                <ProductMedia
                  src={cat.image}
                  alt={cat.name}
                  motif={cat.motif}
                  colorHex={cat.accentHex}
                  className="h-full w-full"
                  imgClassName="group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-4">
                <h3 className="font-display text-xl font-semibold text-[#2D2228] group-hover:text-[#9E556B] transition-colors">
                  {cat.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-[#6E5D66]">
                  {cat.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. BEST SELLERS */}
      <section className="border-y border-[#EAE0E3] bg-[#F8F1F4]/65">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7A6394]">
                Most Loved Pieces
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#2D2228] sm:text-4xl">
                Boutique Best Sellers
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: 'all', collection: 'all' })}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9E556B] hover:underline self-start sm:self-auto"
            >
              <span>Shop All 40 Designs</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
            {bestSellers.map((product) => (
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
        </div>
      </section>

      {/* 4. NEW ARRIVALS EDITORIAL SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7A6394]">
              Fresh Off The Hook
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#2D2228] sm:text-4xl">
              New Arrivals for Soft Seasons
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6E5D66]">
              Delicate coquette ribbons, heirloom floral bucket hats, pastel ribbon bags, and cloud-soft knits designed in small, unhurried batches.
            </p>
            <button
              type="button"
              onClick={() =>
                onNavigate({ page: 'shop', category: 'all', collection: 'all', newOnly: true })
              }
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#9E556B] px-6 py-2.5 text-sm font-medium text-[#9E556B] transition-colors hover:bg-[#9E556B] hover:text-white"
            >
              <span>View All New Arrivals</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:col-span-8">
            {newArrivals.map((product) => (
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
        </div>
      </section>

      {/* 5. BRAND STORY SECTION */}
      <section className="border-y border-[#EAE0E3] bg-[#EFEAF6]/50">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="min-h-[280px] bg-[#F5EEF0] lg:col-span-6">
            <img
              src={LAVENDER_CARDIGAN_IMAGE}
              alt="Handcrafted lavender granny square crochet cardigan hanging in natural light"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:col-span-6 lg:px-14 lg:py-16">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7A6394]">
              Our Craftsmanship
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#2D2228] [text-wrap:balance] sm:text-4xl">
              Every Stitch Tells a Story.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5A4952] sm:text-base">
              Unlike machine-knitted fast fashion, true crochet can only be made by human hands. Every loop of yarn in our studio is pulled, tensioned, and shaped one stitch at a time—taking anywhere from three hours for a dainty bow to thirty hours for an heirloom cardigan.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#5A4952] sm:text-base">
              Because each piece is made to order in soft combed cotton and cloud-soft blends, no two creations are ever completely identical—each carries its own gentle character made just for you.
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'about' })}
                className="inline-flex items-center gap-2 rounded-full bg-[#2D2228] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#493841]"
              >
                <span>Read Our Story</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7A6394]">
              Kind Words
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#2D2228] sm:text-4xl">
              Loved in Everyday Wardrobes
            </h2>
          </div>
          <p className="text-xs text-[#7D6B74]">
            Sample customer reviews (demonstration content until verified reviews are added)
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SAMPLE_REVIEWS.map((review) => (
            <blockquote
              key={review.id}
              className="flex flex-col justify-between rounded-xl border border-[#EAE0E3] bg-white p-6"
            >
              <div>
                <div className="flex items-center gap-1 text-[#B67B48]" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#4A3B43]">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>
              <footer className="mt-6 border-t border-[#F1E8EB] pt-4 text-xs text-[#6E5D66]">
                <p className="font-semibold text-[#2D2228]">
                  {review.customerName} · {review.city}
                </p>
                <p className="mt-0.5">{review.productPurchased} (Sample Review)</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 7. INSTAGRAM-INSPIRED GALLERY */}
      <section className="border-t border-[#EAE0E3] bg-[#F8F1F4]/55">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7A6394]">
                Follow Our Journey
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#2D2228] sm:text-4xl">
                Studio Diary &amp; Styling Notes
              </h2>
            </div>
            <a
              href={STORE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4C3C9] bg-white px-5 py-2.5 text-xs font-medium text-[#2D2228] transition-colors hover:border-[#9E556B] hover:text-[#9E556B]"
            >
              <Instagram className="h-4 w-4" />
              <span>Follow {STORE_CONFIG.instagramHandle}</span>
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {INSTAGRAM_GALLERY.map((tile) => (
              <button
                key={tile.id}
                type="button"
                onClick={() => onNavigate({ page: 'product', productId: tile.linkedProductId })}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-[#EAE0E3] bg-white text-left"
              >
                <div className="aspect-square w-full overflow-hidden bg-[#F5EEF0]">
                  <ProductMedia
                    src={tile.image}
                    alt={tile.title}
                    motif={tile.motif}
                    colorHex={tile.colorHex}
                    accentHex={tile.accentHex}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <p className="text-[11px] font-medium text-[#7A6394]">{tile.categoryHint}</p>
                  <p className="mt-0.5 truncate text-xs font-semibold text-[#2D2228]">
                    {tile.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
