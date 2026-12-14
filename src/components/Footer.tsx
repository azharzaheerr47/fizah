import { STORE_CONFIG } from '../config/store';
import type { CategoryRecord, PageRoute, WebsiteSettingsRecord } from '../types/shop';
import {
  buildGeneralWhatsAppMessage,
  buildWhatsAppUrl,
  sanitizeExternalUrl,
} from '../utils/shopLogic';
import { BrandLogo } from './BrandLogo';
import { InstagramIcon, WhatsAppIcon } from './SocialIcons';

interface FooterProps {
  categories?: CategoryRecord[];
  settings?: WebsiteSettingsRecord | null;
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ categories, settings, onNavigate }: FooterProps) {
  const brandName = settings?.brandName || STORE_CONFIG.brandName;
  const tagline = settings?.tagline || STORE_CONFIG.tagline;
  const waNumber = settings?.whatsappBusinessNumber || STORE_CONFIG.whatsappBusinessNumber;
  const waDisplay = settings?.whatsappDisplayNumber || STORE_CONFIG.whatsappDisplayNumber;
  const igHandle = settings?.instagramHandle || STORE_CONFIG.instagramHandle;
  const igUrl = sanitizeExternalUrl(settings?.instagramUrl, STORE_CONFIG.instagramUrl);
  const studioEmail = settings?.contactEmail || STORE_CONFIG.studioEmail;
  const studioLocation = settings?.studioLocation || STORE_CONFIG.studioLocation;

  const whatsappDirect = buildWhatsAppUrl(
    waNumber,
    buildGeneralWhatsAppMessage(settings?.whatsappDefaultMessage)
  );

  const popularCats = (categories || []).filter((c) => c.visible).slice(0, 4);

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
                  onClick={() => onNavigate({ page: 'admin', section: 'dashboard' })}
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
              {popularCats.length > 0 ? (
                popularCats.map((cat) => (
                  <li key={cat.id}>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'shop', category: cat.id, collection: 'all' })
                      }
                      className="text-[#30262B] hover:text-[#76546A]"
                    >
                      {cat.name}
                    </button>
                  </li>
                ))
              ) : (
                <>
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'shop', category: 'bags', collection: 'all' })
                      }
                      className="text-[#30262B] hover:text-[#76546A]"
                    >
                      Crochet Bags
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'shop', category: 'flowers', collection: 'all' })
                      }
                      className="text-[#30262B] hover:text-[#76546A]"
                    >
                      Crochet Flowers
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#76546A]">
              Connect With Us
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#30262B]">
              <li>
                <a
                  href={whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-[#30262B] transition-colors hover:text-[#128C7E]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#128C7E]" />
                  <span>WhatsApp: {waDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={igUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-[#30262B] transition-colors hover:text-[#76546A]"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0 text-[#76546A]" />
                  <span>Instagram: {igHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={igUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C58F9D] bg-white px-3.5 py-1.5 text-xs font-medium text-[#76546A] transition-colors hover:bg-[#76546A] hover:text-white"
                >
                  <InstagramIcon className="h-3.5 w-3.5 shrink-0" />
                  <span>DM Us on Instagram</span>
                </a>
              </li>
              <li className="text-xs text-[#5C4A54]">Email: {studioEmail}</li>
              <li className="text-xs text-[#5C4A54]">{studioLocation}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E3CBD2] pt-6 text-xs text-[#5C4A54] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {brandName} · {tagline}
          </p>
          <p>Cash on Delivery &amp; Direct WhatsApp Ordering Available</p>
        </div>
      </div>
    </footer>
  );
}
