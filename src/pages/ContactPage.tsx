import { useState } from 'react';
import {
  CheckCircle2,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { buildWhatsAppUrl } from '../utils/shopLogic';

interface ContactFormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export function ContactPage() {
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

  const whatsappInquiryUrl = buildWhatsAppUrl(
    STORE_CONFIG.whatsappBusinessNumber,
    `Hello ${STORE_CONFIG.brandName}! I have a question / custom crochet request.`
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
        setSubmitting(false);
        return;
      }
      setSubmitted(true);
    } catch {
      setServerError('Network error while sending message.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#76546A]">
          Get in Touch
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-[#30262B] sm:text-5xl">
          Custom Orders &amp; Studio Inquiries
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#5C4A54] sm:text-base">
          Dreaming of a cardigan in a bespoke shade, a bridal bouquet keepsake, or a custom amigurumi gift? Write to us below or message our WhatsApp studio directly.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="rounded-2xl border border-[#EBDCE1] bg-white p-6 sm:p-8 lg:col-span-7">
          {submitted ? (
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
            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#76546A] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#5E4154]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp ({STORE_CONFIG.whatsappDisplayNumber})</span>
            </a>
          </div>

          <div className="space-y-4 rounded-2xl border border-[#EBDCE1] bg-white p-6 text-sm text-[#30262B]">
            <div className="flex items-start gap-3">
              <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#C58F9D]" />
              <div>
                <p className="font-semibold text-[#30262B]">Instagram</p>
                <a
                  href={STORE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#5C4A54] hover:text-[#76546A]"
                >
                  {STORE_CONFIG.instagramHandle}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C58F9D]" />
              <div>
                <p className="font-semibold text-[#30262B]">Studio Email</p>
                <p className="text-xs text-[#5C4A54]">{STORE_CONFIG.studioEmail}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C58F9D]" />
              <div>
                <p className="font-semibold text-[#30262B]">Delivery Coverage</p>
                <p className="text-xs text-[#5C4A54]">
                  {STORE_CONFIG.studioLocation} (3–5 days shipping after crafting)
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
