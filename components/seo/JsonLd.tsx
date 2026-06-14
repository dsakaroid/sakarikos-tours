interface JsonLdProps {
  locale: string;
  page: string;
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'TransportationCompany',
  '@id': 'https://www.sakarikos-tours.com/#organization',
  name: 'Sakarikos Tours',
  alternateName: 'Sakarikos Tours - Premier Transfer & Transportation Greece',
  url: 'https://www.sakarikos-tours.com',
  logo: 'https://www.sakarikos-tours.com/images/logo-white.png',
  description:
    'Professional private transfers, airport pickups, sports team logistics & luxury transportation across Greece. Official carrier for BCL Final Four Athens, AEK BC, Lavrio BC & Aegean 600.',
  foundingDate: '2014',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Perikleous 5',
    addressLocality: 'Lavrio',
    addressRegion: 'Attica',
    addressCountry: 'GR',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+30-694-280-4199',
      contactType: 'customer service',
      email: 'info@sakarikos-tours.com',
      availableLanguage: ['en', 'el'],
      hoursAvailable: 'Mo,Tu,We,Th,Fr,Sa,Su 00:00-23:59',
    },
  ],
  sameAs: [
    'https://www.instagram.com/sakarikos_tours',
    'https://www.linkedin.com/company/104614621',
  ],
  areaServed: [
    { '@type': 'City', name: 'Athens' },
    { '@type': 'City', name: 'Lavrio' },
    { '@type': 'City', name: 'Piraeus' },
    { '@type': 'State', name: 'Attica' },
    { '@type': 'Country', name: 'Greece' },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Transportation Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Airport Transfer Athens' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Private Transfer Greece' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sports Team Transportation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Corporate Transfer Athens' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Minibus Hire Greece' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sightseeing Tours Athens' } },
    ],
  },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://www.sakarikos-tours.com/#local-business',
  name: 'Sakarikos Tours',
  image: 'https://www.sakarikos-tours.com/images/logo-white.png',
  url: 'https://www.sakarikos-tours.com',
  telephone: '+30-694-280-4199',
  email: 'info@sakarikos-tours.com',
  priceRange: '€€',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Perikleous 5',
    addressLocality: 'Lavrio',
    addressRegion: 'Attica',
    addressCountry: 'GR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 37.7146,
    longitude: 24.0583,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
  ],
};

export default function JsonLd({ page }: JsonLdProps) {
  const schemas = [organizationSchema, localBusinessSchema];

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
