import { Metadata } from 'next';
import { getContent } from '@/lib/translations';
import { generatePageMetadata } from '@/lib/metadata';
import JsonLd from '@/components/seo/JsonLd';
import Hero from '@/components/home/Hero';
import ServicesGrid from '@/components/home/ServicesGrid';
import StatsBar from '@/components/home/StatsBar';
import AboutSnippet from '@/components/home/AboutSnippet';
import PartnersSection from '@/components/home/PartnersSection';
import Testimonials from '@/components/home/Testimonials';
import ContactCTA from '@/components/home/ContactCTA';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata(locale, 'home');
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const hero = getContent(locale, 'hero');
  const services = getContent(locale, 'services');
  const stats = getContent(locale, 'stats');
  const about = getContent(locale, 'about');
  const partners = getContent(locale, 'partners');
  const testimonials = getContent(locale, 'testimonials');
  const contactCTA = getContent(locale, 'contactCTA');

  return (
    <>
      <JsonLd locale={locale} page="home" />
      <Hero locale={locale} content={hero} />
      <ServicesGrid locale={locale} content={services} />
      <StatsBar content={stats} />
      <AboutSnippet locale={locale} content={about} />
      <PartnersSection locale={locale} content={partners} />
      <Testimonials content={testimonials} />
      <ContactCTA locale={locale} content={contactCTA} />
    </>
  );
}
