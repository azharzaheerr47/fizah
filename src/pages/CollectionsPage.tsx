import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { FEATURED_CATEGORIES, HERO_IMAGE } from '../catalog/products';
import type {
  CategoryRecord,
  CollectionRecord,
  PageRoute,
  Product,
} from '../types/shop';
import {
  CANONICAL_COLLECTION_SLUGS,
  resolveCollectionSlugFromCategory,
} from '../utils/seo';
import { ProductMedia } from '../components/ProductMedia';

interface CollectionsPageProps {
  products: Product[];
  categories?: CategoryRecord[];
  collections?: CollectionRecord[];
  onNavigate: (route: PageRoute) => void;
}

export function CollectionsPage({
  products,
  categories,
  collections,
  onNavigate,
}: CollectionsPageProps) {
  const publishedProducts = products.filter((p) => p.published !== false);

  const handleLinkNav = (e: MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      onNavigate(route);
    }
  };

  const collectionCards = CANONICAL_COLLECTION_SLUGS.map((meta) => {
    const matchingProducts = publishedProducts.filter((p) =>
      meta.filterType === 'collection'
        ? p.collection === meta.filterId
        : p.category === meta.filterId
    );
    const dbCol =
      meta.filterType === 'collection'
        ? collections?.find((c) => c.id === meta.filterId)
        : undefined;
    const dbCat =
      meta.filterType === 'category'
        ? categories?.find((c) => c.id === meta.filterId)
        : FEATURED_CATEGORIES.find((c) =>
            resolveCollectionSlugFromCategory(c.id) === meta.slug
          );
    const sampleProduct = matchingProducts.find((p) => p.primaryImage) || matchingProducts[0];
    const image =
      dbCol?.coverImage ||
      dbCat?.image ||
      sampleProduct?.primaryImage ||
      HERO_IMAGE;
    const motif = sampleProduct?.motif || dbCat?.motif || 'daisy-tote';

    return {
      ...meta,
      title: dbCol?.name || dbCat?.name || meta.h1,
      description: dbCol?.description || meta.intro,
      count: matchingProducts.length,
      image,
      motif,
      route:
        meta.filterType === 'collection'
          ? ({ page: 'shop', category: 'all', collection: meta.filterId } as PageRoute)
          : ({ page: 'shop', category: meta.filterId, collection: 'all' } as PageRoute),
    };
  }).filter((card) => card.count > 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#5C4A54]">
        <a
          href="/"
          onClick={(e) => handleLinkNav(e, { page: 'home' })}
          className="hover:text-[#76546A]"
        >
          Home
        </a>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#30262B]">Collections</span>
      </nav>

      <div className="border-b border-[#EBDCE1] pb-8">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#76546A]">
          Fizah Crochet Designs
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl font-semibold text-[#30262B] sm:text-5xl">
              Handmade Crochet Collections
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#5C4A54] sm:text-base">
              Explore curated Fizah crochet designs across handmade crochet bags, crochet sweaters, breezy crochet clothing, scalloped gloves, everlasting bouquets, plushies, and cozy home decor.
            </p>
          </div>
          <a
            href="/shop"
            onClick={(e) =>
              handleLinkNav(e, { page: 'shop', category: 'all', collection: 'all' })
            }
            className="inline-flex items-center gap-2 self-start rounded-full bg-[#76546A] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#5E4154] md:self-auto"
          >
            <span>View All {publishedProducts.length} Pieces</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {collectionCards.map((card) => (
          <a
            key={card.slug}
            href={`/collections/${encodeURIComponent(card.slug)}`}
            onClick={(e) => handleLinkNav(e, card.route)}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#EBDCE1] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5E6EA]">
              <ProductMedia
                src={card.image}
                alt={`${card.title} — handmade crochet by FIZAH.KNITS`}
                motif={card.motif}
                className="h-full w-full"
                imgClassName="group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium uppercase tracking-wider text-[#76546A]">
                  {card.count} {card.count === 1 ? 'Design' : 'Designs'}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#76546A] group-hover:underline">
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#30262B] group-hover:text-[#76546A]">
                {card.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5C4A54]">
                {card.description}
              </p>
            </div>
          </a>
        ))}
      </div>

      <section className="mt-14 rounded-2xl border border-[#EBDCE1] bg-[#F5E6EA]/60 p-6 sm:p-8">
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold text-[#30262B] sm:text-3xl">
              Looking for Custom Crochet Products?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C4A54]">
              Choose your preferred yarn colorway, sizing, or gift arrangement. Our studio crafts bespoke orders individually to order.
            </p>
          </div>
          <a
            href="/contact"
            onClick={(e) => handleLinkNav(e, { page: 'contact' })}
            className="inline-flex items-center gap-2 rounded-full border border-[#76546A] bg-white px-6 py-3 text-sm font-medium text-[#76546A] transition-colors hover:bg-[#76546A] hover:text-white"
          >
            <span>Request a Custom Order</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
