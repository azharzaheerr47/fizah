import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  MessageCircle,
  PackageCheck,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import type {
  CartItem,
  CheckoutDetails,
  OrderConfirmation,
  OrderRecord,
  PageRoute,
} from '../types/shop';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  calculateCartSubtotal,
  calculateDeliveryFee,
  calculateOrderTotal,
  CheckoutValidationErrors,
  formatPKR,
  validateCheckoutForm,
} from '../utils/shopLogic';
import { ProductMedia } from '../components/ProductMedia';

interface CheckoutPageProps {
  items: CartItem[];
  onClearCart: () => void;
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
  onClearCart,
  onNavigate,
}: CheckoutPageProps) {
  const [form, setForm] = useState<CheckoutDetails>(INITIAL_FORM);
  const [errors, setErrors] = useState<CheckoutValidationErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const subtotal = calculateCartSubtotal(items);
  const deliveryFee = calculateDeliveryFee(subtotal);
  const total = calculateOrderTotal(subtotal);

  const liveWhatsAppMessage = buildWhatsAppOrderMessage(
    items,
    subtotal,
    deliveryFee,
    total,
    form
  );
  const liveWhatsAppUrl = buildWhatsAppUrl(
    STORE_CONFIG.whatsappBusinessNumber,
    liveWhatsAppMessage
  );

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
        deliveryFee: order.deliveryFee,
        total: order.total,
        whatsappUrl: buildWhatsAppUrl(
          STORE_CONFIG.whatsappBusinessNumber,
          buildWhatsAppOrderMessage(
            order.items,
            order.subtotal,
            order.deliveryFee,
            order.total,
            order.customer
          )
        ),
      });
      onClearCart();
    } catch {
      setSubmitError('Network error while submitting your order. Please try again.');
    } finally {
      setSubmitting(false);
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
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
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

            <div className="mt-4 space-y-2 border-t border-[#EBDCE1] pt-4 text-sm">
              <div className="flex justify-between text-[#5C4A54]">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-[#30262B]">
                  {formatPKR(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#5C4A54]">
                <span>Delivery Charges</span>
                <span className="tabular-nums font-medium text-[#30262B]">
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
    </div>
  );
}
