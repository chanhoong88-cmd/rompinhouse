/**
 * Photographs
 * -----------
 * To add a picture:
 * 1. Save a JPEG in src/assets/photos/ (a real photograph of Rompin House).
 * 2. Add its filename, without the extension, to scripts/optimize-photos.mjs.
 * 3. Add an object to `gallery` below. The build makes two WebP sizes, 800 and 1600.
 *
 * `slots` decide where it shows:
 *   hero, home-mist, home-reading, home-kitchen, house, kitchen,
 *   experience-tea, experience-garden, experience-slow, retreats, book, gallery
 *
 * An "awaiting" entry is an empty frame. Delete it when the real photo is in.
 * Do not use stock or generated images of the property.
 */

export type Slot =
  | 'hero'
  | 'home-mist'
  | 'home-reading'
  | 'home-kitchen'
  | 'house'
  | 'kitchen'
  | 'experience-tea'
  | 'experience-garden'
  | 'experience-slow'
  | 'retreats'
  | 'book'
  | 'gallery';

export type PhotoItem = {
  kind: 'photo';
  id: string;
  alt: string;
  caption: string;
  slots: Slot[];
  position?: string;
};

export type AwaitingItem = {
  kind: 'awaiting';
  title: string;
  note: string;
  slots: Slot[];
};

export type GalleryItem = PhotoItem | AwaitingItem;

export const gallery: GalleryItem[] = [
  {
    kind: 'photo',
    id: 'hero-dusk',
    alt: "Rompin House at dusk: a 1930s bungalow with white walls and leaded windows, garden lights on, at Fraser's Hill.",
    caption: 'Dusk at Rompin House, the garden lights just coming on.',
    position: 'center 42%',
    slots: ['hero', 'book', 'gallery'],
  },
  {
    kind: 'photo',
    id: 'misty-morning',
    alt: 'Rompin House in the morning mist, with a tiled roof, white chimney and diamond-pane windows.',
    caption: 'Morning mist lingering around the bungalow.',
    position: 'center 40%',
    slots: ['home-mist', 'house', 'experience-garden', 'retreats', 'gallery'],
  },
  {
    kind: 'photo',
    id: 'reading-nook',
    alt: 'A green armchair beside a round table with an open book, a teacup and a small frame, next to floral curtains.',
    caption: 'A quiet corner, kept for a book and a cup of tea.',
    slots: ['home-reading', 'house', 'experience-slow', 'gallery'],
  },
  {
    kind: 'photo',
    id: 'breakfast-table',
    alt: 'Breakfast laid out on the kitchen counter: eggs, toast, fruit, flowers and a board of baked goods.',
    caption: 'Breakfast laid out in the kitchen.',
    slots: ['home-kitchen', 'kitchen', 'gallery'],
  },
  {
    kind: 'photo',
    id: 'breakfast-plate',
    alt: 'A closer view of the breakfast table with floral teacups, a teapot, lit candles, a bowl of bananas, wildflowers and a small lamp, beside a plate of eggs, toast and sausages on a white striped cloth.',
    caption: 'A closer look at the breakfast table.',
    slots: ['gallery'],
  },
  {
    kind: 'photo',
    id: 'fruit-window',
    alt: 'Bananas, apples and lemons in a wooden bowl by the kitchen window.',
    caption: 'Fruit by the kitchen window.',
    slots: ['kitchen', 'gallery'],
  },
  {
    kind: 'photo',
    id: 'kitchen-counter',
    alt: 'The kitchen counter with a fruit bowl, a wooden rolling pin and utensils, beside a window onto greenery.',
    caption: 'The kitchen counter, before cooking.',
    slots: ['kitchen', 'gallery'],
  },
  {
    kind: 'photo',
    id: 'bedroom-king',
    alt: 'A bedroom with a king bed dressed in floral bedding and a rust-red runner, a framed painting of birds above the bed, lamps on the bedside tables, a standing mirror with a straw hat, and floral curtains at a leaded window.',
    caption: 'A bedroom with a king bed.',
    slots: ['house', 'gallery'],
  },
  {
    kind: 'photo',
    id: 'bedroom-twin',
    alt: 'A bedroom with two single beds, floral pillows and slate-grey runners, a colourful abstract painting above the beds, floral curtains, a leaded window and a ceiling fan.',
    caption: 'A bedroom with two single beds.',
    slots: ['house', 'gallery'],
  },
  {
    kind: 'awaiting',
    title: 'The Blossom Patch',
    note: 'A closer photograph of the garden will go here.',
    slots: ['experience-garden', 'gallery'],
  },
  {
    kind: 'awaiting',
    title: 'A Cup of Bloom',
    note: 'A photograph of the tea experience will go here.',
    slots: ['experience-tea', 'gallery'],
  },
];

export const galleryPage = {
  crumb: 'Gallery',
  eyebrow: "Fraser's Hill",
  title: 'Gallery',
  lede: 'Dusk at the house, mist in the trees, and breakfast laid in the kitchen. More photographs will follow.',
  note: 'More photographs of the garden and tea blending are still to come.',
};

export function frames(slot: Slot) {
  return gallery.filter((item) => item.slots.includes(slot));
}

export function photos(slot: Slot): PhotoItem[] {
  return frames(slot).filter((item): item is PhotoItem => item.kind === 'photo');
}

export function waiting(slot: Slot): AwaitingItem[] {
  return frames(slot).filter((item): item is AwaitingItem => item.kind === 'awaiting');
}
