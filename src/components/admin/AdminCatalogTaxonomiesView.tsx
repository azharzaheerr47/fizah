import { useState } from 'react';
import { Pencil, Plus, Trash2, Upload, X } from 'lucide-react';
import type { CategoryRecord, CollectionRecord } from '../../types/shop';
import { adminFetch, uploadAdminMediaFile } from './adminApi';

interface AdminCatalogTaxonomiesViewProps {
  mode: 'categories' | 'collections';
  categories: CategoryRecord[];
  collections: CollectionRecord[];
  onRefresh: () => Promise<void>;
}

export function AdminCatalogTaxonomiesView({
  mode,
  categories,
  collections,
  onRefresh,
}: AdminCatalogTaxonomiesViewProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [subtitleOrDesc, setSubtitleOrDesc] = useState('');
  const [accentHex, setAccentHex] = useState('#C58F9D');
  const [imageUrl, setImageUrl] = useState('');
  const [visible, setVisible] = useState(true);
  const [sortOrder, setSortOrder] = useState('0');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openCreate = () => {
    setEditingId(null);
    setName('');
    setSlug('');
    setSubtitleOrDesc('');
    setAccentHex(mode === 'categories' ? '#C58F9D' : '#DCD2F0');
    setImageUrl('');
    setVisible(true);
    setSortOrder(String(mode === 'categories' ? categories.length : collections.length));
    setError(null);
    setModalOpen(true);
  };

  const openEditCategory = (c: CategoryRecord) => {
    setEditingId(c.id);
    setName(c.name);
    setSlug(c.slug);
    setSubtitleOrDesc(c.subtitle);
    setAccentHex(c.accentHex);
    setImageUrl(c.image || '');
    setVisible(c.visible);
    setSortOrder(String(c.sortOrder));
    setError(null);
    setModalOpen(true);
  };

  const openEditCollection = (c: CollectionRecord) => {
    setEditingId(c.id);
    setName(c.name);
    setSlug(c.slug);
    setSubtitleOrDesc(c.description);
    setAccentHex(c.accentHex);
    setImageUrl(c.coverImage || '');
    setVisible(c.visible);
    setSortOrder(String(c.sortOrder));
    setError(null);
    setModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const res = await uploadAdminMediaFile(file, mode, name || file.name);
      if (!res.ok || !res.asset) {
        setError(res.error || 'Image upload failed.');
        return;
      }
      setImageUrl(res.asset.url);
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Name is required.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const endpoint =
        mode === 'categories' ? '/api/admin/categories' : '/api/admin/collections';
      const body =
        mode === 'categories'
          ? {
              id: editingId || undefined,
              name: name.trim(),
              slug: slug.trim() || undefined,
              subtitle: subtitleOrDesc.trim(),
              accentHex,
              image: imageUrl.trim() || undefined,
              visible,
              sortOrder: Number(sortOrder) || 0,
            }
          : {
              id: editingId || undefined,
              name: name.trim(),
              slug: slug.trim() || undefined,
              description: subtitleOrDesc.trim(),
              accentHex,
              coverImage: imageUrl.trim() || undefined,
              visible,
              sortOrder: Number(sortOrder) || 0,
            };

      const { ok, data } = await adminFetch<{ error?: string }>(endpoint, {
        method: 'POST',
        body: JSON.stringify(body),
      });
      if (!ok) {
        setError(data.error || 'Could not save entry.');
        return;
      }
      setModalOpen(false);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const endpoint =
      mode === 'categories'
        ? `/api/admin/categories/${encodeURIComponent(id)}`
        : `/api/admin/collections/${encodeURIComponent(id)}`;
    const { ok } = await adminFetch(endpoint, { method: 'DELETE' });
    if (ok) await onRefresh();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-2xl border border-[#EBDCE1] bg-white p-4">
        <p className="text-sm text-[#5C4A54]">
          {mode === 'categories'
            ? `Manage boutique product categories (${categories.length})`
            : `Organize seasonal and featured crochet collections (${collections.length})`}
        </p>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#76546A] px-5 py-2 text-xs font-medium text-white hover:bg-[#5E4154]"
        >
          <Plus className="h-4 w-4" />
          <span>{mode === 'categories' ? 'Add Category' : 'Add Collection'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mode === 'categories'
          ? categories.map((cat) => (
              <div
                key={cat.id}
                className="flex flex-col justify-between rounded-2xl border border-[#EBDCE1] bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-block h-3.5 w-3.5 rounded-full border border-[#DFD2D7]"
                      style={{ backgroundColor: cat.accentHex }}
                    />
                    <span className="text-[11px] font-medium text-[#76546A]">
                      {cat.visible ? 'Visible' : 'Hidden'} · #{cat.sortOrder}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#30262B]">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#5C4A54]">{cat.subtitle}</p>
                </div>
                <div className="mt-4 flex justify-end gap-2 border-t border-[#F5E6EA] pt-3">
                  <button
                    type="button"
                    onClick={() => openEditCategory(cat)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#DFD2D7] px-3 py-1.5 text-xs text-[#30262B] hover:bg-[#F5E6EA]"
                  >
                    <Pencil className="h-3 w-3" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(cat.id)}
                    aria-label={`Delete ${cat.name}`}
                    className="inline-flex items-center gap-1 rounded-full border border-[#DFD2D7] px-3 py-1.5 text-xs text-[#9E455B] hover:bg-[#F5E6EA]"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))
          : collections.map((col) => (
              <div
                key={col.id}
                className="flex flex-col justify-between rounded-2xl border border-[#EBDCE1] bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-block h-3.5 w-3.5 rounded-full border border-[#DFD2D7]"
                      style={{ backgroundColor: col.accentHex }}
                    />
                    <span className="text-[11px] font-medium text-[#76546A]">
                      {col.visible ? 'Visible' : 'Hidden'} · #{col.sortOrder}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#30262B]">
                    {col.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#5C4A54]">{col.description}</p>
                </div>
                <div className="mt-4 flex justify-end gap-2 border-t border-[#F5E6EA] pt-3">
                  <button
                    type="button"
                    onClick={() => openEditCollection(col)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#DFD2D7] px-3 py-1.5 text-xs text-[#30262B] hover:bg-[#F5E6EA]"
                  >
                    <Pencil className="h-3 w-3" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(col.id)}
                    aria-label={`Delete ${col.name}`}
                    className="inline-flex items-center gap-1 rounded-full border border-[#DFD2D7] px-3 py-1.5 text-xs text-[#9E455B] hover:bg-[#F5E6EA]"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#30262B]/40 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#EBDCE1] bg-[#FFF9F3] p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#EBDCE1] pb-3">
              <h2 className="font-display text-2xl font-semibold text-[#30262B]">
                {editingId ? 'Edit' : 'New'} {mode === 'categories' ? 'Category' : 'Collection'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5C4A54] hover:bg-[#F5E6EA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="mt-4 space-y-3.5">
              {error && (
                <div className="rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-3 py-2 text-xs text-[#30262B]">
                  {error}
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                  Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-sm text-[#30262B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                  {mode === 'categories' ? 'Subtitle' : 'Description'}
                </label>
                <textarea
                  rows={2}
                  value={subtitleOrDesc}
                  onChange={(e) => setSubtitleOrDesc(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-sm text-[#30262B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                  Image URL or Cloudinary Upload
                </label>
                <div className="mt-1 flex gap-2">
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://..."
                    className="flex-1 rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-xs text-[#30262B]"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-3 py-2 text-xs font-medium text-[#76546A]">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{uploading ? '...' : 'Upload'}</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="sr-only" />
                  </label>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Accent
                  </label>
                  <input
                    type="color"
                    value={accentHex}
                    onChange={(e) => setAccentHex(e.target.value)}
                    className="mt-1 h-9 w-full rounded-lg border border-[#DFD2D7] bg-white p-1"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Sort Order
                  </label>
                  <input
                    type="number"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-sm text-[#30262B]"
                  />
                </div>
                <div className="flex items-end pb-2">
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-[#30262B]">
                    <input
                      type="checkbox"
                      checked={visible}
                      onChange={(e) => setVisible(e.target.checked)}
                      className="h-4 w-4 accent-[#76546A]"
                    />
                    <span>Visible</span>
                  </label>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-[#DFD2D7] bg-white px-4 py-2 text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-full bg-[#76546A] px-5 py-2 text-xs font-medium text-white hover:bg-[#5E4154]"
                >
                  {saving ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
