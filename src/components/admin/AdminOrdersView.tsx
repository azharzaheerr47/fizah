import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Eye,
  Mail,
  MessageCircle,
  Phone,
  Printer,
  Truck,
  X,
} from 'lucide-react';
import type {
  CustomOrderRecord,
  CustomOrderStatus,
  InquiryRecord,
  InquiryStatus,
  OrderRecord,
  OrderStatus,
  PaymentStatus,
} from '../../types/shop';
import {
  buildAdminCustomerWhatsAppMessage,
  buildWhatsAppUrl,
  formatOrderStatusLabel,
  formatPKR,
} from '../../utils/shopLogic';
import { ProductMedia } from '../ProductMedia';
import { adminFetch } from './adminApi';

interface AdminOrdersViewProps {
  orders: OrderRecord[];
  customOrders: CustomOrderRecord[];
  inquiries: InquiryRecord[];
  onRefresh: () => Promise<void>;
}

const ORDER_STATUSES: OrderStatus[] = [
  'PENDING_CONFIRMATION',
  'CONFIRMED',
  'PROCESSING',
  'SHIPPED',
  'DELIVERED',
  'CANCELLED',
  'REFUNDED',
];

const PAYMENT_STATUSES: PaymentStatus[] = [
  'UNPAID',
  'PENDING_VERIFICATION',
  'PAID',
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

function normalizeSearchPhone(value: string): string {
  const digits = value.replace(/[^\d]/g, '');
  if (digits.startsWith('0092')) return digits.slice(4);
  if (digits.startsWith('92')) return digits.slice(2);
  if (digits.startsWith('0')) return digits.slice(1);
  return digits;
}

function getStatusBadgeClasses(status: OrderStatus): string {
  switch (status) {
    case 'PENDING_CONFIRMATION':
    case 'PENDING':
      return 'bg-[#F5E6EA] text-[#76546A] border-[#EBDCE1]';
    case 'CONFIRMED':
      return 'bg-[#DCD2F0]/60 text-[#4B3A63] border-[#C9BBE5]';
    case 'PROCESSING':
      return 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]';
    case 'SHIPPED':
      return 'bg-[#E0F2FE] text-[#075985] border-[#BAE6FD]';
    case 'DELIVERED':
      return 'bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]';
    case 'CANCELLED':
    case 'REFUNDED':
      return 'bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]';
    default:
      return 'bg-[#F5E6EA] text-[#30262B] border-[#EBDCE1]';
  }
}

