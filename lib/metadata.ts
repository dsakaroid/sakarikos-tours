import { Metadata } from 'next';
import { getContent } from './translations';

const BASE_URL = 'https://www.sakarikos-tours.com';

type PageType = 'home' | 'about' | 'services' | 'fleet' | 'partners' | 'contact' | 'airport-transfers' | 'private-transfers' | 'sports-team-logistics' | 'corporate-events' | 'minibus-coach-hire' | 'sightseeing-tours';

const SERVICE_SLUGS = [
  'airport-transfers',
  'private-transfers',
  'sports-team-logistics',
  'corporate-events',
  'minibus-coach-hire',
  'sightseeing-tours',
] as const;

export function generatePageMetadata(
  locale: string,
  page: PageType
): Metadata {
  const meta = getContent(locale, 'meta') as Record<string, { title: string; description: string; keywords: string }>;
  const pageMeta = meta[page];

  // Safety: if metadata key is missing, return minimal metadata
  if (!pageMeta) {
    return { title: 'Sakarikos Tours' };
  }

  const altLocale = locale === 'en' ? 'el' : 'en';

  const isServicePage = SERVICE_SLUGS.includes(page as typeof SERVICE_SLUGS[number]);
  const pathSegment = isServicePage ? `services/${page}` : (page === 'home' ? '' : page);
  const canonicalPath = page === 'home' ? `/${locale}` : `/${locale}/${pathSegment}`;
  const altPath = page === 'home' ? `/${altLocale}` : `/${altLocale}/${pathSegment}`;

  return {
    title: pageMeta.title,
    description: pageMeta.description,
    keywords: pageMeta.keywords,
    alternates: {
      canonical: `${BASE_URL}${canonicalPath}`,
      languages: {
        en: `${BASE_URL}/en${page !== 'home' ? `/${pathSegment}` : ''}`,
        el: `${BASE_URL}/el${page !== 'home' ? `/${pathSegment}` : ''}`,
        'x-default': `${BASE_URL}/en${page !== 'home' ? `/${pathSegment}` : ''}`,
      },
    },
    openGraph: {
      title: pageMeta.title,
      description: pageMeta.description,
      url: `${BASE_URL}${canonicalPath}`,
      siteName: 'Sakarikos Tours',
      locale: locale === 'el' ? 'el_GR' : 'en_US',
      type: 'website',
      images: [
        {
          url: `${BASE_URL}/images/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: 'Sakarikos Tours - Premier Transfer & Transportation in Greece',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageMeta.title,
      description: pageMeta.description,
      images: [`${BASE_URL}/images/og-image.jpg`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}
