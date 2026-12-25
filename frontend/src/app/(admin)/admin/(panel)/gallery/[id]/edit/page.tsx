import { notFound } from 'next/navigation';
import GalleryEditor from '@/components/admin/GalleryEditor';

export default async function EditGalleryItemPage({ params }: { params: Promise<{ id: string }> }) {
  const raw = (await params).id.trim();
  if (!/^\d+$/.test(raw)) notFound();
  const id = Number(raw);
  if (!Number.isSafeInteger(id) || id < 1) notFound();
  return <GalleryEditor id={id} />;
}
