import { Metadata } from 'next';
import Image from 'next/image';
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
  return generatePageMetadata(locale, 'fleet');
}

const fleetImages: Record<string, string> = {
  sedan: '/images/pexels-esmihel-18369291.jpg',
  minibus: '/images/pexels-eddievaldes155-19871521.jpg',
  coach: '/images/scania-touring-24207-052-16-7.jpeg',
};

export default async function FleetPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = getContent(locale, 'fleet');
  const fleetPage = getContent(locale, 'fleetPage');
  const contactCTA = getContent(locale, 'contactCTA');

  return (
    <>
      <JsonLd locale={locale} page="fleet" />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-[#050505] overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #FFFFFF 1px, transparent 0)',
          backgroundSize: '50px 50px',
        }} />
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#FFFFFF] to-transparent" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="section-badge">{t.sectionBadge}</span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6">{fleetPage.heroTitle}</h1>
          <div className="gold-divider max-w-xs mx-auto mb-6" />
          <p className="text-[#888888] text-lg max-w-2xl mx-auto">{fleetPage.heroSubtitle}</p>
        </div>
      </section>

      {/* Features bar */}
      <section className="py-10 bg-[#0C0C0C] border-y border-[#FFFFFF]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-8">
            {t.features.map((feature) => (
              <div key={feature} className="flex items-center gap-2 text-sm text-[#888888]">
                <svg className="w-4 h-4 text-[#FFFFFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {feature}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vehicle categories */}
      <section className="py-20 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-white mb-4">{t.sectionTitle}</h2>
            <div className="gold-divider max-w-xs mx-auto mb-4" />
            <p className="text-[#888888] max-w-xl mx-auto">{t.sectionSubtitle}</p>
          </div>

          <div className="space-y-20">
            {t.categories.map((cat, index) => (
              <div
                key={cat.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}
              >
                {/* Image */}
                <div className={`relative h-80 rounded-xl overflow-hidden ${index % 2 !== 0 ? 'lg:order-2' : ''}`}>
                  <Image
                    src={fleetImages[cat.id] || fleetImages.sedan}
                    alt={cat.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/50 to-transparent" />
                  {/* Capacity badge */}
                  <div className="absolute bottom-4 left-4 glass-card px-4 py-2 rounded-full">
                    <span className="text-[#FFFFFF] font-semibold text-sm">{cat.capacity}</span>
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 !== 0 ? 'lg:order-1' : ''}>
                  <div className="inline-block text-xs font-semibold tracking-widest uppercase text-[#FFFFFF] bg-[#FFFFFF]/10 px-3 py-1 rounded-full mb-4">
                    {cat.capacity}
                  </div>
                  <h3 className="font-serif text-3xl font-bold text-white mb-4">{cat.title}</h3>
                  <div className="gold-divider mb-6" style={{ maxWidth: '60px' }} />
                  <p className="text-[#888888] leading-relaxed mb-8">{cat.description}</p>

                  {/* Features list */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {cat.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-[#888888]">
                        <svg className="w-4 h-4 text-[#FFFFFF] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA locale={locale} content={contactCTA} />
    </>
  );
}
