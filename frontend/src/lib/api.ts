/** Server-side data fetching. Runs only in Server Components, route handlers and metadata functions. */
import { cache } from 'react';
import { getBackendUrl } from './config';
import type { FormOptions, GalleryItem, Post, PostSummary, Review, Settings, Faq } from './types';

const DEFAULT_SETTINGS: Settings = {
  site_name: 'Yovana Yog',
  tagline: 'Yoga Therapy, Sound Healing & Mindful Living',
  city: 'New Delhi',
  region: 'Delhi',
  address: '',
  phone: '',
  whatsapp: '',
  email: '',
  hours: 'Mon to Sat, 6:30 am to 8:00 pm',
  instagram: '',
  youtube: '',
  facebook: '',
  founder_name: 'Neha Sehgal',
  founder_title: 'Yoga Therapist & Sound Healer',
  founder_quote: 'True healing begins when we listen to the quiet wisdom of the body and the rhythm of our breath.',
  founder_bio:
    'I am Neha Sehgal, a certified Yoga Therapist and Sound Healer, and the founder of Yovana Yog. My work sits at the intersection of therapeutic yoga, conscious breathwork, and vibrational sound healing.\n\nOver years of teaching women, children, expecting mothers, and working professionals, I realised that most people do not need another intense workout—they need a safe, unhurried space where their body is understood and their nervous system can finally exhale.\n\nEvery session at Yovana Yog is personal, intuitive, and grounded in traditional practice—adapted thoughtfully for real bodies, real life stages, and modern stress.',
  founder_photo: '/img/founder.svg',
};

const DEFAULT_FORM_OPTIONS: FormOptions = {
  interests: [
    'Yoga Therapy',
    'Yoga for Women',
    'Kids Yoga',
    'Prenatal & Postnatal Yoga',
    'Corporate Wellness',
    'Meditation',
    'Breathwork',
    'Individual Sound Healing',
    'Group Sound Bath',
    'Meditation with Sound',
    'Sound Healing Workshops & Events',
    'Not sure yet, help me choose',
  ],
  levels: ['Brand new to yoga', 'Some practice', 'Regular practitioner'],
  modes: ['In the studio', 'Online live', 'Either works'],
  times: ['Early morning', 'Late morning', 'Evening', 'Weekend', 'Flexible'],
};

const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 1,
    title: 'Morning light in the Yovana Yog sanctuary',
    caption: 'Warm natural wood, cotton mats, and handcrafted bronze bowls awaiting the morning practice.',
    category: 'Sanctuary',
    image: '/img/hero-sanctuary.jpg',
    alt: 'Sunlit yoga and sound healing room with natural cotton mat and bronze singing bowls',
    wide: true,
  },
  {
    id: 2,
    title: 'Handcrafted Himalayan singing bowls',
    caption: 'Layered harmonic frequencies used in 1:1 sessions and guided meditations.',
    category: 'Sound Healing',
    image: '/img/sound-healing.jpg',
    alt: 'Close-up of hammered bronze Himalayan singing bowls on linen cloth',
    wide: false,
  },
  {
    id: 3,
    title: 'One-on-one therapeutic guidance',
    caption: 'Unhurried postural care with bolsters and props adapted to your body.',
    category: 'Yoga Therapy',
    image: '/img/yoga-therapy.jpg',
    alt: 'Guided one-on-one restorative yoga therapy session in warm sunlit studio',
    wide: false,
  },
  {
    id: 4,
    title: 'Quiet pranayama & seated stillness',
    caption: 'Grounding breathwork to calm the nervous system before moving into the day.',
    category: 'Yoga Therapy',
    image: '/img/breathwork-session.jpg',
    alt: 'Woman practising peaceful seated pranayama and meditation in soft morning light',
    wide: false,
  },
  {
    id: 5,
    title: 'Evening Group Sound Bath',
    caption: 'Supported Savasana under warm blankets as resonant sound fills the space.',
    category: 'Sound Healing',
    image: '/img/group-sound-bath.jpg',
    alt: 'Small group resting comfortably during an evening sound bath session',
    wide: false,
  },
  {
    id: 6,
    title: 'Weekend Sound & Mindfulness Circle',
    caption: 'Intimate workshops bringing community together for reflection, breath, and sound.',
    category: 'Workshops',
    image: '/img/workshop-gathering.jpg',
    alt: 'Small workshop circle seated around singing bowls in a sunlit Indian studio',
    wide: true,
  },
];

