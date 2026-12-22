/**
 * Site-wide facts and settings.
 * Change a number or link here and it updates across the site.
 * Page wording lives in the other files in this folder.
 */

export const taglineLines = ['Mist in the highlands.'];

export const facts = {
  name: 'Rompin House',
  place: "Fraser's Hill",
  region: 'Pahang',
  country: 'Malaysia',
  tagline: taglineLines.join(' '),
  slowLine: 'Mist in the tall trees, herbs in the garden, and five ensuite rooms in a 1930s colonial bungalow.',
  era: '1930s',
  /** Prices are deliberately not shown on the site (owner's request, 12 Dec 2026). */
  enquiryLabel: 'Enquire on WhatsApp for availability and rates',
  sleepsStandard: 8,
  sleepsMax: 11,
  /** 3 bedrooms in the main house and 2 rooms outside. */
  roomCount: 5,
  mainBedroomCount: 3,
  outsideRoomCount: 2,
  /**
   * Confirmed: every room has an ensuite bathroom, including all 3
   * bedrooms in the main house. All 5 rooms are ensuite.
   */
  ensuiteLabel: '5 ensuite rooms',
  ensuiteDetail:
    'Every room has an ensuite bathroom, including all 3 bedrooms in the main house. All 5 rooms are ensuite.',
  whatsappDisplay: '019-320 2093',
  whatsappE164: '60193202093',
  telephoneSchema: '+60193202093',
  whatsappMessage:
    "Hello Rompin House, I would like to enquire about a stay at Fraser's Hill.\n\nDates: \nGuests: \nFloor mattresses needed (up to 11 guests): \nType of stay (family, retreat, workshop): \n",
  links: {
    availability: 'https://booknow.accelgroup.asia/book',
    instagram: 'https://instagram.com/rompinhouse_accel',
    facebook: 'https://www.facebook.com/profile.php?id=61597451190353',
    listing: 'https://collections.accelgroup.asia/rompin-house/',
    /**
     * Shared Accel links, as used on danihill.my. They identify the
     * collection. They are not new facts about this house.
     */
    collectionHome: 'https://collections.accelgroup.asia',
    groupHome: 'https://www.accelgroup.asia/',
  },
  instagramHandle: '@rompinhouse_accel',
  collection: 'Accel Collection',
  group: 'Accel Group',
  copyrightYear: 2026,
};

export const nav = [
  { href: '/the-house/', label: 'The House' },
  { href: '/garden-kitchen/', label: 'Kitchen' },
  { href: '/experiences/', label: 'Experiences' },
  { href: '/retreats/', label: 'Retreats' },
  { href: '/gallery/', label: 'Gallery' },
  { href: '/plan-your-stay/', label: 'Plan' },
];

export const menu = [
  ...nav,
  { href: '/faq/', label: 'FAQ' },
  { href: 'https://booknow.accelgroup.asia/book', label: 'Book' },
];

/** Header and menu "Book" go straight to the Accel booking page. The internal /book/ page stays reachable via "Booking details". */
export const bookPath = 'https://booknow.accelgroup.asia/book';

export const keywords = [
  "Fraser's Hill colonial bungalow",
  "Fraser's Hill retreat venue",
  'Rompin House',
  "Fraser's Hill",
  'Pahang',
  'colonial bungalow',
  'Accel Collection',
];

/**
 * Paste a GA4 measurement ID, for example G-ABC123XYZ.
 * Leave this empty and no tracking script is added to the site.
 */
export const ga4MeasurementId = '';

export function whatsappHref(message = facts.whatsappMessage) {
  return `https://wa.me/${facts.whatsappE164}?text=${encodeURIComponent(message)}`;
}

/**
 * TO CONFIRM
 * Hidden from visitors. Do not import this object into a page.
 * When a value is confirmed, move it into `facts` and show it on purpose.
 *
 * <!-- TO CONFIRM -->
 *
 * Bathrooms are confirmed (every room is ensuite) and are not listed here.
 */
export const unconfirmed = {
  /**
   * Not confirmed. A public listing has said 1,300 m and a concept note
   * has said 1,524 m. Do not publish either figure until the owner chooses one.
   */
  altitudeMetres: null as number | null,
  streetAddress: null as string | null,
  mapPin: null as { lat: number; lng: number } | null,
  checkIn: null as string | null,
  checkOut: null as string | null,
  /** What the nightly rate includes, including meals. */
  mealInclusions: null as string | null,
  /** Halal status of the kitchen. */
  halalStatus: null as string | null,
};
