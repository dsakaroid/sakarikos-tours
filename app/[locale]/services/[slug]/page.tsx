import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getContent } from '@/lib/translations';
import { generatePageMetadata } from '@/lib/metadata';
import ContactCTA from '@/components/home/ContactCTA';
import ServiceFAQ from '@/components/seo/ServiceFAQ';

const SERVICE_SLUGS = [
  'airport-transfers',
  'private-transfers',
  'sports-team-logistics',
  'corporate-events',
  'minibus-coach-hire',
  'sightseeing-tours',
] as const;

type ServiceSlug = typeof SERVICE_SLUGS[number];

const serviceImages: Record<ServiceSlug, string> = {
  'airport-transfers': '/images/airport.jpg',
  'private-transfers': '/images/minibus-coach-hire.jpg',
  'sports-team-logistics': '/images/sports.jpg',
  'corporate-events': '/images/corporate.jpg',
  'minibus-coach-hire': '/images/minibus-coaches.jpg',
  'sightseeing-tours': '/images/tours.jpg',
};

const serviceIdToSlug: Record<string, ServiceSlug> = {
  airport: 'airport-transfers',
  private: 'private-transfers',
  sports: 'sports-team-logistics',
  corporate: 'corporate-events',
  minibus: 'minibus-coach-hire',
  tours: 'sightseeing-tours',
};

