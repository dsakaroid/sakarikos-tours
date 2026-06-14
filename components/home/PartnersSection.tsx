'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

interface PartnersContent {
  sectionBadge: string;
  sectionTitle: string;
  sectionSubtitle: string;
}

interface PartnersProps {
  locale: string;
  content: PartnersContent;
}

const partners = [
  { name: 'AEK BC', abbr: 'AEK', logo: '/images/partners/aek-bc.png' },
  { name: 'Lavrio BC', abbr: 'LBC', logo: '/images/partners/lavrio-bc.png' },
  { name: 'CSKA Moscow', abbr: 'CSKA', logo: '/images/partners/cska.png' },
  { name: 'Fenerbahce', abbr: 'FB', logo: '/images/partners/fenerbahce.png' },
  { name: 'Alba Berlin', abbr: 'ALB', logo: '/images/partners/alba-berlin.png' },
  { name: 'Galatasaray', abbr: 'GS', logo: '/images/partners/galatasaray.png' },
];

function PartnerLogo({ partner }: { partner: typeof partners[0] }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="partner-card text-center group flex flex-col items-center justify-center min-h-[120px]">
      {!imgError ? (
        <div className="w-14 h-14 flex items-center justify-center mb-3">
          <Image
            src={partner.logo}
            alt={`${partner.name} logo`}
            width={56}
            height={56}
            className="object-contain opacity-70 group-hover:opacity-100 transition-all duration-300"
            onError={() => setImgError(true)}
          />
        </div>
      ) : (
        <div className="w-14 h-14 rounded-full border border-white/10 bg-white/5 flex items-center justify-center mb-3 group-hover:border-white/25 transition-colors">
          <span className="text-sm font-bold tracking-wider text-white/70 group-hover:text-white transition-colors">
            {partner.abbr}
          </span>
        </div>
      )}
      <span className="text-xs font-medium tracking-wide text-white/50 group-hover:text-white/80 transition-colors">
        {partner.name}
      </span>
    </div>
  );
}

export default function PartnersSection({ locale, content }: PartnersProps) {
  return (
    <section className="py-24 bg-[#0C0C0C]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-badge">{content.sectionBadge}</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            {content.sectionTitle}
          </h2>
          <div className="gold-divider max-w-xs mx-auto mb-6" />
          <p className="text-[#888888] max-w-xl mx-auto">{content.sectionSubtitle}</p>
        </div>

        {/* Featured partners — BCL & Aegean 600 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* BCL Final Four */}
          <div className="glass-card rounded-xl p-8 border border-white/[0.08] relative overflow-hidden group hover:border-white/15 transition-all">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.02] rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative flex items-start gap-5">
              <div className="w-16 h-16 flex-shrink-0 flex items-center justify-center">
                <Image
                  src="/images/partners/bcl.png"
                  alt="Basketball Champions League logo"
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>
              <div>
                <div className="inline-block text-xs font-semibold tracking-widest uppercase text-white/60 bg-white/5 px-3 py-1 rounded-full mb-3">
                  Official Carrier · May 2025
                </div>
                <h3 className="font-serif text-xl font-bold text-white mb-2">
                  Basketball Champions League Final Four
                </h3>
                <p className="text-[#888888] text-sm">
                  Official transportation carrier for the BCL Final Four held in Athens in May 2025, one of European basketball&apos;s premier events.
                </p>
              </div>
            </div>
          </div>

          {/* Aegean 600 */}
          <div className="glass-card rounded-xl p-8 border border-white/[0.08] relative overflow-hidden group hover:border-white/15 transition-all">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.02] rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative flex items-start gap-5">
              <div className="w-16 h-16 flex-shrink-0 flex items-center justify-center">
                <Image
                  src="/images/partners/aegean600.svg"
                  alt="Aegean 600 Yacht Race logo"
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>
              <div>
                <div className="inline-block text-xs font-semibold tracking-widest uppercase text-white/60 bg-white/5 px-3 py-1 rounded-full mb-3">
                  Official Partner &middot; Since 2022
                </div>
                <h3 className="font-serif text-xl font-bold text-white mb-2">
                  Aegean 600 Yacht Race
                </h3>
                <p className="text-[#888888] text-sm">
                  Official transportation partner for Greece&apos;s most prestigious offshore sailing race, the Aegean 600, since 2022.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Partner logos grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {partners.map((partner) => (
            <PartnerLogo key={partner.name} partner={partner} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href={`/${locale}/partners`} className="btn-outline text-xs px-7 py-3.5">
            View All Partners
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
