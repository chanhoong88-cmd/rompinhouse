import { facts, whatsappHref } from './site';

export type FaqLink = { href: string; label: string };
export type FaqItem = { q: string; a: string; links?: FaqLink[] };

export const faqPage = {
  crumb: 'FAQ',
  eyebrow: "Fraser's Hill",
  title: 'Questions',
  lede: 'Plain answers to what guests ask first. If yours is not here, send us a message.',
};

export const questions: FaqItem[] = [
  {
    q: 'What is Rompin House?',
    a: `${facts.name} is a hosted ${facts.era} colonial bungalow at ${facts.place}, ${facts.region}, ${facts.country}. It is part of ${facts.group}'s ${facts.collection}.`,
  },
  {
    q: 'How is Rompin House booked?',
    a: 'Rompin House is booked as one house for one family or group, whether you come for a family stay, a private gathering, a retreat or a workshop. It sleeps 8 as standard, or up to 11 with floor mattresses.',
  },
  {
    q: 'How do I find out about staying?',
    a: `Message us on WhatsApp at ${facts.whatsappDisplay} with your dates and how many guests, and we will reply with availability, rates and everything you need to plan the stay.`,
  },
  {
    q: 'How many guests can stay?',
    a: `The house sleeps ${facts.sleepsStandard} as standard, and up to ${facts.sleepsMax} with floor mattresses.`,
  },
  {
    q: 'How are the rooms arranged?',
    a: 'The main house has 3 bedrooms. The Rosie Room (Room 1) has 1 king bed. The Daisy Room (Room 2) has 2 single beds. The Lavender Room (Room 3) has 2 single beds. Each of these three can take 1 extra floor mattress. Two service rooms sit outside the main house. Each has 1 single bed. The service rooms are simple and not like the bedrooms in the main house. They suit a driver, a helper or other related use, and can also be used as extra guest rooms.',
  },
  {
    q: 'Are the bathrooms ensuite?',
    a: facts.ensuiteDetail,
  },
  {
    q: 'Is there a host?',
    a: 'Yes. A personal host looks after your stay, and private housekeeping keeps the house in order while you are here.',
  },
  {
    q: 'What does the Accel Collection hospitality team look after?',
    a: 'A personal host plans your stay with you on WhatsApp before you arrive. Private housekeeping looks after all five ensuite rooms and the common spaces. The Garden Kitchen cooks from the herb garden to the table, and you can pick herbs for your own tea blend. A private chauffeur can be arranged at an extra charge. Retreats, workshops and gatherings have the whole house for their group.',
  },
  {
    q: 'Can a chauffeur be arranged?',
    a: 'Yes. A private chauffeur can be arranged at an extra charge. Mention it when you message.',
  },
  {
    q: 'Can we come for a retreat or a workshop?',
    a: 'Yes. Small corporate retreats, workshops and families are welcome. The whole house is booked for your group for the stay.',
  },
  {
    q: 'What is the Garden Kitchen?',
    a: 'Herb garden to the table: highland cooking shaped by the morning harvest, cooked to order. Mention it when you enquire, and we will tell you how it can be part of the stay.',
  },
  {
    q: 'Can guests pick herbs and blend their own tea?',
    a: 'Yes. With A Cup of Bloom, guests can pick herbs from the garden and blend their own tea.',
  },
  {
    q: 'What experiences are there?',
    a: 'A Cup of Bloom, our herb picking and tea blending, time in The Blossom Patch, our English garden, and slow afternoons. Tell us what you would like when you enquire.',
  },
  {
    q: 'How do I book?',
    a: `WhatsApp ${facts.whatsappDisplay} is the best way. You can also check availability, then message the house to confirm.`,
    links: [
      { href: whatsappHref(), label: `WhatsApp ${facts.whatsappDisplay}` },
      { href: facts.links.availability, label: 'Check availability' },
    ],
  },
  {
    q: 'Where else can I see the house?',
    a: 'On this site, on Instagram, and on the Accel Collection listing. More photographs of the garden are on their way.',
    links: [
      { href: facts.links.instagram, label: `Instagram ${facts.instagramHandle}` },
      { href: facts.links.listing, label: 'Accel Collection listing' },
    ],
  },
];
