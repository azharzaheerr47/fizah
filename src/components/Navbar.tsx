import { useState, type MouseEvent } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import type { PageRoute, WebsiteSettingsRecord } from '../types/shop';
import { buildRouteCanonicalPath } from '../utils/seo';
import {
  buildGeneralWhatsAppMessage,
  buildWhatsAppUrl,
  sanitizeExternalUrl,
} from '../utils/shopLogic';
import { BrandLogo } from './BrandLogo';
import { InstagramIcon, WhatsAppIcon } from './SocialIcons';

interface NavbarProps {
  currentRoute: PageRoute;
  cartCount: number;
  wishlistCount: number;
  settings?: WebsiteSettingsRecord | null;
  onNavigate: (route: PageRoute) => void;
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

export function Navbar({
  currentRoute,
  cartCount,
  wishlistCount,
  settings,
  onNavigate,
  onOpenCart,
  onOpenSearch,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isNavActive = (key: string) => {
    if (key === 'home' && currentRoute.page === 'home') return true;
    if (
      key === 'shop' &&
      currentRoute.page === 'shop' &&
      !currentRoute.newOnly &&
      !currentRoute.wishlistOnly &&
      (!currentRoute.collection || currentRoute.collection === 'all') &&
      (!currentRoute.category || currentRoute.category === 'all')
    )
      return true;
    if (
      key === 'collections' &&
      (currentRoute.page === 'collections' ||
        (currentRoute.page === 'shop' &&
          ((currentRoute.collection && currentRoute.collection !== 'all') ||
            (currentRoute.category && currentRoute.category !== 'all'))))
    )
      return true;
    if (key === 'new' && currentRoute.page === 'shop' && currentRoute.newOnly)
      return true;
    if (key === 'about' && currentRoute.page === 'about') return true;
    if (key === 'contact' && currentRoute.page === 'contact') return true;
    return false;
  };

  const navItems: { key: string; label: string; route: PageRoute }[] = [
    { key: 'home', label: 'Home', route: { page: 'home' } },
    {
      key: 'shop',
      label: 'Shop',
      route: { page: 'shop', category: 'all', collection: 'all' },
    },
    {
      key: 'collections',
      label: 'Collections',
      route: { page: 'collections' },
    },
    {
      key: 'new',
      label: 'New Arrivals',
      route: { page: 'shop', category: 'all', collection: 'all', newOnly: true },
    },
    { key: 'about', label: 'About Us', route: { page: 'about' } },
    { key: 'contact', label: 'Contact', route: { page: 'contact' } },
  ];

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      setMobileMenuOpen(false);
      onNavigate(route);
    } else {
      setMobileMenuOpen(false);
    }
  };

