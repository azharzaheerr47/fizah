import { useCallback, useEffect, useState } from 'react';
import {
  Lock,
  LogOut,
  MessageSquare,
  Package,
  Pencil,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { FEATURED_CATEGORIES, TRENDING_COLLECTIONS } from '../data/products';
import type {
  CategoryId,
  CollectionId,
  InquiryRecord,
  InquiryStatus,
  OrderRecord,
  OrderStatus,
  Product,
} from '../types/shop';
import { formatPKR } from '../utils/shopLogic';
import { BrandLogo } from '../components/BrandLogo';

interface AdminPageProps {
  authToken: string | null;
  onAuthTokenChange: (token: string | null) => void;
  onCatalogUpdated: () => Promise<void>;
}

interface DashboardMetrics {
  totalRevenue: number;
  totalOrders: number;
  activeOrdersCount: number;
  totalProducts: number;
  openInquiriesCount: number;
}

const ORDER_STATUSES: OrderStatus[] = [
  'Pending',
  'Crafting',
  'Shipped',
  'Delivered',
  'Cancelled',
];

const INQUIRY_STATUSES: InquiryStatus[] = ['New', 'Replied', 'Archived'];

export function AdminPage({
  authToken,
  onAuthTokenChange,
  onCatalogUpdated,
}: AdminPageProps) {
  const [authMode, setAuthMode] = useState<'loading' | 'setup' | 'login'>('loading');
  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [activeTab, setActiveTab] = useState<'orders' | 'products' | 'inquiries'>('orders');
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    totalRevenue: 0,
    totalOrders: 0,
    activeOrdersCount: 0,
    totalProducts: 0,
    openInquiriesCount: 0,
  });
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loadingDashboard, setLoadingDashboard] = useState(false);
  const [dashboardError, setDashboardError] = useState<string | null>(null);

  const [productSearch, setProductSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Add / Edit Product form state
  const [prodName, setProdName] = useState('');
  const [prodCategory, setProdCategory] = useState<CategoryId>('bags');
  const [prodCollection, setProdCollection] = useState<CollectionId>('crochet-bags');
  const [prodPrice, setProdPrice] = useState('2400');
  const [prodShortDesc, setProdShortDesc] = useState('');
  const [prodPrepTime, setProdPrepTime] = useState('3–5 business days');
  const [prodIsBestSeller, setProdIsBestSeller] = useState(false);
  const [prodIsNewArrival, setProdIsNewArrival] = useState(true);
  const [prodFormError, setProdFormError] = useState<string | null>(null);
  const [savingProduct, setSavingProduct] = useState(false);

  useEffect(() => {
    if (authToken) return;
    let active = true;
    fetch('/api/admin/auth/status')
      .then((res) => res.json())
      .then((data: { mode?: 'setup' | 'login' }) => {
        if (!active) return;
        setAuthMode(data.mode === 'setup' ? 'setup' : 'login');
      })
      .catch(() => {
        if (active) setAuthMode('login');
      });
    return () => {
      active = false;
    };
  }, [authToken]);

  const fetchDashboard = useCallback(async () => {
    if (!authToken) return;
    setLoadingDashboard(true);
    setDashboardError(null);
    try {
      const res = await fetch('/api/admin/dashboard', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.status === 401) {
        onAuthTokenChange(null);
        setAuthMode('login');
        return;
      }
      const data = (await res.json()) as {
        metrics: DashboardMetrics;
        orders: OrderRecord[];
        products: Product[];
        inquiries: InquiryRecord[];
        error?: string;
      };
      if (!res.ok) {
        setDashboardError(data.error || 'Failed to load dashboard.');
        return;
      }
      setMetrics(data.metrics);
      setOrders(data.orders);
      setProducts(data.products);
      setInquiries(data.inquiries);
    } catch {
      setDashboardError('Unable to reach server.');
    } finally {
      setLoadingDashboard(false);
    }
  }, [authToken, onAuthTokenChange]);

  useEffect(() => {
    if (authToken) {
      fetchDashboard();
    }
  }, [authToken, fetchDashboard]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (authMode === 'setup') {
      if (passcodeInput.trim().length < 6) {
        setAuthError('Password must be at least 6 characters.');
        return;
      }
      if (passcodeInput !== confirmPasscode) {
        setAuthError('Passwords do not match.');
        return;
      }
    }

    setAuthBusy(true);
    try {
      const endpoint =
        authMode === 'setup' ? '/api/admin/auth/setup' : '/api/admin/auth/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
        if (res.status === 409 && authMode === 'setup') {
          setAuthMode('login');
        }
        return;
      }
      setPasscodeInput('');
      setConfirmPasscode('');
      onAuthTokenChange(data.token);
    } catch {
      setAuthError('Network error while authenticating.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleOrderStatusChange = async (orderNumber: string, status: OrderStatus) => {
    if (!authToken) return;
    const res = await fetch(`/api/admin/orders/${encodeURIComponent(orderNumber)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      await fetchDashboard();
    }
  };

  const handleInquiryStatusChange = async (id: number, status: InquiryStatus) => {
    if (!authToken) return;
    const res = await fetch(`/api/admin/inquiries/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      await fetchDashboard();
    }
  };

  const openAddProductModal = () => {
    setEditingProduct(null);
    setProdName('');
    setProdCategory('bags');
    setProdCollection('crochet-bags');
    setProdPrice('2400');
    setProdShortDesc('');
    setProdPrepTime('3–5 business days');
    setProdIsBestSeller(false);
    setProdIsNewArrival(true);
    setProdFormError(null);
    setShowAddModal(true);
  };

  const openEditProductModal = (p: Product) => {
    setEditingProduct(p);
    setProdName(p.name);
    setProdCategory(p.category);
    setProdCollection(p.collection);
    setProdPrice(String(p.price));
    setProdShortDesc(p.shortDescription);
    setProdPrepTime(p.preparationTime);
    setProdIsBestSeller(Boolean(p.isBestSeller));
    setProdIsNewArrival(Boolean(p.isNewArrival));
    setProdFormError(null);
    setShowAddModal(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken) return;

    const numericPrice = Number(prodPrice);
    if (!prodName.trim() || !Number.isFinite(numericPrice) || numericPrice < 100 || !prodShortDesc.trim()) {
      setProdFormError('Please provide a name, valid PKR price (>= 100), and description.');
      return;
    }

    const catInfo = FEATURED_CATEGORIES.find((c) => c.id === prodCategory);
    const colInfo = TRENDING_COLLECTIONS.find((c) => c.id === prodCollection);

    setSavingProduct(true);
    setProdFormError(null);
    try {
      const url = editingProduct
        ? `/api/admin/products/${encodeURIComponent(editingProduct.id)}`
        : '/api/admin/products';
      const method = editingProduct ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          name: prodName.trim(),
          category: prodCategory,
          categoryLabel: catInfo?.name || 'Crochet Accessories',
          collection: prodCollection,
          collectionLabel: colInfo?.name || 'Crochet Accessories',
          price: numericPrice,
          shortDescription: prodShortDesc.trim(),
          description: prodShortDesc.trim(),
          preparationTime: prodPrepTime.trim(),
          isBestSeller: prodIsBestSeller,
          isNewArrival: prodIsNewArrival,
          motif: catInfo?.motif || 'hair-bow',
          colors: [
            { name: 'Dusty Rose', hex: '#C58F9D' },
            { name: 'Lavender', hex: '#DCD2F0' },
          ],
          sizes: ['One Size'],
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setProdFormError(data.error || 'Could not save product.');
        return;
      }

      setShowAddModal(false);
      await Promise.all([fetchDashboard(), onCatalogUpdated()]);
    } catch {
      setProdFormError('Network error while saving product.');
    } finally {
      setSavingProduct(false);
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!authToken) return;
    const res = await fetch(`/api/admin/products/${encodeURIComponent(productId)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${authToken}` },
    });
    if (res.ok) {
      await Promise.all([fetchDashboard(), onCatalogUpdated()]);
    }
  };

  // --- Auth Gate Screen ---
  if (!authToken) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
        <div className="rounded-2xl border border-[#EBDCE1] bg-white p-8 shadow-sm">
          <div className="flex justify-center">
            <BrandLogo showTagline />
          </div>

          <div className="mt-6 text-center">
            <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F5E6EA] text-[#76546A]">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="mt-3 font-display text-3xl font-semibold text-[#30262B]">
              {authMode === 'setup'
                ? 'Set Studio Admin Password'
                : 'Admin Studio Sign In'}
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-[#5C4A54]">
              {authMode === 'setup'
                ? 'First-run studio setup: create a secure admin password to manage FIZAH.KNITS products, orders, and customer inquiries.'
                : 'Enter your studio admin password to manage products, customer orders, and inquiries.'}
            </p>
          </div>

          {authMode === 'loading' ? (
            <p className="mt-6 text-center text-xs text-[#5C4A54]">Checking studio status...</p>
          ) : (
            <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
              {authError && (
                <div className="rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-3.5 py-2.5 text-xs font-medium text-[#30262B]">
                  {authError}
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-passcode"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
                >
                  {authMode === 'setup' ? 'Create Admin Password' : 'Admin Password'}
                </label>
                <input
                  id="admin-passcode"
                  type="password"
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="Enter at least 6 characters"
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B] focus:border-[#76546A] focus:bg-white focus:outline-none"
                  required
                />
              </div>

              {authMode === 'setup' && (
                <div>
                  <label
                    htmlFor="admin-confirm-passcode"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
                  >
                    Confirm Password
                  </label>
                  <input
                    id="admin-confirm-passcode"
                    type="password"
                    value={confirmPasscode}
                    onChange={(e) => setConfirmPasscode(e.target.value)}
                    placeholder="Re-enter password"
                    className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B] focus:border-[#76546A] focus:bg-white focus:outline-none"
                    required
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={authBusy}
                className="w-full rounded-full bg-[#76546A] py-3 text-sm font-medium text-white transition-colors hover:bg-[#5E4154] disabled:opacity-60"
              >
                {authBusy
                  ? 'Verifying...'
                  : authMode === 'setup'
                  ? 'Save Password & Enter Studio'
                  : 'Sign In to Studio'}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  const filteredProducts = products.filter((p) => {
    const q = productSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      p.collectionLabel.toLowerCase().includes(q)
    );
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#EBDCE1] pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#76546A]">
            FIZAH.KNITS · Studio Operations
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-[#30262B] sm:text-4xl">
            Boutique Admin Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openAddProductModal}
            className="inline-flex items-center gap-2 rounded-full bg-[#76546A] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#5E4154]"
          >
            <Plus className="h-4 w-4" />
            <span>Add Crochet Design</span>
          </button>

          <button
            type="button"
            onClick={() => onAuthTokenChange(null)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD2D7] bg-white px-4 py-2.5 text-xs font-medium text-[#30262B] hover:bg-[#F5E6EA]"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {dashboardError && (
        <div className="mt-6 rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-4 py-3 text-sm text-[#30262B]">
          {dashboardError}
        </div>
      )}

      {/* KPI Metrics Row */}
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-[#EBDCE1] bg-white p-5">
          <p className="text-xs font-medium text-[#5C4A54]">Total Order Revenue</p>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-[#30262B]">
            {formatPKR(metrics.totalRevenue)}
          </p>
        </div>
        <div className="rounded-xl border border-[#EBDCE1] bg-white p-5">
          <p className="text-xs font-medium text-[#5C4A54]">Active Orders</p>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-[#30262B]">
            {metrics.activeOrdersCount}{' '}
            <span className="text-xs font-normal text-[#76546A]">
              / {metrics.totalOrders} total
            </span>
          </p>
        </div>
        <div className="rounded-xl border border-[#EBDCE1] bg-white p-5">
          <p className="text-xs font-medium text-[#5C4A54]">Catalog Designs</p>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-[#30262B]">
            {metrics.totalProducts}
          </p>
        </div>
        <div className="rounded-xl border border-[#EBDCE1] bg-white p-5">
          <p className="text-xs font-medium text-[#5C4A54]">New Inquiries</p>
          <p className="mt-2 text-2xl font-semibold tabular-nums text-[#30262B]">
            {metrics.openInquiriesCount}
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-[#EBDCE1] pb-4">
        <button
          type="button"
          onClick={() => setActiveTab('orders')}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-medium ${
            activeTab === 'orders'
              ? 'bg-[#76546A] text-white'
              : 'bg-[#F5E6EA] text-[#30262B] hover:bg-[#EBD3DA]'
          }`}
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          <span>Orders ({orders.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('products')}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-medium ${
            activeTab === 'products'
              ? 'bg-[#76546A] text-white'
              : 'bg-[#F5E6EA] text-[#30262B] hover:bg-[#EBD3DA]'
          }`}
        >
          <Package className="h-3.5 w-3.5" />
          <span>Catalog Products ({products.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('inquiries')}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-medium ${
            activeTab === 'inquiries'
              ? 'bg-[#76546A] text-white'
              : 'bg-[#F5E6EA] text-[#30262B] hover:bg-[#EBD3DA]'
          }`}
        >
          <MessageSquare className="h-3.5 w-3.5" />
          <span>Customer Inquiries ({inquiries.length})</span>
        </button>
      </div>

      {/* Tab Content */}
      {loadingDashboard && orders.length === 0 && products.length === 0 ? (
        <p className="py-12 text-center text-sm text-[#5C4A54]">Loading studio data...</p>
      ) : null}

      {activeTab === 'orders' && (
        <div className="mt-6 space-y-4">
          {orders.length === 0 ? (
            <div className="rounded-2xl border border-[#EBDCE1] bg-white p-12 text-center">
              <p className="font-display text-2xl font-medium text-[#30262B]">
                No orders placed yet
              </p>
              <p className="mt-1 text-sm text-[#5C4A54]">
                Orders submitted through Checkout will appear here for crafting and dispatch tracking.
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.orderNumber}
                className="rounded-2xl border border-[#EBDCE1] bg-white p-6"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-[#F5E6EA] pb-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#76546A]">
                      {order.orderNumber} · {order.paymentMethod}
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-semibold text-[#30262B]">
                      {order.customer.fullName} — {order.customer.city}
                    </h2>
                    <p className="text-xs text-[#5C4A54]">
                      {order.customer.phone} · {order.customer.email} · {order.customer.address}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-base font-semibold tabular-nums text-[#30262B]">
                      {formatPKR(order.total)}
                    </span>
                    <label htmlFor={`status-${order.orderNumber}`} className="sr-only">
                      Order status for {order.orderNumber}
                    </label>
                    <select
                      id={`status-${order.orderNumber}`}
                      value={order.status}
                      onChange={(e) =>
                        handleOrderStatusChange(
                          order.orderNumber,
                          e.target.value as OrderStatus
                        )
                      }
                      className="rounded-full border border-[#C58F9D] bg-[#FFF9F3] px-3.5 py-1.5 text-xs font-medium text-[#30262B] focus:border-[#76546A] focus:outline-none"
                    >
                      {ORDER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <ul className="mt-4 space-y-1.5 text-xs text-[#30262B]">
                  {order.items.map((item) => (
                    <li key={item.key} className="flex justify-between">
                      <span>
                        {item.name} ({item.selectedColor} · {item.selectedSize}) × {item.quantity}
                      </span>
                      <span className="font-medium tabular-nums">
                        {formatPKR(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                {order.customer.notes && (
                  <p className="mt-3 text-xs italic text-[#76546A]">
                    Note: {order.customer.notes}
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'products' && (
        <div className="mt-6">
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <input
              type="search"
              value={productSearch}
              onChange={(e) => setProductSearch(e.target.value)}
              placeholder="Filter catalog products..."
              aria-label="Filter catalog products"
              className="w-full max-w-sm rounded-full border border-[#DFD2D7] bg-white px-4 py-2 text-sm text-[#30262B] focus:border-[#76546A] focus:outline-none"
            />
            <span className="text-xs text-[#5C4A54] tabular-nums">
              {filteredProducts.length} products
            </span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#EBDCE1] bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#EBDCE1] bg-[#F5E6EA]/60 text-xs uppercase tracking-wider text-[#5C4A54]">
                <tr>
                  <th className="px-5 py-3.5">Design Name</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Price</th>
                  <th className="px-5 py-3.5">Prep Time</th>
                  <th className="px-5 py-3.5">Flags</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5E6EA]">
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-[#FFF9F3]">
                    <td className="px-5 py-3.5 font-medium text-[#30262B]">{p.name}</td>
                    <td className="px-5 py-3.5 text-xs text-[#5C4A54]">{p.categoryLabel}</td>
                    <td className="px-5 py-3.5 font-semibold tabular-nums text-[#30262B]">
                      {formatPKR(p.price)}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[#5C4A54]">{p.preparationTime}</td>
                    <td className="px-5 py-3.5 text-xs text-[#76546A]">
                      {[
                        p.isBestSeller ? 'Best Seller' : null,
                        p.isNewArrival ? 'New Arrival' : null,
                      ]
                        .filter(Boolean)
                        .join(' · ') || 'Standard'}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditProductModal(p)}
                          aria-label={`Edit ${p.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DFD2D7] text-[#30262B] hover:bg-[#F5E6EA]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(p.id)}
                          aria-label={`Delete ${p.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DFD2D7] text-[#9E455B] hover:bg-[#F5E6EA]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'inquiries' && (
        <div className="mt-6 space-y-4">
          {inquiries.length === 0 ? (
            <div className="rounded-2xl border border-[#EBDCE1] bg-white p-12 text-center">
              <p className="font-display text-2xl font-medium text-[#30262B]">
                No inquiries yet
              </p>
              <p className="mt-1 text-sm text-[#5C4A54]">
                Custom crochet requests and contact form messages appear here.
              </p>
            </div>
          ) : (
            inquiries.map((inq) => (
              <div
                key={inq.id}
                className="rounded-2xl border border-[#EBDCE1] bg-white p-6"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#76546A]">
                      {inq.topic} · {inq.status}
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-semibold text-[#30262B]">
                      {inq.name} ({inq.email})
                    </h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <label htmlFor={`inq-${inq.id}`} className="sr-only">
                      Status for inquiry {inq.id}
                    </label>
                    <select
                      id={`inq-${inq.id}`}
                      value={inq.status}
                      onChange={(e) =>
                        handleInquiryStatusChange(inq.id, e.target.value as InquiryStatus)
                      }
                      className="rounded-full border border-[#C58F9D] bg-[#FFF9F3] px-3.5 py-1.5 text-xs font-medium text-[#30262B]"
                    >
                      {INQUIRY_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#30262B]">{inq.message}</p>
              </div>
            ))
          )}
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#30262B]/40 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={editingProduct ? 'Edit Crochet Product' : 'Add Crochet Product'}
        >
          <div className="w-full max-w-lg rounded-2xl border border-[#EBDCE1] bg-[#FFF9F3] p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#EBDCE1] pb-4">
              <h2 className="font-display text-2xl font-semibold text-[#30262B]">
                {editingProduct ? 'Edit Crochet Design' : 'Add New Crochet Design'}
              </h2>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5C4A54] hover:bg-[#F5E6EA]"
                aria-label="Close product modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="mt-5 space-y-4">
              {prodFormError && (
                <div className="rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-3.5 py-2 text-xs text-[#30262B]">
                  {prodFormError}
                </div>
              )}

              <div>
                <label
                  htmlFor="prod-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
                >
                  Product Name *
                </label>
                <input
                  id="prod-name"
                  type="text"
                  value={prodName}
                  onChange={(e) => setProdName(e.target.value)}
                  placeholder="e.g. Dusty Rose Crochet Ribbon Tote"
                  className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3.5 py-2 text-sm text-[#30262B] focus:border-[#76546A] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="prod-category"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
                  >
                    Category
                  </label>
                  <select
                    id="prod-category"
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value as CategoryId)}
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-sm text-[#30262B]"
                  >
                    {FEATURED_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="prod-collection"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
                  >
                    Collection
                  </label>
                  <select
                    id="prod-collection"
                    value={prodCollection}
                    onChange={(e) => setProdCollection(e.target.value as CollectionId)}
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-sm text-[#30262B]"
                  >
                    {TRENDING_COLLECTIONS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="prod-price"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
                  >
                    Price (PKR) *
                  </label>
                  <input
                    id="prod-price"
                    type="number"
                    min={100}
                    value={prodPrice}
                    onChange={(e) => setProdPrice(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3.5 py-2 text-sm tabular-nums text-[#30262B]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="prod-prep"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
                  >
                    Prep Time
                  </label>
                  <input
                    id="prod-prep"
                    type="text"
                    value={prodPrepTime}
                    onChange={(e) => setProdPrepTime(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3.5 py-2 text-sm text-[#30262B]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="prod-desc"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
                >
                  Short Description *
                </label>
                <textarea
                  id="prod-desc"
                  rows={2}
                  value={prodShortDesc}
                  onChange={(e) => setProdShortDesc(e.target.value)}
                  placeholder="Hand-stitched cotton crochet design..."
                  className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3.5 py-2 text-sm text-[#30262B]"
                />
              </div>

              <div className="flex flex-wrap gap-5 pt-1 text-xs font-medium text-[#30262B]">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={prodIsBestSeller}
                    onChange={(e) => setProdIsBestSeller(e.target.checked)}
                    className="h-4 w-4 accent-[#76546A]"
                  />
                  <span>Feature in Best Sellers</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={prodIsNewArrival}
                    onChange={(e) => setProdIsNewArrival(e.target.checked)}
                    className="h-4 w-4 accent-[#76546A]"
                  />
                  <span>Mark as New Arrival</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-full border border-[#DFD2D7] bg-white px-5 py-2 text-xs font-medium text-[#30262B]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingProduct}
                  className="rounded-full bg-[#76546A] px-6 py-2 text-xs font-medium text-white hover:bg-[#5E4154] disabled:opacity-60"
                >
                  {savingProduct ? 'Saving...' : editingProduct ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
