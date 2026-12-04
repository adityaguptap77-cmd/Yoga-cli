import type { Faq, GalleryItem, Qualification } from '@/lib/types';

interface Titled { title: string; text: string }

export const HOME_FAQS: Faq[] = [
  {
    category: 'First-Time Sessions',
    q: 'I have never practised yoga or sound healing before. Where should I start?',
    a: 'You do not need to be flexible, experienced, or able to sit still for long. Most newcomers begin with a gentle 1:1 Yoga Therapy consultation, Yoga for Women, or a Group Sound Bath—where you simply lie down and receive.',
  },
  {
    category: 'First-Time Sessions',
    q: 'What should I wear and bring to my session?',
    a: 'Wear soft, comfortable clothing you can breathe and move freely in. Mats, bolsters, blankets, and eye pillows are provided in the studio. For online sessions, keep a quiet corner, a mat or rug, and a cushion nearby.',
  },
  {
    category: 'Yoga Therapy',
    q: 'How is Yoga Therapy different from a regular fitness yoga class?',
    a: 'Yoga Therapy adapts postures, breathwork, and relaxation specifically around your body—such as lower-back pain, PCOS/hormonal shifts, anxiety, or post-illness recovery—rather than asking everyone to follow the same fast sequence.',
  },
  {
    category: 'Yoga Therapy',
    q: 'I have an injury, chronic pain, or am pregnant. Can I join safely?',
    a: 'Yes, with thoughtful modification. Share your health context in the enquiry form so Neha can review it before your session. For pregnancy, recent surgery, or medical conditions, we always ask for your doctor’s go-ahead first.',
  },
  {
    category: 'Sound Healing',
    q: 'What happens during an Individual Sound Healing session or Sound Bath?',
    a: 'After a short grounding conversation, you rest comfortably on a mat with bolsters and blankets. Neha plays handcrafted Himalayan singing bowls and soft chimes around you; the gentle vibrations help slow brainwaves and ease deep physical and mental tension.',
  },
  {
    category: 'Sound Healing',
    q: 'Who should be mindful before attending a Sound Healing session?',
    a: 'Sound healing is deeply gentle, though if you are in your first trimester of pregnancy, have sound-sensitive epilepsy, or wear a pacemaker, please let us know in advance so we can tailor the acoustics safely for you.',
  },
  {
    category: 'Bookings & Schedule',
    q: 'How do I book a session or enquire about timings and fees?',
    a: 'Use the simple enquiry form on this page or message directly on WhatsApp. Every booking begins with a short, warm conversation so you are placed in the right session or 1:1 slot—never rushed or pressured.',
  },
  {
    category: 'Bookings & Schedule',
    q: 'Do you offer both in-studio and live online sessions?',
    a: 'Yes. Yoga Therapy, Yoga for Women, Prenatal & Postnatal Yoga, Kids Yoga, Breathwork, Meditation, and Meditation with Sound are available both in-studio and live online. Full acoustic Sound Baths are best experienced in person.',
  },
];

export const PRINCIPLES: Titled[] = [
  {
    title: 'Breath and nervous system first',
    text: 'Before asking the body to stretch or strengthen, we help the nervous system feel safe enough to soften.',
  },
  {
    title: 'Personal, unhurried attention',
    text: 'Sessions stay intimate so every alignment cue, bolster placement, and breath pace is shaped around the person in front of us.',
  },
  {
    title: 'Ancient wisdom, lived gently',
    text: 'Rooted in classical yoga therapy, pranayama, and Himalayan sound traditions—translated warmly for modern Indian lives.',
  },
  {
    title: 'A space without performance',
    text: 'There are no mirrors to judge yourself in and no rigid ideals—only honest presence, steadiness, and care.',
  },
];

export const JOURNEY: Titled[] = [
  { title: 'Share your intention', text: 'Send a quick enquiry or message on WhatsApp with what your body or mind is seeking right now.' },
  { title: 'A warm conversation', text: 'Neha connects with you personally to understand your health history, schedule, and comfort.' },
  { title: 'Your first session', text: 'Step onto the mat—in person or live online—at a pace designed around you.' },
  { title: 'A sustainable rhythm', text: 'Build a steady practice of yoga, breath, and sound that supports you far beyond the mat.' },
];

