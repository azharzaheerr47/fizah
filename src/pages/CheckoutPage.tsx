import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  CheckCircle2,
  Copy,
  MessageCircle,
  PackageCheck,
  Phone,
  Mail,
  Search,
  Sparkles,
  Tag,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import type {
  CartItem,
  CheckoutDetails,
  ContactPreference,
  OrderConfirmation,
  OrderRecord,
  PageRoute,
  PaymentMethodType,
  WebsiteSettingsRecord,
} from '../types/shop';
import {
  buildOrderInquiryWhatsAppMessage,
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  calculateCartSubtotal,
  calculateDeliveryFee,
  calculateOrderTotal,
  type CheckoutValidationErrors,
  formatOrderStatusLabel,
  formatPKR,
  normalizeCheckoutDetails,
  validateCheckoutForm,
} from '../utils/shopLogic';
import { ProductMedia } from '../components/ProductMedia';
import { WhatsAppIcon } from '../components/SocialIcons';

interface CheckoutPageProps {
  items: CartItem[];
  isBuyNow?: boolean;
  bagItemCount?: number;
  settings?: WebsiteSettingsRecord | null;
  onClearCart: () => void;
  onSwitchToCart?: () => void;
  onOrderPlaced?: () => Promise<void>;
  onNavigate: (route: PageRoute) => void;
}

interface PreviewResponse {
  items?: {
    productId: string;
    name: string;
    selectedColor: string;
    selectedSize: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
    inStock: boolean;
    availableStock: number;
  }[];
  subtotal?: number;
  discountAmount?: number;
  deliveryFee?: number;
  total?: number;
  stockWarnings?: string[];
  bankTransferAvailable?: boolean;
}

const PAKISTAN_CITIES = [
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Gujranwala',
  'Hyderabad',
  'Bahawalpur',
  'Abbottabad',
];

const INITIAL_FORM: CheckoutDetails = {
  fullName: '',
  phone: '',
  primaryPhone: '',
  whatsappPhone: '',
  sameAsPrimaryForWhatsapp: true,
  contactPreference: 'WhatsApp',
  email: '',
  address: '',
  deliveryAddress: '',
  city: '',
  notes: '',
  additionalInstructions: '',
};

function createIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `fk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

export function CheckoutPage({
  items,
  isBuyNow = false,
  bagItemCount = 0,
  settings,
  onClearCart,
  onSwitchToCart,
  onOrderPlaced,
  onNavigate,
}: CheckoutPageProps) {
  const [form, setForm] = useState<CheckoutDetails>(INITIAL_FORM);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('Cash on Delivery');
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

  // Authoritative live pricing & stock check from server
  const [liveUnitPrices, setLiveUnitPrices] = useState<Record<string, number>>({});
  const [priceNotice, setPriceNotice] = useState<string | null>(null);
  const [stockWarnings, setStockWarnings] = useState<string[]>([]);

  // Idempotency key resets when cart composition changes
  const itemsSignature = useMemo(
    () => items.map((i) => `${i.productId}:${i.selectedColor}:${i.selectedSize}:${i.quantity}`).join('|'),
    [items]
  );
  const idempotencyKeyRef = useRef<string>(createIdempotencyKey());
  useEffect(() => {
    idempotencyKeyRef.current = createIdempotencyKey();
  }, [itemsSignature]);

  // Order lookup tracker
  const [trackOrderNum, setTrackOrderNum] = useState('');
  const [trackEmail, setTrackEmail] = useState('');
  const [trackedOrder, setTrackedOrder] = useState<Partial<OrderRecord> | null>(null);
  const [trackError, setTrackError] = useState<string | null>(null);
  const [trackingBusy, setTrackingBusy] = useState(false);

  const bankTransferEnabled = Boolean(
    settings?.bankTransferEnabled && settings?.bankAccountNumber?.trim()
  );

  // Ensure payment method resets to COD if Bank Transfer is disabled in settings
  useEffect(() => {
    if (paymentMethod === 'Bank Transfer' && !bankTransferEnabled) {
      setPaymentMethod('Cash on Delivery');
    }
  }, [bankTransferEnabled, paymentMethod]);

  // Verify authoritative database prices and live inventory whenever items/city/coupon change
  useEffect(() => {
    if (items.length === 0 || confirmation) return;
    let cancelled = false;
    const controller = new AbortController();

    async function verifyLivePricing() {
      try {
        const res = await fetch('/api/orders/preview', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            city: form.city,
            couponCode: appliedCouponCode,
            items: items.map((item) => ({
              productId: item.productId,
              selectedColor: item.selectedColor,
              selectedSize: item.selectedSize,
              quantity: item.quantity,
            })),
          }),
        });
        if (!res.ok || cancelled) return;
        const data = (await res.json()) as PreviewResponse;
        if (cancelled) return;

        if (Array.isArray(data.items)) {
          const nextMap: Record<string, number> = {};
          let changed = false;
          for (const resolved of data.items) {
            nextMap[resolved.productId] = resolved.unitPrice;
            const localItem = items.find((it) => it.productId === resolved.productId);
            if (localItem && localItem.price !== resolved.unitPrice) {
              changed = true;
            }
          }
          setLiveUnitPrices(nextMap);
          setPriceNotice(
            changed
              ? 'One or more item prices were updated to match the latest boutique catalog pricing.'
              : null
          );
        }
        if (Array.isArray(data.stockWarnings)) {
          setStockWarnings(data.stockWarnings);
        }
        if (typeof data.discountAmount === 'number' && appliedCouponCode) {
          setDiscountAmount(data.discountAmount);
        }
      } catch {
        // Silent fallback to local calculations if preview request aborts
      }
    }

    void verifyLivePricing();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [items, itemsSignature, form.city, appliedCouponCode, confirmation]);

  const effectiveItems = useMemo(
    () =>
      items.map((item) => {
        const resolvedPrice = liveUnitPrices[item.productId] ?? item.price;
        return {
          ...item,
          price: resolvedPrice,
          unitPrice: resolvedPrice,
          lineTotal: resolvedPrice * item.quantity,
        };
      }),
    [items, liveUnitPrices]
  );

  const subtotal = calculateCartSubtotal(effectiveItems);
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const deliveryFee = calculateDeliveryFee(afterDiscount, settings, form.city);
  const total = calculateOrderTotal(subtotal, discountAmount, settings, form.city);

  const waNumber = settings?.whatsappBusinessNumber || STORE_CONFIG.whatsappBusinessNumber;
  const brandName = settings?.brandName || STORE_CONFIG.brandName;

  const normalizedPreviewCustomer = normalizeCheckoutDetails(form);
  const liveWhatsAppMessage = buildWhatsAppOrderMessage(
    effectiveItems,
    subtotal,
    deliveryFee,
    total,
    normalizedPreviewCustomer,
    discountAmount,
    appliedCouponCode,
    brandName
  );
  const liveWhatsAppUrl = buildWhatsAppUrl(waNumber, liveWhatsAppMessage);

  const clearFieldError = (...fields: (keyof CheckoutValidationErrors)[]) => {
    setErrors((prev) => {
      let changed = false;
      const copy = { ...prev };
      for (const f of fields) {
        if (copy[f]) {
          delete copy[f];
          changed = true;
        }
      }
      return changed ? copy : prev;
    });
  };

  const handleFieldChange = (field: keyof CheckoutDetails, value: string) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'primaryPhone' || field === 'phone') {
        next.phone = value;
        next.primaryPhone = value;
      }
      if (field === 'deliveryAddress' || field === 'address') {
        next.address = value;
        next.deliveryAddress = value;
      }
      if (field === 'additionalInstructions' || field === 'notes') {
        next.notes = value;
        next.additionalInstructions = value;
      }
      return next;
    });
    setSubmitError(null);
    if (field === 'primaryPhone' || field === 'phone') {
      clearFieldError('phone', 'primaryPhone');
    } else if (field === 'deliveryAddress' || field === 'address') {
      clearFieldError('address', 'deliveryAddress');
    } else {
      clearFieldError(field as keyof CheckoutValidationErrors);
    }
  };

  const handleSameWhatsappToggle = (checked: boolean) => {
    setForm((prev) => ({
      ...prev,
      sameAsPrimaryForWhatsapp: checked,
      whatsappPhone: checked ? '' : prev.whatsappPhone || '',
    }));
    clearFieldError('whatsappPhone');
    setSubmitError(null);
  };

  const handleContactPreferenceChange = (pref: ContactPreference) => {
    setForm((prev) => ({ ...prev, contactPreference: pref }));
    clearFieldError('contactPreference');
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

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setSubmitError('Please fix the highlighted fields before placing your order.');
      return;
    }
    if (stockWarnings.length > 0) {
      setSubmitError(stockWarnings[0]);
      return;
    }

    const normalizedCustomer = normalizeCheckoutDetails(form);
    setSubmitting(true);
    setSubmitError(null);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKeyRef.current,
        },
        body: JSON.stringify({
          idempotencyKey: idempotencyKeyRef.current,
          customer: normalizedCustomer,
          paymentMethod,
          couponCode: appliedCouponCode,
          items: effectiveItems.map((item) => ({
            productId: item.productId,
            selectedColor: item.selectedColor,
            selectedSize: item.selectedSize,
            quantity: item.quantity,
          })),
        }),
      });

      const data = (await response.json()) as {
        order?: OrderRecord;
        emailNotificationSent?: boolean;
        error?: string;
        errors?: CheckoutValidationErrors;
      };
      if (!response.ok || !data.order) {
        if (data.errors) setErrors(data.errors);
        setSubmitError(data.error || 'Could not place order. Please check your details.');
        setSubmitting(false);
        return;
      }

      const order = data.order;
      setConfirmation({
        orderNumber: order.orderNumber,
        placedAt: new Date(order.createdAt).toLocaleDateString('en-PK', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        status: order.status,
        estimatedDelivery: order.estimatedDelivery || settings?.estimatedDeliveryText,
        emailNotificationSent: Boolean(data.emailNotificationSent),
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
      setTrackError('Please enter both your Order ID and Email Address.');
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
        Enter your Order ID (e.g. FK-A1B2C3D4) and checkout email to check crafting or dispatch progress.
      </p>
      <form onSubmit={handleTrackOrder} className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <input
          type="text"
          value={trackOrderNum}
          onChange={(e) => setTrackOrderNum(e.target.value)}
          placeholder="Order ID (FK-...)"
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
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-semibold text-[#76546A]">
              {trackedOrder.orderNumber} · {formatOrderStatusLabel(String(trackedOrder.status || 'PENDING_CONFIRMATION'))}
            </p>
            {typeof trackedOrder.total === 'number' && (
              <span className="font-semibold tabular-nums text-[#30262B]">
                {formatPKR(trackedOrder.total)}
              </span>
            )}
          </div>
          {trackedOrder.paymentMethod && (
            <p className="mt-1 text-[#5C4A54]">
              Payment: {trackedOrder.paymentMethod} ({trackedOrder.paymentStatus || 'UNPAID'})
            </p>
          )}
          {trackedOrder.trackingNumber && (
            <p className="mt-1">
              Courier Tracking: {trackedOrder.trackingNumber}
              {trackedOrder.courierName ? ` (${trackedOrder.courierName})` : ''}
            </p>
          )}
          {trackedOrder.estimatedDelivery && (
            <p className="mt-1">Estimated Delivery: {trackedOrder.estimatedDelivery}</p>
          )}
          {trackedOrder.orderNumber && (
            <div className="mt-3">
              <a
                href={buildWhatsAppUrl(
                  waNumber,
                  buildOrderInquiryWhatsAppMessage(String(trackedOrder.orderNumber))
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#128C7E] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#0F766A]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                <span>Inquire About Order {trackedOrder.orderNumber}</span>
              </a>
            </div>
          )}
        </div>
      )}
    </section>
  );

  if (confirmation) {
    const c = confirmation.customer;
    const displayPrimary = c.primaryPhone || c.phone;
    const displayWhatsapp = c.whatsappPhone || displayPrimary;
    const displayAddress = c.deliveryAddress || c.address;

    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16">
        <div className="rounded-2xl border border-[#EBDCE1] bg-white p-6 sm:p-10">
          <div className="flex items-center gap-2.5 text-[#76546A]">
            <CheckCircle2 className="h-6 w-6 shrink-0" />
            <p className="text-xs font-semibold uppercase tracking-[0.16em]">
              Order Received · {confirmation.orderNumber}
            </p>
          </div>

          <h1 className="mt-3 font-display text-3xl font-semibold text-[#30262B] sm:text-4xl">
            Order Placed Successfully
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#30262B]">
            Thank you for choosing FIZAH.KNITS! Your order has been successfully received. Our team will contact you shortly to confirm your order.
          </p>
          {confirmation.emailNotificationSent ? (
            <p className="mt-1.5 text-xs text-[#76546A]">
              An order confirmation copy has been sent to {c.email}.
            </p>
          ) : (
            <p className="mt-1.5 text-xs text-[#5C4A54]">
              Our team will reach out via {c.contactPreference || 'WhatsApp'} ({displayWhatsapp}) to confirm your order details and crafting schedule.
            </p>
          )}

          <div className="mt-8 grid grid-cols-1 gap-6 border-y border-[#EBDCE1] py-6 sm:grid-cols-2">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Customer &amp; Contact Information
              </h2>
              <p className="mt-2 text-sm font-semibold text-[#30262B]">{c.fullName}</p>
              <p className="mt-1 text-xs text-[#5C4A54]">Primary Phone: {displayPrimary}</p>
              <p className="text-xs text-[#5C4A54]">WhatsApp: {displayWhatsapp}</p>
              <p className="text-xs text-[#5C4A54]">Email: {c.email}</p>
              <p className="text-xs text-[#76546A]">
                Preferred Contact: {c.contactPreference || 'WhatsApp'}
              </p>
              <p className="mt-2 text-xs text-[#5C4A54]">
                {displayAddress}, {c.city}
              </p>
              {(c.additionalInstructions || c.notes) && (
                <p className="mt-1.5 text-xs italic text-[#5C4A54]">
                  Instructions: {c.additionalInstructions || c.notes}
                </p>
              )}
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Order &amp; Payment Summary
              </h2>
              <p className="mt-2 text-xs text-[#5C4A54]">
                Order ID:{' '}
                <span className="font-semibold text-[#30262B]">
                  {confirmation.orderNumber}
                </span>
              </p>
              <p className="text-xs text-[#5C4A54]">Order Date: {confirmation.placedAt}</p>
              <p className="text-xs text-[#5C4A54]">
                Order Status:{' '}
                <span className="font-semibold text-[#76546A]">
                  {formatOrderStatusLabel(confirmation.status)}
                </span>
              </p>
              <p className="text-xs text-[#5C4A54]">
                Payment Method: {confirmation.paymentMethod} ({confirmation.paymentStatus})
              </p>
              {confirmation.estimatedDelivery && (
                <p className="text-xs text-[#5C4A54]">
                  Estimated Delivery: {confirmation.estimatedDelivery}
                </p>
              )}
              <div className="mt-3 space-y-1 border-t border-[#F5E6EA] pt-2.5 text-xs">
                <div className="flex justify-between text-[#5C4A54]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatPKR(confirmation.subtotal)}</span>
                </div>
                {confirmation.discountAmount > 0 && (
                  <div className="flex justify-between text-[#76546A]">
                    <span>Discount ({confirmation.couponCode})</span>
                    <span className="tabular-nums">-{formatPKR(confirmation.discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#5C4A54]">
                  <span>Delivery Charges</span>
                  <span className="tabular-nums">
                    {confirmation.deliveryFee === 0 ? 'Free Shipping' : formatPKR(confirmation.deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between pt-1 text-base font-semibold text-[#30262B]">
                  <span>Total Payable</span>
                  <span className="tabular-nums">{formatPKR(confirmation.total)}</span>
                </div>
              </div>
            </div>
          </div>

          <ul className="mt-6 divide-y divide-[#F5E6EA]">
            {confirmation.items.map((item) => (
              <li
                key={item.key}
                className="flex items-center justify-between gap-3 py-3 text-sm text-[#30262B]"
              >
                <div className="flex items-center gap-3">
                  <ProductMedia
                    src={item.primaryImage}
                    alt={item.name}
                    motif={item.motif}
                    colorHex={item.selectedColorHex}
                    className="h-12 w-14 shrink-0 rounded-lg border border-[#EBDCE1]"
                  />
                  <div>
                    <p className="font-medium text-[#30262B]">{item.name}</p>
                    <p className="text-xs text-[#5C4A54]">
                      {item.selectedColor} · {item.selectedSize} × {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-medium tabular-nums">
                  {formatPKR((item.unitPrice ?? item.price) * item.quantity)}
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
            <a
              href={buildWhatsAppUrl(
                waNumber,
                buildOrderInquiryWhatsAppMessage(confirmation.orderNumber)
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#128C7E] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0F766A]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Inquire About Order on WhatsApp</span>
            </a>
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

      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-semibold text-[#30262B]">
            Checkout &amp; Order Placement
          </h1>
          <p className="mt-1.5 text-sm text-[#5C4A54]">
            Provide your accurate contact and delivery details so our FIZAH.KNITS studio team can confirm your handmade order.
          </p>
        </div>

        {isBuyNow && (
          <div className="flex items-center gap-3 rounded-xl border border-[#EBDCE1] bg-[#F5E6EA] px-4 py-2.5 text-xs text-[#30262B]">
            <Sparkles className="h-4 w-4 text-[#76546A]" />
            <span>Express Buy Now Checkout</span>
            {bagItemCount > 0 && onSwitchToCart && (
              <button
                type="button"
                onClick={onSwitchToCart}
                className="font-semibold text-[#76546A] underline hover:text-[#5E4154]"
              >
                Switch to Bag ({bagItemCount})
              </button>
            )}
          </div>
        )}
      </div>

      {priceNotice && (
        <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-[#DCD2F0] bg-[#F5F2FB] px-4 py-3 text-xs font-medium text-[#30262B]">
          <AlertCircle className="h-4 w-4 shrink-0 text-[#76546A]" />
          <span>{priceNotice}</span>
        </div>
      )}

      {stockWarnings.length > 0 && (
        <div className="mt-4 rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-4 py-3 text-xs font-medium text-[#9E455B]">
          {stockWarnings.map((w, idx) => (
            <p key={idx}>{w}</p>
          ))}
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <form
          onSubmit={handlePlaceOrder}
          noValidate
          className="rounded-2xl border border-[#EBDCE1] bg-white p-6 sm:p-8 lg:col-span-7"
        >
          <h2 className="font-display text-2xl font-semibold text-[#30262B]">
            Customer &amp; Delivery Information
          </h2>
          <p className="mt-1 text-xs text-[#5C4A54]">
            All fields marked * are required so we can reach you to verify crafting &amp; delivery.
          </p>

          {submitError && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-4 py-3 text-xs font-medium text-[#9E455B]"
            >
              {submitError}
            </div>
          )}

          {/* A. Personal & Contact Information */}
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
                name="fullName"
                type="text"
                autoComplete="name"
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
                htmlFor="checkout-email"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
              >
                Email Address *
              </label>
              <input
                id="checkout-email"
                name="email"
                type="email"
                autoComplete="email"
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
                htmlFor="checkout-primaryPhone"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
              >
                Primary Phone Number *
              </label>
              <input
                id="checkout-primaryPhone"
                name="primaryPhone"
                type="tel"
                autoComplete="tel"
                value={form.primaryPhone ?? form.phone}
                onChange={(e) => handleFieldChange('primaryPhone', e.target.value)}
                placeholder="03001234567 or +923001234567"
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B] focus:border-[#76546A] focus:bg-white focus:outline-none"
              />
              {(errors.primaryPhone || errors.phone) && (
                <p className="mt-1 text-xs text-[#9E455B]">
                  {errors.primaryPhone || errors.phone}
                </p>
              )}
            </div>

            {/* WhatsApp / Alternative Contact Number */}
            <div className="sm:col-span-2 rounded-xl border border-[#EBDCE1] bg-[#FFF9F3] p-4">
              <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#30262B]">
                <input
                  id="checkout-sameWhatsapp"
                  type="checkbox"
                  checked={form.sameAsPrimaryForWhatsapp !== false}
                  onChange={(e) => handleSameWhatsappToggle(e.target.checked)}
                  className="h-4 w-4 accent-[#76546A]"
                />
                <span>My WhatsApp number is the same as my primary phone number.</span>
              </label>

              {form.sameAsPrimaryForWhatsapp === false && (
                <div className="mt-3">
                  <label
                    htmlFor="checkout-whatsappPhone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
                  >
                    WhatsApp / Alternative Contact Number *
                  </label>
                  <input
                    id="checkout-whatsappPhone"
                    name="whatsappPhone"
                    type="tel"
                    value={form.whatsappPhone || ''}
                    onChange={(e) => handleFieldChange('whatsappPhone', e.target.value)}
                    placeholder="e.g. 03211234567 or +923211234567"
                    className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-white px-4 py-2.5 text-sm text-[#30262B] focus:border-[#76546A] focus:outline-none"
                  />
                  {errors.whatsappPhone && (
                    <p className="mt-1 text-xs text-[#9E455B]">{errors.whatsappPhone}</p>
                  )}
                </div>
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
                name="city"
                type="text"
                list="pk-cities"
                autoComplete="address-level2"
                value={form.city}
                onChange={(e) => handleFieldChange('city', e.target.value)}
                placeholder="e.g. Lahore, Karachi, Islamabad"
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B] focus:border-[#76546A] focus:bg-white focus:outline-none"
              />
              <datalist id="pk-cities">
                {PAKISTAN_CITIES.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
              {errors.city && (
                <p className="mt-1 text-xs text-[#9E455B]">{errors.city}</p>
              )}
            </div>

            {/* B. Preferred Contact Method */}
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Preferred Contact Method *
              </span>
              <p className="mt-0.5 text-[11px] text-[#5C4A54]">
                How would you prefer us to contact you regarding your order?
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(['WhatsApp', 'Phone Call', 'Email'] as ContactPreference[]).map((pref) => {
                  const selected = (form.contactPreference || 'WhatsApp') === pref;
                  return (
                    <button
                      key={pref}
                      type="button"
                      onClick={() => handleContactPreferenceChange(pref)}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-medium transition-colors ${
                        selected
                          ? 'border-[#76546A] bg-[#F5E6EA] text-[#30262B]'
                          : 'border-[#DFD2D7] bg-[#FFF9F3] text-[#5C4A54] hover:border-[#C58F9D]'
                      }`}
                    >
                      {pref === 'WhatsApp' && <MessageCircle className="h-3.5 w-3.5 text-[#76546A]" />}
                      {pref === 'Phone Call' && <Phone className="h-3.5 w-3.5 text-[#76546A]" />}
                      {pref === 'Email' && <Mail className="h-3.5 w-3.5 text-[#76546A]" />}
                      <span>{pref}</span>
                    </button>
                  );
                })}
              </div>
              {errors.contactPreference && (
                <p className="mt-1 text-xs text-[#9E455B]">{errors.contactPreference}</p>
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
                name="deliveryAddress"
                rows={3}
                autoComplete="street-address"
                value={form.deliveryAddress ?? form.address}
                onChange={(e) => handleFieldChange('deliveryAddress', e.target.value)}
                placeholder="House / Apartment number, street, sector or phase, area, nearby landmark"
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B] focus:border-[#76546A] focus:bg-white focus:outline-none"
              />
              {(errors.deliveryAddress || errors.address) && (
                <p className="mt-1 text-xs text-[#9E455B]">
                  {errors.deliveryAddress || errors.address}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="checkout-notes"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
              >
                Additional Order Instructions (Optional)
              </label>
              <textarea
                id="checkout-notes"
                name="additionalInstructions"
                rows={2}
                value={form.additionalInstructions ?? form.notes}
                onChange={(e) => handleFieldChange('additionalInstructions', e.target.value)}
                placeholder="Delivery preferences, gift card message, or custom yarn note..."
                className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B] focus:border-[#76546A] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Payment Options */}
          <div className="mt-7 space-y-3 border-t border-[#EBDCE1] pt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
              Payment Method
            </h3>

            <label
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                paymentMethod === 'Cash on Delivery'
                  ? 'border-[#76546A] bg-[#F5E6EA]'
                  : 'border-[#DFD2D7] bg-[#FFF9F3]'
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="Cash on Delivery"
                checked={paymentMethod === 'Cash on Delivery'}
                onChange={() => setPaymentMethod('Cash on Delivery')}
                className="mt-0.5 h-4 w-4 accent-[#76546A]"
              />
              <div>
                <div className="flex items-center gap-2">
                  <PackageCheck className="h-4 w-4 text-[#76546A]" />
                  <span className="text-sm font-semibold text-[#30262B]">
                    Cash on Delivery (COD)
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#5C4A54]">
                  Pay comfortably in cash upon parcel arrival anywhere across Pakistan after order confirmation.
                </p>
              </div>
            </label>

            {bankTransferEnabled && (
              <label
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                  paymentMethod === 'Bank Transfer'
                    ? 'border-[#76546A] bg-[#F5E6EA]'
                    : 'border-[#DFD2D7] bg-[#FFF9F3]'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Bank Transfer"
                  checked={paymentMethod === 'Bank Transfer'}
                  onChange={() => setPaymentMethod('Bank Transfer')}
                  className="mt-0.5 h-4 w-4 accent-[#76546A]"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-[#76546A]" />
                    <span className="text-sm font-semibold text-[#30262B]">
                      Bank Transfer
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#5C4A54]">
                    Transfer directly to our studio bank account and share your transfer receipt when our team contacts you.
                  </p>
                  {paymentMethod === 'Bank Transfer' && (
                    <div className="mt-3 rounded-lg border border-[#EBDCE1] bg-white p-3 text-xs text-[#30262B]">
                      {settings?.bankName && (
                        <p>
                          <strong>Bank:</strong> {settings.bankName}
                        </p>
                      )}
                      {settings?.bankAccountTitle && (
                        <p>
                          <strong>Account Title:</strong> {settings.bankAccountTitle}
                        </p>
                      )}
                      {settings?.bankAccountNumber && (
                        <p>
                          <strong>Account Number:</strong> {settings.bankAccountNumber}
                        </p>
                      )}
                      {settings?.bankIban && (
                        <p>
                          <strong>IBAN:</strong> {settings.bankIban}
                        </p>
                      )}
                      {settings?.bankInstructions && (
                        <p className="mt-1 text-[#5C4A54]">{settings.bankInstructions}</p>
                      )}
                    </div>
                  )}
                </div>
              </label>
            )}
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              disabled={submitting || stockWarnings.length > 0}
              className="flex-1 rounded-full bg-[#76546A] px-6 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#5E4154] disabled:opacity-60"
            >
              {submitting ? 'Placing Your Order...' : 'PLACE ORDER'}
            </button>

            <a
              href={liveWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#76546A] bg-white px-5 py-3.5 text-sm font-medium text-[#76546A] transition-colors hover:bg-[#DCD2F0]/40"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Order via WhatsApp</span>
            </a>
          </div>
        </form>

        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#EBDCE1] bg-white p-6 sm:p-7">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold text-[#30262B]">
                Order Summary
              </h2>
              <span className="text-xs font-medium text-[#5C4A54]">
                {effectiveItems.reduce((sum, i) => sum + i.quantity, 0)} item(s)
              </span>
            </div>

            <ul className="mt-5 divide-y divide-[#F5E6EA]">
              {effectiveItems.map((item) => (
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
                    <p className="text-[11px] text-[#76546A]">
                      {formatPKR(item.price)} each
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
