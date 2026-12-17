export const GYM = {
  name: 'Wolf Fitness Station',
  coach: 'Ammy Dhillon',
  phoneDisplay: '+91 80108 88890',
  phoneDigits: '918010888890',
  address: 'Pocket B, Sanjay Gandhi Memorial Nagar, Sector 48, Faridabad, Haryana 121001',
  rating: '4.2',
  reviews: 6,
  googleUrl: 'https://share.google/nI6VbwURicYci5AVT',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Wolf+Fitness+Station%2C+Pocket+B%2C+Sanjay+Gandhi+Memorial+Nagar%2C+Sector+48%2C+Faridabad',
  mapsEmbed:
    'https://www.google.com/maps?q=Wolf%20Fitness%20Station%2C%20Pocket%20B%2C%20Sanjay%20Gandhi%20Memorial%20Nagar%2C%20Sector%2048%2C%20Faridabad&output=embed',
};

export const img = (f: string) => `${import.meta.env.BASE_URL}assets/aistudio/${f}`;

export const wa = (msg: string) => `https://wa.me/${GYM.phoneDigits}?text=${encodeURIComponent(msg)}`;

export const WA_DEFAULT = wa('Hi Wolf Fitness Station, I would like to know about membership.');

// open/close in minutes from midnight, Sunday = 0
export const HOURS = [
  { d: 1, day: 'Monday', open: 330, close: 1350 },
  { d: 2, day: 'Tuesday', open: 330, close: 1350 },
  { d: 3, day: 'Wednesday', open: 330, close: 1350 },
  { d: 4, day: 'Thursday', open: 330, close: 1350 },
  { d: 5, day: 'Friday', open: 330, close: 1350 },
  { d: 6, day: 'Saturday', open: 330, close: 1350 },
  { d: 0, day: 'Sunday', open: 450, close: 720 },
];

export const fmt = (m: number) => {
  const h = Math.floor(m / 60);
  return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};

export const DISCIPLINES = [
  {
    id: 'strength',
    name: 'Strength',
    tag: 'Weights floor',
    text: 'Lift with purpose on the gym floor. Ask the coaches to check your form before you add weight.',
    points: ['Coached on the floor', 'Form checks before you load up'],
  },
  {
    id: 'crossfit',
    name: 'CrossFit',
    tag: 'Conditioning',
    text: 'Mixed conditioning work for stamina and full-body power. Bring your own pace and build from there.',
    points: ['Stamina and full-body power', 'Scale it to your own pace'],
  },
  {
    id: 'cardio',
    name: 'Cardio',
    tag: 'Treadmills & more',
    text: 'Treadmills and cardio machines for steady work, intervals or a proper warm-up.',
    points: ['Treadmills and cardio machines', 'Steady work or intervals'],
  },
  {
    id: 'zumba',
    name: 'Zumba',
    tag: 'Dance fitness',
    text: 'Dance fitness set to music. No dance background needed.',
    points: ['Set to music', 'No dance background needed'],
  },
  {
    id: 'yoga',
    name: 'Yoga',
    tag: 'Mobility & breath',
    text: 'Mobility, balance and breathing. A good pair with heavy training days.',
    points: ['Mobility, balance and breathing', 'A good pair with heavy days'],
  },
];

/**
 * Three real reviews from the gym's Google listing, kept verbatim.
 * The remaining reviews on the listing are rating-only or not written reviews.
 */
export type Review = {
  name: string;
  stars: number;
  text?: string;
  meta: string;
};

export const REVIEWS: Review[] = [
  {
    name: 'Harish Baghel',
    stars: 4,
    text: 'All machines are new ad the environment also good. All guys are friendly and helpful',
    meta: 'Google review',
  },
  {
    name: 'Shivam Prajapati',
    stars: 5,
    text: 'A good gym',
    meta: 'Local Guide · Google review',
  },
  {
    name: 'Kaushik tiwari',
    stars: 5,
    meta: 'Google review',
  },
];

export const PHOTOS = [
  { src: 'image_63f4ee34.png', title: 'The entrance', note: 'Pocket B, Sector 48', alt: 'Wolf Fitness Station storefront on the street', pos: 'center 30%' },
  { src: 'image_078dc82b.png', title: 'Spin bikes', note: 'Conditioning corner', alt: 'Two spin bikes in front of a graphic wall', pos: 'center 60%' },
  { src: 'image_e8d95476.png', title: 'Cardio floor', note: 'Treadmills', alt: 'Treadmills on the cardio floor', pos: 'center 55%' },
  { src: 'image_b6341830.png', title: 'Find the board', note: 'Look for the wolf on the street', alt: 'Wolf Fitness Station signboard on the street', pos: 'center 30%' },
];
