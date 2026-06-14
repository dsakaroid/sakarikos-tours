import { Metadata } from 'next';
import Image from 'next/image';
import { getContent } from '@/lib/translations';
import { generatePageMetadata } from '@/lib/metadata';
import JsonLd from '@/components/seo/JsonLd';
import ContactCTA from '@/components/home/ContactCTA';

/* Map team names → local logo files */
const teamLogos: Record<string, string> = {
  'AEK BC': '/images/partners/aek-bc.png',
  'Lavrio BC': '/images/partners/lavrio-bc.png',
  'CSKA Moscow': '/images/partners/cska.png',
  'Unicaja Malaga BC': '/images/partners/unicaja.png',
  'JDA Dijon BC': '/images/partners/jda-dijon.png',
  'Treviso BC': '/images/partners/treviso.png',
  'Galatasaray BC': '/images/partners/galatasaray.png',
  'Nizhny Novgorod BC': '/images/partners/nizhny.png',
  'Canarias BC': '/images/partners/canarias.svg',
  'Dnipro BC': '/images/partners/dnipro.png',
  'Unics Kazan': '/images/partners/unics-kazan.png',
  'Nanterre 92': '/images/partners/nanterre92.png',
  'Tofas SK': '/images/partners/tofas.png',
  'Alba Berlin': '/images/partners/alba-berlin.png',
  'Fenerbahce BC': '/images/partners/fenerbahce.png',
  'VEF Riga': '/images/partners/vef-riga.png',
  'Levice': '/images/partners/levice.png',
  'Szolnoki Olajbanyasz': '/images/partners/szolnoki.png',
  'Joventut Badalona': '/images/partners/Club-Joventut-Badalona_1719337176.png',
};

const eventLogos: Record<string, string> = {
  'Basketball Champions League Final Four': '/images/partners/bcl.png',
  'Aegean 600 Yacht Race': '/images/partners/aegean600.svg',
};

const hospitalityLogos: Record<string, string> = {
  'Grecotel Cape Sounio': '/images/partners/Pi7_grecotel-cape-sounio2.png',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata(locale, 'partners');
}

export default async function PartnersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = getContent(locale, 'partners');
  const contactCTA = getContent(locale, 'contactCTA');

  return (
    <>
      <JsonLd locale={locale} page="partners" />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-[#050505] overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #FFFFFF 1px, transparent 0)',
          backgroundSize: '50px 50px',
        }} />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="section-badge">{t.sectionBadge}</span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">{t.sectionTitle}</h1>
          <div className="gold-divider max-w-xs mx-auto mb-6" />
          <p className="text-[#888888] text-lg max-w-2xl mx-auto">{t.sectionSubtitle}</p>
        </div>
      </section>

      {/* Event Partners */}
      <section className="py-20 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-badge">{t.eventsTitle}</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white">{t.eventsTitle}</h2>
            <div className="gold-divider max-w-xs mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {t.events.map((event) => (
              <div key={event.name} className="glass-card rounded-xl p-8 border border-white/[0.08] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/[0.02] rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="relative flex items-start gap-5">
                  {eventLogos[event.name] && (
                    <div className="w-16 h-16 flex-shrink-0 flex items-center justify-center">
                      <Image
                        src={eventLogos[event.name]}
                        alt={`${event.name} logo`}
                        width={64}
                        height={64}
                        className="object-contain"
                      />
                    </div>
                  )}
                  <div>
                    <div className="inline-block text-xs font-semibold tracking-widest uppercase text-white/60 bg-white/5 px-3 py-1 rounded-full mb-4">
                      {event.subtitle}
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-white mb-3">{event.name}</h3>
                    <p className="text-[#888888] text-sm leading-relaxed">{event.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hospitality Partners */}
      <section className="py-20 bg-[#0C0C0C]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-badge">{t.hospitalityTitle}</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white">{t.hospitalityTitle}</h2>
            <div className="gold-divider max-w-xs mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 gap-8 max-w-2xl mx-auto">
            {t.hospitality.map((partner) => (
              <div key={partner.name} className="glass-card rounded-xl p-8 border border-white/[0.08] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/[0.02] rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="relative flex items-start gap-5">
                  {hospitalityLogos[partner.name] && (
                    <div className="w-16 h-16 flex-shrink-0 flex items-center justify-center">
                      <Image
                        src={hospitalityLogos[partner.name]}
                        alt={`${partner.name} logo`}
                        width={64}
                        height={64}
                        className="object-contain"
                      />
                    </div>
                  )}
                  <div>
                    <div className="inline-block text-xs font-semibold tracking-widest uppercase text-white/60 bg-white/5 px-3 py-1 rounded-full mb-4">
                      {partner.subtitle}
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-white mb-3">{partner.name}</h3>
                    <p className="text-[#888888] text-sm leading-relaxed">{partner.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Basketball Teams */}
      <section className="py-20 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-badge">{t.teamsTitle}</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white">{t.teamsTitle}</h2>
            <div className="gold-divider max-w-xs mx-auto mt-4" />
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {t.teams.map((team) => (
              <div key={team.name} className="partner-card rounded-xl w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                <div className="flex items-start justify-between mb-4">
                  {/* Team logo */}
                  <div className="w-12 h-12 flex items-center justify-center">
                    {teamLogos[team.name] ? (
                      <Image
                        src={teamLogos[team.name]}
                        alt={`${team.name} logo`}
                        width={48}
                        height={48}
                        className="object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728" />
                        </svg>
                      </div>
                    )}
                  </div>

                  {'since' in team && team.since && (
                    <span className="text-xs font-semibold tracking-widest uppercase text-white/60 bg-white/5 px-2.5 py-1 rounded-full">
                      Since {team.since}
                    </span>
                  )}
                  {'year' in team && team.year && (
                    <span className="text-xs font-semibold tracking-widest uppercase text-[#888888] bg-white/5 px-2.5 py-1 rounded-full">
                      {team.year}
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-lg font-bold text-white mb-2">{team.name}</h3>
                <p className="text-[#555555] text-sm leading-relaxed">{team.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA locale={locale} content={contactCTA} />
    </>
  );
}
