import { STORE_CONFIG } from '../config/store';
import type { PageRoute } from '../types/shop';
import { buildWhatsAppUrl } from '../utils/shopLogic';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const whatsappDirect = buildWhatsAppUrl(
    STORE_CONFIG.whatsappBusinessNumber,
    `Hello ${STORE_CONFIG.brandName}! I would love to inquire about a handmade crochet piece.`
  );

  return (
    <footer className="border-t border-[#EAE0E3] bg-[#F6EEF0] text-[#2D2228]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <p className="font-display text-2xl font-semibold text-[#2D2228]">
              {STORE_CONFIG.brandName}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#6E5D66]">
              Slow-made crochet accessories, heirloom cardigans, everlasting bouquets, and cozy keepsakes crafted by hand with softness and care.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E5D66]">
              Boutique
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', category: 'all', collection: 'all' })}
                  className="text-[#4B3B43] hover:text-[#9E556B]"
                >
                  Shop All Pieces
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', category: 'all', collection: 'all', newOnly: true })}
                  className="text-[#4B3B43] hover:text-[#9E556B]"
                >
                  New Arrivals
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="text-[#4B3B43] hover:text-[#9E556B]"
                >
                  Our Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'contact' })}
                  className="text-[#4B3B43] hover:text-[#9E556B]"
                >
                  Contact &amp; Custom Orders
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E5D66]">
              Popular Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', category: 'bags', collection: 'all' })}
                  className="text-[#4B3B43] hover:text-[#9E556B]"
                >
                  Crochet Bags
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', category: 'flowers', collection: 'all' })}
                  className="text-[#4B3B43] hover:text-[#9E556B]"
                >
                  Crochet Flowers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', category: 'sweaters', collection: 'all' })}
                  className="text-[#4B3B43] hover:text-[#9E556B]"
                >
                  Crochet Sweaters
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', category: 'plushies', collection: 'all' })}
                  className="text-[#4B3B43] hover:text-[#9E556B]"
                >
                  Crochet Plushies
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E5D66]">
              Connect &amp; Ordering
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4B3B43]">
              <li>
                <a
                  href={whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#9E556B]"
                >
                  WhatsApp: {STORE_CONFIG.whatsappDisplayNumber}
                </a>
              </li>
              <li>
                <a
                  href={STORE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#9E556B]"
                >
                  Instagram: {STORE_CONFIG.instagramHandle}
                </a>
              </li>
              <li>Email: {STORE_CONFIG.studioEmail}</li>
              <li>{STORE_CONFIG.studioLocation}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E5D7DC] pt-6 text-xs text-[#6E5D66] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {STORE_CONFIG.brandName}. Handmade with love.</p>
          <p>Cash on Delivery &amp; Direct WhatsApp Ordering Available</p>
        </div>
      </div>
    </footer>
  );
}
