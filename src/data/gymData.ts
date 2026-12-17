export const GYM = {
  name: 'Wolf Fitness Station',
  coach: 'Ammy Dhillon',
  phoneDisplay: '+91 80108 88890',
  phoneDigits: '918010888890',
  address: 'Patel Chowk, Faridabad, Haryana',
  rating: '4.2',
  reviews: 6,
  googleUrl: 'https://share.google/nI6VbwURicYci5AVT',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Wolf+Fitness+Station%2C+Patel+Chowk%2C+Faridabad',
  mapsEmbed:
    'https://www.google.com/maps?q=Wolf%20Fitness%20Station%2C%20Patel%20Chowk%2C%20Faridabad&output=embed',
};

export const img = (f: string) => `${import.meta.env.BASE_URL}assets/aistudio/${f}`;

export const wa = (msg: string) => `https://wa.me/${GYM.phoneDigits}?text=${encodeURIComponent(msg)}`;

export const WA_DEFAULT = wa('Hi Wolf Fitness Station, I would like to know about membership.');
export const WA_WIDGET = wa("Hi Ammy, I'd like to know more about membership at Wolf Fitness Station.");

// Opening slots in minutes from midnight, Sunday = 0. An empty list means closed all day.
export type Slot = [number, number];
const DAY: Slot[] = [[330, 720], [960, 1320]]; // 5:30 AM to 12 PM, 4 PM to 10 PM
export const HOURS: { d: number; day: string; slots: Slot[] }[] = [
  { d: 1, day: 'Monday', slots: DAY },
  { d: 2, day: 'Tuesday', slots: DAY },
  { d: 3, day: 'Wednesday', slots: DAY },
  { d: 4, day: 'Thursday', slots: DAY },
  { d: 5, day: 'Friday', slots: DAY },
  { d: 6, day: 'Saturday', slots: DAY },
  { d: 0, day: 'Sunday', slots: [] },
];

export const fmt = (m: number) => {
  const h = Math.floor(m / 60);
  return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};

export const slotsLabel = (slots: Slot[]) =>
  slots.length ? slots.map(([o, c]) => `${fmt(o)} to ${fmt(c)}`).join(', ') : 'Closed';

export const DISCIPLINES = [
  {
    id: 'strength',
    name: 'Strength',
    tag: 'Weights floor',
    text: 'Weights and machines for getting stronger. Ask the coaches to check your form before you add weight.',
    points: ['Coaches on the floor', 'Form checks before you load up'],
  },
  {
    id: 'crossfit',
    name: 'CrossFit',
    tag: 'Conditioning',
    text: 'Conditioning sessions that mix strength and cardio work. Go at your own pace and build up from there.',
    points: ['Stamina and full-body power', 'Go at your own pace'],
  },
  {
    id: 'cardio',
    name: 'Cardio',
    tag: 'Treadmills & more',
    text: 'Treadmills and other cardio machines for steady sessions, intervals or a warm-up.',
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
    text: 'Mobility, balance and breathing work. A good match for heavy training days.',
    points: ['Mobility, balance and breathing', 'Good with heavy training days'],
  },
];

export const PHOTOS = [
  { src: 'image_63f4ee34.png', title: 'The entrance', note: 'Patel Chowk, Faridabad', alt: 'Wolf Fitness Station storefront on the street', pos: 'center 30%' },
  { src: 'image_078dc82b.png', title: 'Spin bikes', note: 'Conditioning corner', alt: 'Two spin bikes in front of a graphic wall', pos: 'center 60%' },
  { src: 'image_e8d95476.png', title: 'Cardio floor', note: 'Treadmills', alt: 'Treadmills on the cardio floor', pos: 'center 55%' },
  { src: 'image_b6341830.png', title: 'Find the board', note: 'Look for the wolf on the street', alt: 'Wolf Fitness Station signboard on the street', pos: 'center 30%' },
];
