import { highlandStays } from './services';
import { facts } from './site';

/** The House. Room facts are listed here; the ensuite line comes from site.ts. */

export const bedrooms = [
  {
    name: 'The Rosie Room',
    room: 'Room 1',
    beds: '1 king',
    extra: 'Can take 1 extra floor mattress',
    bath: 'Ensuite bathroom',
  },
  {
    name: 'The Daisy Room',
    room: 'Room 2',
    beds: '2 singles',
    extra: 'Can take 1 extra floor mattress',
    bath: 'Ensuite bathroom',
  },
  {
    name: 'The Lavender Room',
    room: 'Room 3',
    beds: '2 singles',
    extra: 'Can take 1 extra floor mattress',
    bath: 'Ensuite bathroom',
  },
];

export const house = {
  crumb: 'The House',
  eyebrow: "Fraser's Hill",
  title: "A 1930s colonial bungalow among the tall trees of Fraser's Hill.",
  lede: 'Five ensuite rooms and a living herb garden, booked as one house for one family or group.',
  introLabel: highlandStays.label,
  introHeading: highlandStays.heading,
  intro: highlandStays.paragraphs,
  story: {
    heading: 'A little story of our own.',
    paragraphs: [
      'Away from the busyness of everyday life, there is a little place where time seems to move more slowly.',
      'Rompin House sits among greenery, where flowers bloom, herbs grow, birds sing and a gentle breeze brings a sense of calm.',
      'We believe happiness is found in the simplest things: a quiet morning with a cup of tea, a slow walk through the garden, the scent of lavender, a book waiting to be read, or simply sitting beneath the trees and enjoying the moment.',
      'Inspired by the charm of an English countryside cottage, we have shaped a space where guests can reconnect with nature, discover small joys and make lasting memories.',
      'Every corner has its own little story, every flower its own season, and every visit brings a different experience.',
      'Perhaps it is not only about finding somewhere to stay, but finding a little place where you can slow down, feel at home and enjoy the beauty of living.',
    ],
    closing: 'A little escape, a little garden, a little story of your own.',
  },
  character: {
    label: 'The house',
    heading: 'White walls and leaded windows.',
    text: 'Rompin House is a colonial bungalow from the 1930s, with a tiled roof, a white chimney and diamond-pane windows, standing among tall trees where the morning mist lingers.',
  },
  living: {
    label: 'Living spaces',
    heading: 'A corner kept for a book and a cup of tea.',
    text: 'A green armchair sits beside a round table, next to floral curtains: a quiet corner for an open book, a teacup and a slow afternoon.',
    link: { href: '/experiences/#slow-afternoons', label: 'Slow afternoons' },
  },
  kitchen: {
    label: 'Kitchen and dining',
    heading: 'A kitchen with a window onto greenery.',
    text: [
      'The kitchen counter sits beside a window onto greenery. This is where the Garden Kitchen cooks from the herb garden to the table, shaped by the morning harvest.',
      'A speciality house chef must be arranged in advance.',
    ],
    link: { href: '/garden-kitchen/', label: 'The Garden Kitchen' },
  },
  sleepHeading: 'Bedrooms and bathrooms',
  mainNote:
    'Three bedrooms in the main house, each with its own ensuite bathroom: The Rosie Room (Room 1) has 1 king bed, and The Daisy Room (Room 2) and The Lavender Room (Room 3) have 2 single beds each. Each of the three can take 1 extra floor mattress.',
  outsideHeading: 'Service rooms outside the main house',
  outside:
    'Two service rooms sit outside the main house. Each has 1 single bed and an ensuite bathroom. They are simple rooms, not like the bedrooms in the main house. They suit a driver, a helper or other related use, and can also be used as extra guest rooms.',
  extraNote: `The three extra floor mattresses are for the three bedrooms in the main house. That is how the house goes from ${facts.sleepsStandard} guests to ${facts.sleepsMax}.`,
  garden: {
    label: 'The Blossom Patch',
    heading: 'An English garden around the house.',
    text: 'Borders, herb beds and tall trees wrap the bungalow. Walk the herb beds, pick the leaves and flowers you like, and blend a tea of your own.',
    link: { href: '/experiences/#the-garden', label: 'The Blossom Patch' },
  },
  surroundings: {
    label: 'The surroundings',
    heading: 'Up the hill road, into the cool.',
    text: [
      "Rompin House stands in the highlands of Pahang, at Fraser's Hill. Most guests drive from Kuala Lumpur by way of Kuala Kubu Bharu and the Gap, then up the hill. Allow about two hours by road, and longer in traffic or rain. The last stretch is a winding hill road.",
      'If you would rather not drive, a private chauffeur can be arranged at an extra charge.',
    ],
    link: { href: '/plan-your-stay/', label: 'Plan your stay' },
  },
  bookingTitle: 'One house, for one family or group',
  booking: `Rompin House is booked as one house for one family or group. Message us on WhatsApp at ${facts.whatsappDisplay} for availability and rates.`,
  photosNote: 'A bedroom with a king bed, and a bedroom with two single beds.',
};