export function AdminOrdersView({
  orders,
  customOrders,
  inquiries,
  onRefresh,
}: AdminOrdersViewProps) {
  const [tab, setTab] = useState<'orders' | 'custom' | 'inquiries'>('orders');
  const [statusFilter, setStatusFilter] = useState<'ALL' | OrderStatus>('ALL');
  const [search, setSearch] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  // Order Details Modal state
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);
  const [editStatus, setEditStatus] = useState<OrderStatus>('PENDING_CONFIRMATION');
  const [editPaymentStatus, setEditPaymentStatus] = useState<PaymentStatus>('UNPAID');
  const [editAdminNote, setEditAdminNote] = useState('');
  const [editCourierName, setEditCourierName] = useState('');
  const [editTrackingNumber, setEditTrackingNumber] = useState('');
  const [editEstimatedDelivery, setEditEstimatedDelivery] = useState('');
  const [savingDetails, setSavingDetails] = useState(false);
  const [detailsFeedback, setDetailsFeedback] = useState<string | null>(null);
  const [copiedContact, setCopiedContact] = useState(false);

  const [selectedInvoice, setSelectedInvoice] = useState<OrderRecord | null>(null);
  const [trackingEdit, setTrackingEdit] = useState<OrderRecord | null>(null);
  const [trackingNumber, setTrackingNumber] = useState('');
  const [courierName, setCourierName] = useState('');
  const [estimatedDelivery, setEstimatedDelivery] = useState('');

  const filteredOrders = orders.filter((o) => {
    if (statusFilter !== 'ALL') {
      if (statusFilter === 'PENDING_CONFIRMATION') {
        if (o.status !== 'PENDING_CONFIRMATION' && o.status !== 'PENDING') return false;
      } else if (o.status !== statusFilter) {
        return false;
      }
    }

    const orderDateStr = (o.createdAt || '').slice(0, 10);
    if (fromDate && orderDateStr && orderDateStr < fromDate) return false;
    if (toDate && orderDateStr && orderDateStr > toDate) return false;

    const q = search.trim().toLowerCase();
    if (!q) return true;

    const qPhone = normalizeSearchPhone(q);
    const primaryPhone = o.primaryPhone || o.customer.primaryPhone || o.customer.phone || '';
    const whatsappPhone = o.whatsappPhone || o.customer.whatsappPhone || primaryPhone;
    const email = o.email || o.customer.email || '';

    return (
      o.orderNumber.toLowerCase().includes(q) ||
      o.customer.fullName.toLowerCase().includes(q) ||
      email.toLowerCase().includes(q) ||
      o.customer.city.toLowerCase().includes(q) ||
      primaryPhone.toLowerCase().includes(q) ||
      whatsappPhone.toLowerCase().includes(q) ||
      (qPhone.length >= 4 &&
        (normalizeSearchPhone(primaryPhone).includes(qPhone) ||
          normalizeSearchPhone(whatsappPhone).includes(qPhone)))
    );
  });

  const openOrderDetails = (order: OrderRecord) => {
    setSelectedOrder(order);
    setEditStatus(order.status === 'PENDING' ? 'PENDING_CONFIRMATION' : order.status);
    setEditPaymentStatus(order.paymentStatus || 'UNPAID');
    setEditAdminNote(order.adminNote || '');
    setEditCourierName(order.courierName || '');
    setEditTrackingNumber(order.trackingNumber || '');
    setEditEstimatedDelivery(order.estimatedDelivery || '');
    setDetailsFeedback(null);
    setCopiedContact(false);
  };

  const handleOrderStatusQuick = async (orderNumber: string, status: OrderStatus) => {
    const { ok } = await adminFetch(
      `/api/admin/orders/${encodeURIComponent(orderNumber)}/status`,
      {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      }
    );
    if (ok) await onRefresh();
  };

  const handleSaveOrderDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;
    setSavingDetails(true);
    setDetailsFeedback(null);
    try {
      const { ok, data } = await adminFetch<{ order?: OrderRecord; error?: string }>(
        `/api/admin/orders/${encodeURIComponent(selectedOrder.orderNumber)}/status`,
        {
          method: 'PATCH',
          body: JSON.stringify({
            status: editStatus,
            paymentStatus: editPaymentStatus,
            adminNote: editAdminNote,
            courierName: editCourierName,
            trackingNumber: editTrackingNumber,
            estimatedDelivery: editEstimatedDelivery,
          }),
        }
      );
      if (!ok || !data.order) {
        setDetailsFeedback(data.error || 'Could not update order.');
        return;
      }
      setSelectedOrder(data.order);
      setDetailsFeedback('Order details and status history saved.');
      await onRefresh();
    } finally {
      setSavingDetails(false);
    }
  };

  const handleCopyContactInfo = async (order: OrderRecord) => {
    const primaryPhone = order.primaryPhone || order.customer.primaryPhone || order.customer.phone;
    const whatsappPhone = order.whatsappPhone || order.customer.whatsappPhone || primaryPhone;
    const email = order.email || order.customer.email;
    const address = order.deliveryAddress || order.customer.deliveryAddress || order.customer.address;
    const text = [
      `Order: ${order.orderNumber}`,
      `Customer: ${order.customer.fullName}`,
      `Primary Phone: ${primaryPhone}`,
      `WhatsApp: ${whatsappPhone}`,
      `Email: ${email}`,
      `Preferred Contact: ${order.contactPreference || order.customer.contactPreference || 'WhatsApp'}`,
      `Address: ${address}, ${order.customer.city}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedContact(true);
      setTimeout(() => setCopiedContact(false), 1800);
    } catch {
      // Ignore clipboard unavailability
    }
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
          {/* Search, Status & Date Filters */}
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#EBDCE1] bg-white p-4">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Order ID, name, phone, email, city..."
              aria-label="Search orders"
              className="min-w-[240px] flex-1 rounded-full border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2 text-sm text-[#30262B]"
            />
            <select
              value={statusFilter}
              aria-label="Filter by order status"
              onChange={(e) => setStatusFilter(e.target.value as 'ALL' | OrderStatus)}
              className="rounded-full border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2 text-xs font-medium text-[#30262B]"
            >
              <option value="ALL">All Order Statuses</option>
              {ORDER_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {formatOrderStatusLabel(st)}
                </option>
              ))}
            </select>
            <div className="flex items-center gap-2 text-xs text-[#5C4A54]">
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                aria-label="Filter from date"
                className="rounded-lg border border-[#DFD2D7] bg-[#FFF9F3] px-2.5 py-1.5 text-xs text-[#30262B]"
              />
              <span>to</span>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                aria-label="Filter to date"
                className="rounded-lg border border-[#DFD2D7] bg-[#FFF9F3] px-2.5 py-1.5 text-xs text-[#30262B]"
              />
              {(search || statusFilter !== 'ALL' || fromDate || toDate) && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setStatusFilter('ALL');
                    setFromDate('');
                    setToDate('');
                  }}
                  className="text-xs font-medium text-[#76546A] underline"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Orders Table */}
          <div className="overflow-x-auto rounded-2xl border border-[#EBDCE1] bg-white">
            <table className="w-full text-left text-[11px]">
              <thead className="border-b border-[#EBDCE1] bg-[#F5E6EA]/60 text-[10px] uppercase tracking-wide text-[#5C4A54]">
                <tr>
                  <th className="px-2 py-2.5">Order ID</th>
                  <th className="px-1.5 py-2.5">Customer</th>
                  <th className="px-1.5 py-2.5">Email</th>
                  <th className="px-1.5 py-2.5">Phone</th>
                  <th className="px-1.5 py-2.5">WhatsApp</th>
                  <th className="px-1.5 py-2.5">Products</th>
                  <th className="px-1.5 py-2.5">Total</th>
                  <th className="px-1.5 py-2.5">Date</th>
                  <th className="px-1.5 py-2.5">Payment</th>
                  <th className="px-1.5 py-2.5">Status</th>
                  <th className="px-2 py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5E6EA]">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={11} className="px-5 py-12 text-center text-sm text-[#5C4A54]">
                      No orders match the current search or filter criteria.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => {
                    const primaryPhone =
                      order.primaryPhone || order.customer.primaryPhone || order.customer.phone;
                    const whatsappPhone =
                      order.whatsappPhone || order.customer.whatsappPhone || primaryPhone;
                    const email = order.email || order.customer.email;
                    const waHref = buildWhatsAppUrl(
                      whatsappPhone,
                      buildAdminCustomerWhatsAppMessage(order.customer.fullName, order.orderNumber)
                    );
                    const normalizedStatus =
                      order.status === 'PENDING' ? 'PENDING_CONFIRMATION' : order.status;

                    return (
                      <tr key={order.orderNumber} className="align-top hover:bg-[#FFF9F3]">
                        <td className="px-2 py-2.5 whitespace-nowrap font-semibold text-[#76546A]">
                          <button
                            type="button"
                            onClick={() => openOrderDetails(order)}
                            className="hover:underline"
                          >
                            {order.orderNumber}
                          </button>
                          {order.trackingNumber && (
                            <p className="mt-0.5 text-[10px] font-normal text-[#5C4A54]">
                              {order.trackingNumber}
                            </p>
                          )}
                        </td>
                        <td className="px-1.5 py-2.5 max-w-[100px]">
                          <p className="truncate font-semibold text-[#30262B]" title={order.customer.fullName}>
                            {order.customer.fullName}
                          </p>
                          <p className="truncate text-[10px] text-[#5C4A54]">
                            {order.customer.city} · {order.contactPreference || order.customer.contactPreference || 'WhatsApp'}
                          </p>
                        </td>
                        <td className="px-1.5 py-2.5 max-w-[96px] truncate text-[#30262B]" title={email}>
                          {email}
                        </td>
                        <td className="px-1.5 py-2.5 whitespace-nowrap text-[10.5px] tabular-nums text-[#30262B]">
                          {primaryPhone}
                        </td>
                        <td className="px-1.5 py-2.5 whitespace-nowrap text-[10.5px] tabular-nums text-[#30262B]">
                          {whatsappPhone}
                        </td>
                        <td className="px-1.5 py-2.5 max-w-[108px] text-[#30262B]">
                          {order.items.map((it) => (
                            <p key={it.key} className="truncate" title={`${it.name} (${it.selectedColor}) × ${it.quantity}`}>
                              {it.name} × {it.quantity}
                            </p>
                          ))}
                        </td>
                        <td className="px-1.5 py-2.5 whitespace-nowrap font-semibold tabular-nums text-[#30262B]">
                          {formatPKR(order.total)}
                        </td>
                        <td className="px-1.5 py-2.5 whitespace-nowrap text-[10.5px] text-[#5C4A54]">
                          {order.createdAt.slice(0, 10)}
                        </td>
                        <td className="px-1.5 py-2.5 max-w-[78px]">
                          <p className="text-[10.5px] font-medium leading-tight text-[#30262B]">
                            {order.paymentMethod}
                          </p>
                          <p className="mt-0.5 text-[9.5px] text-[#5C4A54]">
                            {order.paymentStatus || 'UNPAID'}
                          </p>
                        </td>
                        <td className="px-1.5 py-2.5">
                          <select
                            value={normalizedStatus}
                            aria-label={`Order status for ${order.orderNumber}`}
                            onChange={(e) =>
                              void handleOrderStatusQuick(
                                order.orderNumber,
                                e.target.value as OrderStatus
                              )
                            }
                            className={`max-w-[122px] truncate rounded-full border px-1.5 py-1 text-[10.5px] font-medium ${getStatusBadgeClasses(
                              normalizedStatus
                            )}`}
                          >
                            {ORDER_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {formatOrderStatusLabel(st)}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-2 py-2.5 text-right">
                          <div className="inline-flex items-center justify-end gap-1">
                            <button
                              type="button"
                              onClick={() => openOrderDetails(order)}
                              title="View Order Details & Contact"
                              className="inline-flex items-center gap-1 rounded-full border border-[#C58F9D] bg-white px-2 py-1 text-[10.5px] font-medium text-[#76546A] hover:bg-[#F5E6EA]"
                            >
                              <Eye className="h-3 w-3" />
                              <span>Details</span>
                            </button>
                            <a
                              href={waHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={`WhatsApp ${order.customer.fullName}`}
                              className="inline-flex items-center justify-center rounded-full border border-[#DFD2D7] bg-white p-1 text-[#76546A] hover:bg-[#F5E6EA]"
                            >
                              <MessageCircle className="h-3 w-3" />
                            </a>
                            <button
                              type="button"
                              onClick={() => openTrackingModal(order)}
                              title="Edit Courier Tracking"
                              className="inline-flex items-center justify-center rounded-full border border-[#DFD2D7] bg-white p-1 text-[#30262B] hover:bg-[#F5E6EA]"
                            >
                              <Truck className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setSelectedInvoice(order)}
                              title="Print Invoice"
                              className="inline-flex items-center justify-center rounded-full border border-[#DFD2D7] bg-white p-1 text-[#30262B] hover:bg-[#F5E6EA]"
                            >
                              <Printer className="h-3 w-3" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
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

      {/* Order Details & Customer Contact Modal */}
      {selectedOrder && (() => {
        const primaryPhone =
          selectedOrder.primaryPhone ||
          selectedOrder.customer.primaryPhone ||
          selectedOrder.customer.phone;
        const whatsappPhone =
          selectedOrder.whatsappPhone ||
          selectedOrder.customer.whatsappPhone ||
          primaryPhone;
        const email = selectedOrder.email || selectedOrder.customer.email;
        const address =
          selectedOrder.deliveryAddress ||
          selectedOrder.customer.deliveryAddress ||
          selectedOrder.customer.address;
        const instructions =
          selectedOrder.additionalInstructions ||
          selectedOrder.customer.additionalInstructions ||
          selectedOrder.customer.notes;
        const waConfirmUrl = buildWhatsAppUrl(
          whatsappPhone,
          buildAdminCustomerWhatsAppMessage(
            selectedOrder.customer.fullName,
            selectedOrder.orderNumber
          )
        );

        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#30262B]/45 p-4 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-label={`Order details for ${selectedOrder.orderNumber}`}
          >
            <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#EBDCE1] bg-[#FFF9F3] p-6 shadow-2xl">
              <div className="flex items-start justify-between gap-4 border-b border-[#EBDCE1] pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#76546A]">
                    Order Details · {selectedOrder.createdAt.slice(0, 10)}
                  </p>
                  <h2 className="mt-1 font-display text-3xl font-semibold text-[#30262B]">
                    {selectedOrder.orderNumber} — {selectedOrder.customer.fullName}
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label="Close order details"
                  onClick={() => setSelectedOrder(null)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#5C4A54] hover:bg-[#F5E6EA]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Customer Contact Action Buttons */}
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={waConfirmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#76546A] px-4 py-2 text-xs font-medium text-white hover:bg-[#5E4154]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp Customer</span>
                </a>
                <a
                  href={`tel:${primaryPhone}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#76546A] bg-white px-4 py-2 text-xs font-medium text-[#76546A] hover:bg-[#F5E6EA]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call Customer</span>
                </a>
                <a
                  href={`mailto:${email}?subject=${encodeURIComponent(
                    `FIZAH.KNITS Order ${selectedOrder.orderNumber}`
                  )}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD2D7] bg-white px-4 py-2 text-xs font-medium text-[#30262B] hover:bg-[#F5E6EA]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Email Customer</span>
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopyContactInfo(selectedOrder)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD2D7] bg-white px-4 py-2 text-xs font-medium text-[#30262B] hover:bg-[#F5E6EA]"
                >
                  {copiedContact ? (
                    <Check className="h-3.5 w-3.5 text-[#166534]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedContact ? 'Contact Copied' : 'Copy Contact Info'}</span>
                </button>
              </div>

              {/* Customer & Address Grid */}
              <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl border border-[#EBDCE1] bg-white p-4 text-xs sm:grid-cols-2">
                <div className="space-y-1">
                  <p className="font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Customer Contact
                  </p>
                  <p className="text-sm font-semibold text-[#30262B]">
                    {selectedOrder.customer.fullName}
                  </p>
                  <p>
                    <strong>Email:</strong> {email}
                  </p>
                  <p>
                    <strong>Primary Phone:</strong> {primaryPhone}
                  </p>
                  <p>
                    <strong>WhatsApp:</strong> {whatsappPhone}
                  </p>
                  <p>
                    <strong>Preferred Contact:</strong>{' '}
                    {selectedOrder.contactPreference ||
                      selectedOrder.customer.contactPreference ||
                      'WhatsApp'}
                  </p>
                  <p>
                    <strong>Verification:</strong>{' '}
                    {selectedOrder.contactVerificationStatus || 'UNVERIFIED'}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Delivery &amp; Payment
                  </p>
                  <p>
                    <strong>City:</strong> {selectedOrder.customer.city}
                  </p>
                  <p>
                    <strong>Delivery Address:</strong> {address}
                  </p>
                  <p>
                    <strong>Payment Method:</strong> {selectedOrder.paymentMethod}
                  </p>
                  <p>
                    <strong>Payment Status:</strong> {selectedOrder.paymentStatus || 'UNPAID'}
                  </p>
                  {instructions && (
                    <p className="italic text-[#76546A]">
                      <strong>Instructions:</strong> {instructions}
                    </p>
                  )}
                </div>
              </div>

              {/* Ordered Items */}
              <div className="mt-5 rounded-xl border border-[#EBDCE1] bg-white p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                  Ordered Items
                </h3>
                <ul className="mt-3 divide-y divide-[#F5E6EA]">
                  {selectedOrder.items.map((item) => (
                    <li
                      key={item.key}
                      className="flex items-center justify-between gap-3 py-2.5 text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <ProductMedia
                          src={item.primaryImage}
                          alt={item.name}
                          motif={item.motif}
                          colorHex={item.selectedColorHex}
                          className="h-11 w-12 shrink-0 rounded-lg border border-[#EBDCE1]"
                        />
                        <div>
                          <p className="font-semibold text-[#30262B]">{item.name}</p>
                          <p className="text-[#5C4A54]">
                            {item.selectedColor} · {item.selectedSize} · Qty {item.quantity} ×{' '}
                            {formatPKR(item.unitPrice ?? item.price)}
                          </p>
                        </div>
                      </div>
                      <span className="font-semibold tabular-nums text-[#30262B]">
                        {formatPKR((item.unitPrice ?? item.price) * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 space-y-1 border-t border-[#EBDCE1] pt-3 text-right text-xs">
                  <p>Subtotal: {formatPKR(selectedOrder.subtotal)}</p>
                  {selectedOrder.discountAmount > 0 && (
                    <p className="text-[#76546A]">
                      Discount ({selectedOrder.couponCode}): -{formatPKR(selectedOrder.discountAmount)}
                    </p>
                  )}
                  <p>Delivery Charges: {formatPKR(selectedOrder.deliveryFee)}</p>
                  <p className="text-sm font-semibold text-[#30262B]">
                    Total Amount: {formatPKR(selectedOrder.total)}
                  </p>
                </div>
              </div>

              {/* Update Order Status, Payment Status, Tracking & Admin Note */}
              <form
                onSubmit={handleSaveOrderDetails}
                className="mt-5 space-y-4 rounded-xl border border-[#EBDCE1] bg-white p-4"
              >
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                  Manage Order Status &amp; Studio Notes
                </h3>
                {detailsFeedback && (
                  <p className="rounded-lg bg-[#F5E6EA] px-3 py-2 text-xs font-medium text-[#30262B]">
                    {detailsFeedback}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C4A54]">
                      Order Status
                    </label>
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value as OrderStatus)}
                      className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-xs font-medium text-[#30262B]"
                    >
                      {ORDER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {formatOrderStatusLabel(st)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C4A54]">
                      Payment Status
                    </label>
                    <select
                      value={editPaymentStatus}
                      onChange={(e) => setEditPaymentStatus(e.target.value as PaymentStatus)}
                      className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-xs font-medium text-[#30262B]"
                    >
                      {PAYMENT_STATUSES.map((ps) => (
                        <option key={ps} value={ps}>
                          {ps}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C4A54]">
                      Courier Name
                    </label>
                    <input
                      type="text"
                      value={editCourierName}
                      onChange={(e) => setEditCourierName(e.target.value)}
                      placeholder="TCS / Leopards / PostEx"
                      className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-xs text-[#30262B]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C4A54]">
                      Tracking Number
                    </label>
                    <input
                      type="text"
                      value={editTrackingNumber}
                      onChange={(e) => setEditTrackingNumber(e.target.value)}
                      placeholder="Tracking ID"
                      className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-xs text-[#30262B]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Estimated Delivery
                  </label>
                  <input
                    type="text"
                    value={editEstimatedDelivery}
                    onChange={(e) => setEditEstimatedDelivery(e.target.value)}
                    placeholder="3–5 business days"
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-xs text-[#30262B]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Internal Admin Note
                  </label>
                  <textarea
                    rows={2}
                    value={editAdminNote}
                    onChange={(e) => setEditAdminNote(e.target.value)}
                    placeholder="Add confirmation call notes, bank receipt ref, or yarn crafting update..."
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-xs text-[#30262B]"
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedInvoice(selectedOrder)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD2D7] px-4 py-2 text-xs font-medium text-[#30262B] hover:bg-[#F5E6EA]"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Print Invoice</span>
                  </button>
                  <button
                    type="submit"
                    disabled={savingDetails}
                    className="rounded-full bg-[#76546A] px-5 py-2 text-xs font-medium text-white hover:bg-[#5E4154] disabled:opacity-60"
                  >
                    {savingDetails ? 'Saving...' : 'Save Order Updates'}
                  </button>
                </div>
              </form>

              {/* Status History Timeline */}
              {Array.isArray(selectedOrder.statusHistory) &&
                selectedOrder.statusHistory.length > 0 && (
                  <div className="mt-5 rounded-xl border border-[#EBDCE1] bg-white p-4 text-xs">
                    <h3 className="font-semibold uppercase tracking-wider text-[#5C4A54]">
                      Status History Timeline
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {selectedOrder.statusHistory.map((entry, idx) => (
                        <li
                          key={`${entry.updatedAt}-${idx}`}
                          className="flex flex-wrap items-center justify-between gap-2 border-l-2 border-[#C58F9D] pl-3"
                        >
                          <div>
                            <span className="font-semibold text-[#30262B]">
                              {formatOrderStatusLabel(entry.status)}
                            </span>
                            {entry.note && (
                              <span className="ml-2 text-[#5C4A54]">— {entry.note}</span>
                            )}
                            {entry.updatedBy && (
                              <span className="ml-2 text-[11px] text-[#76546A]">
                                ({entry.updatedBy})
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-[#5C4A54]">
                            {entry.updatedAt.slice(0, 19).replace('T', ' ')}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
            </div>
          </div>
        );
      })()}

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
                <p>
                  {selectedInvoice.primaryPhone || selectedInvoice.customer.phone}
                </p>
                {(selectedInvoice.whatsappPhone || selectedInvoice.customer.whatsappPhone) && (
                  <p>
                    WA: {selectedInvoice.whatsappPhone || selectedInvoice.customer.whatsappPhone}
                  </p>
                )}
                <p>
                  {selectedInvoice.deliveryAddress || selectedInvoice.customer.address},{' '}
                  {selectedInvoice.customer.city}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-[#5C4A54]">Order Info</p>
                <p className="mt-1">Date: {selectedInvoice.createdAt.slice(0, 10)}</p>
                <p>Status: {formatOrderStatusLabel(selectedInvoice.status)}</p>
                <p>
                  {selectedInvoice.paymentMethod} ({selectedInvoice.paymentStatus || 'UNPAID'})
                </p>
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
                      {formatPKR((item.unitPrice ?? item.price) * item.quantity)}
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
