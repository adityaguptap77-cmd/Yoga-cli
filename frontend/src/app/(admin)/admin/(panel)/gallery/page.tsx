'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { adminFetch } from '@/lib/admin-api';
import type { GalleryItem } from '@/lib/types';
import { useAdmin } from '@/components/admin/AdminProvider';

export default function GalleryPage() {
  const { flash, confirm } = useAdmin();
  const [items, setItems] = useState<GalleryItem[] | null>(null);

  const load = useCallback(async () => {
    const result = await adminFetch<{ gallery: GalleryItem[] }>('/gallery');
    if (result.ok) setItems((result.data as { gallery: GalleryItem[] }).gallery);
    else flash(result.data.message || 'Could not load the gallery.', 'error');
  }, [flash]);

  useEffect(() => { document.title = 'Gallery | Admin'; void load(); }, [load]);

  const toggle = async (item: GalleryItem) => {
    const result = await adminFetch(`/gallery/${item.id}/toggle`, { method: 'POST' });
    flash(result.data.message || (result.ok ? 'Visibility updated.' : 'Could not change visibility.'), result.ok ? 'success' : 'error');
    if (result.ok) void load();
  };

  const remove = async (item: GalleryItem) => {
    if (!(await confirm({
      title: 'Delete this gallery photo?',
      text: `This permanently deletes “${item.title}” and its uploaded image.`,
      label: 'Delete photo',
      danger: true,
    }))) return;
    const result = await adminFetch(`/gallery/${item.id}`, { method: 'DELETE' });
    flash(result.data.message || (result.ok ? 'Gallery photo deleted.' : 'Could not delete the photo.'), result.ok ? 'success' : 'error');
    if (result.ok) void load();
  };

  return (
    <>
      <div className="page-head">
        <div><h1>Gallery</h1><p>Upload photos, edit their details, and choose which ones appear on the website.</p></div>
        <div className="actions"><Link className="btn btn-gold" href="/admin/gallery/new">Add photo</Link></div>
      </div>
      {items?.length ? (
        <div className="table-wrap">
          <table className="data stack-sm">
            <thead><tr><th>Photo</th><th>Category</th><th>Order</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td data-label="Photo" className="gallery-admin-photo">
                    {item.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={item.image} alt="" width={100} height={72} />
                    ) : (
                      <span className="muted small" style={{ float: 'left', width: 100, height: 72, marginRight: '0.75rem', borderRadius: 8, background: '#e5ece3', display: 'grid', placeItems: 'center' }}>No photo</span>
                    )}
                    <span><Link className="cell-title" href={`/admin/gallery/${item.id}/edit`}>{item.title}</Link><span className="muted small">{item.caption || item.alt}</span></span>
                  </td>
                  <td data-label="Category">{item.category}</td>
                  <td data-label="Order">{item.sort_order}</td>
                  <td data-label="Status"><span className={`badge badge-${item.status}`}>{item.status}</span></td>
                  <td><div className="actions">
                    <Link className="btn btn-quiet btn-sm" href={`/admin/gallery/${item.id}/edit`}>Edit</Link>
                    <button className="btn btn-quiet btn-sm" type="button" onClick={() => void toggle(item)}>{item.status === 'published' ? 'Unpublish' : 'Publish'}</button>
                    <button className="btn btn-danger btn-sm" type="button" onClick={() => void remove(item)}>Delete</button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : items ? (
        <div className="panel"><h2>No gallery photos yet</h2><p className="muted">Upload the first photo and add its category, caption, and image description.</p><Link className="btn btn-gold" href="/admin/gallery/new">Add a photo</Link></div>
      ) : <p className="muted">Loading gallery…</p>}
    </>
  );
}
