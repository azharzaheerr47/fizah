import { useCallback, useEffect, useState } from 'react';
import {
  BarChart3,
  Boxes,
  FolderKanban,
  Home,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Settings,
  ShoppingBag,
  Star,
  Tag,
  UserCog,
  Users,
  X,
} from 'lucide-react';
import type {
  AdminActivityLogRecord,
  AdminSection,
  AdminUserProfile,
  AnalyticsOverview,
  CategoryRecord,
  CollectionRecord,
  CouponRecord,
  CustomOrderRecord,
  CustomerRecord,
  InquiryRecord,
  InventoryTransactionRecord,
  MediaAssetRecord,
  OrderRecord,
  PageRoute,
  Product,
  ReviewRecord,
  WebsiteSettingsRecord,
} from '../types/shop';
import { BrandLogo } from '../components/BrandLogo';
import { AdminAnalyticsView } from '../components/admin/AdminAnalyticsView';
import { adminFetch, type AdminSystemStatus } from '../components/admin/adminApi';
import { AdminCatalogTaxonomiesView } from '../components/admin/AdminCatalogTaxonomiesView';
import { AdminCmsSettingsView } from '../components/admin/AdminCmsSettingsView';
import { AdminLogin } from '../components/admin/AdminLogin';
import { AdminMerchandisingView } from '../components/admin/AdminMerchandisingView';
import { AdminOrdersView } from '../components/admin/AdminOrdersView';
import { AdminProductsView } from '../components/admin/AdminProductsView';

interface AdminPageProps {
  section: AdminSection;
  adminUser: AdminUserProfile | null;
  authChecked: boolean;
  onAdminUserChange: (user: AdminUserProfile | null) => void;
  onNavigate: (route: PageRoute) => void;
  onCatalogUpdated: () => Promise<void>;
}

interface DashboardPayload {
  analytics: AnalyticsOverview;
  products: Product[];
  categories: CategoryRecord[];
  collections: CollectionRecord[];
  orders: OrderRecord[];
  customers: CustomerRecord[];
  coupons: CouponRecord[];
  reviews: ReviewRecord[];
  customOrders: CustomOrderRecord[];
  inquiries: InquiryRecord[];
  inventoryLogs: InventoryTransactionRecord[];
  mediaAssets: MediaAssetRecord[];
  settings: WebsiteSettingsRecord;
  activityLogs: AdminActivityLogRecord[];
  systemStatus: AdminSystemStatus;
  error?: string;
}

const SIDEBAR_ITEMS: { id: AdminSection; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'categories', label: 'Categories', icon: FolderKanban },
  { id: 'collections', label: 'Collections', icon: Layers },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'inventory', label: 'Inventory', icon: Boxes },
  { id: 'coupons', label: 'Discounts & Coupons', icon: Tag },
  { id: 'reviews', label: 'Reviews', icon: Star },
  { id: 'homepage', label: 'Homepage Editor', icon: Home },
  { id: 'media', label: 'Media Library', icon: ImageIcon },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Website Settings', icon: Settings },
  { id: 'profile', label: 'Admin Profile', icon: UserCog },
];

