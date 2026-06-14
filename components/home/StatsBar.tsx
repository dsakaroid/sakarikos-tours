'use client';

import { useEffect, useRef, useState } from 'react';

interface StatItem {
  value: string;
  suffix: string;
  label: string;
}

interface StatsContent {
  sectionBadge: string;
  sectionTitle: string;
  items: StatItem[];
}

function useCountUp(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);

  return count;
}

function StatCounter({ item, animate }: { item: StatItem; animate: boolean }) {
  const target = parseInt(item.value.replace(/\D/g, ''), 10);
  const count = useCountUp(target, 2000, animate);
  const formatted = count >= 1000 ? (count / 1000).toFixed(0) + 'K' : count.toString();

  return (
    <div className="text-center">
      <div className="stat-value mb-2">
        {formatted}{item.suffix}
      </div>
      <div className="text-xs font-semibold tracking-widest uppercase text-[#888888]">
        {item.label}
      </div>
    </div>
  );
}

export default function StatsBar({ content }: { content: StatsContent }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setAnimate(true);
      },
      { threshold: 0.5 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-[#0C0C0C] relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #FFFFFF 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-badge">{content.sectionBadge}</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white">
            {content.sectionTitle}
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
          {content.items.map((item) => (
            <div key={item.label} className="relative">
              <StatCounter item={item} animate={animate} />
              {/* Divider — hidden on last */}
              <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-16 bg-[#FFFFFF]/10 last:hidden" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