const serviceIcons: Record<ServiceSlug, string> = {
  'airport-transfers': 'M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5',
  'private-transfers': 'M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12',
  'sports-team-logistics': 'M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0',
  'corporate-events': 'M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z',
  'minibus-coach-hire': 'M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V9.75M8.25 18.75h7.5m0 0a1.5 1.5 0 003 0m-3 0a1.5 1.5 0 003 0m0 0h1.125a1.125 1.125 0 001.125-1.125v-2.25M5.25 9.75V4.875c0-.621.504-1.125 1.125-1.125h11.25c.621 0 1.125.504 1.125 1.125V9.75m-15 0h15',
  'sightseeing-tours': 'M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z',
};

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!SERVICE_SLUGS.includes(slug as ServiceSlug)) return {};
  return generatePageMetadata(locale, slug as ServiceSlug);
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;

  if (!SERVICE_SLUGS.includes(slug as ServiceSlug)) {
    notFound();
  }

  const serviceSlug = slug as ServiceSlug;
  const sp = getContent(locale, 'servicePages') as Record<string, unknown>;
  const service = sp[serviceSlug] as {
    heroTitle: string;
    heroSubtitle: string;
    intro: string;
    features: { title: string; description: string }[];
    faq: { q: string; a: string }[];
  };
  const backToServices = sp.backToServices as string;
  const getQuote = sp.getQuote as string;
  const callNow = sp.callNow as string;
  const whyChoose = sp.whyChoose as string;
  const faqTitle = sp.faqTitle as string;
  const otherServicesLabel = sp.otherServices as string;
  const learnMore = sp.learnMore as string;
  const contactCTA = getContent(locale, 'contactCTA');
  const servicesData = getContent(locale, 'services');

  // Get other services for cross-linking
  const otherServices = servicesData.items.filter(
    (s) => serviceIdToSlug[s.id] !== serviceSlug
  );

  // JSON-LD for this specific service
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.heroTitle,
    description: service.heroSubtitle,
    provider: {
      '@type': 'TransportationCompany',
      name: 'Sakarikos Tours',
      url: 'https://www.sakarikos-tours.com',
    },
    areaServed: {
      '@type': 'State',
      name: 'Attica, Greece',
    },
    url: `https://www.sakarikos-tours.com/${locale}/services/${serviceSlug}`,
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: locale === 'el' ? 'Αρχική' : 'Home',
        item: `https://www.sakarikos-tours.com/${locale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: locale === 'el' ? 'Υπηρεσίες' : 'Services',
        item: `https://www.sakarikos-tours.com/${locale}/services`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: service.heroTitle,
        item: `https://www.sakarikos-tours.com/${locale}/services/${serviceSlug}`,
      },
    ],
  };

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-[#050505] overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src={serviceImages[serviceSlug]}
            alt={service.heroTitle}
            fill
            className="object-cover opacity-35"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/60 via-[#050505]/75 to-[#050505]" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#FFFFFF] to-transparent" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          {/* Breadcrumb */}
          <nav className="flex items-center justify-center gap-2 text-xs text-[#888888] mb-8">
            <Link href={`/${locale}`} className="hover:text-white transition-colors">
              {locale === 'el' ? 'Αρχική' : 'Home'}
            </Link>
            <span>/</span>
            <Link href={`/${locale}/services`} className="hover:text-white transition-colors">
              {backToServices}
            </Link>
            <span>/</span>
            <span className="text-white">{service.heroTitle}</span>
          </nav>

          {/* Icon */}
          <div className="w-16 h-16 border border-[#FFFFFF]/30 rounded-xl flex items-center justify-center text-[#FFFFFF] mx-auto mb-8">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={serviceIcons[serviceSlug]} />
            </svg>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 !leading-relaxed">
            {service.heroTitle}
          </h1>
          <div className="gold-divider max-w-xs mx-auto mb-6" />
          <p className="text-[#888888] text-lg max-w-2xl mx-auto mb-10">
            {service.heroSubtitle}
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href={`/${locale}/contact`} className="btn-gold text-xs px-8 py-3.5">
              {getQuote}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <a href="tel:+306942804199" className="btn-outline text-xs px-8 py-3.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              {callNow}
            </a>
          </div>
        </div>
      </section>

      {/* Intro + Features */}
      <section className="py-20 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Intro paragraph */}
          <div className="max-w-3xl mx-auto mb-20">
            <p className="text-[#AAAAAA] text-lg leading-relaxed text-center">
              {service.intro}
            </p>
          </div>

          {/* Features heading */}
          <div className="text-center mb-12">
            <span className="section-badge">{whyChoose}</span>
            <div className="gold-divider max-w-xs mx-auto" />
          </div>

          {/* Features grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.features.map((feature, index) => (
              <div
                key={index}
                className="glass-card rounded-lg p-8 hover:border-[#FFFFFF]/20 transition-all duration-300"
              >
                <div className="w-10 h-10 border border-[#FFFFFF]/20 rounded-lg flex items-center justify-center text-[#FFFFFF] mb-5">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-serif text-lg font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-[#888888] text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-[#0A0A0A]">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-badge">{faqTitle}</span>
            <div className="gold-divider max-w-xs mx-auto" />
          </div>
          <ServiceFAQ items={service.faq} />
        </div>
      </section>

      {/* Other services */}
      <section className="py-20 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-badge">{otherServicesLabel}</span>
            <div className="gold-divider max-w-xs mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherServices.slice(0, 3).map((s) => {
              const sSlug = serviceIdToSlug[s.id];
              return (
                <Link
                  key={s.id}
                  href={`/${locale}/services/${sSlug}`}
                  className="glass-card rounded-lg p-8 group hover:border-[#FFFFFF]/20 transition-all duration-300 block"
                >
                  <div className="w-12 h-12 border border-[#FFFFFF]/20 rounded-lg flex items-center justify-center text-[#FFFFFF] mb-5 group-hover:border-[#FFFFFF]/40 transition-all duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={serviceIcons[sSlug]} />
                    </svg>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-white mb-2 group-hover:text-[#FFFFFF]">
                    {s.title}
                  </h3>
                  <p className="text-[#888888] text-sm leading-relaxed mb-4">
                    {s.description}
                  </p>
                  <span className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#FFFFFF]/60 group-hover:text-[#FFFFFF] transition-colors">
                    {learnMore}
                    <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <ContactCTA locale={locale} content={contactCTA} />
    </>
  );
}
