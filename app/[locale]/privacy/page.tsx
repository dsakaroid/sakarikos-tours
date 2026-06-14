import { Metadata } from 'next';
import { getContent } from '@/lib/translations';
import JsonLd from '@/components/seo/JsonLd';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = getContent(locale, 'privacy');
  return {
    title: t.heroTitle,
    description: t.heroSubtitle,
    robots: { index: true, follow: true },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = getContent(locale, 'privacy');

  return (
    <>
      <JsonLd locale={locale} page="privacy" />

      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-[#050505] overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #FFFFFF 1px, transparent 0)',
          backgroundSize: '50px 50px',
        }} />
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#FFFFFF] to-transparent" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">{t.heroTitle}</h1>
          <div className="gold-divider max-w-xs mx-auto mb-6" />
          <p className="text-[#888888] text-lg max-w-2xl mx-auto">{t.heroSubtitle}</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-[#050505]">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-[#555555] text-sm mb-12">{t.lastUpdated}</p>

          <div className="space-y-10">
            {t.sections.map((section) => (
              <div key={section.title}>
                <h2 className="font-serif text-xl font-bold text-white mb-4">{section.title}</h2>
                <p className="text-[#888888] leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
