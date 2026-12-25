import { notFound } from 'next/navigation';
import BlogEditor from '@/components/admin/BlogEditor';

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const raw = (await params).id.trim();
  if (!/^\d+$/.test(raw)) notFound();
  const id = Number(raw);
  if (!Number.isSafeInteger(id) || id < 1) notFound();
  return <BlogEditor id={id} />;
}
