import { facts } from '../content/site';

/** LodgingBusiness JSON-LD. Only fields the owner has confirmed. */
export function lodgingJsonLd(siteHref: string) {
  const origin = siteHref.endsWith('/') ? siteHref : `${siteHref}/`;
  return {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: facts.name,
    description: `A hosted ${facts.era} colonial bungalow at ${facts.place}, ${facts.region}, ${facts.country}. Rompin House is booked as one house for one family or group. Enquiries are by WhatsApp. A personal host and private housekeeping look after the house, the Garden Kitchen cooks from the herb garden to the table, and guests can pick herbs to blend their own tea. Sleeps ${facts.sleepsStandard} as standard, up to ${facts.sleepsMax} with floor mattresses. ${facts.ensuiteDetail} Part of ${facts.group}'s ${facts.collection}.`,
    url: origin,
    image: new URL('/og.jpg', origin).href,
    telephone: facts.telephoneSchema,
    address: {
      '@type': 'PostalAddress',
      addressLocality: facts.place,
      addressRegion: facts.region,
      addressCountry: 'MY',
    },
    parentOrganization: {
      '@type': 'Organization',
      name: facts.collection,
      url: facts.links.listing,
    },
    sameAs: [facts.links.instagram, facts.links.facebook, facts.links.listing],
    numberOfRooms: facts.roomCount,
    amenityFeature: [
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Ensuite bathroom',
        value: true,
        description: facts.ensuiteDetail,
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'English garden',
        value: true,
      },
    ],
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Standard guests',
        value: facts.sleepsStandard,
        unitText: 'guests',
      },
      {
        '@type': 'PropertyValue',
        name: 'Maximum guests with floor mattresses',
        value: facts.sleepsMax,
        unitText: 'guests',
      },
      {
        '@type': 'PropertyValue',
        name: 'Booking',
        value: 'Booked as one house for one family or group',
      },
      {
        '@type': 'PropertyValue',
        name: 'Ensuite bathrooms',
        value: facts.roomCount,
        description: facts.ensuiteDetail,
      },
    ],
    potentialAction: {
      '@type': 'ReserveAction',
      name: 'Enquire on WhatsApp',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `https://wa.me/${facts.whatsappE164}`,
        inLanguage: 'en',
      },
    },
  };
}