async function get<T>(path: string): Promise<T | null> {
  const baseUrl = getBackendUrl();
  const url = new URL(`/api${path}`, baseUrl);
  const res = await fetch(url, { cache: 'no-store' });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Backend request failed: ${path} (${res.status}) via ${baseUrl}`);
  return (await res.json()) as T;
}

async function safeGet<T>(path: string, fallback: T): Promise<T> {
  try {
    const data = await get<T>(path);
    return data ?? fallback;
  } catch (err) {
    console.error(`[api] Falling back for ${path}:`, err instanceof Error ? err.message : err);
    return fallback;
  }
}

/** Cached per request, so the layout and the page can both ask without two network calls. */
export const getSettings = cache(async (): Promise<Settings> => {
  const res = await safeGet<{ settings?: Settings }>('/settings', {});
  return res.settings ? { ...DEFAULT_SETTINGS, ...res.settings } : DEFAULT_SETTINGS;
});

export const getFormOptions = cache(async (): Promise<FormOptions> => {
  const res = await safeGet<Partial<FormOptions>>('/form-options', {});
  return {
    interests: res.interests?.length ? res.interests : DEFAULT_FORM_OPTIONS.interests,
    levels: res.levels?.length ? res.levels : DEFAULT_FORM_OPTIONS.levels,
    modes: res.modes?.length ? res.modes : DEFAULT_FORM_OPTIONS.modes,
    times: res.times?.length ? res.times : DEFAULT_FORM_OPTIONS.times,
  };
});

export const getHome = cache(async (): Promise<{ posts: PostSummary[]; reviews: Review[]; gallery: GalleryItem[] }> => {
  return safeGet('/home', { posts: [], reviews: [], gallery: DEFAULT_GALLERY.slice(0, 3) });
});

export const getGallery = cache(async (): Promise<GalleryItem[]> => {
  const res = await safeGet<{ gallery?: GalleryItem[] }>('/gallery', { gallery: DEFAULT_GALLERY });
  return res.gallery ?? DEFAULT_GALLERY;
});

export interface BlogListResult {
  posts: PostSummary[];
  categories: string[];
  category: string;
  page: number;
  pages: number;
  total: number;
}

export const getBlogs = (page: number, category: string) =>
  safeGet<BlogListResult>(`/blogs?page=${page}${category ? `&category=${encodeURIComponent(category)}` : ''}`, {
    posts: [],
    categories: [],
    category,
    page,
    pages: 0,
    total: 0,
  });

export interface BlogResult { post: Post; faqs: Faq[]; related: PostSummary[] }
export const getBlog = cache(async (slug: string): Promise<BlogResult | null> => {
  try {
    return await get<BlogResult>(`/blogs/${encodeURIComponent(slug)}`);
  } catch (err) {
    console.error(`[api] Failed to fetch blog ${slug}:`, err instanceof Error ? err.message : err);
    return null;
  }
});

export const getReviews = async (): Promise<Review[]> => {
  const res = await safeGet<{ reviews?: Review[] }>('/reviews?limit=100', {});
  return res.reviews ?? [];
};

export const getSitemapPosts = async () => {
  const res = await safeGet<{ posts?: { slug: string; title: string; cover_image: string; updated_at: string; published_at: string }[] }>(
    '/sitemap-data',
    {},
  );
  return res.posts ?? [];
};
