import type { Service, SoundOffering } from '@/lib/types';

/**
 * Separated Yoga Services (7 dedicated practices) & Sound Healing Offerings (4 experiences).
 * Titles must stay aligned with INTERESTS in backend/src/constants/options.js for booking pre-selection.
 */
export const YOGA_SERVICES: Service[] = [
  {
    slug: 'yoga-therapy',
    title: 'Yoga Therapy',
    icon: 'spine',
    tint: 'sage',
    featured: true,
    duration: '60 min',
    format: '1:1 Studio & Online',
    forWho: 'Chronic back or neck stiffness, hormonal imbalance, fatigue, stress recovery & lifestyle conditions',
    blurb: 'Individualised, therapeutic sessions tailored to your health history, posture, and nervous system—moving gently at the pace your body needs.',
    points: [
      'Detailed intake and gentle postural assessment',
      'Prop-supported sequences for pain relief and mobility',
      'Integrated breathwork and guided nervous-system rest',
    ],
  },
  {
    slug: 'yoga-for-women',
    title: 'Yoga for Women',
    icon: 'lotus',
    tint: 'sand',
    featured: true,
    duration: '60 min',
    format: 'Small Group & 1:1',
    forWho: 'Women navigating PCOS/PCOD, thyroid care, menstrual ease, perimenopause or emotional burnout',
    blurb: 'Nurturing, cyclical practice designed around women’s hormonal rhythms—combining pelvic mobility, gentle strength, and restorative stillness.',
    points: [
      'Cycle-aware movement and gentle core stability',
      'Practices supporting hormonal and emotional balance',
      'Safe, warm women-only community atmosphere',
    ],
  },
  {
    slug: 'prenatal-postnatal-yoga',
    title: 'Prenatal & Postnatal Yoga',
    icon: 'sun',
    tint: 'cream',
    duration: '55 min',
    format: 'Studio & Live Online',
    forWho: 'Expecting mothers (with doctor’s clearance) and new mothers rebuilding strength gently',
    blurb: 'Trimester-sensitive movement, pelvic floor awareness, and calming breathwork for pregnancy—plus unhurried postpartum recovery.',
    points: [
      'Trimester-adapted postures with bolster support',
      'Labour breathing and pelvic floor awareness',
      'Gentle postnatal core and shoulder restoration',
    ],
  },
  {
    slug: 'kids-yoga',
    title: 'Kids Yoga',
    icon: 'spark',
    tint: 'sage',
    duration: '45 min',
    format: 'Studio & Online Batches',
    forWho: 'Children aged 5 to 14 building focus, posture, emotional calm, and joyful coordination',
    blurb: 'Playful, imaginative movement, storytelling postures, and simple breathing games that help children feel grounded and confident.',
    points: [
      'Age-appropriate balance, flexibility, and posture',
      'Calming breath techniques for focus and exam stress',
      'Screen-free, joyful small-group connection',
    ],
  },
  {
    slug: 'corporate-wellness',
    title: 'Corporate Wellness',
    icon: 'circle',
    tint: 'sand',
    duration: '45–60 min',
    format: 'On-site & Virtual Teams',
    forWho: 'Workplaces, leadership teams, and organisations investing in sustainable employee wellbeing',
    blurb: 'Thoughtful desk-friendly movement, breath resets, and guided sound relaxation crafted for busy teams and burnout prevention.',
    points: [
      'Chair-friendly mobility and neck/shoulder relief',
      'Stress-resilience breathwork and guided mindfulness',
      'Single offsites, wellness weeks, or weekly sessions',
    ],
  },
  {
    slug: 'meditation',
    title: 'Meditation',
    icon: 'moon',
    tint: 'forest',
    duration: '45 min',
    format: 'Studio & Live Online',
    forWho: 'Overthinking minds, restless sleepers, and anyone seeking steady inner quiet',
    blurb: 'Accessible guided stillness, body-scan awareness, and Yoga Nidra inspired rest—without forcing your mind to go blank.',
    points: [
      'Guided mindfulness, Yoga Nidra & stillness cues',
      'Comfortable seated or lying-down postures',
      'Simple daily anchors you can carry into everyday life',
    ],
  },
  {
    slug: 'breathwork',
    title: 'Breathwork',
    icon: 'breath',
    tint: 'cream',
    duration: '45 min',
    format: 'Studio & Live Online',
    forWho: 'Anyone feeling wired, anxious, short of breath, or wanting deeper energy regulation',
    blurb: 'Classical pranayama and restorative breath pacing taught slowly and safely to calm the nervous system and restore lung vitality.',
    points: [
      'Nadi Shodhana, Bhramari, and diaphragmatic pacing',
      'Safe, unforced breath awareness—no harsh holds',
      'Practical 5-minute resets for work and sleep',
    ],
  },
];

export const SOUND_HEALING_OFFERINGS: SoundOffering[] = [
  {
    slug: 'individual-sound-healing',
    title: 'Individual Sound Healing',
    badge: '1:1 Private Session',
    duration: '60 min',
    format: 'In-studio · Personalised',
    blurb: 'A deeply personal one-on-one vibrational healing session where handcrafted Himalayan singing bowls are placed around and gently near the body to release stored tension.',
    points: [
      'Brief intention & energy check-in before we begin',
      'Custom harmonic frequencies using singing bowls & chimes',
      'Ideal for deep fatigue, anxiety, insomnia, or emotional reset',
    ],
  },
  {
    slug: 'group-sound-bath',
    title: 'Group Sound Bath',
    badge: 'Small Batch Immersion',
    duration: '60 min',
    format: 'Studio · Up to 10 mats',
    blurb: 'Lie back on organic cotton mats wrapped in warm throws while layered acoustic tones wash through the room, inviting effortless restorative stillness.',
    points: [
      'No prior meditation or yoga experience required',
      'Bolsters, blankets, and eye pillows provided',
      'Held in intimate evening and weekend circles',
    ],
  },
  {
    slug: 'meditation-with-sound',
    title: 'Meditation with Sound',
    badge: 'Guided Resonance',
    duration: '50 min',
    format: 'Studio & Live Online',
    blurb: 'Slow guided breathwork and mindfulness woven with steady singing bowl resonance—giving a busy mind a gentle, tangible anchor to rest upon.',
    points: [
      'Combines breath pacing with soothing acoustic overtones',
      'Helps quiet mental chatter without effort',
      'Available in studio and thoughtfully mic’d live online',
    ],
  },
  {
    slug: 'sound-healing-workshops',
    title: 'Sound Healing Workshops & Events',
    badge: 'Gatherings & Retreats',
    duration: '90 min – Half Day',
    format: 'Studios, Retreats & Communities',
    blurb: 'Curated sound journeys and experiential workshops for wellness retreats, women’s circles, corporate offsites, and milestone gatherings.',
    points: [
      'Custom-designed themes (rest, seasonal transitions, team calm)',
      'Introductory talk on sound resonance + full group immersion',
      'Available across Delhi NCR and destination retreats',
    ],
  },
];

/** Combined export for JSON-LD structured data and backwards compatibility. */
export const SERVICES: Service[] = [
  ...YOGA_SERVICES,
  ...SOUND_HEALING_OFFERINGS.map((s) => ({
    slug: s.slug,
    title: s.title === 'Sound Healing Workshops & Events' ? s.title : s.title,
    icon: 'wave',
    tint: 'forest' as const,
    duration: s.duration,
    format: s.format,
    forWho: s.badge,
    blurb: s.blurb,
    points: s.points,
  })),
];
