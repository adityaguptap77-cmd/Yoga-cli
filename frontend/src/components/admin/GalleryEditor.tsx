'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { adminFetch } from '@/lib/admin-api';
import type { GalleryItem } from '@/lib/types';
import { useAdmin } from './AdminProvider';

const CATEGORIES: GalleryItem['category'][] = ['Yoga Therapy', 'Sound Healing', 'Workshops', 'Sanctuary'];

interface Form {
  title: string;
  caption: string;
  category: GalleryItem['category'];
  alt: string;
  wide: boolean;
  status: 'draft' | 'published';
  sort_order: string;
}

const EMPTY: Form = {
  title: '',
  caption: '',
  category: 'Sanctuary',
  alt: '',
  wide: false,
  status: 'published',
  sort_order: '0',
};

export default function GalleryEditor({ id }: { id?: number }) {
  const router = useRouter();
  const { flash } = useAdmin();
  const isNew = id === undefined;
  const [form, setForm] = useState<Form>(EMPTY);
  const [imageUrl, setImageUrl] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [removeImage, setRemoveImage] = useState(false);
  const [loaded, setLoaded] = useState(isNew);
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const fileInput = useRef<HTMLInputElement | null>(null);
  const objectUrl = useRef('');

  useEffect(() => {
    document.title = `${isNew ? 'Add gallery photo' : 'Edit gallery photo'} | Admin`;
    if (isNew) return;
    adminFetch<{ item: GalleryItem }>(`/gallery/${id}`).then((r) => {
      if (!r.ok) {
        flash(r.data.message || 'Could not load the gallery photo.', 'error');
        router.replace('/admin/gallery');
        return;
      }
      const item = (r.data as { item: GalleryItem }).item;
      setForm({
        title: item.title,
        caption: item.caption,
        category: item.category,
        alt: item.alt,
        wide: item.wide,
        status: item.status === 'draft' ? 'draft' : 'published',
        sort_order: String(item.sort_order ?? 0),
      });
      setImageUrl(item.image);
      setLoaded(true);
    });
  }, [flash, id, isNew, router]);

  useEffect(() => () => { if (objectUrl.current) URL.revokeObjectURL(objectUrl.current); }, []);

  useEffect(() => {
    if (!dirty) return;
    const handleBeforeUnload = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ''; };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [dirty]);

  const update = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setDirty(true);
  };

  const selectFile = (selected: File | null) => {
    if (!selected) return;
    if (selected.size > 3 * 1048576) {
      flash('That image is larger than 3 MB. Please choose a smaller file.', 'error');
      if (fileInput.current) fileInput.current.value = '';
      return;
    }
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
    objectUrl.current = URL.createObjectURL(selected);
    setFile(selected);
    setRemoveImage(false);
    setDirty(true);
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setErrors([]);
    const data = new FormData();
    data.append('title', form.title);
    data.append('caption', form.caption);
    data.append('category', form.category);
    data.append('alt', form.alt);
    data.append('wide', String(form.wide));
    data.append('status', form.status);
    data.append('sort_order', form.sort_order);
    if (file) data.append('image', file);
    if (removeImage && !file) data.append('remove_image', '1');

    const result = await adminFetch<{ item: GalleryItem }>(isNew ? '/gallery' : `/gallery/${id}`, {
      method: isNew ? 'POST' : 'PUT',
      body: data,
    });
    setBusy(false);
    if (!result.ok) {
      setErrors(result.data.errors?.length ? result.data.errors : [result.data.message || 'We could not save this gallery photo.']);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setDirty(false);
    flash(result.data.message || 'Gallery photo saved.');
    const item = (result.data as { item: GalleryItem }).item;
    if (isNew) {
      router.replace(`/admin/gallery/${item.id}/edit`);
      return;
    }
    setImageUrl(item.image);
    setFile(null);
    setRemoveImage(false);
    setForm((current) => ({ ...current, status: item.status === 'draft' ? 'draft' : 'published' }));
    if (fileInput.current) fileInput.current.value = '';
  };

  if (!loaded) return <p className="muted">Loading gallery photo…</p>;
  const preview = file ? objectUrl.current : removeImage ? '' : imageUrl;

  return (
    <>
      <div className="page-head">
        <div>
          <h1>{isNew ? 'Add gallery photo' : 'Edit gallery photo'}</h1>
          <p>Photo and details are saved to the gallery database record.</p>
        </div>
        <div className="actions">
          <Link className="btn btn-quiet" href="/admin/gallery">Back to gallery</Link>
        </div>
      </div>

      {errors.length ? <div className="error-box" role="alert"><ul>{errors.map((error, index) => <li key={index}>{error}</li>)}</ul></div> : null}

      <form onSubmit={submit}>
        <div className="editor">
          <div>
            <section className="panel">
              <div className="field">
                <label htmlFor="g-title">Photo title</label>
                <input id="g-title" type="text" maxLength={120} required value={form.title} onChange={(event) => update('title', event.target.value)} />
              </div>
              <div className="field">
                <label htmlFor="g-caption">Caption</label>
                <textarea id="g-caption" rows={4} maxLength={600} value={form.caption} onChange={(event) => update('caption', event.target.value)} />
              </div>
              <div className="grid-2">
                <div className="field">
                  <label htmlFor="g-category">Category</label>
                  <select id="g-category" value={form.category} onChange={(event) => update('category', event.target.value as GalleryItem['category'])}>
                    {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="g-order">Display order</label>
                  <input id="g-order" type="number" min="0" max="9999" step="1" value={form.sort_order} onChange={(event) => update('sort_order', event.target.value)} />
                </div>
              </div>
              <div className="field">
                <label htmlFor="g-alt">Image description (alt text)</label>
                <input id="g-alt" type="text" maxLength={200} required value={form.alt} onChange={(event) => update('alt', event.target.value)} />
              </div>
              <label className="check"><input type="checkbox" checked={form.wide} onChange={(event) => update('wide', event.target.checked)} /> Feature this as a wide photo</label>
            </section>
          </div>

          <aside>
            <section className="panel">
              <h2 style={{ marginBottom: '0.8rem' }}>Photo</h2>
              <div className="cover-preview">
                {preview ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={preview} alt="Gallery photo preview" /> : 'No photo selected'}
              </div>
              <div className="field">
                <label htmlFor="g-image">Upload photo <span className="hint">(JPG, PNG or WebP, up to 3 MB)</span></label>
                <input ref={fileInput} id="g-image" type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => selectFile(event.target.files?.[0] || null)} />
              </div>
              {imageUrl && !file ? <label className="check"><input type="checkbox" checked={removeImage} onChange={(event) => { setRemoveImage(event.target.checked); setDirty(true); }} /> Remove current photo</label> : null}
            </section>
            <section className="panel">
              <h2 style={{ marginBottom: '0.8rem' }}>Visibility</h2>
              <div className="field">
                <label htmlFor="g-status">Status</label>
                <select id="g-status" value={form.status} onChange={(event) => update('status', event.target.value as Form['status'])}>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
              <button className="btn btn-gold" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save gallery photo'}</button>
            </section>
          </aside>
        </div>
      </form>
    </>
  );
}