export function AdminPage({
  section,
  adminUser,
  authChecked,
  onAdminUserChange,
  onNavigate,
  onCatalogUpdated,
}: AdminPageProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    if (!adminUser || adminUser.mustChangePassword) return;
    setLoading(true);
    setError(null);
    try {
      const { ok, status, data } = await adminFetch<DashboardPayload>('/api/admin/dashboard');
      if (status === 401) {
        onAdminUserChange(null);
        return;
      }
      if (!ok) {
        setError(data.error || 'Could not load dashboard data.');
        return;
      }
      setDashboard(data);
    } catch {
      setError('Network error reaching studio backend.');
    } finally {
      setLoading(false);
    }
  }, [adminUser, onAdminUserChange]);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  const handleRefreshAll = async () => {
    await Promise.all([loadDashboard(), onCatalogUpdated()]);
  };

  const handleLogout = async () => {
    await adminFetch('/api/admin/logout', { method: 'POST' });
    setDashboard(null);
    onAdminUserChange(null);
    onNavigate({ page: 'admin', section: 'dashboard' });
  };

  if (!authChecked) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center text-sm text-[#5C4A54]">
        Verifying admin studio session...
      </div>
    );
  }

  if (!adminUser) {
    return (
      <AdminLogin
        onAuthenticated={(user) => {
          onAdminUserChange(user);
          if (!user.mustChangePassword) {
            onNavigate({ page: 'admin', section: 'dashboard' });
          }
        }}
        onBackToStore={() => onNavigate({ page: 'home' })}
      />
    );
  }

  if (adminUser.mustChangePassword) {
    return (
      <AdminLogin
        forcedPasswordChangeUser={adminUser}
        onAuthenticated={(user) => {
          onAdminUserChange(user);
          onNavigate({ page: 'admin', section: 'dashboard' });
        }}
        onBackToStore={() => onNavigate({ page: 'home' })}
      />
    );
  }

  const activeItem = SIDEBAR_ITEMS.find((i) => i.id === section) || SIDEBAR_ITEMS[0];

  const selectSection = (nextSection: AdminSection) => {
    setMobileNavOpen(false);
    onNavigate({ page: 'admin', section: nextSection });
  };

  return (
    <div className="min-h-[82vh] bg-[#FFF9F3]">
      <div className="mx-auto flex max-w-[1440px] flex-col lg:flex-row">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-[#EBDCE1] bg-white px-4 py-4 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:overflow-y-auto">
          <div className="border-b border-[#F5E6EA] px-2 pb-3.5">
            <BrandLogo compact />
            <p className="mt-1.5 text-[11px] font-medium text-[#76546A]">
              {adminUser.name}
            </p>
          </div>

          <nav aria-label="Admin sections" className="mt-3 flex-1 space-y-0.5">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectSection(item.id)}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-1.5 text-left text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#76546A] text-white'
                      : 'text-[#30262B] hover:bg-[#F5E6EA]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-3 space-y-2 border-t border-[#F5E6EA] pt-3">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="flex w-full items-center justify-center rounded-full border border-[#DFD2D7] py-1.5 text-xs font-medium text-[#30262B] hover:bg-[#F5E6EA]"
            >
              View Live Storefront
            </button>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="flex w-full items-center justify-center gap-1.5 rounded-full bg-[#F5E6EA] py-1.5 text-xs font-medium text-[#76546A] hover:bg-[#C58F9D] hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#EBDCE1] pb-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen((prev) => !prev)}
                aria-label="Toggle admin sidebar"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DFD2D7] bg-white text-[#30262B] lg:hidden"
              >
                {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#76546A]">
                  FIZAH.KNITS Admin Studio
                </p>
                <h1 className="font-display text-2xl font-semibold text-[#30262B] sm:text-3xl">
                  {activeItem.label}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => void handleLogout()}
                className="inline-flex items-center gap-1 rounded-full border border-[#DFD2D7] bg-white px-3.5 py-1.5 text-xs font-medium text-[#76546A]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Logout</span>
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileNavOpen && (
            <div className="mb-6 grid grid-cols-2 gap-2 rounded-2xl border border-[#EBDCE1] bg-white p-3 sm:grid-cols-3 lg:hidden">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = section === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectSection(item.id)}
                    className={`flex items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium ${
                      active ? 'bg-[#76546A] text-white' : 'bg-[#FFF9F3] text-[#30262B]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {error && (
            <div className="mb-5 rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-4 py-3 text-xs font-medium text-[#30262B]">
              {error}
            </div>
          )}

          {loading && !dashboard ? (
            <div className="rounded-2xl border border-[#EBDCE1] bg-white p-12 text-center text-sm text-[#5C4A54]">
              Loading store analytics, inventory, and orders...
            </div>
          ) : dashboard ? (
            <>
              {(section === 'dashboard' || section === 'analytics') && (
                <AdminAnalyticsView
                  analytics={dashboard.analytics}
                  onAnalyticsUpdated={(nextAnalytics) =>
                    setDashboard((prev) => (prev ? { ...prev, analytics: nextAnalytics } : prev))
                  }
                  onSelectSection={selectSection}
                />
              )}

              {section === 'products' && (
                <AdminProductsView
                  products={dashboard.products}
                  categories={dashboard.categories}
                  collections={dashboard.collections}
                  onRefresh={handleRefreshAll}
                />
              )}

              {(section === 'categories' || section === 'collections') && (
                <AdminCatalogTaxonomiesView
                  mode={section}
                  categories={dashboard.categories}
                  collections={dashboard.collections}
                  onRefresh={handleRefreshAll}
                />
              )}

              {section === 'orders' && (
                <AdminOrdersView
                  orders={dashboard.orders}
                  customOrders={dashboard.customOrders}
                  inquiries={dashboard.inquiries}
                  onRefresh={handleRefreshAll}
                />
              )}

              {(section === 'customers' ||
                section === 'inventory' ||
                section === 'coupons' ||
                section === 'reviews') && (
                <AdminMerchandisingView
                  mode={section}
                  customers={dashboard.customers}
                  products={dashboard.products}
                  inventoryLogs={dashboard.inventoryLogs}
                  coupons={dashboard.coupons}
                  reviews={dashboard.reviews}
                  onRefresh={handleRefreshAll}
                />
              )}

              {(section === 'homepage' ||
                section === 'media' ||
                section === 'settings' ||
                section === 'profile') && (
                <AdminCmsSettingsView
                  mode={section}
                  settings={dashboard.settings}
                  mediaAssets={dashboard.mediaAssets}
                  activityLogs={dashboard.activityLogs}
                  adminUser={adminUser}
                  systemStatus={dashboard.systemStatus}
                  onRefresh={handleRefreshAll}
                />
              )}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
