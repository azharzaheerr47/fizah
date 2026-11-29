import { ArrowRight } from 'lucide-react';
import {
  DAISY_TOTE_IMAGE,
  HERO_IMAGE,
  TULIP_BOUQUET_IMAGE,
} from '../data/products';
import type { PageRoute } from '../types/shop';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const PROCESS_STEPS = [
  {
    step: '01. Yarn Curation',
    detail:
      'We source gentle, breathable combed cotton and cloud-soft anti-pill yarns in soothing pastel pinks, lavenders, dusty rose, and warm ivory tones.',
  },
  {
    step: '02. Stitch by Stitch by Hand',
    detail:
      'Crochet cannot be replicated by machines. Every petal, granny square, and ribbed cuff is looped individually with an ergonomic hook and steady tension.',
  },
  {
    step: '03. Blocking & Finishing',
    detail:
      'Completed squares and garments are steamed, shaped, lined where needed, and finished with satin ribbons or coconut buttons for crisp boutique structure.',
  },
  {
    step: '04. Keepsake Wrapping',
    detail:
      'Each parcel leaves our studio wrapped in tissue paper with care instructions and an optional handwritten gift card ready for gifting.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Editorial Header */}
      <section className="border-b border-[#EAE0E3] bg-[#F8F1F4]/70">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7A6394]">
              About Loom &amp; Petal
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold leading-tight text-[#2D2228] [text-wrap:balance] sm:text-5xl">
              Softness Woven Slowly in an Impatient World.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#5A4952]">
              Loom &amp; Petal began around a sunlit wooden table with three skeins of pastel yarn, a single crochet hook, and a wish to create everyday treasures that feel deeply personal.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#5A4952]">
              What started as handmade daisy totes and crocheted tulip gifts for close friends grew into an independent crochet boutique celebrating slow craft, gentle color palettes, and pieces meant to be kept for years.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#EAE0E3] bg-[#F5EEF0] lg:col-span-6">
            <img
              src={HERO_IMAGE}
              alt="Handmade pastel crochet tote, tulips, and cardigan in sunlit Loom & Petal studio"
              referrerPolicy="no-referrer"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Creative Process */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7A6394]">
            The Creative Process
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#2D2228] sm:text-4xl">
            From Skein to Keepsake
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-[#EAE0E3] bg-white p-6"
            >
              <h3 className="font-display text-2xl font-semibold text-[#9E556B]">
                {item.step}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5A4952]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Craftsmanship & Values */}
      <section className="border-t border-[#EAE0E3] bg-[#EFEAF6]/45">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <img
              src={DAISY_TOTE_IMAGE}
              alt="Crochet Daisy Tote Bag detail"
              referrerPolicy="no-referrer"
              className="aspect-[4/3] w-full rounded-2xl border border-[#EAE0E3] object-cover"
            />
            <img
              src={TULIP_BOUQUET_IMAGE}
              alt="Handmade Crochet Tulip Bouquet"
              referrerPolicy="no-referrer"
              className="aspect-[4/3] w-full rounded-2xl border border-[#EAE0E3] object-cover"
            />
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7A6394]">
              Why Choose Handmade
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#2D2228] sm:text-4xl">
              Crafted with Patience, Tailored to Your Palette
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#5A4952]">
              <li>
                <strong className="text-[#2D2228]">Authentic Handcraft:</strong> Every knot and petal is formed by hand, never mass-produced on factory knitting looms.
              </li>
              <li>
                <strong className="text-[#2D2228]">Custom Colorways:</strong> Love a cardigan or bouquet in a different pastel shade? We gladly customize yarn palettes on request.
              </li>
              <li>
                <strong className="text-[#2D2228]">Thoughtful Packaging:</strong> Ready to gift out of the box with handwritten notes and easy nationwide Cash on Delivery.
              </li>
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'shop', category: 'all', collection: 'all' })}
                className="inline-flex items-center gap-2 rounded-full bg-[#9E556B] px-6 py-3 text-sm font-medium text-white hover:bg-[#864357]"
              >
                <span>Shop the Collection</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'contact' })}
                className="rounded-full border border-[#D4C3C9] bg-white px-6 py-3 text-sm font-medium text-[#2D2228] hover:border-[#9E556B]"
              >
                Request Custom Order
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
