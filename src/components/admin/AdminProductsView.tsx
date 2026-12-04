import { useState } from 'react';
import { Pencil, Plus, Trash2, Upload, X } from 'lucide-react';
import type {
  CategoryRecord,
  CollectionRecord,
  CrochetMotif,
  Product,
  YarnColor,
} from '../../types/shop';
import { formatPKR, getEffectiveProductPrice } from '../../utils/shopLogic';
import { adminFetch, uploadAdminMediaFile } from './adminApi';

interface AdminProductsViewProps {
  products: Product[];
  categories: CategoryRecord[];
  collections: CollectionRecord[];
  onRefresh: () => Promise<void>;
}

const MOTIF_OPTIONS: CrochetMotif[] = [
  'daisy-tote',
  'granny-bag',
  'shoulder-bag',
  'coquette-bag',
  'cardigan',
  'sweater',
  'crop-top',
  'tulip-bouquet',
  'sunflower',
  'rose',
  'hair-bow',
  'scrunchie',
  'bucket-hat',
  'gloves',
  'teddy-bear',
  'bunny',
  'duck',
  'cushion',
  'coaster',
  'blanket',
];

export function AdminProductsView({
  products,
  categories,
  collections,
  onRefresh,
}: AdminProductsViewProps) {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);

  // Form fields
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [category, setCategory] = useState('bags');
  const [collection, setCollection] = useState('crochet-bags');
  const [price, setPrice] = useState('2500');
  const [discountPrice, setDiscountPrice] = useState('');
  const [stockQty, setStockQty] = useState('12');
  const [lowStockThreshold, setLowStockThreshold] = useState('3');
  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  const [preparationTime, setPreparationTime] = useState('3–5 business days');
  const [yarnMaterial, setYarnMaterial] = useState('100% Combed Milk Cotton');
  const [careInstructions, setCareInstructions] = useState('Hand wash cold; dry flat.');
  const [dimensions, setDimensions] = useState('');
  const [motif, setMotif] = useState<CrochetMotif>('daisy-tote');
  const [primaryImage, setPrimaryImage] = useState('');
  const [extraImagesText, setExtraImagesText] = useState('');
  const [sizesText, setSizesText] = useState('Standard');
  const [tagsText, setTagsText] = useState('');
  const [colors, setColors] = useState<YarnColor[]>([
    { name: 'Dusty Rose', hex: '#C58F9D' },
    { name: 'Lavender', hex: '#DCD2F0' },
  ]);
  const [isFeatured, setIsFeatured] = useState(false);
  const [isBestSeller, setIsBestSeller] = useState(false);
  const [isNewArrival, setIsNewArrival] = useState(true);
  const [published, setPublished] = useState(true);

  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const filtered = products.filter((p) => {
    if (catFilter !== 'all' && p.category !== catFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      (p.sku || '').toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q)
    );
  });

  const openCreate = () => {
    setEditing(null);
    setName('');
    setSku('');
    setCategory(categories[0]?.id || 'bags');
    setCollection(collections[0]?.id || 'crochet-bags');
    setPrice('2500');
    setDiscountPrice('');
    setStockQty('12');
    setLowStockThreshold('3');
    setShortDescription('');
    setDescription('');
    setPreparationTime('3–5 business days');
    setYarnMaterial('100% Combed Milk Cotton');
    setCareInstructions('Hand wash cold; dry flat.');
    setDimensions('');
    setMotif('daisy-tote');
    setPrimaryImage('');
    setExtraImagesText('');
    setSizesText('Standard');
    setTagsText('');
    setColors([
      { name: 'Dusty Rose', hex: '#C58F9D' },
      { name: 'Lavender Mist', hex: '#DCD2F0' },
    ]);
    setIsFeatured(false);
    setIsBestSeller(false);
    setIsNewArrival(true);
    setPublished(true);
    setFormError(null);
    setModalOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditing(p);
    setName(p.name);
    setSku(p.sku || '');
    setCategory(p.category);
    setCollection(p.collection);
    setPrice(String(p.price));
    setDiscountPrice(p.discountPrice ? String(p.discountPrice) : '');
    setStockQty(String(p.stockQty ?? 12));
    setLowStockThreshold(String(p.lowStockThreshold ?? 3));
    setShortDescription(p.shortDescription);
    setDescription(p.description);
    setPreparationTime(p.preparationTime);
    setYarnMaterial(p.yarnMaterial);
    setCareInstructions(p.careInstructions);
    setDimensions(p.dimensions || '');
    setMotif(p.motif);
    setPrimaryImage(p.primaryImage || '');
    setExtraImagesText((p.galleryImages || []).map((g) => g.url).join('\n'));
    setSizesText((p.sizes || ['One Size']).join(', '));
    setTagsText((p.tags || []).join(', '));
    setColors(p.colors.length > 0 ? p.colors : [{ name: 'Dusty Rose', hex: '#C58F9D' }]);
    setIsFeatured(Boolean(p.isFeatured));
    setIsBestSeller(Boolean(p.isBestSeller));
    setIsNewArrival(Boolean(p.isNewArrival));
    setPublished(p.published !== false);
    setFormError(null);
    setModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setFormError(null);
    try {
      const res = await uploadAdminMediaFile(file, 'products', name || file.name);
      if (!res.ok || !res.asset) {
        setFormError(res.error || 'Could not upload image.');
        return;
      }
      if (!primaryImage) {
        setPrimaryImage(res.asset.url);
      } else {
        setExtraImagesText((prev) =>
          prev.trim() ? `${prev.trim()}\n${res.asset!.url}` : res.asset!.url
        );
      }
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const numPrice = Number(price);
    const numDiscount = discountPrice.trim() ? Number(discountPrice) : undefined;
    if (!name.trim() || !Number.isFinite(numPrice) || numPrice < 100 || !shortDescription.trim()) {
      setFormError('Product name, regular PKR price (>= 100), and short description are required.');
      return;
    }
    if (numDiscount !== undefined && (!Number.isFinite(numDiscount) || numDiscount <= 0 || numDiscount >= numPrice)) {
      setFormError('Discount price must be lower than the regular price.');
      return;
    }

    const catObj = categories.find((c) => c.id === category);
    const colObj = collections.find((c) => c.id === collection);
    const galleryImages = extraImagesText
      .split('\n')
      .map((u) => u.trim())
      .filter(Boolean)
      .map((url) => ({ url }));

    const payload = {
      name: name.trim(),
      sku: sku.trim() || undefined,
      category,
      categoryLabel: catObj?.name || 'Crochet Pieces',
      collection,
      collectionLabel: colObj?.name || 'Boutique Collection',
      price: Math.round(numPrice),
      discountPrice: numDiscount ? Math.round(numDiscount) : null,
      stockQty: Math.max(0, Math.round(Number(stockQty) || 0)),
      lowStockThreshold: Math.max(0, Math.round(Number(lowStockThreshold) || 3)),
      shortDescription: shortDescription.trim(),
      description: description.trim() || shortDescription.trim(),
      preparationTime: preparationTime.trim(),
      yarnMaterial: yarnMaterial.trim(),
      careInstructions: careInstructions.trim(),
      dimensions: dimensions.trim() || undefined,
      motif,
      primaryImage: primaryImage.trim() || undefined,
      galleryImages,
      sizes: sizesText.split(',').map((s) => s.trim()).filter(Boolean),
      tags: tagsText.split(',').map((s) => s.trim()).filter(Boolean),
      colors,
      isFeatured,
      isBestSeller,
      isNewArrival,
      published,
      inStock: Math.round(Number(stockQty) || 0) > 0,
    };

    setSaving(true);
    try {
      const url = editing
        ? `/api/admin/products/${encodeURIComponent(editing.id)}`
        : '/api/admin/products';
      const method = editing ? 'PUT' : 'POST';
      const { ok, data } = await adminFetch<{ error?: string }>(url, {
        method,
        body: JSON.stringify(payload),
      });
      if (!ok) {
        setFormError(data.error || 'Could not save product.');
        return;
      }
      setModalOpen(false);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const { ok } = await adminFetch(`/api/admin/products/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (ok) {
      setSelectedIds((prev) => prev.filter((x) => x !== id));
      await onRefresh();
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    const { ok } = await adminFetch('/api/admin/products/bulk-delete', {
      method: 'POST',
      body: JSON.stringify({ ids: selectedIds }),
    });
    if (ok) {
      setSelectedIds([]);
      await onRefresh();
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EBDCE1] bg-white p-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products or SKU..."
            aria-label="Search products"
            className="w-56 rounded-full border border-[#DFD2D7] bg-[#FFF9F3] px-4 py-2 text-sm text-[#30262B]"
          />
          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            aria-label="Filter by category"
            className="rounded-full border border-[#DFD2D7] bg-[#FFF9F3] px-3.5 py-2 text-xs font-medium text-[#30262B]"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          {selectedIds.length > 0 && (
            <button
              type="button"
              onClick={() => void handleBulkDelete()}
              className="rounded-full bg-[#9E455B] px-4 py-2 text-xs font-medium text-white hover:opacity-90"
            >
              Delete Selected ({selectedIds.length})
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#76546A] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#5E4154]"
        >
          <Plus className="h-4 w-4" />
          <span>Add Product</span>
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#EBDCE1] bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#EBDCE1] bg-[#F5E6EA]/60 text-xs uppercase tracking-wider text-[#5C4A54]">
            <tr>
              <th className="px-4 py-3">
                <input
                  type="checkbox"
                  aria-label="Select all filtered products"
                  checked={filtered.length > 0 && filtered.every((p) => selectedIds.includes(p.id))}
                  onChange={(e) =>
                    setSelectedIds(e.target.checked ? filtered.map((p) => p.id) : [])
                  }
                  className="h-4 w-4 accent-[#76546A]"
                />
              </th>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Visibility</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F5E6EA]">
            {filtered.map((p) => {
              const eff = getEffectiveProductPrice(p);
              const qty = p.stockQty ?? 12;
              return (
                <tr key={p.id} className="hover:bg-[#FFF9F3]">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      aria-label={`Select ${p.name}`}
                      checked={selectedIds.includes(p.id)}
                      onChange={() => toggleSelect(p.id)}
                      className="h-4 w-4 accent-[#76546A]"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-[#30262B]">{p.name}</p>
                    <p className="text-[11px] text-[#5C4A54]">{p.sku || p.id}</p>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#5C4A54]">{p.categoryLabel}</td>
                  <td className="px-4 py-3 font-semibold tabular-nums text-[#30262B]">
                    {formatPKR(eff)}
                    {eff < p.price && (
                      <span className="ml-1.5 text-xs font-normal text-[#8A7580] line-through">
                        {formatPKR(p.price)}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs tabular-nums">
                    <span
                      className={
                        qty <= 0
                          ? 'font-semibold text-[#9E455B]'
                          : qty <= (p.lowStockThreshold ?? 3)
                          ? 'font-semibold text-[#B45309]'
                          : 'text-[#30262B]'
                      }
                    >
                      {qty} pcs
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#76546A]">
                    {p.published === false ? 'Draft' : 'Published'}
                    {p.isBestSeller ? ' · Best Seller' : ''}
                    {p.isNewArrival ? ' · New' : ''}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        aria-label={`Edit ${p.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DFD2D7] text-[#30262B] hover:bg-[#F5E6EA]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDelete(p.id)}
                        aria-label={`Delete ${p.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DFD2D7] text-[#9E455B] hover:bg-[#F5E6EA]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#30262B]/40 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={editing ? 'Edit Product' : 'Add Product'}
        >
          <div className="my-8 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#EBDCE1] bg-[#FFF9F3] p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#EBDCE1] pb-4">
              <h2 className="font-display text-2xl font-semibold text-[#30262B]">
                {editing ? `Edit: ${editing.name}` : 'Create Crochet Product'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5C4A54] hover:bg-[#F5E6EA]"
                aria-label="Close product modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              {formError && (
                <div className="rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-3.5 py-2 text-xs text-[#30262B]">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label htmlFor="p-name" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Product Name *
                  </label>
                  <input
                    id="p-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3.5 py-2 text-sm text-[#30262B]"
                  />
                </div>
                <div>
                  <label htmlFor="p-sku" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                    SKU
                  </label>
                  <input
                    id="p-sku"
                    type="text"
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    placeholder="FK-BAG-01"
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3.5 py-2 text-sm text-[#30262B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="p-cat" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Category
                  </label>
                  <select
                    id="p-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-sm text-[#30262B]"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="p-col" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Collection
                  </label>
                  <select
                    id="p-col"
                    value={collection}
                    onChange={(e) => setCollection(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-sm text-[#30262B]"
                  >
                    {collections.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="p-motif" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Artwork Motif
                  </label>
                  <select
                    id="p-motif"
                    value={motif}
                    onChange={(e) => setMotif(e.target.value as CrochetMotif)}
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-sm text-[#30262B]"
                  >
                    {MOTIF_OPTIONS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div>
                  <label htmlFor="p-price" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Regular Price (PKR) *
                  </label>
                  <input
                    id="p-price"
                    type="number"
                    min={100}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-sm tabular-nums text-[#30262B]"
                  />
                </div>
                <div>
                  <label htmlFor="p-discount" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Sale Price (PKR)
                  </label>
                  <input
                    id="p-discount"
                    type="number"
                    min={0}
                    value={discountPrice}
                    onChange={(e) => setDiscountPrice(e.target.value)}
                    placeholder="Optional"
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-sm tabular-nums text-[#30262B]"
                  />
                </div>
                <div>
                  <label htmlFor="p-stock" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Stock Qty
                  </label>
                  <input
                    id="p-stock"
                    type="number"
                    min={0}
                    value={stockQty}
                    onChange={(e) => setStockQty(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-sm tabular-nums text-[#30262B]"
                  />
                </div>
                <div>
                  <label htmlFor="p-thresh" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Low Alert
                  </label>
                  <input
                    id="p-thresh"
                    type="number"
                    min={0}
                    value={lowStockThreshold}
                    onChange={(e) => setLowStockThreshold(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-sm tabular-nums text-[#30262B]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="p-short" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                  Short Description *
                </label>
                <input
                  id="p-short"
                  type="text"
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  required
                  className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3.5 py-2 text-sm text-[#30262B]"
                />
              </div>

              <div>
                <label htmlFor="p-desc" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                  Full Description
                </label>
                <textarea
                  id="p-desc"
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3.5 py-2 text-sm text-[#30262B]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="p-primary-img" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Primary Image URL (or Upload to Cloudinary)
                  </label>
                  <div className="mt-1 flex gap-2">
                    <input
                      id="p-primary-img"
                      type="text"
                      value={primaryImage}
                      onChange={(e) => setPrimaryImage(e.target.value)}
                      placeholder="https://res.cloudinary.com/..."
                      className="flex-1 rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-xs text-[#30262B]"
                    />
                    <label className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#C58F9D] bg-[#F5E6EA] px-3 py-2 text-xs font-medium text-[#76546A] hover:bg-[#C58F9D] hover:text-white">
                      <Upload className="h-3.5 w-3.5" />
                      <span>{uploading ? '...' : 'Upload'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>
                <div>
                  <label htmlFor="p-sizes" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Sizes (comma-separated)
                  </label>
                  <input
                    id="p-sizes"
                    type="text"
                    value={sizesText}
                    onChange={(e) => setSizesText(e.target.value)}
                    placeholder="Small, Medium, Large"
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-xs text-[#30262B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="p-prep" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Prep Time
                  </label>
                  <input
                    id="p-prep"
                    type="text"
                    value={preparationTime}
                    onChange={(e) => setPreparationTime(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-xs text-[#30262B]"
                  />
                </div>
                <div>
                  <label htmlFor="p-yarn" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Yarn Material
                  </label>
                  <input
                    id="p-yarn"
                    type="text"
                    value={yarnMaterial}
                    onChange={(e) => setYarnMaterial(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-xs text-[#30262B]"
                  />
                </div>
                <div>
                  <label htmlFor="p-tags" className="block text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Tags (comma-separated)
                  </label>
                  <input
                    id="p-tags"
                    type="text"
                    value={tagsText}
                    onChange={(e) => setTagsText(e.target.value)}
                    placeholder="pastel, gift, daisy"
                    className="mt-1 w-full rounded-xl border border-[#DFD2D7] bg-white px-3 py-2 text-xs text-[#30262B]"
                  />
                </div>
              </div>

              {/* Yarn Colors */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5C4A54]">
                    Yarn Colors
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setColors((prev) => [...prev, { name: 'Warm Cream', hex: '#FFF9F3' }])
                    }
                    className="text-xs font-medium text-[#76546A] hover:underline"
                  >
                    + Add Color
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {colors.map((c, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-1.5 rounded-xl border border-[#DFD2D7] bg-white px-2.5 py-1.5"
                    >
                      <input
                        type="color"
                        value={c.hex}
                        aria-label={`Color picker ${idx + 1}`}
                        onChange={(e) =>
                          setColors((prev) =>
                            prev.map((item, i) => (i === idx ? { ...item, hex: e.target.value } : item))
                          )
                        }
                        className="h-5 w-6 cursor-pointer border-0 bg-transparent"
                      />
                      <input
                        type="text"
                        value={c.name}
                        aria-label={`Color name ${idx + 1}`}
                        onChange={(e) =>
                          setColors((prev) =>
                            prev.map((item, i) => (i === idx ? { ...item, name: e.target.value } : item))
                          )
                        }
                        className="w-24 text-xs text-[#30262B] focus:outline-none"
                      />
                      {colors.length > 1 && (
                        <button
                          type="button"
                          onClick={() => setColors((prev) => prev.filter((_, i) => i !== idx))}
                          aria-label="Remove color"
                          className="text-xs text-[#9E455B]"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-5 pt-1 text-xs font-medium text-[#30262B]">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={published}
                    onChange={(e) => setPublished(e.target.checked)}
                    className="h-4 w-4 accent-[#76546A]"
                  />
                  <span>Published</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="h-4 w-4 accent-[#76546A]"
                  />
                  <span>Featured</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isBestSeller}
                    onChange={(e) => setIsBestSeller(e.target.checked)}
                    className="h-4 w-4 accent-[#76546A]"
                  />
                  <span>Best Seller</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isNewArrival}
                    onChange={(e) => setIsNewArrival(e.target.checked)}
                    className="h-4 w-4 accent-[#76546A]"
                  />
                  <span>New Arrival</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-[#DFD2D7] bg-white px-5 py-2 text-xs font-medium text-[#30262B]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-full bg-[#76546A] px-6 py-2 text-xs font-medium text-white hover:bg-[#5E4154] disabled:opacity-60"
                >
                  {saving ? 'Saving...' : editing ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
