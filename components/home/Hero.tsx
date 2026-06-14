'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

interface HeroContent {
  badge: string;
  headline: string;
  subheadline: string;
  ctaPrimary: string;
  ctaSecondary: string;
  scrollHint: string;
  formPickup: string;
  formPickupPlaceholder: string;
  formDestination: string;
  formDestinationPlaceholder: string;
  formDate: string;
  formPassengers: string;
  formSubmit: string;
}

interface HeroProps {
  locale: string;
  content: HeroContent;
}

export default function Hero({ locale, content }: HeroProps) {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [passengers, setPassengers] = useState('');

  useEffect(() => {
    const el = headlineRef.current;
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    const timer = setTimeout(() => {
      el.style.transition = 'opacity 1s ease, transform 1s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  const buildContactUrl = () => {
    const params = new URLSearchParams();
    if (pickup) params.set('pickup', pickup);
    if (destination) params.set('destination', destination);
    if (date) params.set('date', date);
    if (passengers) params.set('passengers', passengers);
    const qs = params.toString();
    return `/${locale}/contact${qs ? `?${qs}` : ''}`;
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1555993539-1732b0258235?w=2000&q=80"
          alt="Athens Greece luxury transfer"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-70" />
      </div>

      {/* Subtle top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent z-10" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center pt-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 border border-white/15 rounded-full bg-white/5 backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <span className="text-xs font-semibold tracking-widest uppercase text-white/70">
            {content.badge}
          </span>
        </div>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-6 !leading-[1.35] max-w-5xl mx-auto"
        >
          {content.headline}
        </h1>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-px w-16 bg-white/20" />
          <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
          <div className="h-px w-16 bg-white/20" />
        </div>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed">
          {content.subheadline}
        </p>

        {/* ── Quick Inquiry Form ── */}
        <div className="max-w-4xl mx-auto mb-10">
          <div className="glass-card rounded-xl p-6 md:p-8 border border-white/10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
              {/* Pickup */}
              <div className="lg:col-span-1">
                <label className="block text-xs font-medium tracking-wider uppercase text-white/50 mb-2">
                  {content.formPickup}
                </label>
                <input
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder={content.formPickupPlaceholder}
                  className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-white/30 transition-colors"
                />
              </div>

              {/* Destination */}
              <div className="lg:col-span-1">
                <label className="block text-xs font-medium tracking-wider uppercase text-white/50 mb-2">
                  {content.formDestination}
                </label>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder={content.formDestinationPlaceholder}
                  className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-white/30 transition-colors"
                />
              </div>

              {/* Date */}
              <div className="lg:col-span-1">
                <label className="block text-xs font-medium tracking-wider uppercase text-white/50 mb-2">
                  {content.formDate}
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white text-sm focus:outline-none focus:border-white/30 transition-colors"
                  style={{ colorScheme: 'dark' }}
                />
              </div>

              {/* Passengers */}
              <div className="lg:col-span-1">
                <label className="block text-xs font-medium tracking-wider uppercase text-white/50 mb-2">
                  {content.formPassengers}
                </label>
                <input
                  type="number"
                  min="1"
                  value={passengers}
                  onChange={(e) => setPassengers(e.target.value)}
                  placeholder="1"
                  className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white text-sm placeholder:text-white/25 focus:outline-none focus:border-white/30 transition-colors"
                />
              </div>

              {/* Submit */}
              <div className="lg:col-span-1">
                <Link
                  href={buildContactUrl()}
                  className="btn-gold w-full justify-center text-sm !py-[0.75rem] !px-4 h-[46px] box-border"
                >
                  {content.formSubmit}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Stats preview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { value: '200K+', label: 'Passengers' },
            { value: '12+', label: 'Years' },
            { value: '40+', label: 'Partners' },
            { value: '340+', label: 'Projects' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-serif font-bold text-white">{stat.value}</div>
              <div className="text-xs tracking-widest uppercase text-white/30 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
