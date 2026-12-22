import { personalHosting } from './services';

export const plan = {
  crumb: 'Plan your stay',
  eyebrow: "Fraser's Hill",
  title: 'Plan your stay',
  lede: 'The hill road, a light jacket, and a message to begin.',
  gettingTitle: "Getting to Fraser's Hill",
  getting: [
    "Fraser's Hill is in the highlands of Pahang. Most guests drive from Kuala Lumpur by way of Kuala Kubu Bharu and the Gap, then up the hill.",
    'Allow about two hours, and longer in traffic or rain. The last stretch is a winding hill road. Take it gently.',
    "There is no airport at Fraser's Hill, so the hill is reached by road. If you would rather not drive, a private chauffeur can be arranged at an extra charge. Mention it when you message.",
  ],
  packTitle: 'What to pack',
  packIntro:
    'The highlands are cooler than the lowlands, and the mist can drift in without warning. Pack for a cool evening, not for the beach.',
  pack: [
    'A light jacket or cardigan for morning and evening',
    'Long trousers',
    'Shoes you can walk the garden in',
    'A light layer for rain',
    'A book or a journal, if a slow afternoon appeals',
  ],
  servicesHeading: personalHosting.heading,
  servicesLead: personalHosting.paragraphs,
  bookTitle: 'How booking works',
  bookIntro:
    'Rompin House is booked as one house for one family or group. It sleeps 8, or up to 11 with floor mattresses. Every stay begins with a conversation.',
  steps: [
    'Message us on WhatsApp with your dates, how many guests are coming, and whether you need floor mattresses.',
    'We reply with availability and rates, and confirm whether the house is free for your dates.',
    'You can look at dates on the Accel availability page first. The booking itself still starts with a message, so every detail is right.',
  ],
};
