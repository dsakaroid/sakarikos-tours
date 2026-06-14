import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getContent } from '@/lib/translations';
import { generatePageMetadata } from '@/lib/metadata';
import JsonLd from '@/components/seo/JsonLd';
import ContactCTA from '@/components/home/ContactCTA';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata(locale, 'services');
}

const serviceImages: Record<string, string> = {
  airport: '/images/airport.jpg',
  private: '/images/minibus-coach-hire.jpg',
  sports: '/images/sports.jpg',
  corporate: '/images/corporate.jpg',
  minibus: '/images/minibus-coaches.jpg',
  tours: '/images/tours.jpg',
};

const serviceIconsSvg: Record<string, string> = {
  airport: 'M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5',
  private: 'M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12',
  sports: 'M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0',
  corporate: 'M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z',
  minibus: 'M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V9.75M8.25 18.75h7.5m0 0a1.5 1.5 0 003 0m-3 0a1.5 1.5 0 003 0m0 0h1.125a1.125 1.125 0 001.125-1.125v-2.25M5.25 9.75V4.875c0-.621.504-1.125 1.125-1.125h11.25c.621 0 1.125.504 1.125 1.125V9.75m-15 0h15',
  tours: 'M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z',
};

const serviceIdToSlug: Record<string, string> = {
  airport: 'airport-transfers',
  private: 'private-transfers',
  sports: 'sports-team-logistics',
  corporate: 'corporate-events',
  minibus: 'minibus-coach-hire',
  tours: 'sightseeing-tours',
};

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = getContent(locale, 'services');
  const contactCTA = getContent(locale, 'contactCTA');

  return (
    <>
      <JsonLd locale={locale} page="services" />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-[#050505] overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #FFFFFF 1px, transparent 0)',
          backgroundSize: '50px 50px',
        }} />
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#FFFFFF] to-transparent" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="section-badge">{t.sectionBadge}</span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">{t.sectionTitle}</h1>
          <div className="gold-divider max-w-xs mx-auto mb-6" />
          <p className="text-[#888888] text-lg max-w-2xl mx-auto">{t.sectionSubtitle}</p>
        </div>
      </section>

      {/* Services detail */}
      <section className="py-16 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-24">
          {t.items.map((service, index) => (
            <div
              key={service.id}
              id={service.id}
              className={`scroll-mt-28 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 !== 0 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image — alternating sides */}
              <Link href={`/${locale}/services/${serviceIdToSlug[service.id]}`} className={`relative h-72 lg:h-96 rounded-xl overflow-hidden block group ${index % 2 !== 0 ? 'lg:order-2' : ''}`}>
                <Image
                  src={serviceImages[service.id] || serviceImages.airport}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/40 to-transparent" />
              </Link>

              {/* Content */}
              <div className={index % 2 !== 0 ? 'lg:order-1' : ''}>
                <div className="w-12 h-12 border border-[#FFFFFF]/30 rounded-lg flex items-center justify-center text-[#FFFFFF] mb-6">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={serviceIconsSvg[service.icon] || serviceIconsSvg.airport} />
                  </svg>
                </div>
                <h2 className="font-serif text-3xl font-bold text-white mb-4">{service.title}</h2>
                <div className="gold-divider mb-6" style={{ maxWidth: '60px' }} />
                <p className="text-[#888888] leading-relaxed mb-8">{service.description}</p>
                <div className="flex flex-wrap gap-3">
                  <Link href={`/${locale}/services/${serviceIdToSlug[service.id]}`} className="btn-outline text-xs px-6 py-3">
                    {locale === 'el' ? 'Μάθετε Περισσότερα' : 'Learn More'}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                  <Link href={`/${locale}/contact`} className="btn-gold text-xs px-6 py-3">
                    {locale === 'el' ? 'Ζητήστε Προσφορά' : 'Get a Quote'}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ContactCTA locale={locale} content={contactCTA} />
    </>
  );
}
