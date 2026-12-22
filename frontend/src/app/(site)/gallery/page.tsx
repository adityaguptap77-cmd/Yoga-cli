import PageHero from '@/components/ui/PageHero';
import CtaBand from '@/components/ui/CtaBand';
import GallerySection from '@/components/home/GallerySection';
import { getGallery, getSettings } from '@/lib/api';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata() {
  const s = await getSettings();
  return buildMetadata({
    title: `Yoga & Sound Healing Gallery in ${s.city}`,
    description: `View moments from ${s.site_name}: yoga therapy, Himalayan sound healing, workshops, and the sanctuary.`,
    path: '/gallery',
  });
}

export default async function GalleryPage() {
  const [items, settings] = await Promise.all([getGallery(), getSettings()]);

  return (
    <>
      <PageHero
        eyebrow="The gallery"
        title="Inside Yovana Yog"
        lede="A look at our yoga sessions, sound baths, workshops, and the spaces where we practise."
      />
      <GallerySection items={items} />
      <CtaBand whatsapp={settings.whatsapp} phone={settings.phone} />
    </>
  );
}
