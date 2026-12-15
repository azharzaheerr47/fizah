import { useState, type MouseEvent } from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import type { PageRoute, WebsiteSettingsRecord } from '../types/shop';
import {
  buildGeneralWhatsAppMessage,
  buildWhatsAppUrl,
  sanitizeExternalUrl,
} from '../utils/shopLogic';
import { InstagramIcon, WhatsAppIcon } from '../components/SocialIcons';

interface ContactPageProps {
  settings?: WebsiteSettingsRecord | null;
  onNavigate?: (route: PageRoute) => void;
}

interface ContactFormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

interface CustomOrderFormState {
  customerName: string;
  phone: string;
  email: string;
  productIdea: string;
  preferredColor: string;
  preferredSize: string;
  budget: string;
  referenceImageUrl: string;
  instructions: string;
}

export function ContactPage({ settings, onNavigate }: ContactPageProps) {
  const [mode, setMode] = useState<'inquiry' | 'custom'>('custom');

  const handleLinkNav = (e: MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (onNavigate && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      onNavigate(route);
    }
  };

  // General Inquiry state
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    topic: 'Custom Crochet Order',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Custom Order Request state
  const [customForm, setCustomForm] = useState<CustomOrderFormState>({
    customerName: '',
    phone: '',
    email: '',
    productIdea: '',
    preferredColor: '',
    preferredSize: '',
    budget: '',
    referenceImageUrl: '',
    instructions: '',
  });
  const [customResultNum, setCustomResultNum] = useState<string | null>(null);
  const [customError, setCustomError] = useState<string | null>(null);
  const [submittingCustom, setSubmittingCustom] = useState(false);

  const waNumber = settings?.whatsappBusinessNumber || STORE_CONFIG.whatsappBusinessNumber;
  const waDisplay = settings?.whatsappDisplayNumber || STORE_CONFIG.whatsappDisplayNumber;
  const igUrl = sanitizeExternalUrl(settings?.instagramUrl, STORE_CONFIG.instagramUrl);
  const igHandle = settings?.instagramHandle || STORE_CONFIG.instagramHandle;
  const studioEmail = settings?.contactEmail || STORE_CONFIG.studioEmail;
  const studioLocation = settings?.studioLocation || STORE_CONFIG.studioLocation;

  const whatsappInquiryUrl = buildWhatsAppUrl(
    waNumber,
    buildGeneralWhatsAppMessage(settings?.whatsappDefaultMessage)
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a few details about your inquiry or custom piece.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setServerError(null);
    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setServerError(data.error || 'Could not send message. Please try again.');
        return;
      }
      setSubmitted(true);
    } catch {
      setServerError('Network error while sending message.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCustomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCustomError(null);
    setSubmittingCustom(true);
    try {
      const res = await fetch('/api/custom-orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(customForm),
      });
      const data = (await res.json()) as {
        customOrder?: { requestNumber: string };
        error?: string;
      };
      if (!res.ok || !data.customOrder) {
        setCustomError(data.error || 'Could not submit your custom order request.');
        return;
      }
      setCustomResultNum(data.customOrder.requestNumber);
    } catch {
      setCustomError('Network error while submitting custom order.');
    } finally {
      setSubmittingCustom(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#5C4A54]">
        <a
          href="/"
          onClick={(e) => handleLinkNav(e, { page: 'home' })}
          className="hover:text-[#76546A]"
        >
          Home
        </a>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#30262B]">Contact</span>
      </nav>

      <section className="mb-12 rounded-2xl border border-[#EBDCE1] bg-[#F5E6EA]/60 p-6 sm:p-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#76546A]">
            {settings?.brandName || STORE_CONFIG.brandName} · Direct Contact
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#30262B] sm:text-5xl">
            Let&apos;s Get in Touch!
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5C4A54] sm:text-base">
            Have a question about our handmade creations? Want to customize a product or discuss an order? We&apos;d love to hear from you!
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-[#EBDCE1] bg-white p-6">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#128C7E]/10 text-[#128C7E]">
                <WhatsAppIcon className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold text-[#30262B]">
                Chat With Us on WhatsApp
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5C4A54]">
                Have a question? Message us directly on WhatsApp.
              </p>
              <p className="mt-3 text-sm font-semibold tabular-nums text-[#30262B]">
                {waDisplay}
              </p>
            </div>
            <div className="mt-5">
              <a
                href={whatsappInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#128C7E] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0F766A]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Start WhatsApp Chat</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#EBDCE1] bg-white p-6">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F5E6EA] text-[#76546A]">
                <InstagramIcon className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold text-[#30262B]">
                Follow Us on Instagram
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5C4A54]">
                Explore our latest crochet creations, discover new designs, and send us a DM.
              </p>
              <p className="mt-3 text-sm font-semibold text-[#76546A]">
                {igHandle}
              </p>
            </div>
            <div className="mt-5">
              <a
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#76546A] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#5E4154]"
              >
                <InstagramIcon className="h-4 w-4 shrink-0" />
                <span>DM Us on Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#76546A]">
          Bespoke Crochet Requests
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-[#30262B] sm:text-4xl">
          Custom Orders &amp; Studio Inquiries
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[#5C4A54] sm:text-base">
          Dreaming of a cardigan in a bespoke shade, a bridal bouquet keepsake, or a custom amigurumi gift? Submit a bespoke crochet request below or message our WhatsApp studio directly.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode('custom')}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium ${
            mode === 'custom'
              ? 'bg-[#76546A] text-white'
              : 'border border-[#DFD2D7] bg-white text-[#30262B] hover:bg-[#F5E6EA]'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Request Custom Crochet Order</span>
        </button>
        <button
          type="button"
          onClick={() => setMode('inquiry')}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium ${
            mode === 'inquiry'
              ? 'bg-[#76546A] text-white'
              : 'border border-[#DFD2D7] bg-white text-[#30262B] hover:bg-[#F5E6EA]'
          }`}
        >
          <Mail className="h-3.5 w-3.5" />
          <span>General Studio Inquiry</span>
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="rounded-2xl border border-[#EBDCE1] bg-white p-6 sm:p-8 lg:col-span-7">
          {mode === 'custom' ? (
            customResultNum ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#76546A]" />
                <h2 className="mt-4 font-display text-3xl font-semibold text-[#30262B]">
                  Custom Request Logged ({customResultNum})
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#5C4A54]">
                  Thank you, {customForm.customerName}! Our studio will review your custom crochet idea and reach out on {customForm.phone} or {customForm.email} with yarn options and a quote.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setCustomResultNum(null);
                      setCustomForm({
                        customerName: '',
                        phone: '',
                        email: '',
                        productIdea: '',
                        preferredColor: '',
                        preferredSize: '',
                        budget: '',
                        referenceImageUrl: '',
                        instructions: '',
                      });
                    }}
                    className="rounded-full border border-[#C58F9D] px-6 py-2.5 text-sm font-medium text-[#30262B] hover:bg-[#F5E6EA]"
                  >
                    Submit Another Custom Idea
                  </button>
                  <a
                    href={igUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#76546A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#5E4154]"
                  >
                    <InstagramIcon className="h-4 w-4 shrink-0" />
                    <span>DM Us on Instagram</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCustomSubmit} noValidate className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[#30262B]">
                  Bespoke Crochet Commission
                </h2>
                {customError && (
                  <div className="rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-4 py-3 text-xs text-[#30262B]">
                    {customError}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="custom-name" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                      Your Name *
                    </label>
                    <input
                      id="custom-name"
                      type="text"
                      value={customForm.customerName}
                      onChange={(e) => setCustomForm({ ...customForm, customerName: e.target.value })}
                      placeholder="e.g. Zoya Tariq"
                      className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3.5 py-2 text-sm text-[#30262B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="custom-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="custom-phone"
                      type="tel"
                      value={customForm.phone}
                      onChange={(e) => setCustomForm({ ...customForm, phone: e.target.value })}
                      placeholder="0300 1234567"
                      className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3.5 py-2 text-sm text-[#30262B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="custom-email" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                      Email Address *
                    </label>
                    <input
                      id="custom-email"
                      type="email"
                      value={customForm.email}
                      onChange={(e) => setCustomForm({ ...customForm, email: e.target.value })}
                      placeholder="you@example.com"
                      className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3.5 py-2 text-sm text-[#30262B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="custom-idea" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                      Design / Piece Idea *
                    </label>
                    <input
                      id="custom-idea"
                      type="text"
                      value={customForm.productIdea}
                      onChange={(e) => setCustomForm({ ...customForm, productIdea: e.target.value })}
                      placeholder="e.g. Pastel Granny Square Tote"
                      className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3.5 py-2 text-sm text-[#30262B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="custom-color" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                      Yarn Palette
                    </label>
                    <input
                      id="custom-color"
                      type="text"
                      value={customForm.preferredColor}
                      onChange={(e) => setCustomForm({ ...customForm, preferredColor: e.target.value })}
                      placeholder="Dusty Rose & Cream"
                      className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3.5 py-2 text-sm text-[#30262B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="custom-size" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                      Size / Stems
                    </label>
                    <input
                      id="custom-size"
                      type="text"
                      value={customForm.preferredSize}
                      onChange={(e) => setCustomForm({ ...customForm, preferredSize: e.target.value })}
                      placeholder="Medium / 9 stems"
                      className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3.5 py-2 text-sm text-[#30262B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="custom-budget" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                      Target Budget (PKR)
                    </label>
                    <input
                      id="custom-budget"
                      type="text"
                      value={customForm.budget}
                      onChange={(e) => setCustomForm({ ...customForm, budget: e.target.value })}
                      placeholder="e.g. 4,500"
                      className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3.5 py-2 text-sm text-[#30262B]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="custom-ref" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Reference Image URL (Optional)
                  </label>
                  <input
                    id="custom-ref"
                    type="url"
                    value={customForm.referenceImageUrl}
                    onChange={(e) => setCustomForm({ ...customForm, referenceImageUrl: e.target.value })}
                    placeholder="https://..."
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3.5 py-2 text-sm text-[#30262B]"
                  />
                </div>

                <div>
                  <label htmlFor="custom-notes" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Custom Stitch &amp; Gifting Notes *
                  </label>
                  <textarea
                    id="custom-notes"
                    rows={4}
                    value={customForm.instructions}
                    onChange={(e) => setCustomForm({ ...customForm, instructions: e.target.value })}
                    placeholder="Tell us event dates, measurements, lining preference, or personalized tags..."
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3.5 py-2 text-sm text-[#30262B]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submittingCustom}
                  className="rounded-full bg-[#76546A] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#5E4154] disabled:opacity-60"
                >
                  {submittingCustom ? 'Submitting Request...' : 'Submit Custom Order Request'}
                </button>
              </form>
            )
          ) : submitted ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#76546A]" />
              <h2 className="mt-4 font-display text-3xl font-semibold text-[#30262B]">
                Message Received with Warmth
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#5C4A54]">
                Thank you, {form.name}. Your inquiry has been logged in our studio inbox and we will reply to {form.email} within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    name: '',
                    email: '',
                    topic: 'Custom Crochet Order',
                    message: '',
                  });
                }}
                className="mt-6 rounded-full border border-[#C58F9D] px-6 py-2.5 text-sm font-medium text-[#30262B] hover:bg-[#F5E6EA]"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {serverError && (
                <div className="rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-4 py-3 text-xs text-[#30262B]">
                  {serverError}
                </div>
              )}

              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your name"
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B] focus:border-[#76546A] focus:bg-white focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-[#9E455B]">{errors.name}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B] focus:border-[#76546A] focus:bg-white focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#9E455B]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
                  >
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B] focus:border-[#76546A] focus:bg-white focus:outline-none"
                  >
                    <option value="Custom Crochet Order">Custom Crochet Order</option>
                    <option value="Existing Order Status">Existing Order Status</option>
                    <option value="Bouquet & Gifting">Bouquet &amp; Gifting</option>
                    <option value="Sizing Help">Sizing Help</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share desired colors, sizes, event dates, or custom ideas..."
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2.5 text-sm text-[#30262B] focus:border-[#76546A] focus:bg-white focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-[#9E455B]">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="rounded-full bg-[#76546A] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#5E4154] disabled:opacity-60"
              >
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>

        <aside className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border border-[#EBDCE1] bg-[#F5E6EA] p-6">
            <h2 className="font-display text-2xl font-semibold text-[#30262B]">
              Order or Chat on WhatsApp
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C4A54]">
              The quickest way to pick custom yarn colors, check preparation lead times, or share gift notes.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={whatsappInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#128C7E] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0F766A]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Chat on WhatsApp ({waDisplay})</span>
              </a>
              <a
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#76546A] bg-white px-5 py-2.5 text-sm font-medium text-[#76546A] transition-colors hover:bg-[#76546A] hover:text-white"
              >
                <InstagramIcon className="h-4 w-4 shrink-0" />
                <span>DM Us on Instagram</span>
              </a>
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-[#EBDCE1] bg-white p-6 text-sm text-[#30262B]">
            <div className="flex items-start gap-3">
              <InstagramIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#76546A]" />
              <div>
                <p className="font-semibold text-[#30262B]">Instagram</p>
                <a
                  href={igUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#5C4A54] hover:text-[#76546A]"
                >
                  {igHandle}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C58F9D]" />
              <div>
                <p className="font-semibold text-[#30262B]">Studio Email</p>
                <p className="text-xs text-[#5C4A54]">{studioEmail}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C58F9D]" />
              <div>
                <p className="font-semibold text-[#30262B]">Delivery Coverage</p>
                <p className="text-xs text-[#5C4A54]">
                  {studioLocation} ({settings?.estimatedDeliveryText || '3–5 days shipping after crafting'})
                </p>
              </div>
            </div>

            <div className="border-t border-[#F5E6EA] pt-3 text-xs text-[#5C4A54]">
              <p className="font-semibold text-[#30262B]">Explore Popular Creations</p>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                <a
                  href="/shop"
                  onClick={(e) =>
                    handleLinkNav(e, { page: 'shop', category: 'all', collection: 'all' })
                  }
                  className="text-[#76546A] hover:underline"
                >
                  Shop All
                </a>
                <a
                  href="/collections/crochet-bags"
                  onClick={(e) =>
                    handleLinkNav(e, {
                      page: 'shop',
                      category: 'all',
                      collection: 'crochet-bags',
                    })
                  }
                  className="text-[#76546A] hover:underline"
                >
                  Crochet Bags
                </a>
                <a
                  href="/collections/crochet-sweaters"
                  onClick={(e) =>
                    handleLinkNav(e, {
                      page: 'shop',
                      category: 'sweaters',
                      collection: 'all',
                    })
                  }
                  className="text-[#76546A] hover:underline"
                >
                  Crochet Sweaters
                </a>
                <a
                  href="/about"
                  onClick={(e) => handleLinkNav(e, { page: 'about' })}
                  className="text-[#76546A] hover:underline"
                >
                  About FIZAH.KNITS
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
