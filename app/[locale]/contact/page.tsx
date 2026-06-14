import { Metadata } from 'next';
import { getContent } from '@/lib/translations';
import { generatePageMetadata } from '@/lib/metadata';
import JsonLd from '@/components/seo/JsonLd';
import ContactForm from '@/components/shared/ContactForm';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata(locale, 'contact');
}

export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ pickup?: string; destination?: string; date?: string; passengers?: string }>;
}) {
  const { locale } = await params;
  const { pickup, destination, date, passengers } = await searchParams;
  const t = getContent(locale, 'contact');

  return (
    <>
      <JsonLd locale={locale} page="contact" />

      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-[#050505] overflow-hidden">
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

      {/* Main content */}
      <section className="py-16 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Contact info */}
            <div className="lg:col-span-1">
              <h2 className="font-serif text-2xl font-bold text-white mb-8">{t.infoTitle}</h2>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 flex-shrink-0 border border-[#FFFFFF]/30 rounded-lg flex items-center justify-center text-[#FFFFFF]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-semibold tracking-widest uppercase text-[#555555] mb-1">Phone</div>
                    <a href={`tel:${t.phone.replace(/\s/g, '')}`} className="text-white hover:text-[#FFFFFF] transition-colors">
                      {t.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 flex-shrink-0 border border-[#FFFFFF]/30 rounded-lg flex items-center justify-center text-[#FFFFFF]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-semibold tracking-widest uppercase text-[#555555] mb-1">Email</div>
                    <a href={`mailto:${t.email}`} className="text-white hover:text-[#FFFFFF] transition-colors break-all">
                      {t.email}
                    </a>
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 flex-shrink-0 border border-[#FFFFFF]/30 rounded-lg flex items-center justify-center text-[#FFFFFF]">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-semibold tracking-widest uppercase text-[#555555] mb-1">Instagram</div>
                    <a href="https://www.instagram.com/sakarikos_tours" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#FFFFFF] transition-colors">
                      {t.instagram}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 flex-shrink-0 border border-[#FFFFFF]/30 rounded-lg flex items-center justify-center text-[#FFFFFF]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-semibold tracking-widest uppercase text-[#555555] mb-1">Location</div>
                    <div className="text-white">{t.location}</div>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 flex-shrink-0 border border-[#FFFFFF]/30 rounded-lg flex items-center justify-center text-[#FFFFFF]">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-semibold tracking-widest uppercase text-[#555555] mb-1">Hours</div>
                    <div className="text-[#FFFFFF] font-semibold">{t.hours}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2 glass-card rounded-xl p-8 border border-[#FFFFFF]/10">
              <ContactForm
                content={t.form}
                defaultValues={{ pickup, destination, date, passengers }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
