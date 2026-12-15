import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import {
  DAISY_TOTE_IMAGE,
  HERO_IMAGE,
  TULIP_BOUQUET_IMAGE,
} from '../catalog/products';
import type { PageRoute, WebsiteSettingsRecord } from '../types/shop';
import {
  buildGeneralWhatsAppMessage,
  buildWhatsAppUrl,
  sanitizeExternalUrl,
} from '../utils/shopLogic';
import { InstagramIcon, WhatsAppIcon } from '../components/SocialIcons';

interface AboutPageProps {
  settings?: WebsiteSettingsRecord | null;
  onNavigate: (route: PageRoute) => void;
}

const PROCESS_STEPS = [
  {
    step: '01. Yarn Curation',
    detail:
      'We source gentle, breathable combed cotton and cloud-soft anti-pill yarns in soothing dusty rose, soft pink, lavender, and warm cream tones.',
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

export function AboutPage({ settings, onNavigate }: AboutPageProps) {
  const brandName = settings?.brandName || STORE_CONFIG.brandName;
  const hp = settings?.homepageContent;
  const aboutHeading = hp?.aboutHeading || 'Softness Woven Slowly in an Impatient World.';
  const aboutBody1 =
    hp?.aboutBody1 ||
    `${brandName} began around a sunlit wooden table with three skeins of pastel yarn, a single crochet hook, and a wish to create everyday treasures that feel deeply personal.`;
  const aboutBody2 =
    hp?.aboutBody2 ||
    'What started as handmade daisy totes and crocheted tulip gifts for close friends grew into an independent crochet boutique celebrating slow craft, gentle color palettes, and pieces meant to be kept for years.';
  const heroImage = hp?.heroImage || HERO_IMAGE;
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

  const handleLinkNav = (e: MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      onNavigate(route);
    }
  };

  return (
    <div>
      <section className="border-b border-[#EBDCE1] bg-[#F5E6EA]/70">
        <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#5C4A54]">
            <a
              href="/"
              onClick={(e) => handleLinkNav(e, { page: 'home' })}
              className="hover:text-[#76546A]"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-[#30262B]">About Us</span>
          </nav>
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 md:py-16 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#76546A]">
              About {brandName}
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold leading-tight text-[#30262B] [text-wrap:balance] sm:text-5xl">
              {aboutHeading}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#5C4A54]">
              {aboutBody1}
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#5C4A54]">
              {aboutBody2}
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#EBDCE1] bg-[#F5E6EA] lg:col-span-6">
            <img
              src={heroImage}
              alt="Handmade pastel crochet tote, tulips, and cardigan in FIZAH.KNITS studio"
              width={1200}
              height={750}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#76546A]">
            The Creative Process
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#30262B] sm:text-4xl">
            From Skein to Keepsake
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-[#EBDCE1] bg-white p-6"
            >
              <h3 className="font-display text-2xl font-semibold text-[#76546A]">
                {item.step}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C4A54]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[#EBDCE1] bg-[#DCD2F0]/35">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <img
              src={DAISY_TOTE_IMAGE}
              alt="Handmade Crochet Daisy Tote Bag by FIZAH.KNITS"
              width={600}
              height={450}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="aspect-[4/3] w-full rounded-2xl border border-[#EBDCE1] object-cover"
            />
            <img
              src={TULIP_BOUQUET_IMAGE}
              alt="Handmade Crochet Tulip Bouquet stitched with love at FIZAH.KNITS"
              width={600}
              height={450}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="aspect-[4/3] w-full rounded-2xl border border-[#EBDCE1] object-cover"
            />
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#76546A]">
              Why Choose Handmade
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#30262B] sm:text-4xl">
              Crafted with Patience, Tailored to Your Palette
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#5C4A54]">
              <li>
                <strong className="text-[#30262B]">Authentic Handcraft:</strong> Every knot and petal is formed by hand, never mass-produced on factory knitting looms.
              </li>
              <li>
                <strong className="text-[#30262B]">Custom Colorways:</strong> Love a{' '}
                <a
                  href="/collections/crochet-sweaters"
                  onClick={(e) =>
                    handleLinkNav(e, {
                      page: 'shop',
                      category: 'sweaters',
                      collection: 'all',
                    })
                  }
                  className="font-medium text-[#76546A] hover:underline"
                >
                  crochet sweater
                </a>{' '}
                or{' '}
                <a
                  href="/collections/crochet-flowers"
                  onClick={(e) =>
                    handleLinkNav(e, {
                      page: 'shop',
                      category: 'all',
                      collection: 'crochet-flowers',
                    })
                  }
                  className="font-medium text-[#76546A] hover:underline"
                >
                  crochet bouquet
                </a>{' '}
                in a different pastel shade? We gladly customize yarn palettes on request.
              </li>
              <li>
                <strong className="text-[#30262B]">Thoughtful Packaging:</strong> Ready to gift out of the box with handwritten notes and easy nationwide Cash on Delivery.
              </li>
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="/shop"
                onClick={(e) =>
                  handleLinkNav(e, { page: 'shop', category: 'all', collection: 'all' })
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#76546A] px-6 py-3 text-sm font-medium text-white hover:bg-[#5E4154]"
              >
                <span>Shop the Collection</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/contact"
                onClick={(e) => handleLinkNav(e, { page: 'contact' })}
                className="rounded-full border border-[#C58F9D] bg-white px-6 py-3 text-sm font-medium text-[#30262B] hover:bg-[#F5E6EA]"
              >
                Request Custom Order
              </a>
              <a
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#76546A] bg-white px-5 py-3 text-sm font-medium text-[#76546A] transition-colors hover:bg-[#F5E6EA]"
              >
                <InstagramIcon className="h-4 w-4 shrink-0" />
                <span>DM Us on Instagram</span>
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#128C7E]/30 bg-white px-5 py-3 text-sm font-medium text-[#0F766A] transition-colors hover:bg-[#128C7E]/10"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#128C7E]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
