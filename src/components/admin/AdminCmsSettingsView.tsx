import { useEffect, useState } from 'react';
import { Copy, Eye, Save, Shield, Trash2, Upload, X } from 'lucide-react';
import type {
  AdminActivityLogRecord,
  AdminUserProfile,
  MediaAssetRecord,
  WebsiteSettingsRecord,
} from '../../types/shop';
import { adminFetch, type AdminSystemStatus, uploadAdminMediaFile } from './adminApi';

interface AdminCmsSettingsViewProps {
  mode: 'homepage' | 'media' | 'settings' | 'profile';
  settings: WebsiteSettingsRecord;
  mediaAssets: MediaAssetRecord[];
  activityLogs: AdminActivityLogRecord[];
  adminUser: AdminUserProfile;
  systemStatus: AdminSystemStatus;
  onRefresh: () => Promise<void>;
}

export function AdminCmsSettingsView({
  mode,
  settings,
  mediaAssets,
  activityLogs,
  adminUser,
  systemStatus,
  onRefresh,
}: AdminCmsSettingsViewProps) {
  const [draft, setDraft] = useState<WebsiteSettingsRecord>(settings);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    setDraft(settings);
  }, [settings]);

  // Media upload
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [mediaError, setMediaError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Password change
  const [currPass, setCurrPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [passMsg, setPassMsg] = useState<string | null>(null);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);
    try {
      const { ok, data } = await adminFetch<{ error?: string }>('/api/admin/settings', {
        method: 'PUT',
        body: JSON.stringify(draft),
      });
      if (!ok) {
        setStatusMsg(data.error || 'Could not update settings.');
        return;
      }
      setStatusMsg('Changes saved and published to your live boutique.');
      await onRefresh();
    } finally {
      setSaving(false);
    }
  };

  const handleMediaUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingMedia(true);
    setMediaError(null);
    try {
      const res = await uploadAdminMediaFile(file, 'library', file.name);
      if (!res.ok) {
        setMediaError(res.error || 'Upload failed.');
        return;
      }
      await onRefresh();
    } finally {
      setUploadingMedia(false);
    }
  };

  const handleDeleteMedia = async (publicId: string) => {
    const { ok } = await adminFetch(`/api/admin/media/${encodeURIComponent(publicId)}`, {
      method: 'DELETE',
    });
    if (ok) await onRefresh();
  };

  const handleCopyUrl = async (url: string, publicId: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(publicId);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassMsg(null);
    if (newPass.length < 8) {
      setPassMsg('New password must be at least 8 characters.');
      return;
    }
    if (newPass !== confirmPass) {
      setPassMsg('Passwords do not match.');
      return;
    }
    const { ok, data } = await adminFetch<{ error?: string }>('/api/admin/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword: currPass, newPassword: newPass }),
    });
    if (!ok) {
      setPassMsg(data.error || 'Failed to change password.');
      return;
    }
    setCurrPass('');
    setNewPass('');
    setConfirmPass('');
    setPassMsg('Password updated successfully.');
    await onRefresh();
  };

  if (mode === 'homepage') {
    const hp = draft.homepageContent;
    const setHp = (patch: Partial<typeof hp>) =>
      setDraft((prev) => ({
        ...prev,
        homepageContent: { ...prev.homepageContent, ...patch },
      }));

    return (
      <form onSubmit={handleSaveSettings} className="space-y-6">
        {statusMsg && (
          <div className="rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-4 py-3 text-xs font-medium text-[#30262B]">
            {statusMsg}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EBDCE1] bg-white p-4">
          <p className="text-sm text-[#5C4A54]">
            Customize hero copy, promotional banner, brand story, and About Us text.
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C58F9D] px-4 py-2 text-xs font-medium text-[#30262B] hover:bg-[#F5E6EA]"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Preview Before Publishing</span>
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#76546A] px-5 py-2 text-xs font-medium text-white hover:bg-[#5E4154]"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{saving ? 'Publishing...' : 'Publish Changes'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="space-y-4 rounded-2xl border border-[#EBDCE1] bg-white p-6">
            <h2 className="font-display text-2xl font-semibold text-[#30262B]">
              Hero Section
            </h2>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Hero Eyebrow
              </label>
              <input
                type="text"
                value={hp.heroEyebrow}
                onChange={(e) => setHp({ heroEyebrow: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Hero Headline
              </label>
              <input
                type="text"
                value={hp.heroHeading}
                onChange={(e) => setHp({ heroHeading: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Hero Description
              </label>
              <textarea
                rows={3}
                value={hp.heroDescription}
                onChange={(e) => setHp({ heroDescription: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Optional Hero Promo Badge
              </label>
              <input
                type="text"
                value={hp.heroBannerText}
                onChange={(e) => setHp({ heroBannerText: e.target.value })}
                placeholder="e.g. Spring Pastels Drop Now Open"
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Hero Image URL
              </label>
              <input
                type="text"
                value={hp.heroImage}
                onChange={(e) => setHp({ heroImage: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-[#EBDCE1] bg-white p-6">
            <h2 className="font-display text-2xl font-semibold text-[#30262B]">
              Brand Story &amp; About Copy
            </h2>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Story Heading
              </label>
              <input
                type="text"
                value={hp.brandStoryHeading}
                onChange={(e) => setHp({ brandStoryHeading: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Story Paragraph 1
              </label>
              <textarea
                rows={3}
                value={hp.brandStoryBody1}
                onChange={(e) => setHp({ brandStoryBody1: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                About Page Headline
              </label>
              <input
                type="text"
                value={hp.aboutHeading}
                onChange={(e) => setHp({ aboutHeading: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                About Story Paragraph
              </label>
              <textarea
                rows={3}
                value={hp.aboutBody1}
                onChange={(e) => setHp({ aboutBody1: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
              />
            </div>
          </div>
        </div>

        {previewOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#30262B]/45 p-4 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
          >
            <div className="w-full max-w-2xl rounded-2xl border border-[#EBDCE1] bg-[#FFF9F3] p-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#EBDCE1] pb-3">
                <h2 className="font-display text-2xl font-semibold text-[#30262B]">
                  Live Hero Preview
                </h2>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-6 rounded-xl border border-[#EBDCE1] bg-white p-6 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#76546A]">
                    {hp.heroEyebrow}
                  </p>
                  {hp.heroBannerText && (
                    <span className="mt-2 inline-block rounded bg-[#F5E6EA] px-2 py-0.5 text-[11px] text-[#76546A]">
                      {hp.heroBannerText}
                    </span>
                  )}
                  <h3 className="mt-3 font-display text-3xl font-semibold text-[#30262B]">
                    {hp.heroHeading}
                  </h3>
                  <p className="mt-2 text-xs text-[#5C4A54]">{hp.heroDescription}</p>
                </div>
                <img
                  src={hp.heroImage}
                  alt="Hero preview"
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        )}
      </form>
    );
  }

  if (mode === 'media') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EBDCE1] bg-white p-5">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#30262B]">
              Cloudinary Media Library
            </h2>
            <p className="mt-1 text-xs text-[#5C4A54]">
              {systemStatus.cloudinaryConfigured
                ? 'Cloudinary connected — uploads are automatically compressed and optimized as WebP/AVIF.'
                : 'Cloudinary credentials are not configured yet. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in AI Studio Settings → Secrets to upload images directly.'}
            </p>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#76546A] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#5E4154]">
            <Upload className="h-4 w-4" />
            <span>{uploadingMedia ? 'Uploading...' : 'Upload to Cloudinary'}</span>
            <input type="file" accept="image/*" onChange={handleMediaUpload} className="sr-only" />
          </label>
        </div>

        {mediaError && (
          <div className="rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-4 py-3 text-xs text-[#30262B]">
            {mediaError}
          </div>
        )}

        {mediaAssets.length === 0 ? (
          <div className="rounded-2xl border border-[#EBDCE1] bg-white p-12 text-center text-sm text-[#5C4A54]">
            No uploaded Cloudinary assets in the library yet.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {mediaAssets.map((asset) => (
              <div
                key={asset.publicId}
                className="overflow-hidden rounded-2xl border border-[#EBDCE1] bg-white"
              >
                <img
                  src={asset.url}
                  alt={asset.label || asset.publicId}
                  className="aspect-square w-full object-cover"
                />
                <div className="p-3">
                  <p className="truncate text-xs font-medium text-[#30262B]">
                    {asset.label || asset.publicId}
                  </p>
                  <div className="mt-2 flex justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => void handleCopyUrl(asset.url, asset.publicId)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#DFD2D7] px-2.5 py-1 text-[11px] text-[#30262B]"
                    >
                      <Copy className="h-3 w-3" />
                      <span>{copiedId === asset.publicId ? 'Copied' : 'Copy URL'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteMedia(asset.publicId)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#DFD2D7] px-2.5 py-1 text-[11px] text-[#9E455B]"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (mode === 'settings') {
    return (
      <form onSubmit={handleSaveSettings} className="space-y-6">
        {statusMsg && (
          <div className="rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-4 py-3 text-xs font-medium text-[#30262B]">
            {statusMsg}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="space-y-4 rounded-2xl border border-[#EBDCE1] bg-white p-6">
            <h2 className="font-display text-2xl font-semibold text-[#30262B]">
              Brand &amp; Storefront Identity
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                  Brand Name
                </label>
                <input
                  type="text"
                  value={draft.brandName}
                  onChange={(e) => setDraft({ ...draft, brandName: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                  Tagline
                </label>
                <input
                  type="text"
                  value={draft.tagline}
                  onChange={(e) => setDraft({ ...draft, tagline: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Studio Email
              </label>
              <input
                type="email"
                value={draft.contactEmail}
                onChange={(e) => setDraft({ ...draft, contactEmail: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Store Announcement Banner
              </label>
              <input
                type="text"
                value={draft.storeAnnouncement}
                onChange={(e) => setDraft({ ...draft, storeAnnouncement: e.target.value })}
                placeholder="Optional top banner shown across the boutique..."
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
              />
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#30262B]">
              <input
                type="checkbox"
                checked={draft.storeAvailable}
                onChange={(e) => setDraft({ ...draft, storeAvailable: e.target.checked })}
                className="h-4 w-4 accent-[#76546A]"
              />
              <span>Storefront Open for Checkout Orders</span>
            </label>
          </div>

          <div className="space-y-4 rounded-2xl border border-[#EBDCE1] bg-white p-6">
            <h2 className="font-display text-2xl font-semibold text-[#30262B]">
              Shipping &amp; Store Policies
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                  Standard Delivery (PKR)
                </label>
                <input
                  type="number"
                  min={0}
                  value={draft.standardDeliveryFee}
                  onChange={(e) =>
                    setDraft({ ...draft, standardDeliveryFee: Number(e.target.value) || 0 })
                  }
                  className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                  Free Shipping Over (PKR)
                </label>
                <input
                  type="number"
                  min={0}
                  value={draft.freeShippingThreshold}
                  onChange={(e) =>
                    setDraft({ ...draft, freeShippingThreshold: Number(e.target.value) || 0 })
                  }
                  className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm tabular-nums"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Privacy Policy Summary
              </label>
              <textarea
                rows={2}
                value={draft.privacyPolicy}
                onChange={(e) => setDraft({ ...draft, privacyPolicy: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Refund &amp; Return Policy
              </label>
              <textarea
                rows={2}
                value={draft.refundPolicy}
                onChange={(e) => setDraft({ ...draft, refundPolicy: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-xs"
              />
            </div>
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-[#76546A] px-6 py-2.5 text-xs font-medium text-white hover:bg-[#5E4154]"
            >
              {saving ? 'Saving Settings...' : 'Save Website Settings'}
            </button>
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border border-[#EBDCE1] bg-white p-6">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#30262B]">
              Social Media &amp; Contact Settings
            </h2>
            <p className="mt-1 text-xs text-[#5C4A54]">
              Manage the live WhatsApp chat number, prefilled inquiry message, and Instagram profile shown across the storefront, floating button, footer, and product pages.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="settings-whatsapp-phone"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
              >
                WhatsApp Phone Number
              </label>
              <input
                id="settings-whatsapp-phone"
                type="text"
                value={draft.whatsappBusinessNumber}
                onChange={(e) =>
                  setDraft({ ...draft, whatsappBusinessNumber: e.target.value })
                }
                placeholder="923275443502 or 03275443502"
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
              />
              <p className="mt-1 text-[11px] text-[#5C4A54]">
                Normalized automatically to international format without leading zero (e.g. 923275443502).
              </p>
            </div>

            <div>
              <label
                htmlFor="settings-whatsapp-display"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
              >
                Contact Display Number
              </label>
              <input
                id="settings-whatsapp-display"
                type="text"
                value={draft.whatsappDisplayNumber}
                onChange={(e) =>
                  setDraft({ ...draft, whatsappDisplayNumber: e.target.value })
                }
                placeholder="03275443502"
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="settings-instagram-url"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
              >
                Instagram Profile URL
              </label>
              <input
                id="settings-instagram-url"
                type="url"
                value={draft.instagramUrl}
                onChange={(e) => setDraft({ ...draft, instagramUrl: e.target.value })}
                placeholder="https://www.instagram.com/fizah.knits/"
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="settings-instagram-handle"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
              >
                Instagram Display Username
              </label>
              <input
                id="settings-instagram-handle"
                type="text"
                value={draft.instagramHandle}
                onChange={(e) =>
                  setDraft({ ...draft, instagramHandle: e.target.value })
                }
                placeholder="@fizah.knits"
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="settings-whatsapp-message"
              className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]"
            >
              WhatsApp Prefilled Message
            </label>
            <textarea
              id="settings-whatsapp-message"
              rows={2}
              value={draft.whatsappDefaultMessage || ''}
              onChange={(e) =>
                setDraft({ ...draft, whatsappDefaultMessage: e.target.value })
              }
              placeholder="Hello FIZAH.KNITS! I would like to know more about your crochet products."
              className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#76546A] px-6 py-2.5 text-xs font-medium text-white hover:bg-[#5E4154]"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{saving ? 'Saving Contact Settings...' : 'Save Contact & Social Settings'}</span>
            </button>
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border border-[#EBDCE1] bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#30262B]">
                Bank Transfer Payment Option
              </h2>
              <p className="text-xs text-[#5C4A54]">
                Enable Bank Transfer at checkout alongside Cash on Delivery when bank account details are filled in.
              </p>
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#30262B]">
              <input
                type="checkbox"
                checked={Boolean(draft.bankTransferEnabled)}
                onChange={(e) => setDraft({ ...draft, bankTransferEnabled: e.target.checked })}
                className="h-4 w-4 accent-[#76546A]"
              />
              <span>Enable Bank Transfer at Checkout</span>
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Bank Name
              </label>
              <input
                type="text"
                value={draft.bankName || ''}
                onChange={(e) => setDraft({ ...draft, bankName: e.target.value })}
                placeholder="e.g. Meezan Bank / SadaPay"
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Account Title
              </label>
              <input
                type="text"
                value={draft.bankAccountTitle || ''}
                onChange={(e) => setDraft({ ...draft, bankAccountTitle: e.target.value })}
                placeholder="Account holder name"
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                Account Number
              </label>
              <input
                type="text"
                value={draft.bankAccountNumber || ''}
                onChange={(e) => setDraft({ ...draft, bankAccountNumber: e.target.value })}
                placeholder="Bank account number"
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                IBAN (Optional)
              </label>
              <input
                type="text"
                value={draft.bankIban || ''}
                onChange={(e) => setDraft({ ...draft, bankIban: e.target.value })}
                placeholder="PK..."
                className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
              Customer Transfer Instructions
            </label>
            <textarea
              rows={2}
              value={draft.bankInstructions || ''}
              onChange={(e) => setDraft({ ...draft, bankInstructions: e.target.value })}
              className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-xs"
            />
          </div>
          <div>
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-[#76546A] px-6 py-2.5 text-xs font-medium text-white hover:bg-[#5E4154]"
            >
              {saving ? 'Saving Settings...' : 'Save Website Settings'}
            </button>
          </div>
        </div>
      </form>
    );
  }

  // Admin Profile & Activity Logs
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="space-y-5 rounded-2xl border border-[#EBDCE1] bg-white p-6">
        <div className="flex items-center gap-3">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5E6EA] text-[#76546A]">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#30262B]">
              {adminUser.name}
            </h2>
            <p className="text-xs text-[#5C4A54]">
              {adminUser.email} · Role: {adminUser.role}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-[#EBDCE1] bg-[#FFF9F3] p-4 text-xs text-[#30262B]">
          <p>
            <strong>Database Engine:</strong>{' '}
            {systemStatus.databaseEngine === 'mongodb'
              ? 'MongoDB Atlas (Mongoose)'
              : 'Local SQLite (set MONGODB_URI in Secrets for Atlas)'}
          </p>
          <p className="mt-1">
            <strong>Cloudinary Media:</strong>{' '}
            {systemStatus.cloudinaryConfigured ? 'Configured' : 'Pending Secrets'}
          </p>
          {adminUser.lastLoginAt && (
            <p className="mt-1">
              <strong>Last Sign-In:</strong> {new Date(adminUser.lastLoginAt).toLocaleString()}
            </p>
          )}
        </div>

        <form onSubmit={handleChangePassword} className="space-y-3 border-t border-[#F5E6EA] pt-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#76546A]">
            Change Admin Password
          </h3>
          {passMsg && (
            <p className="rounded-lg bg-[#F5E6EA] px-3 py-2 text-xs text-[#30262B]">{passMsg}</p>
          )}
          <input
            type="password"
            value={currPass}
            onChange={(e) => setCurrPass(e.target.value)}
            placeholder="Current password"
            required
            className="w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
          />
          <input
            type="password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
            placeholder="New password (min 8 chars)"
            required
            className="w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
          />
          <input
            type="password"
            value={confirmPass}
            onChange={(e) => setConfirmPass(e.target.value)}
            placeholder="Confirm new password"
            required
            className="w-full rounded-xl border border-[#DFD2D7] bg-[#FFF9F3] px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-full bg-[#76546A] px-5 py-2 text-xs font-medium text-white hover:bg-[#5E4154]"
          >
            Update Password
          </button>
        </form>
      </div>

      <div className="rounded-2xl border border-[#EBDCE1] bg-white p-6">
        <h2 className="font-display text-2xl font-semibold text-[#30262B]">
          Admin Activity Audit Log
        </h2>
        <ul className="mt-4 max-h-[420px] divide-y divide-[#F5E6EA] overflow-y-auto text-xs">
          {activityLogs.length === 0 ? (
            <li className="py-8 text-center text-[#5C4A54]">No admin activity logged yet.</li>
          ) : (
            activityLogs.map((log) => (
              <li key={log.id} className="py-2.5">
                <div className="flex justify-between font-medium text-[#30262B]">
                  <span>{log.action}</span>
                  <span className="text-[#5C4A54]">{log.createdAt.slice(0, 19).replace('T', ' ')}</span>
                </div>
                <p className="text-[#5C4A54]">
                  {log.adminEmail}
                  {log.recordId ? ` · #${log.recordId}` : ''}
                  {log.metadata ? ` · ${log.metadata}` : ''}
                </p>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
