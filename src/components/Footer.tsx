import { STORE_CONFIG } from '../config/store';
import type { PageRoute } from '../types/shop';
import { buildWhatsAppUrl } from '../utils/shopLogic';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const whatsappDirect = buildWhatsAppUrl(
    STORE_CONFIG.whatsappBusinessNumber,
    `Hello ${STORE_CONFIG.brandName}! I would love to inquire about a handmade crochet piece.`
  );

  return (
    <footer className="border-t border-[#EBDCE1] bg-[#F5E6EA] text-[#30262B]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <BrandLogo showTagline />
            <p className="mt-4 text-sm leading-relaxed text-[#5C4A54]">
              Slow-made crochet accessories, heirloom cardigans, everlasting bouquets, and cozy keepsakes handcrafted with love.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#76546A]">
              Boutique
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', category: 'all', collection: 'all' })}
                  className="text-[#30262B] hover:text-[#76546A]"
                >
                  Shop All Pieces
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'shop', category: 'all', collection: 'all', newOnly: true })
                  }
                  className="text-[#30262B] hover:text-[#76546A]"
                >
                  New Arrivals
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="text-[#30262B] hover:text-[#76546A]"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'contact' })}
                  className="text-[#30262B] hover:text-[#76546A]"
                >
                  Contact &amp; Custom Orders
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'admin' })}
                  className="font-medium text-[#76546A] hover:underline"
                >
                  Admin Studio
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#76546A]">
              Popular Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', category: 'bags', collection: 'all' })}
                  className="text-[#30262B] hover:text-[#76546A]"
                >
                  Crochet Bags
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', category: 'flowers', collection: 'all' })}
                  className="text-[#30262B] hover:text-[#76546A]"
                >
                  Crochet Flowers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', category: 'sweaters', collection: 'all' })}
                  className="text-[#30262B] hover:text-[#76546A]"
                >
                  Crochet Sweaters
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', category: 'plushies', collection: 'all' })}
                  className="text-[#30262B] hover:text-[#76546A]"
                >
                  Crochet Plushies
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#76546A]">
              Connect &amp; Ordering
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#30262B]">
              <li>
                <a
                  href={whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#76546A]"
                >
                  WhatsApp: {STORE_CONFIG.whatsappDisplayNumber}
                </a>
              </li>
              <li>
                <a
                  href={STORE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#76546A]"
                >
                  Instagram: {STORE_CONFIG.instagramHandle}
                </a>
              </li>
              <li>Email: {STORE_CONFIG.studioEmail}</li>
              <li>{STORE_CONFIG.studioLocation}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E3CBD2] pt-6 text-xs text-[#5C4A54] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {STORE_CONFIG.brandName} · {STORE_CONFIG.tagline}
          </p>
          <p>Cash on Delivery &amp; Direct WhatsApp Ordering Available</p>
        </div>
      </div>
    </footer>
  );
}
