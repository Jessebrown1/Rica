import { useMemo, useRef, useState } from 'react';
import { ImagePlus, X, Loader2 } from 'lucide-react';
import { ALL_CATEGORIES } from '../data/products';
import { resizeImage } from '../lib/image';

const NEW_CAT = '__new__';
const blank = {
  name: '',
  category: 'Home Items',
  price: '',
  priceNote: '',
  oldPrice: '',
  description: '',
  keywords: '',
  image: '',
  featured: false,
  popular: false,
  soldOut: false,
  hidden: false,
};

export default function ProductEditor({ db, product, allProducts, onClose, onSaved }) {
  const [form, setForm] = useState(() =>
    product
      ? {
          ...blank,
          ...product,
          price: String(product.price ?? ''),
          oldPrice: product.oldPrice != null ? String(product.oldPrice) : '',
          keywords: (product.keywords || []).join(', '),
        }
      : blank
  );
  const [newCat, setNewCat] = useState('');
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const fileRef = useRef(null);

  const categories = useMemo(
    () => [...new Set([...ALL_CATEGORIES.filter((c) => c !== 'All Products'), ...allProducts.map((p) => p.category)])],
    [allProducts]
  );
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy('image');
    setError('');
    try {
      const blob = await resizeImage(file);
      const url = await db.uploadImage(blob);
      setForm((f) => ({ ...f, image: url }));
    } catch (err) {
      setError(`Photo upload failed: ${err.message}`);
    } finally {
      setBusy('');
      e.target.value = '';
    }
  };

  const save = async (e) => {
    e.preventDefault();
    const category = form.category === NEW_CAT ? newCat.trim() : form.category;
    const price = Number(form.price);
    if (!form.name.trim()) return setError('Please add a product name.');
    if (!category) return setError('Please choose or type a category.');
    if (!(price > 0)) return setError('Please enter a price above 0.');
    if (!form.image) return setError('Please add a product photo.');
    const oldPrice = form.oldPrice ? Number(form.oldPrice) : undefined;

    setBusy('save');
    setError('');
    try {
      const saved = await db.saveProduct({
        ...(product || {}),
        name: form.name.trim(),
        category,
        price,
        priceNote: form.priceNote.trim() || undefined,
        oldPrice: oldPrice > price ? oldPrice : undefined,
        description: form.description.trim(),
        keywords: form.keywords.split(',').map((k) => k.trim()).filter(Boolean),
        image: form.image,
        imagePosition: product?.imagePosition,
        featured: form.featured,
        popular: form.popular,
        soldOut: form.soldOut,
        hidden: form.hidden,
      });
      onSaved(saved, !product);
    } catch (err) {
      setError(err.message || 'Could not save');
      setBusy('');
    }
  };

  return (
    <div className="modal-root">
      <div className="drawer-backdrop is-visible" onClick={onClose} />
      <form className="modal adm-editor" onSubmit={save} role="dialog" aria-modal="true" aria-label="Edit product">
        <div className="adm-editor__head">
          <h2>{product ? 'Edit product' : 'Add a product'}</h2>
          <button type="button" className="circle-btn circle-btn--grey circle-btn--sm" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="adm-editor__body">
          <button
            type="button"
            className={`adm-upload ${form.image ? 'has-image' : ''}`}
            onClick={() => fileRef.current?.click()}
            disabled={busy === 'image'}
          >
            {form.image && <img src={form.image} alt="" />}
            <span className="adm-upload__label">
              {busy === 'image' ? <Loader2 size={20} className="spin" /> : <ImagePlus size={20} />}
              {busy === 'image' ? 'Uploading…' : form.image ? 'Change photo' : 'Upload photo'}
            </span>
          </button>
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={onFile} />

          <div className="adm-fields">
            <label className="adm-field adm-field--full">
              <span>Product name *</span>
              <input value={form.name} onChange={set('name')} placeholder="e.g. Pink Electric Kettle" />
            </label>

            <label className="adm-field">
              <span>Category *</span>
              <select value={form.category} onChange={set('category')}>
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
                <option value={NEW_CAT}>+ New category…</option>
              </select>
            </label>
            {form.category === NEW_CAT && (
              <label className="adm-field">
                <span>New category name</span>
                <input value={newCat} onChange={(e) => setNewCat(e.target.value)} placeholder="e.g. Bedding" />
              </label>
            )}

            <label className="adm-field">
              <span>Price (GH₵) *</span>
              <input type="number" min="0" step="0.5" inputMode="decimal" value={form.price} onChange={set('price')} />
            </label>
            <label className="adm-field">
              <span>Price note</span>
              <input value={form.priceNote} onChange={set('priceNote')} placeholder="e.g. each" />
            </label>
            <label className="adm-field">
              <span>Old price (optional)</span>
              <input type="number" min="0" step="0.5" inputMode="decimal" value={form.oldPrice} onChange={set('oldPrice')} placeholder="Shows a sale badge" />
            </label>

            <label className="adm-field adm-field--full">
              <span>Description</span>
              <textarea rows={3} value={form.description} onChange={set('description')} />
            </label>
            <label className="adm-field adm-field--full">
              <span>Search words (comma separated)</span>
              <input value={form.keywords} onChange={set('keywords')} placeholder="kettle, tea, pink" />
            </label>
          </div>

          <div className="adm-toggles">
            <Toggle label="New Deals slider" checked={form.featured} onChange={set('featured')} />
            <Toggle label="Popular Items" checked={form.popular} onChange={set('popular')} />
            <Toggle label="Sold out" checked={form.soldOut} onChange={set('soldOut')} />
            <Toggle label="Hide from shop" checked={form.hidden} onChange={set('hidden')} />
          </div>

          {error && <p className="adm-error">{error}</p>}
        </div>

        <div className="adm-editor__foot">
          <button type="button" className="ghost-btn" onClick={onClose}>
            Cancel
          </button>
          <button className="dark-btn" disabled={!!busy}>
            {busy === 'save' ? 'Saving…' : product ? 'Save changes' : 'Add product'}
          </button>
        </div>
      </form>
    </div>
  );
}

function Toggle({ label, checked, onChange }) {
  return (
    <label className={`adm-toggle ${checked ? 'is-on' : ''}`}>
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="adm-toggle__track">
        <i />
      </span>
      {label}
    </label>
  );
}
