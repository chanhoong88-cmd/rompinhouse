import { facts } from './site';

export const retreats = {
  crumb: 'Retreats',
  eyebrow: "Fraser's Hill",
  title: 'Retreats and gatherings',
  lede: 'The whole house is booked for your group, for the retreat.',
  intro:
    "Fraser's Hill is quiet by nature, and Rompin House keeps it that way. For small corporate retreats, workshops and family gatherings, the whole house is booked for your group for the stay.",
  groups: [
    {
      title: 'Small corporate retreats',
      text: 'Thinking time for a small team, well away from the city, with the whole bungalow given over to your agenda.',
    },
    {
      title: 'Workshops',
      text: 'A quiet house for those gathered to teach, make or learn. Tell us how you would like the days to feel, and we will shape the stay around you.',
    },
    {
      title: 'Families',
      text: `Room for the family under one roof. Sleeps ${facts.sleepsStandard} as standard, up to ${facts.sleepsMax} with floor mattresses.`,
    },
  ],
  includedHeading: 'What your group has',
  included: [
    `The whole house is booked for your group for the stay. It sleeps ${facts.sleepsStandard} as standard, or up to ${facts.sleepsMax} with floor mattresses.`,
    `${facts.ensuiteLabel}, so every room has its own bathroom.`,
    'A personal host and private housekeeping, so your group can keep its attention on the work, the company or the quiet.',
    'The Garden Kitchen: herb garden to the table, cooked to order. Mention it when you enquire.',
    'The Blossom Patch, our English garden, where guests can pick herbs and blend their own tea between sessions.',
    'A private chauffeur, arranged on request at an extra charge.',
  ],
  cta: 'Plan a retreat on WhatsApp',
  ctaMessage:
    "Hello Rompin House, I would like to plan a retreat or workshop at Fraser's Hill.\n\nDates: \nGuests: \nType of gathering: \n",
  close: 'Tell us who is coming and what you hope the days will hold. We will reply with availability and rates.',
};
