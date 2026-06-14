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
  return generatePageMetadata(locale, 'about');
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const t = getContent(locale, 'aboutPage');
  const stats = getContent(locale, 'stats');
  const about = getContent(locale, 'about');
  const contactCTA = getContent(locale, 'contactCTA');

  return (
    <>
      <JsonLd locale={locale} page="about" />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-[#050505] overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #FFFFFF 1px, transparent 0)',
          backgroundSize: '50px 50px',
        }} />
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#FFFFFF] to-transparent" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="section-badge">Since 2014</span>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            {t.heroTitle}
          </h1>
          <div className="gold-divider max-w-xs mx-auto mb-6" />
          <p className="text-[#888888] text-lg max-w-2xl mx-auto">{t.heroSubtitle}</p>
        </div>
      </section>

      {/* Story section */}
      <section className="py-20 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            <div>
              <span className="section-badge">{t.storyTitle}</span>
              <div className="space-y-5 text-[#888888] leading-relaxed">
                <p>{t.storyParagraph1}</p>
                <p>{t.storyParagraph2}</p>
                <p>{t.storyParagraph3}</p>
                <p className="text-white/80">{t.storyParagraph4}</p>
              </div>
            </div>

            <div className="relative">
              <div className="relative h-80 lg:h-[500px] rounded-lg overflow-hidden mb-8">
                <Image
                  src="/images/three-buses.jpg"
                  alt="Sakarikos Tours fleet - Three coaches parked"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/40 to-transparent" />
              </div>

              {/* Stats mini */}
              <div className="grid grid-cols-2 gap-4">
                {stats.items.slice(0, 4).map((item) => (
                  <div key={item.label} className="glass-card p-5 rounded-lg text-center">
                    <div className="text-2xl font-serif font-bold text-[#FFFFFF]">
                      {parseInt(item.value) >= 1000 ? (parseInt(item.value) / 1000).toFixed(0) + 'K' : item.value}{item.suffix}
                    </div>
                    <div className="text-xs tracking-widest uppercase text-[#555555] mt-1">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-[#0C0C0C]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="section-badge">{t.timelineTitle}</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white">
              {t.timelineTitle}
            </h2>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-[#FFFFFF]/20 md:-translate-x-px" />

            <div className="space-y-10">
              {t.timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`relative flex gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full bg-[#FFFFFF] border-2 border-[#050505] -translate-x-1 md:-translate-x-1.5 mt-1.5" />

                  {/* Content */}
                  <div className={`ml-14 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-10' : 'md:ml-auto md:pl-10'}`}>
                    <div className="glass-card rounded-lg p-5 border border-[#FFFFFF]/10">
                      <div className="text-[#FFFFFF] font-serif font-bold text-xl mb-2">{item.year}</div>
                      <p className="text-[#888888] text-sm">{item.event}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="section-badge">{t.valuesTitle}</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white">{t.valuesTitle}</h2>
            <div className="gold-divider max-w-xs mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {about.pillars.map((pillar, index) => (
              <div key={pillar.title} className="glass-card rounded-xl p-7 text-center border border-[#FFFFFF]/10 hover:border-[#FFFFFF]/30 transition-colors">
                <div className="w-12 h-12 bg-[#FFFFFF]/10 border border-[#FFFFFF]/30 rounded-full flex items-center justify-center text-[#FFFFFF] mx-auto mb-5">
                  <span className="font-serif font-bold text-lg">{index + 1}</span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-white mb-3">{pillar.title}</h3>
                <p className="text-[#555555] text-sm leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA locale={locale} content={contactCTA} />
    </>
  );
}
