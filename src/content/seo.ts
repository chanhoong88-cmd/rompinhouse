import { facts } from './site';

/** Titles and descriptions. Keep each description under 160 characters. */
export const seo = {
  home: {
    path: '/',
    title: "Rompin House | Fraser's Hill colonial bungalow",
    description: `1930s colonial bungalow at Fraser's Hill, Pahang, with five ensuite rooms. Booked as one house for one family or group. Herb garden to the table.`,
  },
  house: {
    path: '/the-house/',
    title: "The House | Rompin House, Fraser's Hill",
    description: `Three ensuite bedrooms and two simple service rooms, all ensuite. Booked as one house for one family or group. Sleeps ${facts.sleepsStandard}, or ${facts.sleepsMax} with floor mattresses.`,
  },
  kitchen: {
    path: '/garden-kitchen/',
    title: "Garden Kitchen | Rompin House, Fraser's Hill",
    description:
      "Herb garden to the table at Rompin House: highland cooking shaped by the morning harvest, cooked to order at Fraser's Hill.",
  },
  experiences: {
    path: '/experiences/',
    title: "Experiences | Rompin House, Fraser's Hill",
    description:
      "Pick herbs, blend your own tea and slow down in the English garden at Rompin House, a private colonial bungalow at Fraser's Hill.",
  },
  retreats: {
    path: '/retreats/',
    title: "Retreats and Workshops | Rompin House, Fraser's Hill",
    description:
      "Small corporate retreats, workshops and family gatherings at a 1930s colonial bungalow at Fraser's Hill. The whole house is booked for your group.",
  },
  plan: {
    path: '/plan-your-stay/',
    title: "Plan your stay | Rompin House, Fraser's Hill",
    description:
      "How to reach Fraser's Hill, what to pack for the cool highlands, and how to book Rompin House for your family or group.",
  },
  gallery: {
    path: '/gallery/',
    title: "Gallery | Rompin House, Fraser's Hill",
    description:
      "Photographs of Rompin House, a 1930s colonial bungalow at Fraser's Hill: dusk at the house, morning mist and breakfast in the kitchen.",
  },
  faq: {
    path: '/faq/',
    title: "FAQ | Rompin House, Fraser's Hill",
    description: `Answers about Rompin House, a private 1930s colonial bungalow at Fraser's Hill: five ensuite rooms, sleeps ${facts.sleepsStandard} to ${facts.sleepsMax}, a personal host and retreats.`,
  },
  book: {
    path: '/book/',
    title: "Book a stay | Rompin House, Fraser's Hill",
    description: `Book Rompin House, Fraser's Hill, as one house for your family or group. WhatsApp ${facts.whatsappDisplay} for availability and rates.`,
  },
  notFound: {
    path: '/404.html',
    title: 'Page not found | Rompin House',
    description:
      'This page is not on the Rompin House site. Return home, or enquire about a stay on WhatsApp.',
  },
} as const;
