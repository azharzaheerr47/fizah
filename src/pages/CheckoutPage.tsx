import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  MessageCircle,
  PackageCheck,
  Search,
  Tag,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import type {
  CartItem,
  CheckoutDetails,
  OrderConfirmation,
  OrderRecord,
  PageRoute,
  WebsiteSettingsRecord,
} from '../types/shop';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  calculateCartSubtotal,
  calculateDeliveryFee,
  calculateOrderTotal,
  type CheckoutValidationErrors,
  formatPKR,
  validateCheckoutForm,
} from '../utils/shopLogic';
import { ProductMedia } from '../components/ProductMedia';

interface CheckoutPageProps {
  items: CartItem[];
  settings?: WebsiteSettingsRecord | null;
  onClearCart: () => void;
  onOrderPlaced?: () => Promise<void>;
  onNavigate: (route: PageRoute) => void;
}

const INITIAL_FORM: CheckoutDetails = {
  fullName: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  notes: '',
};

export function CheckoutPage({
  items,
  settings,
  onClearCart,
  onOrderPlaced,
  onNavigate,
}: CheckoutPageProps) {
  const [form, setForm] = useState<CheckoutDetails>(INITIAL_FORM);
  const [errors, setErrors] = useState<CheckoutValidationErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  // Coupon state
  const [couponInput, setCouponInput] = useState('');
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | undefined>(undefined);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponFeedback, setCouponFeedback] = useState<string | null>(null);
  const [applyingCoupon, setApplyingCoupon] = useState(false);

  // Order lookup tracker
  const [trackOrderNum, setTrackOrderNum] = useState('');
  const [trackEmail, setTrackEmail] = useState('');
  const [trackedOrder, setTrackedOrder] = useState<Partial<OrderRecord> | null>(null);
  const [trackError, setTrackError] = useState<string | null>(null);
  const [trackingBusy, setTrackingBusy] = useState(false);

  const subtotal = calculateCartSubtotal(items);
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const deliveryFee = calculateDeliveryFee(afterDiscount, settings, form.city);
  const total = calculateOrderTotal(subtotal, discountAmount, settings, form.city);

  const waNumber = settings?.whatsappBusinessNumber || STORE_CONFIG.whatsappBusinessNumber;
  const brandName = settings?.brandName || STORE_CONFIG.brandName;

  const liveWhatsAppMessage = buildWhatsAppOrderMessage(
    items,
    subtotal,
    deliveryFee,
    total,
    form,
    discountAmount,
    appliedCouponCode,
    brandName
  );
  const liveWhatsAppUrl = buildWhatsAppUrl(waNumber, liveWhatsAppMessage);

  const handleFieldChange = (field: keyof CheckoutDetails, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setSubmitError(null);
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleApplyCoupon = async () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    setApplyingCoupon(true);
    setCouponFeedback(null);
    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, subtotal }),
      });
      const data = (await res.json()) as {
        valid: boolean;
        discountAmount: number;
        reason?: string;
        coupon?: { code: string };
      };
      if (!data.valid) {
        setAppliedCouponCode(undefined);
        setDiscountAmount(0);
        setCouponFeedback(data.reason || 'Coupon code is not applicable.');
        return;
      }
      setAppliedCouponCode(data.coupon?.code || code);
      setDiscountAmount(data.discountAmount);
      setCouponFeedback(`Promo code ${code} applied (-${formatPKR(data.discountAmount)}).`);
    } catch {
      setCouponFeedback('Unable to validate coupon right now.');
    } finally {
      setApplyingCoupon(false);
    }
  };

  const handlePlaceCODOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: form,
          paymentMethod: 'Cash on Delivery',
          couponCode: appliedCouponCode,
          items: items.map((item) => ({
            productId: item.productId,
            selectedColor: item.selectedColor,
            selectedSize: item.selectedSize,
            quantity: item.quantity,
          })),
        }),
      });

      const data = (await response.json()) as {
        order?: OrderRecord;
        error?: string;
      };
      if (!response.ok || !data.order) {
        setSubmitError(data.error || 'Could not place order. Please check your details.');
        setSubmitting(false);
        return;
      }

      const order = data.order;
      setConfirmation({
        orderNumber: order.orderNumber,
        placedAt: new Date().toLocaleDateString('en-PK', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
        paymentMethod: order.paymentMethod,
        customer: order.customer,
        items: order.items,
        subtotal: order.subtotal,
        discountAmount: order.discountAmount,
        couponCode: order.couponCode,
        deliveryFee: order.deliveryFee,
        total: order.total,
        whatsappUrl: buildWhatsAppUrl(
          waNumber,
          buildWhatsAppOrderMessage(
            order.items,
            order.subtotal,
            order.deliveryFee,
            order.total,
            order.customer,
            order.discountAmount,
            order.couponCode,
            brandName
          )
        ),
      });
      onClearCart();
      if (onOrderPlaced) {
        await onOrderPlaced();
      }
    } catch {
      setSubmitError('Network error while submitting your order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleTrackOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setTrackError(null);
    setTrackedOrder(null);
    if (!trackOrderNum.trim() || !trackEmail.trim()) {
      setTrackError('Please enter both your Order Number and Email Address.');
      return;
    }
    setTrackingBusy(true);
    try {
      const res = await fetch(
        `/api/orders/track?orderNumber=${encodeURIComponent(trackOrderNum.trim())}&email=${encodeURIComponent(trackEmail.trim())}`
      );
      const data = (await res.json()) as { order?: Partial<OrderRecord>; error?: string };
      if (!res.ok || !data.order) {
        setTrackError(data.error || 'Order not found.');
        return;
      }
      setTrackedOrder(data.order);
    } catch {
      setTrackError('Network error while looking up order.');
    } finally {
      setTrackingBusy(false);
    }
  };

  const handleCopyWhatsAppMessage = async () => {
    try {
      await navigator.clipboard.writeText(liveWhatsAppMessage);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const trackWidget = (
    <section className="mt-12 rounded-2xl border border-[#EBDCE1] bg-white p-6 text-left">
      <div className="flex items-center gap-2 text-[#76546A]">
        <Search className="h-4 w-4" />
        <h2 className="font-display text-2xl font-semibold text-[#30262B]">
          Track Existing Order
        </h2>
      </div>
      <p className="mt-1 text-xs text-[#5C4A54]">
        Enter your order number (e.g. FK-123456) and checkout email to check crafting or dispatch progress.
      </p>
      <form onSubmit={handleTrackOrder} className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <input
          type="text"
          value={trackOrderNum}
          onChange={(e) => setTrackOrderNum(e.target.value)}
          placeholder="Order Number (FK-...)"
          aria-label="Order Number"
          className="rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3.5 py-2 text-sm text-[#30262B]"
        />
        <input
          type="email"
          value={trackEmail}
          onChange={(e) => setTrackEmail(e.target.value)}
          placeholder="Order Email Address"
          aria-label="Order Email Address"
          className="rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3.5 py-2 text-sm text-[#30262B]"
        />
        <button
          type="submit"
          disabled={trackingBusy}
          className="rounded-full bg-[#30262B] px-5 py-2 text-xs font-medium text-white hover:bg-[#493A41] disabled:opacity-60"
        >
          {trackingBusy ? 'Checking...' : 'Check Status'}
        </button>
      </form>
      {trackError && (
        <p className="mt-3 text-xs font-medium text-[#9E455B]">{trackError}</p>
      )}
      {trackedOrder && (
        <div className="mt-4 rounded-xl border border-[#EBDCE1] bg-[#FFF9F3] p-4 text-xs text-[#30262B]">
          <p className="font-semibold text-[#76546A]">
            {trackedOrder.orderNumber} · Status: {trackedOrder.status}
          </p>
          {trackedOrder.trackingNumber && (
            <p className="mt-1">
              Tracking: {trackedOrder.trackingNumber}
              {trackedOrder.courierName ? ` (${trackedOrder.courierName})` : ''}
            </p>
          )}
          {trackedOrder.estimatedDelivery && (
            <p className="mt-1">Estimated Delivery: {trackedOrder.estimatedDelivery}</p>
          )}
        </div>
      )}
    </section>
  );

  if (confirmation) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16">
        <div className="rounded-2xl border border-[#EBDCE1] bg-white p-6 sm:p-10">
          <div className="flex items-center gap-3 text-[#76546A]">
            <CheckCircle2 className="h-7 w-7 shrink-0" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em]">
              Order Confirmed · {confirmation.orderNumber}
            </p>
          </div>

          <h1 className="mt-3 font-display text-3xl font-semibold text-[#30262B] sm:text-4xl">
            Thank You, {confirmation.customer.fullName}!
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#5C4A54]">
            Your handmade crochet order has been saved ({confirmation.paymentMethod}). Our studio will confirm crafting &amp; dispatch timing via phone or WhatsApp before shipping to {confirmation.customer.city}.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 border-y border-[#EBDCE1] py-6 sm:grid-cols-2">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Delivery Details
              </h2>
              <p className="mt-2 text-sm font-medium text-[#30262B]">
                {confirmation.customer.fullName}
              </p>
              <p className="text-xs text-[#5C4A54]">{confirmation.customer.phone}</p>
              <p className="text-xs text-[#5C4A54]">{confirmation.customer.email}</p>
              <p className="mt-1 text-xs text-[#5C4A54]">
                {confirmation.customer.address}, {confirmation.customer.city}
              </p>
            </div>
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Order Summary
              </h2>
              <p className="mt-2 text-xs text-[#5C4A54]">
                Order Number: {confirmation.orderNumber}
              </p>
              <p className="text-xs text-[#5C4A54]">
                Order Date: {confirmation.placedAt}
              </p>
              <p className="text-xs text-[#5C4A54]">
                Payment: {confirmation.paymentMethod}
              </p>
              {confirmation.discountAmount > 0 && (
                <p className="text-xs text-[#76546A]">
                  Discount ({confirmation.couponCode}): -{formatPKR(confirmation.discountAmount)}
                </p>
              )}
              <p className="mt-2 text-base font-semibold tabular-nums text-[#30262B]">
                Total Payable: {formatPKR(confirmation.total)}
              </p>
            </div>
          </div>

          <ul className="mt-6 space-y-3">
            {confirmation.items.map((item) => (
              <li
                key={item.key}
                className="flex items-center justify-between text-sm text-[#30262B]"
              >
                <span>
                  {item.name}{' '}
                  <span className="text-xs text-[#5C4A54]">
                    ({item.selectedColor} · {item.selectedSize}) × {item.quantity}
                  </span>
                </span>
                <span className="font-medium tabular-nums">
                  {formatPKR(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shop', category: 'all', collection: 'all' })}
              className="rounded-full bg-[#76546A] px-6 py-3 text-sm font-medium text-white hover:bg-[#5E4154]"
            >
              Continue Shopping
            </button>
            {confirmation.whatsappUrl && (
              <a
                href={confirmation.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#76546A] px-6 py-3 text-sm font-medium text-[#76546A] hover:bg-[#DCD2F0]/40"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send Copy via WhatsApp</span>
              </a>
            )}
          </div>
        </div>
        {trackWidget}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="font-display text-4xl font-semibold text-[#30262B]">
          Your Shopping Bag is Empty
        </h1>
        <p className="mt-3 text-sm text-[#5C4A54]">
          Add handmade crochet bags, flowers, cardigans, or plushies before checking out.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'shop', category: 'all', collection: 'all' })}
          className="mt-6 rounded-full bg-[#76546A] px-6 py-3 text-sm font-medium text-white hover:bg-[#5E4154]"
        >
          Browse Boutique
        </button>
        {trackWidget}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
      <button
        type="button"
        onClick={() => onNavigate({ page: 'shop', category: 'all', collection: 'all' })}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C4A54] hover:text-[#76546A]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Return to Shop</span>
      </button>

      <h1 className="mt-3 font-display text-4xl font-semibold text-[#30262B]">
        Checkout &amp; Delivery
      </h1>
      <p className="mt-1.5 text-sm text-[#5C4A54]">
        Complete your Cash on Delivery order below or send your basket directly to our WhatsApp studio.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <form
          onSubmit={handlePlaceCODOrder}
          noValidate
          className="rounded-2xl border border-[#EBDCE1] bg-white p-6 sm:p-8 lg:col-span-7"
        >
          <h2 className="font-display text-2xl font-semibold text-[#30262B]">
            Recipient &amp; Shipping Information
          </h2>

          {submitError && (
            <div className="mt-4 rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-4 py-3 text-xs font-medium text-[#30262B]">
              {submitError}
            </div>
          )}

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="checkout-fullName"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
              >
                Full Name *
              </label>
              <input
                id="checkout-fullName"
                type="text"
                value={form.fullName}
                onChange={(e) => handleFieldChange('fullName', e.target.value)}
                placeholder="e.g. Ayesha Khan"
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B] focus:border-[#76546A] focus:bg-white focus:outline-none"
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-[#9E455B]">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="checkout-phone"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
              >
                Phone / WhatsApp Number *
              </label>
              <input
                id="checkout-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => handleFieldChange('phone', e.target.value)}
                placeholder="e.g. 0300 1234567"
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B] focus:border-[#76546A] focus:bg-white focus:outline-none"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-[#9E455B]">{errors.phone}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="checkout-email"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
              >
                Email Address *
              </label>
              <input
                id="checkout-email"
                type="email"
                value={form.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                placeholder="ayesha@example.com"
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B] focus:border-[#76546A] focus:bg-white focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-[#9E455B]">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="checkout-city"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
              >
                City *
              </label>
              <input
                id="checkout-city"
                type="text"
                value={form.city}
                onChange={(e) => handleFieldChange('city', e.target.value)}
                placeholder="e.g. Lahore, Karachi, Islamabad"
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B] focus:border-[#76546A] focus:bg-white focus:outline-none"
              />
              {errors.city && (
                <p className="mt-1 text-xs text-[#9E455B]">{errors.city}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="checkout-address"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
              >
                Complete Delivery Address *
              </label>
              <textarea
                id="checkout-address"
                rows={3}
                value={form.address}
                onChange={(e) => handleFieldChange('address', e.target.value)}
                placeholder="House / Apartment number, street, sector or phase, nearby landmark"
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B] focus:border-[#76546A] focus:bg-white focus:outline-none"
              />
              {errors.address && (
                <p className="mt-1 text-xs text-[#9E455B]">{errors.address}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="checkout-notes"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
              >
                Custom Color / Gift Note (Optional)
              </label>
              <textarea
                id="checkout-notes"
                rows={2}
                value={form.notes}
                onChange={(e) => handleFieldChange('notes', e.target.value)}
                placeholder="Gift card message or custom yarn shade preference..."
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B] focus:border-[#76546A] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-7 rounded-xl border border-[#EBDCE1] bg-[#F5E6EA] p-4">
            <div className="flex items-center gap-2.5">
              <PackageCheck className="h-5 w-5 text-[#76546A]" />
              <p className="text-sm font-semibold text-[#30262B]">
                Payment Options: Cash on Delivery or WhatsApp Confirmation
              </p>
            </div>
            <p className="mt-1 pl-7 text-xs text-[#5C4A54]">
              Pay comfortably in cash upon parcel arrival anywhere in Pakistan, or finalize custom yarn preferences directly on WhatsApp.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 rounded-full bg-[#76546A] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#5E4154] disabled:opacity-60"
            >
              {submitting ? 'Confirming Order...' : 'Place Cash on Delivery Order'}
            </button>

            <a
              href={liveWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#76546A] bg-white px-6 py-3.5 text-sm font-medium text-[#76546A] transition-colors hover:bg-[#DCD2F0]/40"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Order via WhatsApp</span>
            </a>
          </div>
        </form>

        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#EBDCE1] bg-white p-6 sm:p-7">
            <h2 className="font-display text-2xl font-semibold text-[#30262B]">
              Order Summary
            </h2>

            <ul className="mt-5 divide-y divide-[#F5E6EA]">
              {items.map((item) => (
                <li key={item.key} className="flex items-center gap-3.5 py-3.5">
                  <ProductMedia
                    src={item.primaryImage}
                    alt={item.name}
                    motif={item.motif}
                    colorHex={item.selectedColorHex}
                    className="h-14 w-16 shrink-0 rounded-lg border border-[#EBDCE1]"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#30262B]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#5C4A54]">
                      {item.selectedColor} · {item.selectedSize} × {item.quantity}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm font-medium tabular-nums text-[#30262B]">
                    {formatPKR(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            {/* Coupon Code Box */}
            <div className="mt-4 border-t border-[#EBDCE1] pt-4">
              <label
                htmlFor="checkout-coupon"
                className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
              >
                <Tag className="h-3.5 w-3.5 text-[#76546A]" />
                <span>Promo / Discount Code</span>
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="checkout-coupon"
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm uppercase text-[#30262B]"
                />
                <button
                  type="button"
                  disabled={applyingCoupon}
                  onClick={handleApplyCoupon}
                  className="rounded-xl bg-[#F5E6EA] px-4 py-2 text-xs font-semibold text-[#76546A] hover:bg-[#C58F9D] hover:text-white disabled:opacity-60"
                >
                  {applyingCoupon ? '...' : 'Apply'}
                </button>
              </div>
              {couponFeedback && (
                <p className="mt-1.5 text-xs text-[#76546A]">{couponFeedback}</p>
              )}
            </div>

            <div className="mt-4 space-y-2 border-t border-[#EBDCE1] pt-4 text-sm">
              <div className="flex justify-between text-[#5C4A54]">
                <span>Subtotal</span>
                <span className="font-medium tabular-nums text-[#30262B]">
                  {formatPKR(subtotal)}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#76546A]">
                  <span>Discount ({appliedCouponCode})</span>
                  <span className="font-medium tabular-nums">
                    -{formatPKR(discountAmount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-[#5C4A54]">
                <span>Delivery Charges</span>
                <span className="font-medium tabular-nums text-[#30262B]">
                  {deliveryFee === 0 ? 'Free Shipping' : formatPKR(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#EBDCE1] pt-3 text-base font-semibold text-[#30262B]">
                <span>Total Payable</span>
                <span className="tabular-nums">{formatPKR(total)}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#EBDCE1] bg-[#F5E6EA] p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#76546A]">
                WhatsApp Order Summary Preview
              </h3>
              <button
                type="button"
                onClick={handleCopyWhatsAppMessage}
                className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-medium text-[#30262B] hover:bg-[#DCD2F0]/40"
              >
                <Copy className="h-3 w-3" />
                <span>{copiedMessage ? 'Copied' : 'Copy Text'}</span>
              </button>
            </div>
            <pre className="mt-3 max-h-48 overflow-y-auto whitespace-pre-wrap rounded-xl bg-white p-3.5 font-sans text-xs leading-relaxed text-[#30262B]">
              {liveWhatsAppMessage}
            </pre>
          </div>
        </aside>
      </div>

      {trackWidget}
    </div>
  );
}
