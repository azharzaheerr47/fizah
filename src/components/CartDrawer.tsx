import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import type { CartItem, PageRoute } from '../types/shop';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  calculateCartSubtotal,
  calculateDeliveryFee,
  calculateOrderTotal,
  formatPKR,
} from '../utils/shopLogic';
import { ProductMedia } from './ProductMedia';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onNavigate: (route: PageRoute) => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onNavigate,
}: CartDrawerProps) {
  if (!open) return null;

  const subtotal = calculateCartSubtotal(items);
  const deliveryFee = calculateDeliveryFee(subtotal);
  const total = calculateOrderTotal(subtotal);
  const remainingForFreeShipping = Math.max(
    0,
    STORE_CONFIG.freeShippingThreshold - subtotal
  );

  const whatsappUrl = buildWhatsAppUrl(
    STORE_CONFIG.whatsappBusinessNumber,
    buildWhatsAppOrderMessage(items, subtotal, deliveryFee, total)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2D2228]/35 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FCF9F7] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EAE0E3] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#9E556B]" />
            <h2 className="font-display text-2xl font-semibold text-[#2D2228]">
              Your Shopping Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#6E5D66] hover:bg-[#F5EEF0] hover:text-[#2D2228]"
            aria-label="Close shopping bag"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free shipping progress note */}
        {items.length > 0 && (
          <div className="border-b border-[#EAE0E3] bg-[#F8F1F4] px-6 py-2.5 text-xs text-[#5A4952]">
            {remainingForFreeShipping === 0
              ? 'Complimentary nationwide delivery unlocked on your order.'
              : `Add ${formatPKR(remainingForFreeShipping)} more for complimentary delivery across Pakistan.`}
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F5EEF0] text-[#9E556B]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="font-display text-2xl font-medium text-[#2D2228]">
                Your bag is waiting for a stitch
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#6E5D66]">
                Explore our handcrafted daisy bags, everlasting flowers, cardigans, and cozy plushies.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate({ page: 'shop', category: 'all', collection: 'all' });
                }}
                className="mt-6 rounded-full bg-[#9E556B] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#864357]"
              >
                Explore Shop
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#EAE0E3]">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-4">
                  <ProductMedia
                    src={item.primaryImage}
                    alt={item.name}
                    motif={item.motif}
                    colorHex={item.selectedColorHex}
                    className="h-20 w-24 shrink-0 rounded-xl border border-[#EAE0E3]"
                  />
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-[#2D2228]">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#6E5D66]">
                          {item.selectedColor} · {item.selectedSize}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#8A7780] hover:bg-[#F5EEF0] hover:text-[#9E556B]"
                        aria-label={`Remove ${item.name} from bag`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#DFD2D7] bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-l-full text-[#2D2228] hover:bg-[#F5EEF0]"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold tabular-nums text-[#2D2228]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-r-full text-[#2D2228] hover:bg-[#F5EEF0]"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold tabular-nums text-[#2D2228]">
                        {formatPKR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Summary */}
        {items.length > 0 && (
          <div className="border-t border-[#EAE0E3] bg-[#F8F1F4] px-6 py-5">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5A4952]">
                <span>Subtotal</span>
                <span className="font-medium tabular-nums text-[#2D2228]">
                  {formatPKR(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#5A4952]">
                <span>Delivery Charges</span>
                <span className="font-medium tabular-nums text-[#2D2228]">
                  {deliveryFee === 0 ? 'Free' : formatPKR(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E5D7DC] pt-2 text-base font-semibold text-[#2D2228]">
                <span>Total</span>
                <span className="tabular-nums">{formatPKR(total)}</span>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate({ page: 'checkout' });
                }}
                className="w-full rounded-full bg-[#9E556B] py-3 text-sm font-medium text-white transition-colors hover:bg-[#864357]"
              >
                Proceed to Checkout
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-full border border-[#7A6394] bg-white py-2.5 text-sm font-medium text-[#5E4978] transition-colors hover:bg-[#EFEAF6]"
              >
                Order via WhatsApp
              </a>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
