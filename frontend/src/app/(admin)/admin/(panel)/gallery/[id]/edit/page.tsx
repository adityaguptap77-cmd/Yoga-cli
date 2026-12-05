import { notFound } from 'next/navigation';
import GalleryEditor from '@/components/admin/GalleryEditor';

export default async function EditGalleryItemPage({ params }: { params: Promise<{ id: string }> }) {
  const id = Number.parseInt((await params).id, 10);
  if (!Number.isInteger(id) || id < 1) notFound();
  return <GalleryEditor id={id} />;
}
