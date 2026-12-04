import { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import type { PageRoute } from '../types/shop';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentRoute: PageRoute;
  cartCount: number;
  wishlistCount: number;
  onNavigate: (route: PageRoute) => void;
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

export function Navbar({
  currentRoute,
  cartCount,
  wishlistCount,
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
      (!currentRoute.collection || currentRoute.collection === 'all')
    )
      return true;
    if (
      key === 'collections' &&
      currentRoute.page === 'shop' &&
      currentRoute.collection &&
      currentRoute.collection !== 'all'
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
      route: { page: 'shop', category: 'all', collection: 'crochet-fashion' },
    },
    {
      key: 'new',
      label: 'New Arrivals',
      route: { page: 'shop', category: 'all', collection: 'all', newOnly: true },
    },
    { key: 'about', label: 'About Us', route: { page: 'about' } },
    { key: 'contact', label: 'Contact', route: { page: 'contact' } },
  ];

  const handleLinkClick = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#EBDCE1] bg-[#FFF9F3]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-6 sm:px-6 sm:py-3 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Wordmark + Emblem */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg text-[#30262B] hover:bg-[#F5E6EA] focus-visible:outline-2 focus-visible:outline-[#76546A] lg:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick({ page: 'home' });
            }}
            aria-label="FIZAH.KNITS Home"
            className="shrink-0"
          >
            <BrandLogo compact />
          </a>
        </div>

        {/* Zone 2: Single-line Nav Links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => {
            const active = isNavActive(item.key);
            return (
              <a
                key={item.key}
                href={`#${item.key}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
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
        <div className="flex items-center gap-1 shrink-0 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full text-[#30262B] transition-colors hover:bg-[#F5E6EA] focus-visible:outline-2 focus-visible:outline-[#76546A]"
            aria-label="Search crochet pieces"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>

          <button
            type="button"
            onClick={() =>
              handleLinkClick({
                page: 'shop',
                category: 'all',
                collection: 'all',
                wishlistOnly: true,
              })
            }
            className="relative inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full text-[#30262B] transition-colors hover:bg-[#F5E6EA] focus-visible:outline-2 focus-visible:outline-[#76546A]"
            aria-label={`Wishlist (${wishlistCount} saved)`}
          >
            <Heart className="h-[18px] w-[18px]" />
            {wishlistCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#76546A] px-1 text-[10px] font-semibold text-white tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex h-9 sm:h-10 items-center gap-1.5 sm:gap-2 rounded-full bg-[#76546A] px-2.5 text-sm font-medium text-white transition-colors hover:bg-[#5E4154] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76546A] whitespace-nowrap shrink-0 sm:px-4"
            aria-label={`Open shopping bag (${cartCount} items)`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Bag</span>
            <span className="tabular-nums text-xs font-semibold">({cartCount})</span>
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
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleLinkClick(item.route)}
                  className={`flex min-h-11 items-center justify-between rounded-lg px-3 text-left text-base font-medium transition-colors ${
                    active
                      ? 'bg-[#F5E6EA] text-[#76546A]'
                      : 'text-[#30262B] hover:bg-[#F5E6EA]'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
