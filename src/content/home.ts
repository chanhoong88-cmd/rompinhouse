import { block1 } from './services';

/** Home page wording. Facts such as capacity come from site.ts. */

export type HomePhoto = { id: string; alt: string; position?: string };

export const home = {
  eyebrow: "Fraser's Hill, Pahang",
  title: 'Rompin House',
  stayHeading: block1.heading,
  intro: [block1.paragraphs[0]],
  highlightHeading: 'The house in brief',
  highlights: [
    {
      title: 'The House',
      text: 'White walls and leaded windows. Three bedrooms in the main house, The Rosie Room, The Daisy Room and The Lavender Room, and two simple service rooms outside it, all five with ensuite bathrooms.',
      href: '/the-house/',
      photo: {
        id: 'h-house',
        alt: "A bedroom with two single beds in floral linen and brown cushions, a blue-and-white lamp between them and three framed vase paintings on the wall.",
      } as HomePhoto,
    },
    {
      title: 'Garden and Kitchen',
      text: 'Herb beds to walk, a Garden Kitchen that cooks from the morning harvest, and tea to blend of your own picking.',
      href: '/garden-kitchen/',
      photo: {
        id: 'h-kitchen',
        alt: "A table set with cups of tea, fruit, a vase of wildflowers, a small lamp and a plated breakfast on white striped cloth.",
      } as HomePhoto,
    },
    {
      title: 'Experiences',
      text: 'Slow afternoons, A Cup of Bloom with herb picking and tea blending, and a personal host close at hand.',
      href: '/experiences/',
      photo: {
        id: 'h-reading',
        alt: 'A green armchair beside a round table with an open book, a teacup and a small frame, next to floral curtains.',
      } as HomePhoto,
    },
    {
      title: 'Plan Your Stay',
      text: 'The hill road, a light jacket, and a private chauffeur arranged on request, at an extra charge.',
      href: '/plan-your-stay/',
      photo: {
        id: 'h-window',
        alt: "A kitchen counter with bananas, a bowl of fruit, wooden utensils and a rolling pin, beside a window with patterned curtains.",
      } as HomePhoto,
    },
  ],
  servicesPhoto: {
    id: 'h-living',
    alt: 'The living room with a dark leather sofa, armchairs, a wooden sideboard and framed artwork on pale walls.',
  } as HomePhoto,
  gardenEyebrow: 'Garden and Kitchen',
  gardenHeading: 'From our herb garden to your table.',
  gardenText: [
    'Morning mist in the tall trees, herb beds a short walk from the door. Walk out, pick the leaves and flowers you like, and bring them back to blend a tea of your own.',
    'Herb garden to the table: highland cooking shaped by the morning harvest. A speciality house chef must be arranged in advance.',
  ],
  gardenLinks: [
    { href: '/garden-kitchen/', label: 'The Garden Kitchen' },
    { href: '/experiences/', label: 'Experiences and slow afternoons' },
  ],
  heroPhoto: {
    id: 'h-hero',
    alt: "Rompin House at dusk: a 1930s bungalow with white walls and leaded windows, garden lights on, at Fraser's Hill.",
    position: 'center 42%',
  } as HomePhoto,
  mistPhoto: {
    id: 'h-mist',
    alt: 'Rompin House in the morning mist, with a tiled roof, white chimney and diamond-pane windows.',
  } as HomePhoto,
  gardenPhoto: {
    id: 'h-breakfast',
    alt: "A breakfast spread on a tiled kitchen counter: eggs, sausages and toast on a patterned plate, with edible flowers, fruit and a lit tea light.",
  } as HomePhoto,
  gatheringsPhoto: {
    id: 'h-dining',
    alt: 'A dining table laid with plates and glasses, surrounded by carved wooden chairs with patterned upholstery, on a patterned rug beneath curtained windows.',
  } as HomePhoto,
  collectionPhoto: {
    id: 'h-accel',
    alt: "Rompin House seen across the garden in thick morning mist, with a tiled roof, garden lights and tall trees at Fraser's Hill.",
  } as HomePhoto,
  whoHeading: 'For those who come to gather',
  whoLead:
    "Rompin House is booked as one house for one family or group, whether you come as a family, a small team or a circle of friends. It sleeps 8, or up to 11 with floor mattresses.",
  who: [
    {
      title: 'Families',
      text: 'Everyone under one roof, with a personal host to look after the details.',
    },
    {
      title: 'Retreats and workshops',
      text: 'A quiet, private house for a small team or a group gathered to learn, make or reflect, with the Garden Kitchen at its heart.',
    },
  ],
  whoLink: 'Retreats and gatherings',
};
