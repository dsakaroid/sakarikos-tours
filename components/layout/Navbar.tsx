'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getContent } from '@/lib/translations';

const serviceLinks = [
  { slug: 'airport-transfers', id: 'airport' },
  { slug: 'private-transfers', id: 'private' },
  { slug: 'sports-team-logistics', id: 'sports' },
  { slug: 'corporate-events', id: 'corporate' },
  { slug: 'minibus-coach-hire', id: 'minibus' },
  { slug: 'sightseeing-tours', id: 'tours' },
];

interface NavbarProps {
  locale: string;
}

export default function Navbar({ locale }: NavbarProps) {
  const t = getContent(locale, 'nav');
  const services = getContent(locale, 'services');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setServicesOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setServicesOpen(false), 200);
  };

  // Map service IDs to their titles
  const serviceTitleMap: Record<string, string> = {};
  services.items.forEach((item) => {
    serviceTitleMap[item.id] = item.title;
  });

  const links = [
    { href: `/${locale}`, label: t.home },
    { href: `/${locale}/about`, label: t.about },
    { href: `/${locale}/services`, label: t.services, hasDropdown: true },
    { href: `/${locale}/fleet`, label: t.fleet },
    { href: `/${locale}/partners`, label: t.partners },
    { href: `/${locale}/contact`, label: t.contact },
  ];

  const altLocale = locale === 'en' ? 'el' : 'en';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#050505]/95 backdrop-blur-md shadow-lg border-b border-[#FFFFFF]/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center">
            <Image
              src="/images/logo-white.png"
              alt={t.logoAlt}
              width={180}
              height={45}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {links.map(({ href, label, hasDropdown }) =>
              hasDropdown ? (
                <div
                  key={href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href={href}
                    className="text-sm font-medium tracking-wide text-white/80 hover:text-[#FFFFFF] transition-colors duration-200 flex items-center gap-1"
                  >
                    {label}
                    <svg
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </Link>
                  {/* Dropdown */}
                  <div
                    className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-200 ${
                      servicesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                    }`}
                  >
                    <div className="bg-[#0C0C0C] backdrop-blur-xl border border-[#FFFFFF]/10 rounded-lg shadow-2xl py-2 min-w-[260px]">
                      {serviceLinks.map(({ slug, id }) => (
                        <Link
                          key={slug}
                          href={`/${locale}/services/${slug}`}
                          className="block px-5 py-2.5 text-sm text-white/70 hover:text-white hover:bg-[#FFFFFF]/5 transition-colors duration-150"
                          onClick={() => setServicesOpen(false)}
                        >
                          {serviceTitleMap[id] || slug}
                        </Link>
                      ))}
                      <div className="gold-divider mx-4 my-1" />
                      <Link
                        href={`/${locale}/services`}
                        className="block px-5 py-2.5 text-xs font-semibold tracking-widest uppercase text-[#FFFFFF]/50 hover:text-white transition-colors duration-150"
                        onClick={() => setServicesOpen(false)}
                      >
                        {locale === 'el' ? 'Όλες οι Υπηρεσίες' : 'All Services'} →
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={href}
                  href={href}
                  className="text-sm font-medium tracking-wide text-white/80 hover:text-[#FFFFFF] transition-colors duration-200"
                >
                  {label}
                </Link>
              )
            )}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {/* Language switcher */}
            <Link
              href={`/${altLocale}`}
              className="hidden lg:flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase text-[#888888] hover:text-[#FFFFFF] transition-colors border border-[#888888]/30 hover:border-[#FFFFFF]/50 px-3 py-1.5 rounded"
            >
              {altLocale.toUpperCase()}
            </Link>

            {/* CTA */}
            <Link href={`/${locale}/contact`} className="hidden lg:block btn-gold text-xs px-5 py-2.5">
              {t.getQuote}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden flex flex-col gap-1.5 p-2"
              aria-label="Toggle menu"
            >
              <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                  menuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                  menuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                  menuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[#050505]/98 backdrop-blur-md border-t border-[#FFFFFF]/10 px-6 py-6">
          <nav className="flex flex-col gap-4">
            {links.map(({ href, label, hasDropdown }) =>
              hasDropdown ? (
                <div key={href}>
                  <button
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className="w-full text-base font-medium text-white/80 hover:text-[#FFFFFF] transition-colors py-2 border-b border-white/5 flex items-center justify-between"
                  >
                    {label}
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      mobileServicesOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="pl-4 py-2 space-y-2">
                      {serviceLinks.map(({ slug, id }) => (
                        <Link
                          key={slug}
                          href={`/${locale}/services/${slug}`}
                          onClick={() => { setMenuOpen(false); setMobileServicesOpen(false); }}
                          className="block text-sm text-white/60 hover:text-[#FFFFFF] transition-colors py-1.5"
                        >
                          {serviceTitleMap[id] || slug}
                        </Link>
                      ))}
                      <Link
                        href={`/${locale}/services`}
                        onClick={() => { setMenuOpen(false); setMobileServicesOpen(false); }}
                        className="block text-xs font-semibold tracking-widest uppercase text-[#FFFFFF]/40 hover:text-white transition-colors pt-2"
                      >
                        {locale === 'el' ? 'Όλες οι Υπηρεσίες' : 'All Services'} →
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="text-base font-medium text-white/80 hover:text-[#FFFFFF] transition-colors py-2 border-b border-white/5"
                >
                  {label}
                </Link>
              )
            )}
            <div className="flex items-center gap-4 pt-4">
              <Link
                href={`/${altLocale}`}
                className="text-sm font-semibold tracking-widest uppercase text-[#888888] hover:text-[#FFFFFF] transition-colors"
              >
                {altLocale.toUpperCase()}
              </Link>
              <Link
                href={`/${locale}/contact`}
                onClick={() => setMenuOpen(false)}
                className="btn-gold text-xs px-5 py-2.5 flex-1 text-center"
              >
                {t.getQuote}
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
