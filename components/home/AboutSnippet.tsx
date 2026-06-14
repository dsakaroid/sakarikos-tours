import Image from 'next/image';
import Link from 'next/link';

interface Pillar {
  title: string;
  description: string;
}

interface AboutContent {
  sectionBadge: string;
  sectionTitle: string;
  paragraph1: string;
  paragraph2: string;
  pillars: Pillar[];
  cta: string;
}

interface AboutSnippetProps {
  locale: string;
  content: AboutContent;
}

const pillarIcons = [
  // Shield
  <svg key="shield" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
  </svg>,
  // Clock
  <svg key="clock" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>,
  // Map pin
  <svg key="map" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
  </svg>,
  // Star
  <svg key="star" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
  </svg>,
];

export default function AboutSnippet({ locale, content }: AboutSnippetProps) {
  return (
    <section className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — Image */}
          <div className="relative">
            <div className="relative h-[500px] rounded-lg overflow-hidden">
              <Image
                src="/images/sounio-3-scaled-1-2048x1152.jpg"
                alt="Lavrio, Greece - Sakarikos Tours hometown"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/60 to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 glass-card p-6 rounded-lg max-w-[200px]">
              <div className="text-3xl font-serif font-bold text-[#FFFFFF]">2014</div>
              <div className="text-xs tracking-widest uppercase text-[#888888] mt-1">Founded in Lavrio</div>
            </div>

            {/* Gold corner accent */}
            <div className="absolute -top-4 -left-4 w-16 h-16 border-t-2 border-l-2 border-[#FFFFFF]/40" />
          </div>

          {/* Right — Content */}
          <div>
            <span className="section-badge">{content.sectionBadge}</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {content.sectionTitle}
            </h2>
            <div className="gold-divider mb-8" style={{ maxWidth: '80px' }} />

            <p className="text-[#888888] leading-relaxed mb-6">{content.paragraph1}</p>
            <p className="text-[#888888] leading-relaxed mb-10">{content.paragraph2}</p>

            {/* Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
              {content.pillars.map((pillar, index) => (
                <div key={pillar.title} className="flex gap-3">
                  <div className="w-8 h-8 flex-shrink-0 border border-[#FFFFFF]/30 rounded flex items-center justify-center text-[#FFFFFF]">
                    {pillarIcons[index]}
                  </div>
                  <div>
                    <h4 className="text-white text-sm font-semibold mb-1">{pillar.title}</h4>
                    <p className="text-[#555555] text-xs leading-relaxed">{pillar.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link href={`/${locale}/about`} className="btn-gold text-xs px-7 py-3.5">
              {content.cta}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