  const announcement = settings?.storeAnnouncement?.trim();
  const storePaused = settings && settings.storeAvailable === false;
  const marqueePrimaryMessage = storePaused
    ? 'Our crochet studio is temporarily taking a short crafting pause — WhatsApp inquiries remain open.'
    : 'Free delivery on order above 5999 rupees';
  const marqueeMessages =
    !storePaused && announcement && announcement.toLowerCase() !== marqueePrimaryMessage.toLowerCase()
      ? [marqueePrimaryMessage, announcement]
      : [marqueePrimaryMessage];
  const repeatedTrack = Array.from({ length: 6 }, (_, i) => marqueeMessages[i % marqueeMessages.length]);
  const igUrl = sanitizeExternalUrl(settings?.instagramUrl, STORE_CONFIG.instagramUrl);
  const waNumber =
    settings?.whatsappBusinessNumber || STORE_CONFIG.whatsappBusinessNumber;
  const waUrl = buildWhatsAppUrl(
    waNumber,
    buildGeneralWhatsAppMessage(settings?.whatsappDefaultMessage)
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#EBDCE1] bg-[#FFF9F3]/95 backdrop-blur-sm">
      <div
        role="region"
        aria-label={marqueeMessages.join(' — ')}
        className="marquee-viewport relative overflow-hidden border-b border-[#634559] bg-gradient-to-r from-[#76546A] via-[#866179] to-[#76546A] py-1.5 text-[11px] font-medium tracking-[0.12em] text-[#FFF9F3] uppercase sm:text-xs"
      >
        <div className="marquee-mask overflow-hidden">
          <div className="animate-fizah-marquee">
            <div className="flex shrink-0 items-center">
              {repeatedTrack.map((msg, idx) => (
                <span
                  key={`a-${idx}`}
                  aria-hidden={idx > 0}
                  className={`inline-flex shrink-0 items-center gap-10 whitespace-nowrap pl-10 ${
                    idx > 0 ? 'marquee-duplicate' : 'marquee-primary-item'
                  }`}
                >
                  <span>{msg}</span>
                  <span
                    aria-hidden="true"
                    className="marquee-duplicate inline-block h-1 w-1 rounded-full bg-[#F5E6EA]/75"
                  />
                </span>
              ))}
            </div>
            <div aria-hidden="true" className="marquee-duplicate flex shrink-0 items-center">
              {repeatedTrack.map((msg, idx) => (
                <span
                  key={`b-${idx}`}
                  className="inline-flex shrink-0 items-center gap-10 whitespace-nowrap pl-10"
                >
                  <span>{msg}</span>
                  <span className="inline-block h-1 w-1 rounded-full bg-[#F5E6EA]/75" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-6 sm:px-6 sm:py-3 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Wordmark + Emblem */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#30262B] hover:bg-[#F5E6EA] focus-visible:outline-2 focus-visible:outline-[#76546A] sm:h-10 sm:w-10 lg:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <a
            href="/"
            onClick={(e) => handleLinkClick(e, { page: 'home' })}
            aria-label={`${settings?.brandName || 'FIZAH.KNITS'} Home`}
            className="shrink-0"
          >
            <BrandLogo compact />
          </a>
        </div>

        {/* Zone 2: Single-line Nav Links */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => {
            const active = isNavActive(item.key);
            const href = buildRouteCanonicalPath(item.route);
            return (
              <a
                key={item.key}
                href={href}
                onClick={(e) => handleLinkClick(e, item.route)}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  active
                    ? 'text-[#76546A] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[#C58F9D]'
                    : 'text-[#5C4A54] hover:text-[#30262B]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Search, Wishlist, Shopping Bag */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#30262B] transition-colors hover:bg-[#F5E6EA] focus-visible:outline-2 focus-visible:outline-[#76546A] sm:h-10 sm:w-10"
            aria-label="Search crochet pieces"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>

          <a
            href="/shop?wishlist=1"
            onClick={(e) =>
              handleLinkClick(e, {
                page: 'shop',
                category: 'all',
                collection: 'all',
                wishlistOnly: true,
              })
            }
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-[#30262B] transition-colors hover:bg-[#F5E6EA] focus-visible:outline-2 focus-visible:outline-[#76546A] sm:h-10 sm:w-10"
            aria-label={`Wishlist (${wishlistCount} saved)`}
          >
            <Heart className="h-[18px] w-[18px]" />
            {wishlistCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#76546A] px-1 text-[10px] font-semibold text-white tabular-nums">
                {wishlistCount}
              </span>
            )}
          </a>

          <a
            href={igUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 w-9 items-center justify-center rounded-full text-[#30262B] transition-colors hover:bg-[#F5E6EA] hover:text-[#76546A] focus-visible:outline-2 focus-visible:outline-[#76546A] sm:inline-flex sm:h-10 sm:w-10"
            aria-label="DM Us on Instagram"
            title="DM Us on Instagram"
          >
            <InstagramIcon className="h-[18px] w-[18px]" />
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#76546A] px-2.5 text-sm font-medium text-white transition-colors hover:bg-[#5E4154] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76546A] sm:h-10 sm:gap-2 sm:px-4"
            aria-label={`Open shopping bag (${cartCount} items)`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Bag</span>
            <span className="text-xs font-semibold tabular-nums">({cartCount})</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#EBDCE1] bg-[#FFF9F3] px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const active = isNavActive(item.key);
              const href = buildRouteCanonicalPath(item.route);
              return (
                <a
                  key={item.key}
                  href={href}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  className={`flex min-h-11 items-center justify-between rounded-lg px-3 text-left text-base font-medium transition-colors ${
                    active
                      ? 'bg-[#F5E6EA] text-[#76546A]'
                      : 'text-[#30262B] hover:bg-[#F5E6EA]'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}

            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#EBDCE1] pt-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-[#128C7E]/10 px-3 py-2 text-xs font-medium text-[#0F766A] hover:bg-[#128C7E]/20"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
              <a
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-[#F5E6EA] px-3 py-2 text-xs font-medium text-[#76546A] hover:bg-[#EBDCE1]"
              >
                <InstagramIcon className="h-4 w-4 shrink-0" />
                <span>DM Us on Instagram</span>
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
