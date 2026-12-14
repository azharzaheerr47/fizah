import { useState } from 'react';
import { Download, Plus, Star, Trash2, X } from 'lucide-react';
import type {
  CouponRecord,
  CustomerRecord,
  InventoryTransactionRecord,
  OrderRecord,
  Product,
  ReviewRecord,
  ReviewStatus,
} from '../../types/shop';
import { formatOrderStatusLabel, formatPKR } from '../../utils/shopLogic';
import { adminFetch } from './adminApi';

interface AdminMerchandisingViewProps {
  mode: 'customers' | 'inventory' | 'coupons' | 'reviews';
  customers: CustomerRecord[];
  products: Product[];
  inventoryLogs: InventoryTransactionRecord[];
  coupons: CouponRecord[];
  reviews: ReviewRecord[];
  onRefresh: () => Promise<void>;
}

export function AdminMerchandisingView({
  mode,
  customers,
  products,
  inventoryLogs,
  coupons,
  reviews,
  onRefresh,
}: AdminMerchandisingViewProps) {
  const [search, setSearch] = useState('');
  const [customerOrdersModal, setCustomerOrdersModal] = useState<{
    customer: CustomerRecord;
    orders: OrderRecord[];
  } | null>(null);

  // Inventory adjustment state
  const [adjustProductId, setAdjustProductId] = useState(products[0]?.id || '');
  const [adjustDelta, setAdjustDelta] = useState('5');
  const [adjustReason, setAdjustReason] = useState('Studio restock batch');

  // Coupon state
  const [couponCode, setCouponCode] = useState('');
  const [couponType, setCouponType] = useState<'percentage' | 'fixed'>('percentage');
  const [couponValue, setCouponValue] = useState('10');
  const [couponMinOrder, setCouponMinOrder] = useState('1500');
  const [couponExpires, setCouponExpires] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);

  // Review reply state
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const openCustomerHistory = async (c: CustomerRecord) => {
    const { ok, data } = await adminFetch<{ orders?: OrderRecord[] }>(
      `/api/admin/customers/${encodeURIComponent(c.email)}/orders`
    );
    if (ok) {
      setCustomerOrdersModal({ customer: c, orders: data.orders || [] });
    }
  };

  const handleAdjustStock = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetId = adjustProductId || products[0]?.id;
    const delta = Math.round(Number(adjustDelta));
    if (!targetId || !Number.isFinite(delta) || delta === 0) return;
    const { ok } = await adminFetch('/api/admin/inventory/adjust', {
      method: 'POST',
      body: JSON.stringify({
        productId: targetId,
        delta,
        reason: adjustReason.trim() || 'Manual inventory update',
      }),
    });
    if (ok) await onRefresh();
  };

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    const { ok, data } = await adminFetch<{ error?: string }>('/api/admin/coupons', {
      method: 'POST',
      body: JSON.stringify({
        code: couponCode.trim().toUpperCase(),
        discountType: couponType,
        discountValue: Number(couponValue),
        minOrderAmount: Number(couponMinOrder) || 0,
        expiresAt: couponExpires || undefined,
        enabled: true,
      }),
    });
    if (!ok) {
      setCouponError(data.error || 'Could not create coupon.');
      return;
    }
    setCouponCode('');
    await onRefresh();
  };

  const handleToggleCoupon = async (c: CouponRecord) => {
    await adminFetch('/api/admin/coupons', {
      method: 'POST',
      body: JSON.stringify({ ...c, enabled: !c.enabled }),
    });
    await onRefresh();
  };

  const handleDeleteCoupon = async (id: string) => {
    await adminFetch(`/api/admin/coupons/${encodeURIComponent(id)}`, { method: 'DELETE' });
    await onRefresh();
  };

  const handleUpdateReview = async (id: string, status: ReviewStatus, reply?: string) => {
    await adminFetch(`/api/admin/reviews/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ status, adminReply: reply }),
    });
    await onRefresh();
  };

  const handleDeleteReview = async (id: string) => {
    await adminFetch(`/api/admin/reviews/${encodeURIComponent(id)}`, { method: 'DELETE' });
    await onRefresh();
  };

  if (mode === 'customers') {
    const filtered = customers.filter((c) => {
      const q = search.trim().toLowerCase();
      if (!q) return true;
      const qDigits = q.replace(/[^\d]/g, '').replace(/^(?:0092|92|0)/, '');
      const phoneDigits = c.phone.replace(/[^\d]/g, '').replace(/^(?:0092|92|0)/, '');
      const waDigits = (c.whatsappPhone || '').replace(/[^\d]/g, '').replace(/^(?:0092|92|0)/, '');
      return (
        c.fullName.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        (c.whatsappPhone || '').toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        (qDigits.length >= 4 && (phoneDigits.includes(qDigits) || waDigits.includes(qDigits)))
      );
    });
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EBDCE1] bg-white p-4">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customers by name, email, city..."
            className="w-64 rounded-full border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2 text-sm text-[#30262B]"
          />
          <a
            href="/api/admin/customers/export/csv"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C58F9D] bg-white px-4 py-2 text-xs font-medium text-[#30262B] hover:bg-[#F5E6EA]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Customers CSV</span>
          </a>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#EBDCE1] bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#EBDCE1] bg-[#F5E6EA]/60 text-xs uppercase tracking-wider text-[#5C4A54]">
              <tr>
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Phone &amp; City</th>
                <th className="px-5 py-3">Orders</th>
                <th className="px-5 py-3">Total Spent</th>
                <th className="px-5 py-3 text-right">History</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5E6EA]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-xs text-[#5C4A54]">
                    No customer profiles recorded yet.
                  </td>
                </tr>
              ) : (
                filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-[#FFF9F3]">
                    <td className="px-5 py-3">
                      <p className="font-medium text-[#30262B]">{c.fullName}</p>
                      <p className="text-xs text-[#5C4A54]">{c.email}</p>
                    </td>
                    <td className="px-5 py-3 text-xs text-[#5C4A54]">
                      <p>{c.phone} · {c.city}</p>
                      {c.whatsappPhone && c.whatsappPhone !== c.phone && (
                        <p className="text-[11px] text-[#76546A]">WA: {c.whatsappPhone}</p>
                      )}
                    </td>
                    <td className="px-5 py-3 text-xs tabular-nums">{c.ordersCount}</td>
                    <td className="px-5 py-3 font-semibold tabular-nums text-[#30262B]">
                      {formatPKR(c.totalSpent)}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => void openCustomerHistory(c)}
                        className="rounded-full border border-[#DFD2D7] px-3 py-1 text-xs text-[#76546A] hover:bg-[#F5E6EA]"
                      >
                        View Orders
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {customerOrdersModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#30262B]/40 p-4 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
          >
            <div className="w-full max-w-lg rounded-2xl border border-[#EBDCE1] bg-[#FFF9F3] p-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#EBDCE1] pb-3">
                <h2 className="font-display text-2xl font-semibold text-[#30262B]">
                  {customerOrdersModal.customer.fullName} — Order History
                </h2>
                <button
                  type="button"
                  onClick={() => setCustomerOrdersModal(null)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <ul className="mt-4 max-h-80 space-y-3 overflow-y-auto text-xs">
                {customerOrdersModal.orders.map((ord) => (
                  <li key={ord.orderNumber} className="rounded-xl border border-[#EBDCE1] bg-white p-3.5">
                    <div className="flex justify-between font-semibold text-[#30262B]">
                      <span>{ord.orderNumber} · {formatOrderStatusLabel(ord.status)}</span>
                      <span className="tabular-nums">{formatPKR(ord.total)}</span>
                    </div>
                    <p className="mt-1 text-[#5C4A54]">
                      {ord.items.map((i) => `${i.name} × ${i.quantity}`).join(', ')}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (mode === 'inventory') {
    return (
      <div className="space-y-6">
        <form
          onSubmit={handleAdjustStock}
          className="grid grid-cols-1 gap-3 rounded-2xl border border-[#EBDCE1] bg-white p-5 sm:grid-cols-4 sm:items-end"
        >
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
              Product
            </label>
            <select
              value={adjustProductId || products[0]?.id || ''}
              onChange={(e) => setAdjustProductId(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm text-[#30262B]"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} (Stock: {p.stockQty ?? 12})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
              Change (+/-)
            </label>
            <input
              type="number"
              value={adjustDelta}
              onChange={(e) => setAdjustDelta(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm tabular-nums text-[#30262B]"
            />
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={adjustReason}
              onChange={(e) => setAdjustReason(e.target.value)}
              placeholder="Reason"
              aria-label="Reason"
              className="w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-xs text-[#30262B]"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-[#76546A] px-4 py-2 text-xs font-medium text-white hover:bg-[#5E4154]"
            >
              Update
            </button>
          </div>
        </form>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#EBDCE1] bg-white p-5">
            <h2 className="font-display text-xl font-semibold text-[#30262B]">
              Low &amp; Current Stock Overview
            </h2>
            <ul className="mt-3 max-h-96 divide-y divide-[#F5E6EA] overflow-y-auto text-xs">
              {[...products]
                .sort((a, b) => (a.stockQty ?? 12) - (b.stockQty ?? 12))
                .map((p) => {
                  const qty = p.stockQty ?? 12;
                  const thresh = p.lowStockThreshold ?? 3;
                  return (
                    <li key={p.id} className="flex items-center justify-between py-2.5">
                      <div>
                        <p className="font-medium text-[#30262B]">{p.name}</p>
                        <p className="text-[#5C4A54]">Alert threshold: {thresh}</p>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-semibold tabular-nums ${
                          qty <= 0
                            ? 'bg-[#F5E6EA] text-[#9E455B]'
                            : qty <= thresh
                            ? 'bg-[#FEF3C7] text-[#92400E]'
                            : 'bg-[#FFF9F3] text-[#30262B]'
                        }`}
                      >
                        {qty} in stock
                      </span>
                    </li>
                  );
                })}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#EBDCE1] bg-white p-5">
            <h2 className="font-display text-xl font-semibold text-[#30262B]">
              Inventory Transaction History
            </h2>
            {inventoryLogs.length === 0 ? (
              <p className="py-10 text-center text-xs text-[#5C4A54]">
                No inventory movements logged yet.
              </p>
            ) : (
              <ul className="mt-3 max-h-96 divide-y divide-[#F5E6EA] overflow-y-auto text-xs">
                {inventoryLogs.map((log) => (
                  <li key={log.id} className="flex items-center justify-between py-2.5">
                    <div>
                      <p className="font-medium text-[#30262B]">{log.productName}</p>
                      <p className="text-[#5C4A54]">
                        {log.reason} {log.orderNumber ? `(${log.orderNumber})` : ''}
                      </p>
                    </div>
                    <span className="font-semibold tabular-nums text-[#76546A]">
                      {log.change > 0 ? `+${log.change}` : log.change} → {log.newQty}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'coupons') {
    return (
      <div className="space-y-6">
        <form
          onSubmit={handleCreateCoupon}
          className="space-y-4 rounded-2xl border border-[#EBDCE1] bg-white p-5"
        >
          <h2 className="font-display text-xl font-semibold text-[#30262B]">
            Create Discount Coupon
          </h2>
          {couponError && (
            <div className="rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-3 py-2 text-xs text-[#30262B]">
              {couponError}
            </div>
          )}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Code *
              </label>
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="SPRING15"
                required
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm uppercase text-[#30262B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Type
              </label>
              <select
                value={couponType}
                onChange={(e) => setCouponType(e.target.value as 'percentage' | 'fixed')}
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm text-[#30262B]"
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount (PKR)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Value
              </label>
              <input
                type="number"
                min={1}
                value={couponValue}
                onChange={(e) => setCouponValue(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm tabular-nums text-[#30262B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Min Order (PKR)
              </label>
              <input
                type="number"
                min={0}
                value={couponMinOrder}
                onChange={(e) => setCouponMinOrder(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm tabular-nums text-[#30262B]"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1 rounded-full bg-[#76546A] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#5E4154]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Save Coupon</span>
              </button>
            </div>
          </div>
        </form>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coupons.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-[#EBDCE1] bg-white p-10 text-center text-xs text-[#5C4A54]">
              No active discount codes yet.
            </div>
          ) : (
            coupons.map((c) => (
              <div
                key={c.id}
                className="flex flex-col justify-between rounded-2xl border border-[#EBDCE1] bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-base font-semibold text-[#76546A]">
                      {c.code}
                    </span>
                    <button
                      type="button"
                      onClick={() => void handleToggleCoupon(c)}
                      className={`rounded-full px-3 py-0.5 text-[11px] font-medium ${
                        c.enabled ? 'bg-[#F5E6EA] text-[#76546A]' : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {c.enabled ? 'Enabled' : 'Disabled'}
                    </button>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-[#30262B]">
                    {c.discountType === 'percentage'
                      ? `${c.discountValue}% Off`
                      : `${formatPKR(c.discountValue)} Off`}
                  </p>
                  <p className="mt-1 text-xs text-[#5C4A54]">
                    Min order: {formatPKR(c.minOrderAmount)} · Used {c.usedCount} times
                  </p>
                </div>
                <div className="mt-4 flex justify-end border-t border-[#F5E6EA] pt-3">
                  <button
                    type="button"
                    onClick={() => void handleDeleteCoupon(c.id)}
                    className="inline-flex items-center gap-1 text-xs text-[#9E455B] hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  // Reviews Moderation
  return (
    <div className="space-y-4">
      {reviews.length === 0 ? (
        <div className="rounded-2xl border border-[#EBDCE1] bg-white p-12 text-center text-sm text-[#5C4A54]">
          Customer reviews submitted on product pages will appear here for moderation.
        </div>
      ) : (
        reviews.map((rev) => (
          <div key={rev.id} className="rounded-2xl border border-[#EBDCE1] bg-white p-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#76546A]">
                  {rev.productName} · {rev.status}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#30262B]">
                  {rev.customerName} ({rev.city})
                </h3>
                <div className="mt-1 flex items-center gap-0.5 text-[#C58F9D]">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    void handleUpdateReview(
                      rev.id,
                      'APPROVED',
                      replyDrafts[rev.id] ?? rev.adminReply
                    )
                  }
                  className="rounded-full bg-[#76546A] px-4 py-1.5 text-xs font-medium text-white"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => void handleUpdateReview(rev.id, 'HIDDEN')}
                  className="rounded-full border border-[#DFD2D7] px-4 py-1.5 text-xs text-[#30262B]"
                >
                  Hide
                </button>
                <button
                  type="button"
                  onClick={() => void handleDeleteReview(rev.id)}
                  aria-label="Delete review"
                  className="rounded-full border border-[#DFD2D7] px-3 py-1.5 text-xs text-[#9E455B]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <p className="mt-3 text-sm text-[#30262B]">&ldquo;{rev.comment}&rdquo;</p>
            <div className="mt-3 flex gap-2">
              <input
                type="text"
                value={replyDrafts[rev.id] ?? rev.adminReply ?? ''}
                onChange={(e) =>
                  setReplyDrafts((prev) => ({ ...prev, [rev.id]: e.target.value }))
                }
                placeholder="Write a warm boutique reply..."
                className="flex-1 rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-1.5 text-xs text-[#30262B]"
              />
              <button
                type="button"
                onClick={() =>
                  void handleUpdateReview(
                    rev.id,
                    rev.status,
                    replyDrafts[rev.id] ?? rev.adminReply ?? ''
                  )
                }
                className="rounded-full border border-[#C58F9D] px-4 py-1.5 text-xs font-medium text-[#76546A]"
              >
                Save Reply
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
