import Link from 'next/link';

interface ContactCTAContent {
  headline: string;
  subtext: string;
  ctaButton: string;
  phone: string;
}

interface ContactCTAProps {
  locale: string;
  content: ContactCTAContent;
}

export default function ContactCTA({ locale, content }: ContactCTAProps) {
  return (
    <section className="py-20 bg-[#0C0C0C] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFFFFF]/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FFFFFF]/30 to-transparent" />
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #FFFFFF 1px, transparent 0)',
          backgroundSize: '60px 60px',
        }} />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        {/* Gold line accent */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-12 bg-[#FFFFFF]/50" />
          <div className="w-2 h-2 rounded-full bg-[#FFFFFF]" />
          <div className="h-px w-12 bg-[#FFFFFF]/50" />
        </div>

        <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
          {content.headline}
        </h2>

        <p className="text-[#888888] mb-10 max-w-md mx-auto">
          {content.subtext}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href={`/${locale}/contact`} className="btn-gold text-sm px-10 py-4">
            {content.ctaButton}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>

          <a
            href={`tel:${content.phone.replace(/\s/g, '')}`}
            className="flex items-center gap-2 text-white/80 hover:text-[#FFFFFF] transition-colors text-sm font-medium"
          >
            <svg className="w-4 h-4 text-[#FFFFFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            {content.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
