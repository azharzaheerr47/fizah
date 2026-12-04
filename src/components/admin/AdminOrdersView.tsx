import { useState } from 'react';
import { Download, Printer, Truck, X } from 'lucide-react';
import type {
  CustomOrderRecord,
  CustomOrderStatus,
  InquiryRecord,
  InquiryStatus,
  OrderRecord,
  OrderStatus,
} from '../../types/shop';
import { formatPKR } from '../../utils/shopLogic';
import { adminFetch } from './adminApi';

interface AdminOrdersViewProps {
  orders: OrderRecord[];
  customOrders: CustomOrderRecord[];
  inquiries: InquiryRecord[];
  onRefresh: () => Promise<void>;
}

const ORDER_STATUSES: OrderStatus[] = [
  'PENDING',
  'CONFIRMED',
  'PROCESSING',
  'SHIPPED',
  'DELIVERED',
  'CANCELLED',
  'REFUNDED',
];

const CUSTOM_STATUSES: CustomOrderStatus[] = [
  'PENDING',
  'QUOTED',
  'ACCEPTED',
  'IN_CRAFTING',
  'COMPLETED',
  'REJECTED',
];

const INQUIRY_STATUSES: InquiryStatus[] = ['New', 'Replied', 'Archived'];

export function AdminOrdersView({
  orders,
  customOrders,
  inquiries,
  onRefresh,
}: AdminOrdersViewProps) {
  const [tab, setTab] = useState<'orders' | 'custom' | 'inquiries'>('orders');
  const [statusFilter, setStatusFilter] = useState<'ALL' | OrderStatus>('ALL');
  const [search, setSearch] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState<OrderRecord | null>(null);
  const [trackingEdit, setTrackingEdit] = useState<OrderRecord | null>(null);
  const [trackingNumber, setTrackingNumber] = useState('');
  const [courierName, setCourierName] = useState('');
  const [estimatedDelivery, setEstimatedDelivery] = useState('');

  const filteredOrders = orders.filter((o) => {
    if (statusFilter !== 'ALL' && o.status !== statusFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      o.orderNumber.toLowerCase().includes(q) ||
      o.customer.fullName.toLowerCase().includes(q) ||
      o.customer.email.toLowerCase().includes(q) ||
      o.customer.city.toLowerCase().includes(q)
    );
  });

  const handleOrderStatus = async (orderNumber: string, status: OrderStatus) => {
    const { ok } = await adminFetch(
      `/api/admin/orders/${encodeURIComponent(orderNumber)}/status`,
      {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      }
    );
    if (ok) await onRefresh();
  };

  const openTrackingModal = (ord: OrderRecord) => {
    setTrackingEdit(ord);
    setTrackingNumber(ord.trackingNumber || '');
    setCourierName(ord.courierName || '');
    setEstimatedDelivery(ord.estimatedDelivery || '');
  };

  const handleSaveTracking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingEdit) return;
    const { ok } = await adminFetch(
      `/api/admin/orders/${encodeURIComponent(trackingEdit.orderNumber)}/status`,
      {
        method: 'PATCH',
        body: JSON.stringify({
          trackingNumber,
          courierName,
          estimatedDelivery,
        }),
      }
    );
    if (ok) {
      setTrackingEdit(null);
      await onRefresh();
    }
  };

  const handleCustomStatus = async (id: string, status: CustomOrderStatus, adminNotes?: string) => {
    const { ok } = await adminFetch(`/api/admin/custom-orders/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ status, adminNotes }),
    });
    if (ok) await onRefresh();
  };

  const handleInquiryStatus = async (id: string | number, status: InquiryStatus) => {
    const { ok } = await adminFetch(`/api/admin/inquiries/${encodeURIComponent(String(id))}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    if (ok) await onRefresh();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EBDCE1] bg-white p-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('orders')}
            className={`rounded-full px-4 py-2 text-xs font-medium ${
              tab === 'orders'
                ? 'bg-[#76546A] text-white'
                : 'bg-[#F5E6EA] text-[#30262B] hover:bg-[#EBD3DA]'
            }`}
          >
            Store Orders ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('custom')}
            className={`rounded-full px-4 py-2 text-xs font-medium ${
              tab === 'custom'
                ? 'bg-[#76546A] text-white'
                : 'bg-[#F5E6EA] text-[#30262B] hover:bg-[#EBD3DA]'
            }`}
          >
            Custom Crochet Requests ({customOrders.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('inquiries')}
            className={`rounded-full px-4 py-2 text-xs font-medium ${
              tab === 'inquiries'
                ? 'bg-[#76546A] text-white'
                : 'bg-[#F5E6EA] text-[#30262B] hover:bg-[#EBD3DA]'
            }`}
          >
            Studio Inquiries ({inquiries.length})
          </button>
        </div>

        {tab === 'orders' && (
          <a
            href="/api/admin/orders/export/csv"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C58F9D] bg-white px-4 py-2 text-xs font-medium text-[#30262B] hover:bg-[#F5E6EA]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Orders CSV</span>
          </a>
        )}
      </div>

      {tab === 'orders' && (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search order #, customer, city..."
              className="w-64 rounded-full border border-[#DFD2D7] bg-white px-4 py-2 text-sm text-[#30262B]"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'ALL' | OrderStatus)}
              className="rounded-full border border-[#DFD2D7] bg-white px-4 py-2 text-xs font-medium text-[#30262B]"
            >
              <option value="ALL">All Statuses</option>
              {ORDER_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-4">
            {filteredOrders.length === 0 ? (
              <div className="rounded-2xl border border-[#EBDCE1] bg-white p-12 text-center text-sm text-[#5C4A54]">
                No orders match the current filter.
              </div>
            ) : (
              filteredOrders.map((order) => (
                <div
                  key={order.orderNumber}
                  className="rounded-2xl border border-[#EBDCE1] bg-white p-5"
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-[#F5E6EA] pb-4 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#76546A]">
                        {order.orderNumber} · {order.paymentMethod} · {order.createdAt.slice(0, 10)}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-[#30262B]">
                        {order.customer.fullName} — {order.customer.city}
                      </h3>
                      <p className="text-xs text-[#5C4A54]">
                        {order.customer.phone} · {order.customer.email} · {order.customer.address}
                      </p>
                      {order.trackingNumber && (
                        <p className="mt-1 text-xs font-medium text-[#76546A]">
                          Tracking: {order.trackingNumber}
                          {order.courierName ? ` via ${order.courierName}` : ''}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-base font-semibold tabular-nums text-[#30262B]">
                        {formatPKR(order.total)}
                      </span>
                      <select
                        value={order.status}
                        aria-label={`Order status for ${order.orderNumber}`}
                        onChange={(e) =>
                          void handleOrderStatus(order.orderNumber, e.target.value as OrderStatus)
                        }
                        className="rounded-full border border-[#C58F9D] bg-[#FFF9F3] px-3 py-1.5 text-xs font-medium text-[#30262B]"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => openTrackingModal(order)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#DFD2D7] px-3 py-1.5 text-xs text-[#30262B] hover:bg-[#F5E6EA]"
                      >
                        <Truck className="h-3.5 w-3.5" />
                        <span>Tracking</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedInvoice(order)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#DFD2D7] px-3 py-1.5 text-xs text-[#30262B] hover:bg-[#F5E6EA]"
                      >
                        <Printer className="h-3.5 w-3.5" />
                        <span>Invoice</span>
                      </button>
                    </div>
                  </div>

                  <ul className="mt-3 space-y-1 text-xs text-[#30262B]">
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
                  {order.discountAmount > 0 && (
                    <p className="mt-2 text-xs text-[#76546A]">
                      Coupon {order.couponCode}: -{formatPKR(order.discountAmount)}
                    </p>
                  )}
                  {order.customer.notes && (
                    <p className="mt-2 text-xs italic text-[#5C4A54]">
                      Customer Note: {order.customer.notes}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </>
      )}

      {tab === 'custom' && (
        <div className="space-y-4">
          {customOrders.length === 0 ? (
            <div className="rounded-2xl border border-[#EBDCE1] bg-white p-12 text-center text-sm text-[#5C4A54]">
              No bespoke custom crochet requests yet.
            </div>
          ) : (
            customOrders.map((co) => (
              <div
                key={co.id}
                className="rounded-2xl border border-[#EBDCE1] bg-white p-5"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#76546A]">
                      {co.requestNumber} · {co.preferredColor} · {co.preferredSize} · Budget: {co.budget}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-[#30262B]">
                      {co.productIdea} — {co.customerName}
                    </h3>
                    <p className="text-xs text-[#5C4A54]">
                      {co.phone} · {co.email}
                    </p>
                  </div>
                  <select
                    value={co.status}
                    onChange={(e) =>
                      void handleCustomStatus(co.id, e.target.value as CustomOrderStatus, co.adminNotes)
                    }
                    className="rounded-full border border-[#C58F9D] bg-[#FFF9F3] px-3.5 py-1.5 text-xs font-medium text-[#30262B]"
                  >
                    {CUSTOM_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <p className="mt-3 text-sm text-[#30262B]">{co.instructions}</p>
                {co.referenceImageUrl && (
                  <p className="mt-2 text-xs text-[#76546A]">
                    Reference:{' '}
                    <a
                      href={co.referenceImageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      {co.referenceImageUrl}
                    </a>
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'inquiries' && (
        <div className="space-y-4">
          {inquiries.length === 0 ? (
            <div className="rounded-2xl border border-[#EBDCE1] bg-white p-12 text-center text-sm text-[#5C4A54]">
              No inquiries received yet.
            </div>
          ) : (
            inquiries.map((inq) => (
              <div
                key={inq.id}
                className="rounded-2xl border border-[#EBDCE1] bg-white p-5"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#76546A]">
                      {inq.topic} · {inq.status}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-[#30262B]">
                      {inq.name} ({inq.email})
                    </h3>
                  </div>
                  <select
                    value={inq.status}
                    onChange={(e) =>
                      void handleInquiryStatus(inq.id, e.target.value as InquiryStatus)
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
                <p className="mt-3 text-sm text-[#30262B]">{inq.message}</p>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tracking Edit Modal */}
      {trackingEdit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#30262B]/40 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#EBDCE1] bg-[#FFF9F3] p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#EBDCE1] pb-3">
              <h2 className="font-display text-2xl font-semibold text-[#30262B]">
                Dispatch Tracking ({trackingEdit.orderNumber})
              </h2>
              <button
                type="button"
                aria-label="Close tracking modal"
                onClick={() => setTrackingEdit(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5C4A54]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSaveTracking} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                  Courier Name
                </label>
                <input
                  type="text"
                  value={courierName}
                  onChange={(e) => setCourierName(e.target.value)}
                  placeholder="TCS / Leopards / PostEx"
                  className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-sm text-[#30262B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                  Tracking Number
                </label>
                <input
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-sm text-[#30262B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                  Estimated Delivery
                </label>
                <input
                  type="text"
                  value={estimatedDelivery}
                  onChange={(e) => setEstimatedDelivery(e.target.value)}
                  placeholder="3–4 business days"
                  className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-sm text-[#30262B]"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setTrackingEdit(null)}
                  className="rounded-full border border-[#DFD2D7] bg-white px-4 py-2 text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#76546A] px-5 py-2 text-xs font-medium text-white"
                >
                  Save Tracking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Printable Invoice Modal */}
      {selectedInvoice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#30262B]/40 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-2xl border border-[#EBDCE1] bg-white p-7 shadow-xl">
            <div className="flex items-start justify-between border-b border-[#EBDCE1] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#76546A]">
                  FIZAH.KNITS · HANDMADE WITH LOVE
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#30262B]">
                  Order Invoice — {selectedInvoice.orderNumber}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close invoice modal"
                onClick={() => setSelectedInvoice(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5C4A54] print:hidden"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 text-xs text-[#30262B]">
              <div>
                <p className="font-semibold text-[#5C4A54]">Customer</p>
                <p className="mt-1 font-medium">{selectedInvoice.customer.fullName}</p>
                <p>{selectedInvoice.customer.phone}</p>
                <p>{selectedInvoice.customer.address}, {selectedInvoice.customer.city}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-[#5C4A54]">Order Info</p>
                <p className="mt-1">Date: {selectedInvoice.createdAt.slice(0, 10)}</p>
                <p>Status: {selectedInvoice.status}</p>
                <p>{selectedInvoice.paymentMethod}</p>
              </div>
            </div>
            <table className="mt-5 w-full border-y border-[#EBDCE1] text-left text-xs">
              <thead className="border-b border-[#EBDCE1] text-[#5C4A54]">
                <tr>
                  <th className="py-2">Item</th>
                  <th className="py-2 text-right">Qty</th>
                  <th className="py-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5E6EA]">
                {selectedInvoice.items.map((item) => (
                  <tr key={item.key}>
                    <td className="py-2">
                      {item.name} ({item.selectedColor} · {item.selectedSize})
                    </td>
                    <td className="py-2 text-right tabular-nums">{item.quantity}</td>
                    <td className="py-2 text-right tabular-nums">
                      {formatPKR(item.price * item.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-4 space-y-1 text-right text-xs text-[#30262B]">
              <p>Subtotal: {formatPKR(selectedInvoice.subtotal)}</p>
              {selectedInvoice.discountAmount > 0 && (
                <p className="text-[#76546A]">
                  Discount: -{formatPKR(selectedInvoice.discountAmount)}
                </p>
              )}
              <p>Delivery: {formatPKR(selectedInvoice.deliveryFee)}</p>
              <p className="text-base font-semibold">
                Total: {formatPKR(selectedInvoice.total)}
              </p>
            </div>
            <div className="mt-6 flex justify-end gap-2 print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#76546A] px-5 py-2 text-xs font-medium text-white"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print Invoice</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