export const NEHA_JOURNEY = [
  'My path into yoga and sound healing did not begin with flexibility or performance—it began with a search for quiet steadiness amidst the pace of modern life. What started as a personal refuge on the mat gradually unfolded into years of disciplined study in classical yoga therapy, women’s health, and therapeutic pranayama.',
  'Along the way, I discovered Himalayan singing bowls and vibrational sound work—and witnessed how gently sound reaches places where words and effort cannot. When breath, mindful movement, and resonant sound come together, the body remembers how to rest.',
  'Today at Yovana Yog, I work closely with women, expecting mothers, children, individuals healing from stress or physical discomfort, and organisations—holding small, intentional spaces where every person feels truly seen.',
];

export const NEHA_APPROACH = [
  {
    title: 'Body-aware & trauma-informed',
    text: 'Every posture is an invitation, never a demand. Props, stillness, and modifications are woven naturally into every session.',
  },
  {
    title: 'Integrative healing',
    text: 'Rather than separating mind, breath, posture, and sound, sessions blend therapeutic asana, pranayama, and acoustic resonance.',
  },
  {
    title: 'Rooted & personal',
    text: 'Whether in a private 1:1 session, a women’s circle, or a group sound bath, you are met with warmth and undivided attention.',
  },
];

export const NEHA_QUALIFICATIONS: Qualification[] = [
  {
    tag: 'Therapeutic Yoga',
    title: 'Certified Yoga Therapist',
    detail: 'Specialised training in restorative alignment, spine care, stress recovery, and lifestyle conditions.',
  },
  {
    tag: 'Vibrational Work',
    title: 'Sound Healing Practitioner',
    detail: 'Trained in Himalayan singing bowl therapy, acoustic sound baths, and meditative resonance.',
  },
  {
    tag: 'Women & Families',
    title: 'Prenatal, Postnatal & Kids Yoga',
    detail: 'Dedicated certifications in trimester-safe pregnancy yoga, postpartum care, women’s wellness, and children’s mindfulness.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'sanctuary-1',
    category: 'Sanctuary',
    title: 'Morning light in the Yovana Yog sanctuary',
    caption: 'Warm natural wood, cotton mats, and handcrafted bronze bowls awaiting the morning practice.',
    image: '/img/hero-sanctuary.jpg',
    alt: 'Sunlit yoga and sound healing room with natural cotton mat and bronze singing bowls',
    wide: true,
  },
  {
    id: 'sound-1',
    category: 'Sound Healing',
    title: 'Handcrafted Himalayan singing bowls',
    caption: 'Layered harmonic frequencies used in 1:1 sessions and guided meditations.',
    image: '/img/sound-healing.jpg',
    alt: 'Close-up of hammered bronze Himalayan singing bowls on linen cloth',
  },
  {
    id: 'therapy-1',
    category: 'Yoga Therapy',
    title: 'One-on-one therapeutic guidance',
    caption: 'Unhurried postural care with bolsters and props adapted to your body.',
    image: '/img/yoga-therapy.jpg',
    alt: 'Guided one-on-one restorative yoga therapy session in warm sunlit studio',
  },
  {
    id: 'breath-1',
    category: 'Yoga Therapy',
    title: 'Quiet pranayama & seated stillness',
    caption: 'Grounding breathwork to calm the nervous system before moving into the day.',
    image: '/img/breathwork-session.jpg',
    alt: 'Woman practising peaceful seated pranayama and meditation in soft morning light',
  },
  {
    id: 'sound-bath-1',
    category: 'Sound Healing',
    title: 'Evening Group Sound Bath',
    caption: 'Supported Savasana under warm blankets as resonant sound fills the space.',
    image: '/img/group-sound-bath.jpg',
    alt: 'Small group resting comfortably during an evening sound bath session',
  },
  {
    id: 'workshop-1',
    category: 'Workshops',
    title: 'Weekend Sound & Mindfulness Circle',
    caption: 'Intimate workshops bringing community together for reflection, breath, and sound.',
    image: '/img/workshop-gathering.jpg',
    alt: 'Small workshop circle seated around singing bowls in a sunlit Indian studio',
    wide: true,
  },
];
