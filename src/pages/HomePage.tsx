import type { MouseEvent } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import {
  FEATURED_CATEGORIES,
  HERO_IMAGE,
  INSTAGRAM_GALLERY,
  LAVENDER_CARDIGAN_IMAGE,
  SAMPLE_REVIEWS,
} from '../catalog/products';
import type {
  CategoryRecord,
  PageRoute,
  Product,
  ReviewRecord,
  WebsiteSettingsRecord,
} from '../types/shop';
import { resolveCollectionSlugFromCategory } from '../utils/seo';
import {
  buildGeneralWhatsAppMessage,
  buildWhatsAppUrl,
  sanitizeExternalUrl,
} from '../utils/shopLogic';
import { ProductCard } from '../components/ProductCard';
import { ProductMedia } from '../components/ProductMedia';
import { InstagramIcon, WhatsAppIcon } from '../components/SocialIcons';

interface HomePageProps {
  products: Product[];
  categories?: CategoryRecord[];
  reviews?: ReviewRecord[];
  settings?: WebsiteSettingsRecord | null;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onNavigate: (route: PageRoute) => void;
  onAddToCart: (product: Product, colorName: string, size: string) => void;
}

export function HomePage({
  products,
  categories,
  reviews,
  settings,
  wishlistIds,
  onToggleWishlist,
  onNavigate,
  onAddToCart,
}: HomePageProps) {
  const publishedProducts = products.filter((p) => p.published !== false);
  const bestSellers = publishedProducts.filter((p) => p.isBestSeller).slice(0, 8);
  const newArrivals = publishedProducts.filter((p) => p.isNewArrival).slice(0, 4);

  const visibleCategories =
    categories && categories.length > 0
      ? categories.filter((c) => c.visible)
      : FEATURED_CATEGORIES.map((c) => ({
          id: c.id,
          slug: c.id,
          name: c.name,
          subtitle: c.subtitle,
          motif: c.motif,
          accentHex: c.accentHex,
          image: c.image,
          visible: true,
          sortOrder: 0,
        }));

  const hp = settings?.homepageContent;
  const heroEyebrow = hp?.heroEyebrow || `${STORE_CONFIG.brandName} · ${STORE_CONFIG.tagline}`;
  const heroHeading = hp?.heroHeading || 'Little Stitches, Big Warmth.';
  const heroDescription =
    hp?.heroDescription ||
    'Handcrafted crochet bags, everlasting pastel blooms, heirloom cardigans, and gentle keepsakes stitched slowly with love.';
  const heroImage = hp?.heroImage || HERO_IMAGE;
  const brandStoryEyebrow = hp?.brandStoryEyebrow || 'Our Craftsmanship';
  const brandStoryHeading = hp?.brandStoryHeading || 'Every Stitch Tells a Story.';
  const brandStoryBody1 =
    hp?.brandStoryBody1 ||
    `Unlike machine-knitted fast fashion, true crochet can only be made by human hands. Every loop of yarn at ${STORE_CONFIG.brandName} is pulled, tensioned, and shaped one stitch at a time—taking anywhere from three hours for a dainty bow to thirty hours for an heirloom cardigan.`;
  const brandStoryBody2 =
    hp?.brandStoryBody2 ||
    'Because each piece is made to order in soft combed cotton and cloud-soft blends, no two creations are ever completely identical—each carries its own gentle character made just for you.';
  const brandStoryImage = hp?.brandStoryImage || LAVENDER_CARDIGAN_IMAGE;
  const galleryTiles =
    hp?.instagramGallery && hp.instagramGallery.length > 0
      ? hp.instagramGallery
      : INSTAGRAM_GALLERY;

  const approvedReviews = (reviews || []).filter((r) => r.status === 'APPROVED').slice(0, 3);
  const showingSampleReviews = approvedReviews.length === 0;
  const waNumber =
    settings?.whatsappBusinessNumber || STORE_CONFIG.whatsappBusinessNumber;
  const waUrl = buildWhatsAppUrl(
    waNumber,
    buildGeneralWhatsAppMessage(settings?.whatsappDefaultMessage)
  );
  const igUrl = sanitizeExternalUrl(
    settings?.instagramUrl,
    STORE_CONFIG.instagramUrl
  );
  const igHandle = settings?.instagramHandle || STORE_CONFIG.instagramHandle;

  const handleLinkNav = (e: MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      onNavigate(route);
    }
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="border-b border-[#EBDCE1] bg-[#FFF9F3]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-4 py-12 sm:px-6 md:py-16 lg:col-span-5 lg:py-20 lg:pl-8 lg:pr-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#76546A]">
              {heroEyebrow}
            </p>
            {hp?.heroBannerText && (
              <p className="mt-2 inline-block self-start rounded-md bg-[#F5E6EA] px-3 py-1 text-xs font-medium text-[#76546A]">
                {hp.heroBannerText}
              </p>
            )}
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#30262B] [text-wrap:balance] sm:text-5xl lg:text-[3.5rem]">
              {heroHeading}
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#5C4A54]">
              {heroDescription}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="/shop"
                onClick={(e) =>
                  handleLinkNav(e, { page: 'shop', category: 'all', collection: 'all' })
                }
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#76546A] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#5E4154]"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/new"
                onClick={(e) =>
                  handleLinkNav(e, {
                    page: 'shop',
                    category: 'all',
                    collection: 'all',
                    newOnly: true,
                  })
                }
                className="inline-flex items-center whitespace-nowrap rounded-full border border-[#C58F9D] bg-white px-6 py-3 text-sm font-medium text-[#30262B] transition-colors hover:bg-[#F5E6EA]"
              >
                Shop New Arrivals
              </a>
            </div>
          </div>

          <div className="relative min-h-[280px] bg-[#F5E6EA] sm:min-h-[380px] lg:col-span-7 lg:min-h-[540px]">
            <img
              src={heroImage}
              alt="FIZAH.KNITS handmade crochet daisy tote bag, pastel tulip bouquet, and lavender granny square cardigan"
              width={1200}
              height={900}
              loading="eager"
              decoding="async"
              fetchPriority="high"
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
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#76546A]">
              Curated Categories
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#30262B] sm:text-4xl">
              Explore by Craft &amp; Form
            </h2>
          </div>
          <a
            href="/collections"
            onClick={(e) => handleLinkNav(e, { page: 'collections' })}
            className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-[#76546A] hover:underline sm:self-auto"
          >
            <span>Browse All Collections</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {visibleCategories.map((cat) => {
            const colSlug = resolveCollectionSlugFromCategory(cat.id);
            return (
              <a
                key={cat.id}
                href={`/collections/${encodeURIComponent(colSlug)}`}
                onClick={(e) =>
                  handleLinkNav(e, { page: 'shop', category: cat.id, collection: 'all' })
                }
                className="group flex flex-col overflow-hidden rounded-xl border border-[#EBDCE1] bg-white text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5E6EA]">
                  <ProductMedia
                    src={cat.image}
                    alt={`${cat.name} — handmade crochet at FIZAH.KNITS`}
                    motif={cat.motif}
                    colorHex={cat.accentHex}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-xl font-semibold text-[#30262B] transition-colors group-hover:text-[#76546A]">
                    {cat.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#5C4A54]">
                    {cat.subtitle}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* 3. BEST SELLERS */}
      <section className="border-y border-[#EBDCE1] bg-[#F5E6EA]/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#76546A]">
                Most Loved Pieces
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#30262B] sm:text-4xl">
                Boutique Best Sellers
              </h2>
            </div>
            <a
              href="/shop"
              onClick={(e) =>
                handleLinkNav(e, { page: 'shop', category: 'all', collection: 'all' })
              }
              className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-[#76546A] hover:underline sm:self-auto"
            >
              <span>Shop All {publishedProducts.length} Designs</span>
              <ArrowRight className="h-4 w-4" />
            </a>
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
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#76546A]">
              Fresh Off The Hook
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#30262B] sm:text-4xl">
              New Arrivals for Soft Seasons
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5C4A54]">
              Delicate coquette ribbons, heirloom floral bucket hats, pastel ribbon bags, and cloud-soft knits designed in small, unhurried batches at the Fizah store.
            </p>
            <a
              href="/new"
              onClick={(e) =>
                handleLinkNav(e, {
                  page: 'shop',
                  category: 'all',
                  collection: 'all',
                  newOnly: true,
                })
              }
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#76546A] px-6 py-2.5 text-sm font-medium text-[#76546A] transition-colors hover:bg-[#76546A] hover:text-white"
            >
              <span>View All New Arrivals</span>
              <ArrowRight className="h-4 w-4" />
            </a>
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
      <section className="border-y border-[#EBDCE1] bg-[#DCD2F0]/35">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="min-h-[280px] bg-[#F5E6EA] lg:col-span-6">
            <img
              src={brandStoryImage}
              alt="Handcrafted lavender granny square crochet cardigan hanging in natural light at FIZAH.KNITS"
              width={900}
              height={750}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:col-span-6 lg:px-14 lg:py-16">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#76546A]">
              {brandStoryEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#30262B] [text-wrap:balance] sm:text-4xl">
              {brandStoryHeading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5C4A54] sm:text-base">
              {brandStoryBody1}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#5C4A54] sm:text-base">
              {brandStoryBody2}
            </p>
            <div className="mt-7">
              <a
                href="/about"
                onClick={(e) => handleLinkNav(e, { page: 'about' })}
                className="inline-flex items-center gap-2 rounded-full bg-[#30262B] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#493A41]"
              >
                <span>Read Our Story</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#76546A]">
              Kind Words
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#30262B] sm:text-4xl">
              Loved in Everyday Wardrobes
            </h2>
          </div>
          {showingSampleReviews && (
            <p className="text-xs text-[#76546A]">
              Sample customer reviews (demonstration content until verified reviews are approved)
            </p>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {showingSampleReviews
            ? SAMPLE_REVIEWS.map((review) => (
                <blockquote
                  key={review.id}
                  className="flex flex-col justify-between rounded-xl border border-[#EBDCE1] bg-white p-6"
                >
                  <div>
                    <div
                      className="flex items-center gap-1 text-[#C58F9D]"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#30262B]">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                  </div>
                  <footer className="mt-6 border-t border-[#F5E6EA] pt-4 text-xs text-[#5C4A54]">
                    <p className="font-semibold text-[#30262B]">
                      {review.customerName} · {review.city}
                    </p>
                    <p className="mt-0.5">{review.productPurchased} (Sample Review)</p>
                  </footer>
                </blockquote>
              ))
            : approvedReviews.map((review) => (
                <blockquote
                  key={review.id}
                  className="flex flex-col justify-between rounded-xl border border-[#EBDCE1] bg-white p-6"
                >
                  <div>
                    <div
                      className="flex items-center gap-1 text-[#C58F9D]"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#30262B]">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                    {review.adminReply && (
                      <p className="mt-3 rounded-lg bg-[#FFF9F3] p-2.5 text-xs text-[#76546A]">
                        Studio Reply: {review.adminReply}
                      </p>
                    )}
                  </div>
                  <footer className="mt-6 border-t border-[#F5E6EA] pt-4 text-xs text-[#5C4A54]">
                    <p className="font-semibold text-[#30262B]">
                      {review.customerName} · {review.city}
                    </p>
                    <p className="mt-0.5">{review.productName}</p>
                  </footer>
                </blockquote>
              ))}
        </div>
      </section>

      {/* 7. INSTAGRAM-INSPIRED GALLERY */}
      <section className="border-t border-[#EBDCE1] bg-[#F5E6EA]/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#76546A]">
                Follow Our Journey
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#30262B] sm:text-4xl">
                Studio Diary &amp; Styling Notes
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#76546A] bg-white px-5 py-2.5 text-xs font-medium text-[#76546A] transition-colors hover:bg-[#76546A] hover:text-white"
              >
                <InstagramIcon className="h-4 w-4 shrink-0" />
                <span>DM Us on Instagram</span>
              </a>
              <span className="text-xs font-medium text-[#5C4A54]">{igHandle}</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {galleryTiles.map((tile) => (
              <a
                key={tile.id}
                href={`/product/${encodeURIComponent(tile.linkedProductId)}`}
                onClick={(e) =>
                  handleLinkNav(e, { page: 'product', productId: tile.linkedProductId })
                }
                className="group relative flex flex-col overflow-hidden rounded-xl border border-[#EBDCE1] bg-white text-left"
              >
                <div className="aspect-square w-full overflow-hidden bg-[#F5E6EA]">
                  <ProductMedia
                    src={tile.image}
                    alt={`${tile.title} — ${tile.categoryHint} by FIZAH.KNITS`}
                    motif={tile.motif}
                    colorHex={tile.colorHex}
                    accentHex={tile.accentHex}
                    width={500}
                    height={500}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <p className="text-[11px] font-medium text-[#76546A]">{tile.categoryHint}</p>
                  <p className="mt-0.5 truncate text-xs font-semibold text-[#30262B]">
                    {tile.title}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 8. DIRECT CONTACT CTA */}
      <section className="border-t border-[#EBDCE1] bg-[#FFF9F3]">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 md:py-18 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#76546A]">
            {settings?.brandName || STORE_CONFIG.brandName} · Direct Studio Support
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#30262B] [text-wrap:balance] sm:text-4xl">
            We&apos;d Love to Hear From You!
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#5C4A54] sm:text-base">
            Whether you have a question, need a custom crochet creation, or simply want to say hello, we&apos;re just a message away.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#128C7E] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0F766A]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={igUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#76546A] bg-[#F5E6EA] px-6 py-3 text-sm font-medium text-[#76546A] transition-colors hover:bg-[#76546A] hover:text-white"
            >
              <InstagramIcon className="h-4 w-4 shrink-0" />
              <span>Message Us on Instagram</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
